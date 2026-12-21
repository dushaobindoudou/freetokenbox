// FreeTokenBox 通用开放接口与 Remote MCP Server（免鉴权 · 无状态 · CORS 全放通）
// 支持：
// 1) Remote MCP JSON-RPC 2.0（GET/POST /mcp + /.well-known/mcp.json）供 Claude/Cursor/OpenCode/Agents SDK 直连
// 2) OpenAI Function-Calling 工具 Schema（GET /api/v1/tools）供任意大模型直接挂载调用
// 3) 通用只读 REST 接口（GET /api/local-models, GET/POST /api/estimate）

import { listTokens } from './db.js'
import { reviewFor, isCurrent } from './reviews.js'
import { PRICING_MODELS, SUBSCRIPTION_PLANS, PRICING_UPDATED, DEFAULT_FX_CNY } from './pricing.js'
import { LOCAL_MODELS, LOCAL_UPDATED } from './local-models.js'
import { calculateBudget } from './calculator.js'
import { siteUrl } from './content.js'

const PROTOCOL_VERSION = '2025-03-26'

export const MCP_TOOLS = [
  {
    name: 'list_free_ai_offers',
    description:
      'Search and filter verified free AI API tiers, developer credits, and compute offers documented on FreeTokenBox (excludes retired/changed offers by default).',
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          description: 'Optional category: free-api, free-plan, image, audio, video, 3d',
        },
        q: { type: 'string', description: 'Optional keyword search (e.g., gemini, groq, openrouter, cloudflare)' },
        limit: { type: 'integer', minimum: 1, maximum: 50, description: 'Max items to return (default 15)' },
      },
    },
  },
  {
    name: 'compare_llm_pricing',
    description:
      'Compare official & transparent-aggregator LLM API pricing per 1M tokens and estimate monthly USD/CNY cost with Prompt Caching, DeepSeek Off-Peak (50%), and Batch API (50%) discounts.',
    inputSchema: {
      type: 'object',
      properties: {
        tier: { type: 'string', enum: ['all', 'flagship', 'balanced', 'economy', 'aggregator'] },
        payment: { type: 'string', enum: ['all', 'cn', 'intl'], description: 'cn = Alipay/WeChat direct top-up; intl = international card/crypto' },
        inM: { type: 'number', description: 'Monthly input million tokens (default 30)' },
        outM: { type: 'number', description: 'Monthly output million tokens (default 6)' },
        cacheHit: { type: 'number', minimum: 0, maximum: 95, description: 'Prompt cache hit % (default 50)' },
        offPeak: { type: 'boolean', description: 'Apply DeepSeek 50% off-peak discount (default true)' },
        batch: { type: 'boolean', description: 'Apply 50% Batch API discount where supported (default false)' },
        fx: { type: 'number', description: `CNY per USD FX rate (default ${DEFAULT_FX_CNY})` },
      },
    },
  },
  {
    name: 'compare_ai_subscriptions',
    description:
      'Compare official global & App Store regional subscription prices for ChatGPT Plus/Pro, Claude Pro/Max, Google AI Pro/Ultra, Cursor, SuperGrok, and GitHub Copilot.',
    inputSchema: {
      type: 'object',
      properties: {
        product: { type: 'string', enum: ['all', 'chatgpt', 'claude', 'gemini', 'cursor', 'grok', 'copilot'] },
        fx: { type: 'number', description: `CNY per USD FX rate (default ${DEFAULT_FX_CNY})` },
      },
    },
  },
  {
    name: 'recommend_local_models',
    description:
      'Recommend offline open-weight Ollama models that fit a given RAM/VRAM budget (8GB to 64GB+) and workload (chat, code, reason, vision, light).',
    inputSchema: {
      type: 'object',
      properties: {
        maxRamGb: { type: 'number', description: 'Available RAM/VRAM in GB (e.g. 8, 16, 24, 32, 64)' },
        task: { type: 'string', enum: ['all', 'chat', 'code', 'reason', 'vision', 'light'] },
        q: { type: 'string', description: 'Optional model or provider keyword (e.g. qwen, gemma, glm, deepseek)' },
      },
    },
  },
  {
    name: 'estimate_token_budget',
    description:
      'Calculate daily and monthly multi-turn token consumption, MCP tool-schema overhead, and estimated USD cost.',
    inputSchema: {
      type: 'object',
      properties: {
        sessions: { type: 'number', description: 'Sessions per day (default 40)' },
        turns: { type: 'number', description: 'Turns per session (default 4)' },
        input: { type: 'number', description: 'First-turn input tokens (default 600)' },
        growth: { type: 'number', description: 'Extra input tokens per successive turn (default 400)' },
        output: { type: 'number', description: 'Output tokens per turn (default 400)' },
        retry: { type: 'number', description: 'Request multiplier (default 1.1)' },
        days: { type: 'number', description: 'Active days per month (default 30)' },
        mcpServers: { type: 'number', description: 'Connected MCP servers (default 0)' },
        mcpTokPerServer: { type: 'number', description: 'Schema tokens per MCP server (default 1200)' },
        inputPrice: { type: 'number', description: 'Optional USD per 1M input tokens' },
        outputPrice: { type: 'number', description: 'Optional USD per 1M output tokens' },
      },
    },
  },
]

const MCP_RESOURCES = [
  {
    uri: 'freetokenbox://catalog/pricing',
    name: 'Official LLM API & Global Subscription Pricing',
    description: 'Verified official API per-million-token pricing and global regional subscription comparison.',
    mimeType: 'application/json',
  },
  {
    uri: 'freetokenbox://catalog/local-models',
    name: 'Local Open-Weight Ollama Model Catalog',
    description: '32 open-weight local models mapped by RAM/VRAM tier (8GB–64GB+) and Ollama command.',
    mimeType: 'application/json',
  },
]

function filterLocalModels({ maxRamGb, task = 'all', q = '' } = {}) {
  const maxGb = Number(maxRamGb)
  const hasCap = Number.isFinite(maxGb) && maxGb > 0
  const needle = String(q || '').trim().toLowerCase()
  return LOCAL_MODELS.filter((m) => !hasCap || m.minRamGb <= maxGb)
    .filter((m) => !task || task === 'all' || m.tasks.includes(task))
    .filter((m) => !needle || `${m.name} ${m.provider} ${m.zh} ${m.en} ${m.cmd}`.toLowerCase().includes(needle))
}

function runPricingQuery(args = {}) {
  const tier = String(args.tier || 'all').toLowerCase()
  const payment = String(args.payment || 'all').toLowerCase()
  const inM = Math.max(0, Number(args.inM ?? 30) || 0)
  const outM = Math.max(0, Number(args.outM ?? 6) || 0)
  const cacheHit = Math.max(0, Math.min(95, Number(args.cacheHit ?? 50) || 0))
  const fx = Math.max(1, Number(args.fx ?? DEFAULT_FX_CNY) || DEFAULT_FX_CNY)
  const useOffPeak = args.offPeak !== false && args.offPeak !== '0' && args.offPeak !== 'false'
  const useBatch = args.batch === true || args.batch === '1' || args.batch === 'true'
  const hitRate = cacheHit / 100

  const items = PRICING_MODELS
    .filter((m) => tier === 'all' || m.tier === tier)
    .filter((m) => payment === 'all' || m.payment === payment)
    .map((m) => {
      let factor = 1
      if (useOffPeak && m.offPeakFactor < 1) factor *= m.offPeakFactor
      if (useBatch && m.batchFactor) factor *= m.batchFactor
      const effIn = Number((m.inputUsd * factor).toFixed(4))
      const effCached = Number(((m.cachedUsd ?? m.inputUsd) * factor).toFixed(4))
      const effOut = Number((m.outputUsd * factor).toFixed(4))
      const estMonthlyUsd = Number((inM * (1 - hitRate) * effIn + inM * hitRate * effCached + outM * effOut).toFixed(4))
      return {
        id: m.id,
        model: m.model,
        provider: m.providerEn,
        tier: m.tier,
        context: m.context,
        effective_input_usd: effIn,
        effective_cached_usd: effCached,
        effective_output_usd: effOut,
        est_monthly_usd: estMonthlyUsd,
        est_monthly_cny: Number((estMonthlyUsd * fx).toFixed(2)),
        payment: m.paymentEn,
        has_free: m.hasFree,
        url: m.url,
      }
    })
    .sort((a, b) => a.est_monthly_usd - b.est_monthly_usd)

  return {
    updated: PRICING_UPDATED,
    fx_cny_per_usd: fx,
    workload: { input_m_tokens: inM, output_m_tokens: outM, cache_hit_pct: cacheHit, off_peak: useOffPeak, batch: useBatch },
    total: items.length,
    items,
  }
}

async function executeMcpTool(name, args = {}, env) {
  const base = siteUrl(env)
  switch (name) {
    case 'list_free_ai_offers': {
      const limit = Math.max(1, Math.min(50, Number(args.limit) || 15))
      const res = await listTokens(env, {
        status: 'published',
        category: args.category || '',
        search: args.q || '',
        pageSize: 200,
      })
      const items = res.items
        .filter((t) => isCurrent(t) && !reviewFor(t)?.noIndex)
        .slice(0, limit)
        .map((t) => {
          const rev = reviewFor(t)
          return {
            slug: t.slug,
            name: rev?.en?.name || t.name,
            name_zh: t.name,
            provider: t.provider,
            category: t.category,
            checked: rev?.checked || null,
            description: rev?.en?.description || t.description,
            url: `${base}/token/${t.slug}`,
            official_source: rev?.source || t.url,
          }
        })
      return { total: items.length, items }
    }
    case 'compare_llm_pricing':
      return runPricingQuery(args)
    case 'compare_ai_subscriptions': {
      const product = String(args.product || 'all').toLowerCase()
      const fx = Math.max(1, Number(args.fx ?? DEFAULT_FX_CNY) || DEFAULT_FX_CNY)
      const items = SUBSCRIPTION_PLANS
        .filter((p) => product === 'all' || p.product === product)
        .map((p) => ({
          ...p,
          regions: [...p.regions]
            .sort((a, b) => a.usdEst - b.usdEst)
            .map((r) => ({ ...r, cnyEst: Math.round(r.usdEst * fx) })),
        }))
      return { updated: PRICING_UPDATED, fx_cny_per_usd: fx, total: items.length, items }
    }
    case 'recommend_local_models': {
      const models = filterLocalModels(args)
      return { updated: LOCAL_UPDATED, total: models.length, models }
    }
    case 'estimate_token_budget': {
      const params = {
        sessions: Number(args.sessions ?? 40),
        turns: Number(args.turns ?? 4),
        input: Number(args.input ?? 600),
        growth: Number(args.growth ?? 400),
        output: Number(args.output ?? 400),
        retry: Number(args.retry ?? 1.1),
        days: Number(args.days ?? 30),
        mcpServers: Number(args.mcpServers ?? 0),
        mcpTokPerServer: Number(args.mcpTokPerServer ?? 1200),
        inputPrice: args.inputPrice != null && args.inputPrice !== '' ? Number(args.inputPrice) : null,
        outputPrice: args.outputPrice != null && args.outputPrice !== '' ? Number(args.outputPrice) : null,
      }
      return { params, result: calculateBudget(params) }
    }
    default:
      throw new Error(`Unknown tool: ${name}`)
  }
}

export function registerMcp(app) {
  // Discovery manifest (/.well-known/mcp.json)
  app.get('/.well-known/mcp.json', (c) => {
    const base = siteUrl(c.env)
    return c.json({
      schema_version: '1.0',
      name: 'freetokenbox-mcp',
      description: 'FreeTokenBox stateless Remote MCP server for verified free AI APIs, LLM pricing comparison, global subscriptions, local Ollama models, and token budget math.',
      endpoint: `${base}/mcp`,
      transport: 'streamable-http',
      auth: { type: 'none' },
      tools: MCP_TOOLS.map((t) => t.name),
      resources: MCP_RESOURCES.map((r) => r.uri),
      openapi: `${base}/api/openapi.json`,
      openai_tools: `${base}/api/v1/tools`,
    })
  })

  // OpenAI Function-Calling / Tool-Use compatible schemas
  app.get('/api/v1/tools', (c) => {
    const base = siteUrl(c.env)
    return c.json({
      server: base,
      mcp_endpoint: `${base}/mcp`,
      tools: MCP_TOOLS.map((t) => ({
        type: 'function',
        function: {
          name: t.name,
          description: t.description,
          parameters: t.inputSchema,
        },
      })),
    })
  })

  // REST: filterable local models
  app.get('/api/local-models', (c) => {
    const q = c.req.query()
    const models = filterLocalModels({ maxRamGb: q.maxRamGb, task: q.task, q: q.q })
    return c.json({ updated: LOCAL_UPDATED, total: models.length, models })
  })

  // REST: stateless token & MCP bloat budget estimator (GET or POST)
  const handleEstimate = async (c) => {
    let args = {}
    if (c.req.method === 'POST') {
      try {
        args = await c.req.json()
      } catch {
        return c.json({ error: 'Invalid JSON body' }, 400)
      }
    } else {
      args = c.req.query()
    }
    const out = await executeMcpTool('estimate_token_budget', args, c.env)
    return c.json(out)
  }
  app.get('/api/estimate', handleEstimate)
  app.post('/api/estimate', handleEstimate)

  // GET /mcp metadata card
  app.get('/mcp', (c) => {
    const base = siteUrl(c.env)
    c.header('X-Robots-Tag', 'noindex, nofollow')
    return c.json({
      name: 'freetokenbox-mcp',
      version: '1.0.0',
      protocolVersion: PROTOCOL_VERSION,
      transport: 'streamable-http',
      endpoint: `${base}/mcp`,
      auth: 'none',
      tools: MCP_TOOLS.map((t) => t.name),
      resources: MCP_RESOURCES.map((r) => r.uri),
    })
  })

  // POST /mcp JSON-RPC 2.0 handler
  app.post('/mcp', async (c) => {
    c.header('X-Robots-Tag', 'noindex, nofollow')
    let body
    try {
      body = await c.req.json()
    } catch {
      return c.json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, 400)
    }

    const { id = null, method, params = {} } = body || {}
    const ok = (result) => c.json({ jsonrpc: '2.0', id, result })
    const err = (code, message) => c.json({ jsonrpc: '2.0', id, error: { code, message } })

    if (method === 'initialize') {
      return ok({
        protocolVersion: PROTOCOL_VERSION,
        capabilities: { tools: {}, resources: {} },
        serverInfo: { name: 'freetokenbox-mcp', version: '1.0.0' },
      })
    }
    if (method === 'notifications/initialized' || method === 'ping') {
      return ok({})
    }
    if (method === 'tools/list') {
      return ok({ tools: MCP_TOOLS })
    }
    if (method === 'tools/call') {
      const toolName = params?.name
      const toolArgs = params?.arguments || {}
      try {
        const result = await executeMcpTool(toolName, toolArgs, c.env)
        return ok({
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
          structuredContent: result,
        })
      } catch (e) {
        return ok({
          isError: true,
          content: [{ type: 'text', text: e instanceof Error ? e.message : String(e) }],
        })
      }
    }
    if (method === 'resources/list') {
      return ok({ resources: MCP_RESOURCES })
    }
    if (method === 'resources/read') {
      const uri = params?.uri
      if (uri === 'freetokenbox://catalog/pricing') {
        const payload = { updated: PRICING_UPDATED, fx_cny_per_usd: DEFAULT_FX_CNY, models: PRICING_MODELS, subscriptions: SUBSCRIPTION_PLANS }
        return ok({ contents: [{ uri, mimeType: 'application/json', text: JSON.stringify(payload, null, 2) }] })
      }
      if (uri === 'freetokenbox://catalog/local-models') {
        const payload = { updated: LOCAL_UPDATED, total: LOCAL_MODELS.length, models: LOCAL_MODELS }
        return ok({ contents: [{ uri, mimeType: 'application/json', text: JSON.stringify(payload, null, 2) }] })
      }
      return err(-32602, `Unknown resource URI: ${uri}`)
    }
    return err(-32601, `Method not found: ${method}`)
  })
}
