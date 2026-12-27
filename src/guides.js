// Original editorial guides for AI developers and creators.
// Each guide carries an explicit publication/review date and actionable engineering guidance.
export const CONTENT_DATE = '2026-12-27'

export const CHANGELOG_ENTRIES = [
  {
    date: '2026-12-27',
    tag: { zh: '热点架构 & 视觉成本', en: 'Vision Agent Cost Guide' },
    zh: {
      title: '发布 2027 开源 Skydive 平替视觉 API 省钱指南：Freefall / OpenSky / DeskDive / Skyfall 截图 Token 核算与免费路由',
      summary: '针对两周内狂揽 63,000+ GitHub Star 的四大开源桌面 Agent，测算 1080p vs 720p 连续截图的真实视觉 Token 消耗，提供免费层 + 低价视觉模型 + 本地 Gemma/Ollama 三级零账单方案。',
      href: '/guides/skydive-alternatives-free-vision-api-cost-2027',
    },
    en: {
      title: 'Published 2027 Skydive Alternatives Vision API Cost Guide (Freefall, OpenSky, DeskDive & Skyfall)',
      summary: 'Benchmarks real screenshot-token burn across the 63k+ GitHub-star wave of open-source computer-use agents and provides a 3-tier free/low-cost Vision API + local Ollama/Gemma fallback blueprint.',
      href: '/en/guides/skydive-alternatives-free-vision-api-cost-2027',
    },
  },
  {
    date: '2026-12-22',
    tag: { zh: '迁移指南 & 行业动态', en: 'Migration Guide' },
    zh: {
      title: '发布 2026 年底「DeClaude」迁移实战指南：官方按量 API + OpenCode 多模型路由 + 本地模型替代方案',
      summary: '针对 2026 年 12 月开发者普遍反馈的 Claude Max/OAuth 第三方客户端风控与 5 小时滚动限流痛点，提供零封号风险的官方 API 成本测算、429 多厂商降级配置与本地模型平替路径。',
      href: '/guides/de-claude-migration-opencode-api-alternatives-2027',
    },
    en: {
      title: 'Published Dec 2026 DeClaude Migration Guide: Official Pay-As-You-Go APIs, OpenCode Routing & Local Weights',
      summary: 'Breaks down the real cost math of replacing $100–$200/mo consumer OAuth plans with official multi-provider APIs (Gemini, DeepSeek, OpenAI, OpenRouter, Kimi/GLM/MiniMax) and local Ollama fallback.',
      href: '/en/guides/de-claude-migration-opencode-api-alternatives-2027',
    },
  },
  {
    date: '2026-12-21',
    tag: { zh: '充值比价 & 限额变动', en: 'Pricing Hub & Quota Alert' },
    zh: {
      title: '上线「大模型 API 充值比价中心」；同步 Groq 12-14 收紧至 100 RPD、MCP 膨胀估算与 429 降级路由生成器',
      summary: '新增 /pricing 双语官方 API 充值比价（支持人民币/美元切换、缓存命中率、Batch 五折与 DeepSeek 峰谷半价）；复核 Groq、Google AI Studio、OpenRouter、Cerebras 及 100milionseek 活动回落；本地模型库扩充至 32 款（新增 Qwen 3.8 27B / Gemma 4 31B / GLM-5.3 Flash）。',
      href: '/pricing',
    },
    en: {
      title: 'Launched LLM API Pricing & Top-Up Comparison; logged Groq’s Dec 14 100 RPD cut, MCP schema bloat calc & 429 router generator',
      summary: 'Added /en/pricing comparing official direct & aggregator API rates (USD/CNY, cache hit rate, Batch 50% off, DeepSeek off-peak); rechecked Groq, Gemini, OpenRouter, Cerebras & 100milionseek; expanded Local AI picker to 32 open-weight models.',
      href: '/en/pricing',
    },
  },
  {
    date: '2026-12-17',
    tag: { zh: '2027 横评与架构更新', en: '2027 Benchmark & Architecture' },
    zh: {
      title: '发布 2027 免费 AI API 实测横评、Prompt Caching 降本 70% 与零成本独立开发技术栈 3 篇新指南',
      summary: '对照实测 Groq、Google AI Studio、OpenRouter、Cloudflare Workers AI 与 Cerebras 的限流/商用边界，新增 TypeScript 分级路由模板与 2027 年初 Side Project 隐私合规清单。',
      href: '/guides/free-ai-api-benchmarks-2027',
    },
    en: {
      title: 'Published 3 new 2027 guides: Free API Benchmarks, 70% Prompt Caching Cost Playbook & Zero-Cost Side-Project Stack',
      summary: 'Updated comparative tables across Groq, Google AI Studio, OpenRouter, Cloudflare Workers AI, and Cerebras with production TypeScript fallback routing and 2027 privacy boundaries.',
      href: '/en/guides/free-ai-api-benchmarks-2027',
    },
  },
  {
    date: '2026-12-15',
    tag: { zh: '条款复核', en: 'Policy Recheck' },
    zh: {
      title: '复核免费层隐私边界与免邀请码替代路径',
      summary: '明确区分需要邀请码的内测消费端活动与开发者可直接调用的无卡免费 API（Google AI Studio / OpenRouter / Cloudflare Workers AI），并将低确定性内测页从主索引隔离。',
      href: '/guides/choose-free-ai-api',
    },
    en: {
      title: 'Rechecked card-free developer tiers vs. invite-only consumer betas',
      summary: 'Separated invite-gated consumer betas from repeatable developer APIs (Google AI Studio, OpenRouter, Cloudflare Workers AI) and de-indexed transient invite pages from the main catalog.',
      href: '/en/guides/choose-free-ai-api',
    },
  },
  {
    date: '2026-12-03',
    tag: { zh: '窗口到期追踪', en: 'Promo Sunset' },
    zh: {
      title: '追踪第三方中转 1T 里程碑活动结束与回落规则',
      summary: '100milionseek 5 亿 Token/天限时窗口于 2026-12-03 02:14 UTC 结束并回落至基础 1 亿/天；同步提醒生产任务勿依赖无 SLA 第三方中转，建议优先走官方免费层或本地模型。',
      href: '/guides/multi-provider-fallback-router',
    },
    en: {
      title: 'Logged 100milionseek 1T milestone sunset & fallback guidance',
      summary: 'The 500M tokens/day temporary window closed on 2026-12-03 02:14 UTC and reverted to the 100M/day base cap; reinforced guidance to avoid single-point third-party relays in production.',
      href: '/en/guides/multi-provider-fallback-router',
    },
  },
  {
    date: '2026-12-02',
    tag: { zh: '开源模型库', en: 'Open Weights' },
    zh: {
      title: '本地免费模型选型器扩充至 2026 年底主流开源权重（8GB–64GB）',
      summary: '新增 Qwen3-Coder、Devstral、Gemma 3 与 DeepSeek 蒸馏系列显存占用与 Ollama 一键命令，补充 MCP Agent 工具上下文膨胀与 Token 预算指南。',
      href: '/local',
    },
    en: {
      title: 'Expanded Local AI Hardware Picker with late-2026 open weights (8GB–64GB)',
      summary: 'Added RAM/VRAM sizing and one-click Ollama commands for Qwen3-Coder, Devstral, Gemma 3, and DeepSeek distilled weights alongside MCP tool-schema budgeting benchmarks.',
      href: '/en/local',
    },
  },
  {
    date: '2026-11-26',
    tag: { zh: '算力计费变动', en: 'Billing Change' },
    zh: {
      title: '核实 Modal Starter $30 算力赠额范围调整与 Cerebras 绑卡试用细则',
      summary: '记录 Modal Starter 月度 $30 赠额自 2026-09-01 起不再涵盖 Shared Endpoints，以及 Cerebras 30 天 $5 试用需验证支付方式的关键前置条件。',
      href: '/guides/free-ai-api-landscape-2026-migrations',
    },
    en: {
      title: 'Documented Modal Starter $30 credit exclusions & Cerebras trial verification',
      summary: 'Verified that Modal Starter monthly $30 credits exclude Shared Endpoints since Sept 1, 2026, and documented Cerebras card-verified 30-day $5 trial boundaries.',
      href: '/en/guides/free-ai-api-landscape-2026-migrations',
    },
  },
]

export const GUIDES = [
  {
    slug: 'choose-free-ai-api',
    date: '2026-11-03',
    category: 'selection',
    zh: {
      title: '免费 AI API 怎么选：免费层、试用赠额与算力额度的区别',
      description: '按任务、支付要求、额度周期和数据使用条款选择免费 AI API，避免把网页免费、开源模型和托管 API 免费混为一谈。',
      content: `看到“免费 AI”时，先不要急着复制 API Key。先确认免费的是哪一项：网页聊天界面、开源模型权重文件、托管推理 API，还是一个需要自己部署代码的计算账户。它们解决的问题不同，隐性运维成本和数据边界也不能直接比较。

## 先用四个问题筛选
1. **核心任务类型是什么？** 文本对话、代码补全、语音转录、向量检索，还是运行自定义权重？先排除不支持目标模态与工具调用的服务。
2. **能否接受支付方式验证？** 不少海外算力或推理平台要求绑卡验证（防刷机制），哪怕首月不扣费。如果不能绑卡，应优先锁定无卡免费层或直接本地运行开源模型。
3. **一次性评估还是长期日更任务？** 一次性赠额（如 30 天到期的 $5 Trial）非常适合做小样本评估，但绝不能当作长期自动化任务的免费基础设施。
4. **提示词中是否包含敏感数据？** 免费层与付费层的数据保留和训练条款往往完全不同。选择模型前先读数据条款，首轮实验一律使用脱敏或公开样本。

## 三类额度不能直接相比
- **长期免费层（Recurring Free Tier）**：通常按分钟/每天/每月重置，受 RPM/RPD 与 TPM/TPD 双重限制，持续性取决于平台政策。
- **限时试用赠额（One-time Trial Credit）**：一笔有有效期与资格限制的预算，耗尽或到期即停服。
- **通用算力赠额（Compute Credit）**：用于 GPU/CPU 容器计费，需要自行处理模型拉取、冷启动时间与闲置保活成本。

例如，Cloudflare Workers AI 用 Neurons 计量并按 UTC 每日重置；Modal 的 Starter 月度 $30 计算赠额自 2026-09-01 起不包含 Shared Endpoints；Cerebras 当前则是验证支付方式后发放 30 天有效的 $5 试用额度。把这些统一写成“免费 Token”会掩盖最关键的工程差异。

## 按现有技术栈选择，而不是只看模型列表
只想快速横向比较多个文本模型时，聚合平台（如 OpenRouter）最省集成代码；已有 Cloudflare Workers 应用时，直接使用 AI binding 省去了密钥管理与额外网络跳数；需要强隐私或零限流时，直接通过 [本地免费模型选型器](/local) 匹配本机内存运行 Ollama 往往更稳妥。每多接入一家供应商，都会增加鉴权、账单监控与异常兜底成本。

## 建立你自己的平台评估决策表
在正式写业务代码前，建议为每个候选平台记录 8 个字段：目标模型 ID、是否支持结构化输出/函数调用、计量单位、重置周期、是否需绑卡、免费层数据条款、超额后的错误码/计费行为、核查日期。任何文档未明确写出的字段都标注“待确认”，切勿把空白当成“无限制”。

用同一组 10–20 个公开测试样本跑一遍小样本验证，同时记录返回格式稳定性、失败原因与延迟分布。也可以先用 [AI Token 与免费额度估算器](/calculator) 算清多轮上下文与重试后的真实月消耗。

## 免费额度不能替代运行预算
长文档摘要和 Agent 工具循环会成倍放大 Token 消耗。评估额度时必须按“一次完整业务任务（含多轮历史上下文和重试）”计算，而不是只看单次问答字数。对所有自动化任务强制设置最大请求数、超时上限与 \`max_tokens\`，免费额度用尽时优雅降级或暂停队列，切忌在没有预算上限的情况下自动切换到高价付费模型。

## 官方参考
[OpenRouter Limits](https://openrouter.ai/docs/api_reference/limits)、[Cloudflare Workers AI 定价](https://developers.cloudflare.com/workers-ai/platform/pricing/)、[Modal 计费范围](https://modal.com/pricing)、[Cerebras 试用规则](https://inference-docs.cerebras.ai/support/rate-limits)。`,
    },
    en: {
      title: 'Choosing a Free AI API: Recurring Tiers, Trials & Compute Credits',
      description: 'Choose free AI APIs by task, payment rules, reset cycle and data terms. Separate web chat interfaces from hosted inference and compute credits.',
      content: `Before copying an API key from any "free AI" landing page, verify what is actually free: a consumer web chat app, downloadable open weights, a hosted inference endpoint, or raw serverless GPU compute. Mixing these categories leads to broken prototypes and surprise bills.

## Four Filter Questions Before Writing Code
1. **What modality and capability do you need?** Separate chat completions, structured JSON output, tool calling, embeddings, speech-to-text and image generation. Drop providers that lack your required endpoint immediately.
2. **Is payment-method verification acceptable?** Several inference providers require a credit card to unlock trial credits as an anti-abuse measure. If you need a strictly card-free path, stick to card-free developer tiers or run open weights locally via our [Local AI Hardware Picker](/en/local).
3. **One-off prototype or recurring daily job?** An expiring $5 trial balance works well for a weekend benchmark, but it cannot serve as a permanent backend for a public side project.
4. **Will requests contain private or regulated data?** Free tiers frequently have different retention and model-improvement terms than paid plans. Read the data-usage policy first and run initial experiments exclusively with public or synthetic prompts.

## Why Headline Free Numbers Are Not Comparable
- **Recurring Free Tiers** reset daily or monthly under strict requests-per-minute (RPM), requests-per-day (RPD) and tokens-per-minute (TPM) caps.
- **One-Time Trials** grant a fixed dollar or credit balance that expires after a set window (for example, Cerebras documents a 30-day $5 trial after card verification).
- **Compute Credits** cover container execution rather than per-token API endpoints. For instance, Cloudflare Workers AI bills in daily Neurons, while Modal Starter's $30 monthly compute credit excludes Shared Endpoints starting September 1, 2026.

## Build a Repeatable Evaluation Matrix
Track eight concrete fields for every candidate provider: exact model ID, tool/JSON support, billing unit, reset schedule, card requirement, free-tier data policy, overage behavior and documentation check date. Treat missing documentation as "unknown", never as "unlimited".

Before writing application logic, run your expected daily session volume through the [AI Token & Free Quota Calculator](/en/calculator) to account for multi-turn context growth and retry overhead. Always cap max retries, request timeouts and output length, and never auto-failover to an uncapped paid model without an explicit hard budget.

## Official References
[OpenRouter limits](https://openrouter.ai/docs/api_reference/limits), [Cloudflare Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/), [Modal pricing](https://modal.com/pricing), [Cerebras trial limits](https://inference-docs.cerebras.ai/support/rate-limits).`,
    },
  },
  {
    slug: 'first-api-request',
    date: '2026-11-04',
    category: 'setup',
    zh: {
      title: '第一次调用 AI API：从环境变量到检查响应',
      description: '用一条最小请求验证 API 端点、密钥、模型 ID、状态码与 usage 用量，并划清 OpenAI 兼容接口与前端密钥安全的边界。',
      content: `第一次接入新的 AI API 时，先让一条最小 \`curl\` 请求跑通，再接到编辑器、Agent 或 Web 应用里。这个习惯可以立刻把“账号权限问题”、“模型 ID 拼写错误”和“客户端 SDK 配置问题”三类故障彻底隔离。

## 准备四项基础参数
任何大模型接口都离不开四个核心输入：API 基地址（Base URL）、密钥（API Key）、精确的模型 ID，以及具体任务路径（如 \`/chat/completions\`）。需要特别注意：**“OpenAI 兼容”通常只代表基础对话请求格式一致**，并不代表所有参数（如 \`response_format\`、\`reasoning_effort\`、多模态图片输入、并行工具调用）都与 OpenAI 官方完全一致。

下面以 Groq 官方公开的 OpenAI 兼容端点为例展示最小请求结构（请先在对应控制台确认当前可用模型 ID 与账号权限）：

## 用环境变量安全读取密钥
在终端通过交互式 \`read -r -s\` 读取密钥，可以避免把真实 API Key 写进 Shell 历史记录（\`.zsh_history\` / \`.bash_history\`）。严禁把密钥硬编码进 Git 仓库、截屏或公开工单。

\`\`\`sh
read -r -s GROQ_API_KEY
export GROQ_API_KEY
export MODEL_ID='填写控制台中当前可用的模型ID'
curl --fail-with-body --max-time 30 \\
  https://api.groq.com/openai/v1/chat/completions \\
  -H "Authorization: Bearer $GROQ_API_KEY" \\
  -H 'Content-Type: application/json' \\
  -d "{\\"model\\":\\"$MODEL_ID\\",\\"messages\\":[{\\"role\\":\\"user\\",\\"content\\":\\"Say hello in one sentence.\\"}],\\"max_tokens\\":64}"
\`\`\`

## 成功响应不只看有没有返回文字
拿到返回后，按顺序检查四项内容：
1. **HTTP 状态码**是否为 \`200\`；
2. **JSON 结构**中的 \`choices[0].message.content\` 与 \`finish_reason\`（如果是 \`length\` 说明输出被 \`max_tokens\` 截断）；
3. **\`usage\` 字段**（\`prompt_tokens\`、\`completion_tokens\`、\`total_tokens\`），用于核对真实消耗与估算是否一致；
4. **限流响应头**（如 \`x-ratelimit-remaining-requests\`、\`x-ratelimit-reset-tokens\`），提前摸清当前账号的实际配额水位。

## 按错误码分层排查
- **HTTP 401 / 403**：优先检查 \`Authorization: Bearer ...\` 前缀、多余换行符、密钥是否已吊销或所在地区受限。
- **HTTP 400 / 404**：绝大多数情况是复制了旧教程里已下线的模型名，或传入了该模型不支持的参数。
- **HTTP 429**：立刻看响应头里的 \`retry-after\`，区分分钟级速率限制还是当日额度耗尽，详见 [429 限流排查指南](/guides/rate-limits-and-budget)。
- **超时 / 连接重置**：先脱离客户端与代理，在终端单跑最小 \`curl\` 定位网络层还是 SDK 层问题。

## 接入网页应用的红线
切勿把长期 API Key 放进前端 HTML/JavaScript 或静态打包产物中。任何浏览器请求都可以被访客在 DevTools 中直接抓取并盗刷额度。公开网站必须由服务端（如 Cloudflare Workers / Node.js 后端）代发请求，并在服务端做好单 IP 限流、输入长度校验、超时控制和每日总额度熔断。

## 官方参考
[Groq Quickstart](https://console.groq.com/docs/quickstart) 与 [Groq OpenAI Compatibility](https://console.groq.com/docs/openai)。`,
    },
    en: {
      title: 'Your First AI API Request: Keys, Endpoints, curl & Response Checks',
      description: 'Verify endpoints, keys, exact model IDs, HTTP status codes and token usage with one minimal curl request before connecting an IDE or web app.',
      content: `Before wiring a new provider into an editor, AI agent, or web backend, send a single minimal terminal request. Isolating the raw HTTP layer immediately separates account permissions, retired model IDs, and client SDK misconfigurations.

## Four Inputs Required by Every Provider
You need a base URL, an API key, an exact active model ID, and the task endpoint path. Remember that "OpenAI-compatible" typically covers basic chat completions, not necessarily every parameter such as structured JSON schemas, tool calling, vision payloads, or streaming usage chunks.

## Read Your API Key Without Polluting Shell History
Use interactive silent input (\`read -r -s\`) rather than pasting the key inline so your credentials never land in \`.bash_history\`, \`.zsh_history\`, screenshots, or Git commits:

\`\`\`sh
read -r -s GROQ_API_KEY
export GROQ_API_KEY
export MODEL_ID='paste-active-model-id-from-console'
curl --fail-with-body --max-time 30 \\
  https://api.groq.com/openai/v1/chat/completions \\
  -H "Authorization: Bearer $GROQ_API_KEY" \\
  -H 'Content-Type: application/json' \\
  -d "{\\"model\\":\\"$MODEL_ID\\",\\"messages\\":[{\\"role\\":\\"user\\",\\"content\\":\\"Say hello in one sentence.\\"}],\\"max_tokens\\":64}"
\`\`\`

## Four Things to Inspect in the Response
1. **HTTP Status**: Confirm a \`2xx\` status before parsing JSON.
2. **Finish Reason**: Check \`choices[0].finish_reason\` — \`length\` means your \`max_tokens\` ceiling cut off the answer.
3. **Token Usage**: Log \`prompt_tokens\` and \`completion_tokens\` and compare them against the [AI Token Calculator](/en/calculator) to validate your workload model.
4. **Rate-Limit Headers**: Inspect headers such as \`x-ratelimit-remaining-requests\` and \`x-ratelimit-reset-tokens\` to observe your real account ceiling.

## Layered Troubleshooting Checklist
- **401 / 403**: Check the \`Bearer \` prefix, accidental whitespace, expired keys, or regional availability.
- **400 / 404**: Verify the model ID directly in the provider console — older blog posts frequently reference deprecated model names.
- **429**: Read \`retry-after\` and follow our [429 Rate-Limit & Budget Playbook](/en/guides/rate-limits-and-budget).

## Server-Side Boundary for Public Web Apps
Never embed a provider API key in browser JavaScript. Any visitor can extract it from DevTools and drain your quota within minutes. Proxy all public requests through a backend worker or API server with strict per-IP rate limiting, payload size caps, timeouts, and a daily spending kill switch.

## References
[Groq Quickstart](https://console.groq.com/docs/quickstart), [OpenAI Compatibility Notes](https://console.groq.com/docs/openai).`,
    },
  },
  {
    slug: 'rate-limits-and-budget',
    date: '2026-11-05',
    category: 'reliability',
    zh: {
      title: '免费 API 遇到 429：配额、并发与费用排查清单',
      description: '区分请求数、Token 吞吐、每日余额与上游容量，给免费 API 增加有限重试、业务幂等和明确的费用边界。',
      content: `同样返回 HTTP 429，有时等十几秒就能恢复，有时要等到次日 UTC 00:00 重置，有时则是聚合平台的上游模型节点满载。如果不分原因盲目重试，只会把轻度限流放大成整条队列雪崩。

## 第一步：分清四类限制单位
- **RPM / RPD**（每分钟/每日请求数）：高频小请求（例如逐行翻译、聊天机器人心跳）最先触碰。
- **TPM / TPD**（每分钟/每日 Token 数）：长文档或未裁剪的多轮历史，哪怕只发 2 次请求也会瞬间打穿 TPM。
- **并发连接数（Concurrency）**：部分免费层只允许 1–5 个并发流，开多标签页或 Promise.all 并发批处理立刻报 429。
- **特殊计量单位**：语音按音频时长秒数、Cloudflare 按 Neurons、生图/视频按积分或任务并发数计算。

## 第二步：打一条真正能排错的脱敏日志
记录以下 6 个字段即可快速定位：时间戳、提供方、模型 ID、HTTP 状态码、错误 \`type/code\`、以及 \`retry-after\` / \`x-ratelimit-*\` 响应头。日志中务必剥离 \`Authorization\` 头、Cookie、API Key 和用户原始提示词。如果链路经过聚合网关，要区分限流来自网关配额还是上游模型商。

## 第三步：按 429 类型执行不同策略
- **分钟速率上限（RPM/TPM）**：立刻降低并发度（如切到串行队列），裁剪多余上下文，严格等待 \`Retry-After\` 指定秒数后再试。
- **日/月免费额度耗尽（RPD/TPD）**：**停止重试**，将该通道标记为冷却直至重置时间点，提示用户或路由到已预设的其他免费/本地模型。
- **上游临时拥堵（Capacity / Overloaded）**：允许 2–3 次带随机抖动的指数退避（Exponential Backoff with Full Jitter），或切到备选模型。
- **余额/预算不足（Insufficient Quota）**：重发永远不会成功，严禁自动切到无上限的付费线路。

## 有限重试与业务幂等设计
\`\`\`js
async function callWithBoundedRetry(fn, maxAttempts = 3) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const res = await fn()
    if (res.ok) return res
    if (res.status !== 429 && res.status < 500) throw new Error('Non-retryable: ' + res.status)
    const retryAfter = Number(res.headers.get('retry-after')) || 0
    if (retryAfter > 60) throw new Error('Quota exhausted; stop retrying')
    const baseMs = retryAfter > 0 ? retryAfter * 1000 : Math.min(1000 * 2 ** attempt, 8000)
    const jitterMs = Math.floor(Math.random() * 400)
    if (attempt < maxAttempts) await new Promise((r) => setTimeout(r, baseMs + jitterMs))
  }
  throw new Error('Retry budget exhausted')
}
\`\`\`
如果请求已经在服务端执行完毕但网络在回传时超时断开，直接重试可能导致重复发消息或重复写库。涉及副作用的 Agent 工具调用必须先实现业务级幂等键（Idempotency Key）。

## 上线前本地演练
用本地 Mock Server 模拟三种异常：短时 429（带 \`Retry-After: 2\`）、日额度耗尽（带 \`Retry-After: 3600\`）、以及 30 秒超时。确认前端给出了清晰提示、重试次数严格受控、用户点取消后能立刻中止后台请求。

## 官方参考
[Groq Rate Limits](https://console.groq.com/docs/rate-limits)、[OpenRouter Limits](https://openrouter.ai/docs/api_reference/limits)。`,
    },
    en: {
      title: 'Handling Free AI API 429 Errors Without Runaway Retries',
      description: 'Separate request rate, token throughput, exhausted daily quotas and upstream congestion; build bounded retries with jitter and hard budget caps.',
      content: `An HTTP 429 status can mean four very different things: a short per-minute spike, an exhausted daily allowance, exceeded concurrent streams, or temporary upstream congestion on an aggregator. Blindly retrying every 429 turns a minor pause into a cascading failure.

## Step 1: Identify Which Limit You Hit
- **RPM / RPD (Requests per Minute / Day)**: Frequent small calls such as webhooks or line-by-line classifiers hit this ceiling first.
- **TPM / TPD (Tokens per Minute / Day)**: Long documents and unpruned chat histories can saturate TPM in two requests.
- **Concurrency Limits**: Many free tiers cap simultaneous in-flight streams to 1–5; firing \`Promise.all\` across 20 chunks triggers immediate rejections.
- **Non-Token Units**: Audio APIs count seconds, Cloudflare counts Neurons, and multimedia tools count credits or job slots.

## Step 2: Log Actionable, Redacted Diagnostics
Capture timestamp, provider, model ID, HTTP status, provider error code, and rate-limit headers (\`retry-after\`, \`x-ratelimit-remaining-*\`). Strip all \`Authorization\` headers, cookies, API keys, and raw user text.

## Step 3: Match the Recovery Strategy to the Error Type
- **Short Rate Window**: Drop concurrency, trim prompt context, and wait for \`Retry-After\`.
- **Daily / Monthly Quota Exhausted**: Stop retrying immediately, put the provider in cooldown until the reset timestamp, and fall back to a pre-approved alternative or local Ollama model.
- **Upstream Congestion**: Apply bounded exponential backoff with jitter (2–3 attempts max).
- **Zero Balance / Hard Budget Cap**: Never retry; alert the operator instead of silently switching to an uncapped paid tier.

## Bounded Retry Pattern (JavaScript)
\`\`\`js
async function callWithBoundedRetry(fn, maxAttempts = 3) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const res = await fn()
    if (res.ok) return res
    if (res.status !== 429 && res.status < 500) throw new Error('Non-retryable: ' + res.status)
    const retryAfter = Number(res.headers.get('retry-after')) || 0
    if (retryAfter > 60) throw new Error('Daily quota exhausted; aborting retries')
    const waitMs = (retryAfter > 0 ? retryAfter * 1000 : Math.min(1000 * 2 ** attempt, 8000)) + Math.floor(Math.random() * 400)
    if (attempt < maxAttempts) await new Promise((r) => setTimeout(r, waitMs))
  }
  throw new Error('Retry budget exhausted')
}
\`\`\`
For agent workflows that send emails or write database records, enforce business-level idempotency keys before retrying timed-out requests.

## References
[Groq Rate Limits](https://console.groq.com/docs/rate-limits), [OpenRouter Limits](https://openrouter.ai/docs/api_reference/limits).`,
    },
  },
  {
    slug: 'free-multimedia-ai-credits',
    date: '2026-11-06',
    category: 'multimedia',
    zh: {
      title: '免费图片、音视频与 3D 怎么选：额度、下载和商用检查表',
      description: '按生图、配音、转录、音乐、视频和 3D 任务挑选免费服务，识别一次性额度、隐藏下载门槛与 API 计费边界。',
      content: `能免费“生成一次”，并不等于能拿到可商用的成品文件。多媒体 AI 服务必须同时核对三个维度：**生成额度、导出/下载权限、以及商用与署名许可**。只看宣传页送了多少积分，往往做到最后一步导出时才发现必须升级订阅。

## 先按最终交付文件选工具
- **图片生成（Image）**：核对分辨率上限、透明背景（PNG）、文字渲染准确度与是否允许原图下载。原型草图与电商主图对高清无水印的要求截然不同。
- **语音合成（TTS）**：检查中文自然度、单次字符上限、音色授权范围以及输出音频格式（MP3/WAV）。注意区分 TTS 字符数与 ASR 转录时长。
- **语音转录（STT）**：分清离线文件上传与实时流式接口，重点检查中英混说准确度、说话人分离（Diarization）与词级时间戳。
- **音乐生成（Audio/Music）**：生成、在线试听、MP3/WAV 下载、分轨（Stems）和商用版权往往被拆成四档权限，免费层可听但不可商用的情况极其普遍。
- **视频生成（Video）**：核对单段秒数、帧率/清晰度、平台水印与排队等待时长；图片积分不一定能直接用于视频模型。
- **3D 资产（3D）**：先明确需要 GLB/OBJ/FBX 哪种格式，是否要求 PBR 贴图与骨骼绑定。很多平台允许网页免费预览，但导出带贴图模型需订阅。

## 用小预算跑通端到端验证
不同平台的 Credits 购买力完全不可横向换算（有的 1 积分出一张图，有的 25 积分出一段 4 秒视频）。开始正式创作前，先做 1 个最小测试任务，记录：单次扣分、失败任务是否退分、重置周期（日/月/一次性），以及最终能否顺利下载到目标格式。

## 下载与上线前的三项合规自检
1. **文件导出门槛**：免费版能否无阻导出所需分辨率、贴图和无水印版本？
2. **版权与商用边界**：是否允许商业用途？是否强制署名（如 CC BY 4.0）？免费生成的作品是否默认公开展示？特别注意：**之后开通付费订阅，通常不会追溯改变此前在免费层生成作品的商用许可**。
3. **输入素材授权**：平台条款只涵盖生成环节，不免除你上传第三方受版权保护图片、商标或他人声音肖像的法律责任。

例如，Meshy 免费层每月提供 100 积分与 10 次未贴图 Meshy 6 Lite 下载且商用需按 CC BY 4.0 署名；Tripo Studio 免费层明确标注仅限非商用；Runway 免费层则是 125 积分一次性额度且带水印。提前查清这些边界，能省下大量返工时间。

## 网页免费与开发者 API 是两套钱包
绝大多数多媒体产品的网页端免费额度不能直接通过 API 消耗。准备做自动化生成管线时，请单独核对开发者平台的 API 单价、异步轮询（Webhook）机制与失败重试扣费规则。

## 官方参考
[Meshy 免费方案](https://help.meshy.ai/en/articles/15696428-what-is-included-on-the-free-plan)、[Tripo Studio 定价](https://www.tripo3d.ai/pricing)、[Runway 积分规则](https://help.runwayml.com/hc/en-us/articles/15124877443219-How-do-credits-work)、[Replicate 免费体验](https://replicate.com/collections/try-for-free)。`,
    },
    en: {
      title: 'Free AI Image, Audio, Video & 3D Credits: Quotas, Exports & Licenses',
      description: 'Evaluate free multimedia AI tools by actual downloadable file formats, watermarks, commercial licenses and API billing boundaries.',
      content: `A free generation is only useful if you can export the file in the format you need under a license that matches your project. Always inspect three separate gates before investing creative time: generation allowance, export/download permissions, and commercial usage rights.

## Match the Tool to Your Final Deliverable
- **Images**: Check resolution ceilings, transparent PNG support, text legibility, and full-size downloads.
- **Text-to-Speech (TTS)**: Verify language quality, character limits per request, voice licensing, and audio export formats (MP3/WAV).
- **Speech-to-Text (STT)**: Separate batch file uploads from live WebSocket streaming, and verify timestamps and speaker diarization on realistic noisy audio.
- **Music**: Generation, streaming playback, audio download, stem separation, and commercial licensing are frequently gated at different tiers.
- **Video**: Confirm clip duration, resolution, watermark placement, queue priority, and whether image credits can be spent on video models.
- **3D Assets**: Check required formats (GLB, OBJ, FBX), PBR textures, and rigging. Browser previews do not guarantee textured exports.

## Validate End-to-End With One Small Asset
Credit numbers cannot be compared across platforms. Run a single minimal test first and verify: exact credits spent, whether failed jobs refund credits, reset cadence (daily, monthly, or one-time), and whether the exported file imports cleanly into your target editor or game engine.

## Three Pre-Delivery Compliance Checks
1. **Export Gate**: Can you download the resolution, textures, and unwatermarked file you need without upgrading?
2. **Commercial Rights & Attribution**: Is commercial use allowed? Is attribution (such as CC BY 4.0) mandatory? Are free creations published publicly? Note that upgrading to a paid plan later often does not retroactively grant commercial rights to earlier free-tier outputs.
3. **Input Rights**: Provider output terms never clear third-party copyrights, trademarks, or cloned voices/likenesses you upload.

For concrete examples, Meshy limits free downloads to 10 untextured Meshy 6 Lite models per month under CC BY 4.0; Tripo Studio marks its free tier non-commercial; Runway's 125 free credits are one-time and watermarked.

## Web Allowances vs. Developer APIs
Consumer web credits rarely transfer to developer API wallets. Before automating generation pipelines, verify API pricing, async job webhooks, and failed-job billing independently.

## References
[Meshy Free Plan](https://help.meshy.ai/en/articles/15696428-what-is-included-on-the-free-plan), [Tripo Pricing](https://www.tripo3d.ai/pricing), [Runway Credits](https://help.runwayml.com/hc/en-us/articles/15124877443219-How-do-credits-work), [Replicate Try-for-Free](https://replicate.com/collections/try-for-free).`,
    },
  },
  {
    slug: 'token-pricing-and-context-math',
    date: '2026-11-26',
    category: 'cost',
    zh: {
      title: 'Token 怎么计费？多轮对话用量与账单复算',
      description: '通过可手算的示例拆分输入、输出和多轮历史用量，用实际请求对照模型计数与价格。',
      content: `## 从你真正发送的请求开始计数

一条请求的输入可能包括系统指令、历史消息、工具定义、检索片段和当前问题。即使网页上只看到一小段输入，API 调用也可能带着完整历史。分词器、消息封装和文件支持随模型而变。用 [AI Token 计算器](/calculator) 粗估公开样本，正式预算以目标模型的计数接口和实际调用的 usage 为准。

## 复算保留全部历史的成本

设首轮输入为 A，后续每轮比前一轮多 G，共发 N 次。整次会话的输入为 N × A + G × N × (N − 1) ÷ 2。以 A = 600、G = 400、N = 4 为例，四轮输入分别是 600、1,000、1,400、1,800，合计 4,800。如果只保留最近一轮历史，让第 2–4 轮都为 1,000，则合计 3,600。在这个示例里输入减少 1,200 Token。摘要本身的调用及其 Token 应单独计入，并用真实任务检查截断后是否丢了重要信息。

## 把接口用量变成预算

假设四轮各输出 400 Token，每次会话共输出 1,600。以示例单价每百万输入 0.25 美元、每百万输出 1 美元，发送 1,000 次这样的会话，费用为 4.8 × 0.25 + 1.6 × 1 = 2.80 美元。把示例单价替换为所用模型的报价，按实际计费方式另计缓存读取或写入、工具费和推理用量。

## 用真实调用校准

1. 用同一个模型跑一小批代表性请求，记录首轮和末轮的 usage 以及错误次数。
2. 改用滑动窗口或更短的工具定义，保留相同输入样本，比较输入用量和任务结果。
3. 分别核对分钟请求量、分钟 Token 和日额度。如果控制台只公布部分指标，就按已知指标判断，剩余预算通过小规模测试估算。

参考资料：[Gemini Token 计数](https://ai.google.dev/gemini-api/docs/tokens)、[OpenAI Prompt Caching](https://platform.openai.com/docs/guides/prompt-caching)。`,
    },
    en: {
      title: 'How AI Token Billing Works: Reproduce a Multi-Turn Cost Estimate',
      description: 'Work through input, output and retained history, then calibrate the estimate with your model’s usage and prices.',
      content: `## Count the request you actually send

Input can include system instructions, retained messages, tool schemas, retrieved passages and the latest question. A short message in a UI can still generate a request with a long history. Tokenization, message formatting and attachment handling vary by model. Use the [AI Token Calculator](/en/calculator) for rough estimates with public samples. Plan your budget with the model’s counting endpoint and actual usage data.

## Reproduce the cost of retaining history

Let the first request contain A input tokens and each successive turn add G. Across N requests, total input is N × A + G × N × (N − 1) ÷ 2. With A = 600, G = 400 and N = 4, the four requests contain 600, 1,000, 1,400 and 1,800 tokens, for 4,800 total. Keeping only the most recent turn of history could cap requests 2–4 at 1,000 each, for 3,600 total. That saves 1,200 input tokens in this example. Include the cost of generating any summary and check that truncation preserves the information needed to finish real tasks.

## Translate usage into a bill

At 400 output tokens per turn, each conversation produces 1,600 output tokens. With illustrative prices of $0.25 per million input tokens and $1 per million output tokens, 1,000 such conversations cost 4.8 × $0.25 + 1.6 × $1 = $2.80. Use your model’s rates and account separately for cache reads or writes, tool fees and reasoning usage where applicable.

## Calibrate with real calls

1. Run a small sample of representative requests with the same model. Record first- and last-turn usage and error counts.
2. Try a sliding window or shorter tool descriptions on the same requests. Compare input tokens and task quality.
3. Compare per-minute requests, per-minute tokens and daily volume with your dashboard. Use a small load test for limits the dashboard omits.

References: [Gemini token counting](https://ai.google.dev/gemini-api/docs/tokens) and [OpenAI prompt caching](https://platform.openai.com/docs/guides/prompt-caching).`,
    },
  },
  {
    slug: 'ollama-local-ai-setup-guide',
    date: '2026-11-12',
    category: 'local',
    zh: {
      title: '零费用本地运行大模型完整指南：Ollama 安装、量化选择与 API 接入',
      description: '从 8GB 笔记本到 64GB 工作站，详解 Ollama 部署、Q4_K_M 与 Q8_0 量化权衡、上下文显存计算以及无缝替换 OpenAI API。',
      content: `当云端免费 API 频频触发 429 限流、或者你需要处理绝对不能出内网的私有代码和财务文档时，**本地运行开源权重模型**是最彻底的零费用方案——无需绑卡、没有每日次数限制、断网也能用。

## 1. 先按内存/显存选对参数量（避免爆内存卡死）
本地推理的头号瓶颈不是 CPU 算力，而是**可用内存/显存带宽与容量**。采用主流 4-bit 量化（\`Q4_K_M\`）时，模型权重体积大致为 **参数量（B）× 0.6 GB**，再叠加操作系统的占用和上下文 KV Cache（长上下文会额外吃掉 1–4 GB）：
- **8 GB 内存/显存**：首选 3B–8B 模型（如 \`qwen2.5-coder:7b\`、\`gemma3:4b\`、\`deepseek-r1:8b\`）。
- **16 GB 内存/显存**：黄金甜点档，可流畅运行 12B–14B（如 \`qwen2.5-coder:14b\`、\`gemma3:12b\`、\`deepseek-r1:14b\`）。
- **24 GB–32 GB**：可驾驭 27B–32B 旗舰级开源模型（\`qwen2.5-coder:32b\`、\`deepseek-r1:32b\`），代码与推理质量逼近商用中型模型。
- **64 GB+ 统一内存（Apple Silicon）**：可跑 70B 级别模型。

可直接打开 [本地免费模型选型器](/local) 按你的硬件一键筛选并复制运行命令。

## 2. 量化等级怎么选：Q4_K_M vs Q6_K vs Q8_0
- **\`Q4_K_M\`（Ollama 默认）**：综合性价比最高，体积比 FP16 缩小近 70%，大多数对话、总结和代码任务几乎感知不到精度损失。
- **\`Q6_K\` / \`Q8_0\`**：体积增加 40%–85%，但在严苛的数学推导、小众编程语言和严格 JSON 格式遵循上更稳；若显存充裕，优先给 7B–14B 升级到 Q8 而不是硬塞一个爆内存换页的 32B Q4 模型。

## 3. 三步启动 OpenAI 兼容本地接口
安装 [Ollama](https://ollama.com/) 后，仅需三条命令即可让所有支持 OpenAI SDK 的工具零成本切到本地：

\`\`\`sh
# 1. 拉取并测试模型
ollama pull qwen2.5-coder:7b

# 2. 确认本地服务已监听 11434 端口（默认提供 /v1 OpenAI 兼容端点）
curl http://localhost:11434/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{"model":"qwen2.5-coder:7b","messages":[{"role":"user","content":"Write a Python function to debounce calls."}]}'
\`\`\`

在 Python / Node.js 的 OpenAI SDK 中，只需把 \`baseURL\` 改为 \`http://localhost:11434/v1\`、\`apiKey\` 填任意占位符（如 \`'ollama'\`）即可完全复用原有业务代码。

## 4. 实战避坑与提速技巧
- **合理设置 \`num_ctx\`**：Ollama 默认上下文常为 2048 或 4096；用于代码库分析时可显式调至 \`16384\` 或 \`32768\`，但调大前务必留意显存增长，一旦溢出到普通内存（Offload），生成速度会骤降 5–10 倍。
- **开启 Flash Attention 与 KV Cache 量化**：在环境变量中配置 \`OLLAMA_FLASH_ATTENTION=1\` 和 \`OLLAMA_KV_CACHE_TYPE=q8_0\`，可在长上下文场景下显著省显存并提速。
- **别把本地接口暴露到公网**：默认绑定 \`127.0.0.1\` 是安全设计；若需局域网访问，务必加反向代理与鉴权，避免被局域网或公网扫描器白嫖算力。`,
    },
    en: {
      title: 'Zero-Cost Local LLMs With Ollama: Sizing, Quantization & OpenAI API Setup',
      description: 'Run open-weight AI models offline from 8GB laptops to 64GB workstations: VRAM sizing, Q4 vs Q8 quantization, and drop-in OpenAI SDK integration.',
      content: `When cloud free tiers hit 429 rate limits or your workload involves private repositories and sensitive customer records, running open-weight models locally gives you **$0 API billing, zero rate limits, and complete data privacy**.

## 1. Size the Model to Your RAM / VRAM First
Local inference speed is primarily limited by memory capacity and memory bandwidth. At standard 4-bit quantization (\`Q4_K_M\`), model weights take roughly **0.6 GB per billion parameters**, plus 1–4 GB of headroom for the operating system and KV cache:
- **8 GB RAM/VRAM**: Stick to 3B–8B models (\`qwen2.5-coder:7b\`, \`gemma3:4b\`, \`deepseek-r1:8b\`).
- **16 GB RAM/VRAM**: The developer sweet spot for 12B–14B models (\`qwen2.5-coder:14b\`, \`gemma3:12b\`).
- **24–32 GB**: Smoothly runs 27B–32B heavyweights (\`qwen2.5-coder:32b\`, \`deepseek-r1:32b\`).
- **64 GB+ Unified Memory**: Capable of running 70B-class models offline.

Use our [Local AI Hardware Picker](/en/local) to filter verified Ollama commands by your exact RAM tier and task.

## 2. Choosing Quantization: Q4_K_M vs. Q8_0
\`Q4_K_M\` (Ollama's default) cuts memory footprint by ~70% relative to FP16 with minimal quality degradation for coding and everyday chat. Upgrading a 7B–14B model to \`Q6_K\` or \`Q8_0\` improves strict JSON adherence and math reliability — and is almost always faster and more usable than cramming a 32B model that spills onto slow CPU swap.

## 3. Drop-In OpenAI-Compatible Local Endpoint
Ollama exposes an OpenAI-compatible endpoint at \`http://localhost:11434/v1\` out of the box:

\`\`\`sh
ollama pull qwen2.5-coder:7b
curl http://localhost:11434/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{"model":"qwen2.5-coder:7b","messages":[{"role":"user","content":"Write a TypeScript debounce helper."}]}'
\`\`\`

Point any OpenAI SDK client to \`baseURL: 'http://localhost:11434/v1'\` with any placeholder key (\`'ollama'\`) to switch between local and cloud providers without rewriting your app.

## 4. Practical Performance & Security Tips
- **Tune \`num_ctx\` carefully**: Raising context length from 4K to 32K increases KV cache memory substantially. If VRAM overflows into system RAM, token generation speed drops dramatically.
- **Enable Flash Attention**: Setting \`OLLAMA_FLASH_ATTENTION=1\` and \`OLLAMA_KV_CACHE_TYPE=q8_0\` reduces long-context memory usage on supported GPUs.
- **Keep localhost private**: Keep Ollama bound to \`127.0.0.1\` unless you place authentication in front of it.`,
    },
  },
  {
    slug: 'multi-provider-fallback-router',
    date: '2026-11-16',
    category: 'architecture',
    zh: {
      title: '免费 API 额度不够用？多平台路由降级与高可用网关设计实战',
      description: '用不到 80 行 TypeScript 构建带健康熔断、按任务分流与本地兜底的多提供方 AI 路由器，告别单平台限流宕机。',
      content: `任何单一免费 AI API 都不提供 SLA：高峰期上游拥堵、日配额提前耗尽或模型临时下线都是常态。与其在业务代码里到处写 \`try/catch\`，不如在应用入口抽象一层轻量的**多提供方路由降级器（Fallback Router）**。

## 核心设计原则（三条红线）
1. **能力对等分组**：把具备相同能力的模型归入同一个逻辑档位（例如 \`fast-json\` 档位放 Groq / Gemini Flash / 本地 Qwen 7B，\`deep-reason\` 档位放高推理模型），避免降级后返回格式不兼容把上游解析器炸掉。
2. **熔断冷却而非盲目轮询**：一旦某提供方返回“日额度耗尽”或连续 3 次 5xx/超时，立刻把它放进内存/KV 冷却表（例如 5 分钟或到 UTC 00:00），后续请求直接跳过它，避免每个用户都白白多等一次超时。
3. **显式成本护栏**：**绝不把无上限的付费通道静默排在免费通道后面**；如果确实需要付费兜底，必须附带每日硬性 Token 预算计数器。

## 最小可运行的多提供方路由器（JavaScript / Workers 适用）

\`\`\`js
const cooldownUntil = new Map()

export async function routeChat(providers, payload) {
  const now = Date.now()
  const errors = []

  for (const p of providers) {
    if ((cooldownUntil.get(p.id) || 0) > now) continue
    try {
      const res = await fetch(p.endpoint, {
        method: 'POST',
        signal: AbortSignal.timeout(p.timeoutMs || 15000),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': \`Bearer \${p.apiKey}\`,
        },
        body: JSON.stringify({ ...payload, model: p.model }),
      })
      if (res.ok) return { provider: p.id, data: await res.json() }

      if (res.status === 429) {
        const retrySec = Number(res.headers.get('retry-after')) || 60
        cooldownUntil.set(p.id, now + Math.min(retrySec, 3600) * 1000)
      } else if (res.status >= 500) {
        cooldownUntil.set(p.id, now + 60_000)
      }
      errors.push(\`\${p.id}:HTTP_\${res.status}\`)
    } catch (err) {
      cooldownUntil.set(p.id, now + 45_000)
      errors.push(\`\${p.id}:\${err.name || 'ERR'}\`)
    }
  }
  throw new Error('All providers unavailable: ' + errors.join(', '))
}
\`\`\`

## 按任务类型分流，进一步把免费额度拉长 3 倍
不要让所有流量都走同一条顺序链：
- **高频轻量任务**（分类、提取关键词、翻译短句）→ 优先走 Cloudflare Workers AI（每日 10,000 Neurons）或 Groq 轻量模型；
- **长上下文总结**（1 万字以上文档）→ 优先走支持大窗口的 Gemini Flash 免费层；
- **开发期与敏感内部脚本** → 优先走本机 Ollama，失败时再按需提示切换云端。

## 可观测性：记录“哪一层接住了流量”
在每次响应的日志中记录实际命中的 \`provider\`、耗时（ms）、输入输出 Token 与是否发生降级。运行一周后，你就能清楚看到瓶颈究竟出在 RPM、TPM 还是单次上下文过长，再针对性优化提示词或扩容对应档位。`,
    },
    en: {
      title: 'Multi-Provider AI Fallback Router: High Availability on Free Tiers',
      description: 'Build a lightweight TypeScript/JS router with cooldown circuit breakers, capability tiers, and local fallbacks so a single 429 never breaks your app.',
      content: `No free AI API comes with a production SLA. Upstream congestion, exhausted daily allowances, and sudden model deprecations happen routinely. Rather than scattering ad-hoc \`try/catch\` blocks across your codebase, centralize calls behind a compact **Multi-Provider Fallback Router**.

## Three Architecture Rules
1. **Group by Equivalent Capability**: Put models with matching JSON/tool-calling reliability in the same tier (for example, a \`fast-json\` tier combining Groq, Gemini Flash, and local Qwen 7B). Never fall back from a strict structured-output model to one that ignores JSON constraints.
2. **Use Cooldown Circuit Breakers**: When a provider reports a 429 or repeated 5xx timeouts, mark it in cooldown (for 60 seconds or until its reset window) so subsequent users do not suffer stacked timeouts.
3. **Hard Budget Guardrails**: Never silently place an uncapped paid provider at the end of a free fallback chain. Gate any paid fallback behind a strict daily token counter.

## Minimal Router Implementation (Node.js / Cloudflare Workers)
\`\`\`js
const cooldownUntil = new Map()

export async function routeChat(providers, payload) {
  const now = Date.now()
  const errors = []

  for (const p of providers) {
    if ((cooldownUntil.get(p.id) || 0) > now) continue
    try {
      const res = await fetch(p.endpoint, {
        method: 'POST',
        signal: AbortSignal.timeout(p.timeoutMs || 15000),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': \`Bearer \${p.apiKey}\`,
        },
        body: JSON.stringify({ ...payload, model: p.model }),
      })
      if (res.ok) return { provider: p.id, data: await res.json() }
      const coolMs = res.status === 429
        ? Math.min((Number(res.headers.get('retry-after')) || 60) * 1000, 3600_000)
        : 60_000
      cooldownUntil.set(p.id, now + coolMs)
      errors.push(\`\${p.id}:HTTP_\${res.status}\`)
    } catch (err) {
      cooldownUntil.set(p.id, now + 45_000)
      errors.push(\`\${p.id}:\${err.name || 'ERR'}\`)
    }
  }
  throw new Error('All providers unavailable: ' + errors.join(', '))
}
\`\`\`

## Task-Based Routing Multiplies Effective Free Capacity
Route short classification calls to high-RPM or edge tiers (Groq, Cloudflare Workers AI), long-context summaries to wide-window tiers (Gemini Flash), and sensitive internal batch jobs to a local [Ollama](/en/local) instance. Log the winning provider ID, latency, and fallback reason on every call so you can spot quota bottlenecks early.`,
    },
  },
  {
    slug: 'ai-api-security-key-management',
    date: '2026-11-20',
    category: 'security',
    zh: {
      title: 'AI API Key 安全与防刷账单指南：服务端代理、限流与熔断',
      description: '防止免费试用变天价账单：API Key 泄露排查、前端零密钥架构、单 IP 速率限制、每日消费熔断与隐私脱敏清单。',
      content: `很多独立开发者上线 AI 小工具的第一周，不是因为流量大爆而宕机，而是因为 API Key 泄露到前端或 GitHub，几分钟内被自动化扫描脚本刷光免费额度——如果账号绑定了信用卡，甚至会在半小时内产生数百美元异常账单。

## 1. 最常见的 4 种密钥泄露途径
1. **前端构建变量误打进浏览器**：在 Vite（\`VITE_*\`）或 Next.js（\`NEXT_PUBLIC_*\`）中给密钥加了公开前缀，导致打包后的 JS 文件直接包含明文 Key。
2. **Git 历史残留**：虽然在最新提交删掉了 \`.env\`，但旧 Commit 里依然躺着真实密钥——公开仓库上的扫描机器人通常在推送后 **30 秒内** 就会抓取完毕。
3. **截图与报错日志回传**：把包含请求头的 cURL 截图发到社区提问，或在后端 500 错误响应里把下游原始请求配置原样吐给了前端。
4. **公用共享 Key**：团队多人共用一把主账号 Admin Key，离职或单端泄露后无法精准吊销。

## 2. 公开 Web 应用的标准安全架构
永远坚持 **Browser → 你的后端代理（Workers / API）→ AI 提供方** 三层结构，并在后端代理层同时落齐四道防线：
- **单 IP / 单会话限流**：例如每分钟最多 10 次请求、每天最多 50 次；
- **输入体大小硬限制**：拒绝超过指定字节（如 8 KB）的请求体，防止攻击者用超长文本一次性打爆你的 TPM 配额；
- **固定允许的模型白名单**：绝不把前端传来的 \`model\` 字段直接透传给上游，否则恶意用户会把它改成最贵的推理模型；
- **每日全局 Token 熔断开关**：每次请求累加 \`usage.total_tokens\` 到轻量存储，达到日预算直接返回 \`503 Service Temporarily Paused\`。

## 3. 平台控制台必开的两项账单保护
即使你目前只用免费层，只要账号绑过卡，务必在控制台立刻做两件事：
1. **设置 Hard Spend Limit（硬性支出上限）**，而不是只开 Email 邮件提醒（邮件提醒往往延迟数小时，且不会自动停服）；
2. **按项目/环境拆分独立 API Key**（本地开发、测试环境、线上生产各用一把，并限制最小权限与到期时间），一旦发现异常可秒级吊销而不影响其他环境。

## 4. 免费层数据隐私自查
在把业务数据送进任何免费 API 或第三方中转站前，先对照以下三不原则：
- **不上传个人身份信息（PII）**：姓名、手机号、身份证号、银行卡号在调用前做占位符脱敏（如 \`[USER_PHONE_1]\`），拿到模型输出后再在本地还原；
- **不上传生产密钥与内部源码**：私有核心算法与配置文件请优先使用本地离线模型（见 [本地开源模型指南](/guides/ollama-local-ai-setup-guide)）；
- **核对保留政策**：仔细查看提供方文档中免费层是否开启 Prompt Logging 或用于模型训练。`,
    },
    en: {
      title: 'AI API Key Security & Anti-Abuse Guide: Proxies, Rate Limits & Spend Caps',
      description: 'Protect free tiers and billed accounts from credential leaks with server-side proxies, model allowlists, per-IP rate limits, and hard spend caps.',
      content: `Automated bots continuously scan public Git repositories and client-side JavaScript bundles for leaked AI API keys. Within minutes of exposure, a free quota is wiped out — and if a credit card is attached for trial verification, an attacker can run up hundreds of dollars in unauthorized completions.

## 1. Four Most Common Credential Leak Paths
1. **Public Frontend Env Prefixes**: Putting a secret in \`VITE_*\` or \`NEXT_PUBLIC_*\` compiles the plaintext key directly into browser bundles.
2. **Git Commit History**: Deleting \`.env\` in a follow-up commit does not erase it from earlier commits; scanners index public pushes within seconds.
3. **Unredacted Logs & Error Responses**: Echoing upstream request headers in HTTP 500 error responses or sharing unredacted curl commands in public issues.
4. **Shared Master Keys**: Reusing one root key across local dev, CI, and production prevents isolated revocation.

## 2. Standard Security Architecture for Public Apps
Always route traffic through **Browser → Your Backend Proxy → AI Provider** and enforce four checks on your server:
- **Per-IP / Per-Session Rate Limits**: Cap burst and daily calls per visitor.
- **Strict Payload Caps**: Reject oversized request bodies (e.g., > 8 KB) before forwarding to prevent TPM exhaustion attacks.
- **Server-Side Model Allowlist**: Never forward a client-supplied \`model\` string verbatim — an attacker can swap a free Flash model for an expensive frontier model.
- **Global Daily Kill Switch**: Track cumulative \`usage.total_tokens\` and gracefully pause public access when the daily cap is reached.

## 3. Mandatory Provider Console Safeguards
On any account with a payment method on file, configure a **hard monthly spend limit** (not just email alerts, which do not stop traffic) and issue separate scoped keys per environment.

## 4. Free-Tier Data Privacy Checklist
Before sending prompts to a free tier or third-party relay, scrub customer PII (replace emails, phone numbers, and IDs with reversible placeholders locally), never upload private credentials, and move confidential codebases to offline [local Ollama models](/en/local).`,
    },
  },
  {
    slug: 'free-ai-for-coding-ides',
    date: '2026-11-23',
    category: 'coding',
    zh: {
      title: 'Cursor / Cline / Roo Code / Continue 接入免费大模型与本地模型配置实战',
      description: '主流 AI 编程插件如何配置 OpenAI 兼容免费 API 与本机 Ollama，拆分补全模型与对话重构模型，大幅降低编码成本。',
      content: `AI 编程是最消耗 Token 的个人开发场景之一：一次仓库级上下文检索动辄带入 8,000–25,000 输入 Token。如果把所有操作都塞给单一付费订阅，额度很快见底。更高效的做法是在 IDE 插件中**把「行内自动补全」与「多文件推理重构」拆开配置**。

## 1. 最佳实践：双模型分层配置
- **行内自动补全（FIM / Autocomplete）**：要求极低延迟（< 300ms）、高频调用、上下文短 → **最适合本机 Ollama 运行 \`qwen2.5-coder:7b\` 或 \`qwen2.5-coder:1.5b\`**，完全免费且零限流。
- **代码问答与小文件重构（Chat / Edit）**：需要较强指令跟随与上下文窗口 → 可接入 **Gemini API 免费层、OpenRouter 免费变体、Groq 或 16GB 本机 \`qwen2.5-coder:14b\`**。
- **跨模块复杂架构与排错**：遇到棘手 Bug 时再按需切换到高推理模型，不浪费日常额度。

## 2. Continue 插件混合配置示例（本地补全 + 云端免费对话）
Continue 支持在同一个配置文件中为补全与对话分别指定不同提供方，且密钥统一从环境变量读取：

\`\`\`yaml
name: FreeTokenBox Hybrid Coding Stack
version: 1.0.0
schema: v1
models:
  - name: Local Qwen Coder 7B (Autocomplete)
    provider: ollama
    model: qwen2.5-coder:7b
    roles:
      - autocomplete
  - name: Cloud Free Chat (OpenAI Compatible)
    provider: openai
    apiBase: https://openrouter.ai/api/v1
    apiKey: \${{ secrets.OPENROUTER_API_KEY }}
    model: 选择官方目录中当前可用的免费模型ID
    roles:
      - chat
      - edit
\`\`\`

## 3. Cline / Roo Code / Aider 省额度关键设置
这类 Agent 型编程工具会自动循环执行“读文件 → 改代码 → 跑测试 → 再读报错”，**如果不加约束，一个循环就能烧掉 10 万+ Token**：
1. **配置 \`.clineignore\` / \`.aiderignore\`**：第一时间排除 \`node_modules/\`、\`dist/\`、\`build/\`、\`package-lock.json\`、大体积 JSON 和二进制资源目录；
2. **开启只读范围控制**：先手动 \`@\` 指定 2–3 个相关文件，而不是让 Agent 满仓库全文搜索；
3. **单任务开新会话**：修完一个独立功能后立刻 \`/new\` 或新开对话，防止旧任务的几万 Token 历史跟着后续每个问题重复计费；
4. **设置自动审批步数上限**：限制连续自动调用不超过 5–8 步，防止卡在编译错误里无限重试打穿 429。

## 4. 隐私与协议提醒
使用任何免费云端 API 写代码前，先确认公司代码合规要求与提供方免费层的数据使用条款；涉及商业闭源代码，请全程使用本机 Ollama 离线模型（参考 [本地模型硬件对照表](/local)）。`,
    },
    en: {
      title: 'Configuring Free Cloud APIs & Local Models in Cursor, Cline, Roo Code & Continue',
      description: 'Split fast local autocomplete from free cloud chat/refactoring in popular AI coding extensions, and prevent agent loops from burning quotas.',
      content: `AI-assisted coding is one of the fastest ways to exhaust API quotas because repository context easily injects 8,000–25,000 input tokens per turn. The cleanest way to stay free or low-cost is a **two-tier hybrid setup** inside your IDE.

## 1. Split Autocomplete From Heavy Refactoring
- **Inline Autocomplete (FIM)**: Needs sub-300ms latency and fires dozens of times per minute with short local context — run **\`qwen2.5-coder:7b\` locally on Ollama** for zero cost and zero rate limits.
- **Chat & Targeted Edits**: Needs larger context windows and stronger instruction following — route to a free cloud tier (Gemini Flash, OpenRouter free variants, Groq) or a 14B–32B local model on 16GB–32GB machines.

## 2. Example Hybrid Config for Continue
\`\`\`yaml
name: FreeTokenBox Hybrid Coding Stack
version: 1.0.0
schema: v1
models:
  - name: Local Qwen Coder 7B (Autocomplete)
    provider: ollama
    model: qwen2.5-coder:7b
    roles:
      - autocomplete
  - name: Cloud Free Chat (OpenAI Compatible)
    provider: openai
    apiBase: https://openrouter.ai/api/v1
    apiKey: \${{ secrets.OPENROUTER_API_KEY }}
    model: paste-active-free-model-id
    roles:
      - chat
      - edit
\`\`\`

## 3. Four Settings That Stop Agent Tools From Draining Quotas
Autonomous extensions like Cline, Roo Code, and Aider loop through file reads, edits, and test runs automatically:
1. **Add ignore files immediately**: Exclude \`node_modules/\`, \`dist/\`, lockfiles, and large generated assets in \`.clineignore\` / \`.aiderignore\`.
2. **Scope context explicitly**: Reference the exact 2–3 relevant files instead of letting the agent scan the entire repository.
3. **Reset threads per task**: Start a fresh session once a bug or feature is complete so stale diffs are not resent on every turn.
4. **Cap auto-approved steps**: Limit unattended retries to 5–8 steps so a stubborn build error does not trigger a 429 storm.

## 4. Code Privacy Reminder
Always verify your employer's policy and the provider's free-tier data-usage terms before sending proprietary code to a cloud API. For confidential repositories, stick to an offline [Ollama model](/en/local).`,
    },
  },
  {
    slug: 'rag-embedding-rerank-free-stack',
    date: '2026-11-26',
    category: 'rag',
    zh: {
      title: '零成本搭建 RAG 知识库：免费 Embedding、向量检索、Rerank 与生成组合方案',
      description: '拆解 RAG 管线的四个模块，对比全云端免费层与本地混合栈的分块大小、Top-K 召回与 Rerank 精排实践。',
      content: `想要让大模型基于你自己的文档、产品手册或私有笔记准确回答问题，RAG（检索增强生成）是比微调更轻量、也更容易零成本落地的方案。一套完整的 RAG 管线可以拆成四个独立组件，每一环都有可靠的免费实现。

## 1. 四层零成本技术栈选型

| 环节 | 推荐免费云端方案 | 推荐零费用本地/边缘方案 | 关键注意点 |
|---|---|---|---|
| **文本向量化（Embedding）** | Cloudflare Workers AI（BGE 系列，消耗 Neurons 极低） | Ollama 本地运行 \`bge-m3\` / \`nomic-embed-text\` | 建库与查询**必须使用同一个向量模型** |
| **向量存储（Vector DB）** | Cloudflare Vectorize / Supabase pgvector 免费层 | SQLite-vec / LanceDB（单文件零运维） | 10 万条以下文档无需重型分布式集群 |
| **重排精排（Rerank）** | Cohere Evaluation API（每月 1,000 次免费调用） | 本地轻量 Cross-Encoder 或 BM25 + 向量混合打分 | Rerank 能把 Top-20 粗排压成高质量 Top-4，直接省 60% 生成输入 Token |
| **最终生成（LLM）** | Gemini API 免费层 / OpenRouter / Groq | Ollama 本地 \`qwen2.5:7b\` 或 \`gemma3:12b\` | 强制要求“仅依据检索片段作答，未命中则明确说明” |

## 2. 决定 RAG 准确率的三个工程参数
很多免费 RAG 原型回答胡说八道，**80% 的原因不在生成模型不够强，而在分块与检索粗糙**：
1. **分块大小（Chunk Size）与重叠（Overlap）**：中文技术文档建议 **400–600 字 / 块**，重叠 **60–100 字**；优先按 Markdown 标题（\`##\` / \`###\`）和段落边界切分，绝不要把代码块或表格从正中间腰斩。
2. **混合检索（Hybrid Search = BM25 + Vector）**：纯向量检索对精确的错误码、函数名、型号（如 \`HTTP 429\`、\`RTX 4060\`）容易漏召回；加上关键词倒排（FTS5 / BM25）用 RRF 融合排序，准确率立竿见影提升。
3. **控制送入 LLM 的最终片段数**：粗排召回 15–20 条，经 Rerank 精选 **Top 3–5 条**（总计约 1,500–2,500 Token）再送给生成模型，既减少幻觉干扰，又避免把免费层 TPM 打爆。

## 3. 上线前必须做的最小离线评估
准备 15–20 个你最关心的真实问题（含 3 个“知识库里根本没有答案”的负样本）：
- **先测召回率（Recall@5）**：正确答案所在的文档块有没有进入 Top-5？如果没进，先调分块与混合检索，不要急着换大模型。
- **再测忠实度（Groundedness）**：针对 3 个负样本，模型是否老老实实回答“资料中未提及”，而不是自行编造。

用 [AI Token 额度估算器](/calculator) 切换到「RAG 知识库」预设，即可提前算出每日问答量对应的免费额度消耗。`,
    },
    en: {
      title: 'Zero-Cost RAG Stack: Combining Free Embeddings, Vector Search, Rerank & LLMs',
      description: 'Design a four-stage Retrieval-Augmented Generation pipeline using free cloud tiers or local models, with chunking, hybrid search, and offline evaluation tips.',
      content: `Retrieval-Augmented Generation (RAG) lets an LLM answer questions accurately over your own documentation and notes without expensive fine-tuning. Breaking RAG into four decoupled stages makes it straightforward to assemble a zero-cost stack.

## 1. Four-Stage Zero-Cost Architecture

| Stage | Free Cloud Option | Local / Edge Zero-Cost Option | Key Constraint |
|---|---|---|---|
| **Embeddings** | Cloudflare Workers AI (BGE models, very low Neuron cost) | Ollama \`nomic-embed-text\` or \`bge-m3\` | Indexing and queries must use the exact same embedding model |
| **Vector Store** | Cloudflare Vectorize or Supabase \`pgvector\` free tier | \`sqlite-vec\` or LanceDB (single-file) | Under 100K chunks, a single-node store is plenty |
| **Reranking** | Cohere Evaluation API (1,000 calls/month free) | Hybrid BM25 + Vector RRF or local cross-encoder | Compressing Top-20 to Top-4 cuts LLM input tokens by 60%+ |
| **Generation** | Gemini API Free Tier, OpenRouter, or Groq | Local Ollama \`qwen2.5:7b\` or \`gemma3:12b\` | Instruct the model to cite chunks and abstain when evidence is missing |

## 2. Three Parameters That Matter More Than Model Size
Most inaccurate RAG prototypes fail at retrieval rather than generation:
1. **Structure-Aware Chunking**: Split along Markdown headings and paragraphs at roughly **350–500 tokens per chunk** with **10%–15% overlap**. Never slice code blocks or tables in half.
2. **Hybrid Search (BM25 + Dense Vectors)**: Pure dense embeddings miss exact error codes, SKU strings, and symbol names. Combine full-text search (SQLite FTS5 / BM25) with vector similarity via Reciprocal Rank Fusion (RRF).
3. **Tight Final Context Budget**: Retrieve 15–20 candidates, rerank down to the best **3–5 chunks (~1,500–2,500 tokens)**, and keep generation prompts lean so you stay comfortably inside free TPM caps.

## 3. Minimal Offline Evaluation Before Launch
Maintain a fixed set of 15–20 realistic questions — including 3 unanswerable questions not present in your corpus. First verify **Recall@5** (did the right chunk get retrieved?), then verify **Groundedness** (does the model refuse cleanly on the 3 unanswerable queries?). Model your expected daily volume with the **RAG Docs** preset in our [AI Token Calculator](/en/calculator).`,
    },
  },
  {
    slug: 'free-ai-api-landscape-2026-migrations',
    date: '2026-12-02',
    zh: {
      title: '2026 免费 AI API 格局变化与迁移指南：GitHub Models 退役与限额收紧后的稳态替代方案',
      description: '复盘 2026 下半年免费 AI API 的四大结构性变化（GitHub Models 退役、Cerebras 试用化、Groq 模型切换、OpenRouter 分层限额），给出零停机迁移对照表与实操清单。',
      content: `2026 年下半年，全球免费 AI API 生态经历了一轮明显的结构洗牌：多个曾经被教程反复引用的“永久免费入口”陆续退役、转为短期试用或收紧每分钟速率。很多旧博客仍在照搬过期端点，导致新项目一上线就撞墙。本文结合官方文档核查结果，梳理当前依然可靠的主力组合与迁移步骤。

## 1. 2026 免费 AI API 四大核心变化复盘

| 平台 | 2026 实际变化 | 当前可用性 | 关键限制与迁移建议 |
|---|---|---|---|
| **GitHub Models** | **2026-07-30 全面退役**（Playground、目录、推理 API 与 BYOK 均已下线） | 已停服 | 切勿再用于新项目；官方迁移方向为 Azure AI Foundry（非免费），免费原型请改用 Google AI Studio / Groq / OpenRouter |
| **Cerebras** | 从长期免费层调整为**验证支付方式后发放 30 天有效的 $5 试用额度** | 仅限短期评估 | 适合做低延迟基准压测，不再适合作为长期 0 成本线上主路由 |
| **Hugging Face Inference** | 免费用户不再享有月度推理额度 | 仅限付费 / 自托管 | 开源权重测试请转向 Groq、OpenRouter \`:free\` 或本地 Ollama |
| **Groq Cloud** | 持续提供免绑卡永久免费层，主力模型迭代为 **GPT-OSS (120B/20B)** 与 **Qwen** 系列 | **稳态可用** | 组织级限流约 **30 RPM / 1,000 RPD / 8,000 TPM / 200,000 TPD**，需控制单次提示词长度 |
| **OpenRouter \`:free\`** | 保留免费模型池但模型列表动态轮换 | **稳态可用** | 未充值账号约 **20 RPM / 50 RPD**；账户充值 ≥ $10 后免费模型日上限提升至 **1,000 RPD** |
| **Google AI Studio (Gemini)** | 保留免绑卡免费层，限额按**项目（Project）**而非单 Key 统计 | **稳态可用** | 免费层聚焦 Flash / Gemma 系列；EEA/UK/瑞士以外地区输入输出可能用于改进产品，涉密数据勿用免费层 |
| **Mistral La Plateforme** | 保留 Experiment 免费体验计划 | **稳态可用** | 需手机号验证，且实验计划数据可能用于训练；速率配额以控制台实时显示为准 |

## 2. 如何判断你的旧项目是否踩了“过期免费层”坑？
在代码仓库全局检索以下特征，10 分钟内即可完成体检：
1. 搜索 \`models.inference.ai.azure.com\` 或 \`models.github.ai\` —— 若仍存在，说明项目仍依赖已于 2026-07-30 退役的 GitHub Models，必须立即替换端点与模型 ID。
2. 检查 Cerebras 与一次性试用账号的到期时间 —— 避免 30 天试用期满后线上接口静默报错 \`402 / 429\`。
3. 核对 Groq 旧模型 ID（如早期 Llama 版本）是否已下架，并切换到控制台当前支持的活跃模型 ID。

## 3. 2026 稳态零成本双栈架构（云端免费 + 本地兜底）
不要把全部希望押在某一家免费 API 上，推荐采用“三层梯度”路由：
- **主路由（高并发/结构化任务）**：Google AI Studio（Gemini Flash 免费层）或 Groq（极速推理，严格控制单次请求 < 4,000 Tokens 以防撞 8,000 TPM 墙）。
- **备路由（多模型比对/容灾）**：OpenRouter \`:free\`（若日常开发超过 50 次/天，一次性充值 $10 即可解锁 1,000 RPD 免费调用池，同时保有余额作为兜底）。
- **隐私与零限流底座**：使用本地 Ollama 运行 2026 新一代 Apache 2.0 开源权重（如 16GB 内存选 \`gemma4:26b-moe\` / \`gpt-oss:20b\`，24GB 显存选 \`qwen3-coder:30b\` / \`devstral:24b\`）。

你可以直接在 [本地离线模型选型器](/local) 按内存/显存一键复制 Ollama 命令，或用 [AI Token 计算器](/calculator) 重新测算迁移后的 TPM / RPD 安全余量。`,
    },
    en: {
      title: '2026 Free AI API Landscape Changes & Migration Guide: After GitHub Models Retirement',
      description: 'Verified breakdown of 2026 free AI API shifts—GitHub Models retirement, Cerebras trial changes, Groq model updates, and OpenRouter tier limits—with a resilient migration blueprint.',
      content: `During 2026, the free AI API ecosystem underwent a structural reset. Several widely blogged "permanent free endpoints" were retired, converted into short evaluation trials, or tightened with stricter token-per-minute ceilings. Relying on outdated tutorials now causes immediate 404 or 429 failures. Here is the verified state of play and a resilient migration checklist.

## 1. Key 2026 Free AI API Shifts at a Glance

| Provider | What Changed in 2026 | Current Viability | Key Constraints & Migration Path |
|---|---|---|---|
| **GitHub Models** | **Fully retired on July 30, 2026** (playground, catalog, inference API & BYOK shut down) | Discontinued | Remove all legacy endpoints immediately. GitHub points to Azure AI Foundry (paid); free prototypes should move to Google AI Studio, Groq, or OpenRouter |
| **Cerebras** | Shifted from recurring free tier to a **$5, 30-day evaluation trial** | Short-term benchmark only | Great for latency evaluation, but no longer suitable as a permanent $0 production backend |
| **Hugging Face Inference** | Free accounts no longer include monthly inference credits | Paid / self-hosted | Move free open-weight calls to Groq, OpenRouter \`:free\`, or local Ollama |
| **Groq Cloud** | Active permanent free tier (no card required); lineup refreshed to **GPT-OSS (120B/20B)** & **Qwen** models | **Production prototype ready** | Organization-wide caps around **30 RPM / 1,000 RPD / 8,000 TPM / 200,000 TPD**—keep prompts concise |
| **OpenRouter \`:free\`** | Active rotating free model pool | **Resilient fallback** | Roughly **20 RPM / 50 RPD** on unfunded accounts; adding ≥ $10 credits raises the free-model cap to **1,000 RPD** |
| **Google AI Studio (Gemini)** | Active no-card free tier; quotas enforced **per project**, not per API key | **Primary free workhorse** | Focused on Flash / Gemma models; outside EEA/UK/Switzerland, free-tier prompts may be used for product improvement |
| **Mistral La Plateforme** | Active free Experiment plan | **Viable secondary** | Requires phone verification; submitted data may be used for training; limits managed dynamically in console |

## 2. Ten-Minute Audit for Legacy Projects
Search your repository and environment files for three common failure modes:
1. Grep for \`models.inference.ai.azure.com\` or \`models.github.ai\`—any match still depends on the retired GitHub Models service and will fail permanently.
2. Track expiration dates on 30-day evaluation trials (such as Cerebras) so a prototype does not silently break next month.
3. Verify model IDs on Groq and OpenRouter against live model lists rather than hardcoding deprecated 2024–2025 slugs.

## 3. A Resilient 2026 Zero-Cost Hybrid Stack
Never depend on a single free endpoint. Structure your gateway in three tiers:
- **Primary Cloud Tier**: Google AI Studio (Gemini Flash) or Groq (keep single prompts well under 4,000 tokens to avoid tripping the 8,000 TPM ceiling).
- **Fallback Cloud Tier**: OpenRouter \`:free\` (funding $10 once unlocks up to 1,000 RPD on free models while giving you a paid safety net when free pools rotate).
- **Private & Unthrottled Local Base**: Run 2026 Apache 2.0 open weights locally via Ollama—for example \`gemma4:26b-moe\` or \`gpt-oss:20b\` on 16GB machines, or \`qwen3-coder:30b\` / \`devstral:24b\` on 24GB GPUs.

Match models to your hardware in the [Local AI Model Picker](/en/local) and verify your daily TPM/RPD headroom in the [AI Token Calculator](/en/calculator).`,
    },
  },
  {
    slug: 'mcp-agent-token-budget-prompt-caching',
    date: '2026-12-02',
    zh: {
      title: 'MCP 与 AI Agent 的 Token 预算控制：治理工具 Schema 膨胀与 Prompt Caching 降本实战',
      description: '为什么接上 4 个 MCP 服务后每轮对话就烧掉上万 Token？拆解 MCP 工具定义膨胀数学、Toolsets 裁剪、多轮上下文压缩与 Prompt Caching 省费架构。',
      content: `2026 年开发者使用 Claude Code、OpenCode、Cursor 或 Cline 时，最容易忽略的隐形账单黑洞不是回答字数，而是 **MCP（Model Context Protocol）工具 Schema 膨胀**。每挂载一个大型 MCP 服务，其几十个工具的 JSON Schema 和参数说明都会被注入**每一轮**请求的 System Context 中。在免费 API（如 Groq 8,000 TPM）下，这甚至会导致第一句话还没发出去就触发限流。

## 1. 算一笔 MCP 工具膨胀账
假设你的编程 Agent 同时启用了 4 个常用 MCP 服务：

| 挂载的 MCP 服务 | 暴露工具数 | 估算 Schema 体积 | 20 轮对话累计重复输入 |
|---|---|---|---|
| GitHub MCP（全量 Toolsets） | 40+ tools | ~9,500 tokens | ~190,000 tokens |
| Playwright MCP | 25+ tools | ~5,000 tokens | ~100,000 tokens |
| Firecrawl / Search MCP | 8–12 tools | ~2,200 tokens | ~44,000 tokens |
| 内部数据库 / 工单 MCP | 15 tools | ~3,300 tokens | ~66,000 tokens |
| **合计（不含代码和聊天记录）** | **~90 tools** | **~20,000 tokens/轮** | **~400,000 tokens** |

仅工具说明书本身，20 轮交互就吃掉了 **40 万 Input Tokens**——这还没算读取的源码文件和工具返回的大段 JSON！

## 2. 五项立竿见影的 Agent Token 治理手段
1. **按项目裁剪 MCP Toolsets**：例如使用官方 GitHub MCP Server 时，务必通过 \`GITHUB_TOOLSETS=repos,issues,pull_requests\` 只开当前任务需要的子集，可立减 60%–75% Schema 体积。
2. **用 CLI 替代高频低复杂度 MCP**：本地 \`git\`、\`gh\`、\`rg\`、\`duckdb\` 等命令行工具不需要向每轮请求注入长篇 JSON Schema，让 Agent 直接通过受控终端执行反而更省 Token、更快。
3. **强制工具输出截断与纯净 Markdown 化**：网页抓取和日志查询返回 50 KB 原始 HTML/JSON 会瞬间污染整个会话历史；优先使用 Firecrawl / MarkItDown 等 Markdown 清洗输出，并在工具端加上 \`max_chars\` 或 \`limit\` 参数。
4. **善用 Prompt Caching（前缀缓存）**：保持 System Prompt 与 MCP 工具列表顺序**完全稳定**（切勿把当前时间戳或随机数放进 System Prompt 头部），这样在支持前缀缓存的 API（如 DeepSeek、Claude、Gemini、OpenAI）上，重复发送的静态前缀可获得 **50%–90%** 的输入费用折扣。
5. **双模型分工（规划 + 执行）**：架构拆解和复杂排错交给高智力云端模型，大文件阅读、重复样板代码和本地测试循环路由到本地 Ollama（如 \`qwen3-coder:30b\`）或免费 Flash API，直接把单次任务成本压低一个数量级。

## 3. 上线前用计算器校核你的 Agent 预算
把你的“基础 System + MCP Schema 长度”填入 [AI Token 与免费额度计算器](/calculator) 的系统提示词栏，再设置实际多轮轮数（如 15–30 轮）和重试倍率（1.3x），即可立刻看出是否会撞上免费层的 TPM / TPD 红线，以及切换本地模型后每月能省下多少美元。`,
    },
    en: {
      title: 'MCP & AI Agent Token Budgeting: Controlling Tool-Schema Bloat & Prompt Caching',
      description: 'Why connecting four MCP servers can silently burn 20,000+ input tokens per turn—plus practical fixes using toolset scoping, CLI delegation, output caps, and prompt caching.',
      content: `When running modern coding agents like OpenCode, Claude Code, Cursor, or Cline in 2026, the biggest hidden token drain is rarely the model’s reply—it is **MCP (Model Context Protocol) tool-schema bloat**. Every connected MCP server injects its tool names, descriptions, and JSON parameter schemas into the system context on **every single turn**. On tight free tiers (such as Groq’s 8,000 TPM cap), connecting too many MCP servers can trigger a 429 before your agent even reads a source file.

## 1. The Real Math of MCP Tool-Schema Bloat
Consider an agent session with four popular MCP servers enabled simultaneously:

| Connected MCP Server | Exposed Tools | Est. Schema Overhead | Repeated Input Over 20 Turns |
|---|---|---|---|
| GitHub MCP (all toolsets enabled) | 40+ tools | ~9,500 tokens | ~190,000 tokens |
| Playwright MCP | 25+ tools | ~5,000 tokens | ~100,000 tokens |
| Firecrawl / Search MCP | 8–12 tools | ~2,200 tokens | ~44,000 tokens |
| Internal DB / Issue MCP | 15 tools | ~3,300 tokens | ~66,000 tokens |
| **Total (before any code or replies)** | **~90 tools** | **~20,000 tokens/turn** | **~400,000 tokens** |

Tool definitions alone consume **400K input tokens** across a single 20-turn debugging loop—before counting source files or raw tool outputs.

## 2. Five Concrete Ways to Cut Agent Token Burn by 60–85%
1. **Scope MCP Toolsets Aggressively**: When running servers like GitHub MCP, set \`GITHUB_TOOLSETS=repos,issues,pull_requests\` instead of loading every administrative endpoint. Keep per-project MCP configs minimal instead of enabling 10 global servers everywhere.
2. **Prefer Local CLIs for Simple Deterministic Tasks**: Local \`git\`, \`gh\`, \`rg\`, and \`duckdb\` commands add zero persistent schema overhead to every prompt and often execute faster than JSON-RPC round trips.
3. **Cap & Sanitize Tool Outputs**: Dumping 50 KB of raw HTML or unpaginated JSON logs into chat history poisons every subsequent turn. Convert web pages to clean Markdown (e.g., via Firecrawl or MarkItDown) and enforce strict \`limit\` / truncation ceilings in custom MCP tools.
4. **Design for Prompt Caching Stability**: Keep your system prompt and MCP tool declaration order **byte-identical** across turns—never inject dynamic timestamps or random request IDs at the start of the system prompt. Stable prefixes unlock **50%–90%** cached-input discounts on providers that support prompt caching.
5. **Split Planning vs. Execution Across Models**: Reserve frontier paid models for architecture planning, and route repetitive refactors, doc lookups, and test loops to free Flash tiers or local Ollama models like \`qwen3-coder:30b\` and \`devstral:24b\`.

## 3. Model Your Agent Loop Before Hitting Rate Limits
Enter your combined System Prompt + MCP Schema token count into the [AI Token Calculator](/en/calculator), set realistic multi-turn depth (15–30 turns) and retry overhead (1.3x), and check whether your workflow fits free TPM/TPD caps—or pair it with offline weights from our [Local AI Model Picker](/en/local).`,
    },
  },
  {
    slug: 'free-ai-api-benchmarks-2027',
    date: '2026-12-17',
    category: 'selection',
    zh: {
      title: '2027 免费 AI API 实测横评：Groq、Google AI Studio、OpenRouter 与 Workers AI 怎么选',
      description: '从免绑卡门槛、每分钟限流（RPM/TPM）、延迟特性、免费层数据留存条款与商用边界五个维度，横向对比 2027 年最稳的 5 个开发者免费 AI API。',
      content: `进入 2027 年，几乎每家大模型平台都挂着“Free Tier”招牌，但真正能放进自动化脚本、个人 Side Project 或团队原型验证的其实屈指可数。本文基于 2026 年 12 月最新公开文档与工程实测维度，把 5 个最常用的开发者免费 API 放在同一张表里对齐。

## 1. 2027 五大开发者免费 AI API 核心参数横评

| 平台 | 计费与重置机制 | 是否需绑卡 | 典型工程强项 | 免费层核心短板与边界 |
|---|---|---|---|---|
| **Google AI Studio (Gemini)** | 按模型分档 RPM / RPD / TPM，每日重置 | 无需绑卡即可开通免费层 | 1M 级超长上下文、原生多模态与结构化 JSON 输出 | 免费层提示词与输出可能被用于产品改进，**严禁传隐私/商业机密** |
| **Groq Cloud** | 按模型分档 RPM / RPD / TPM / TPD，每日重置 | 无需绑卡 | 极低首字延迟（TTFT）与超高输出吞吐，适合实时交互 | 单分钟 TPM 偏紧（常见 6K–15K TPM），长上下文 Agent 极易 429 |
| **OpenRouter (\`:free\` 模型)** | 免费路由按日请求数限额（充值少量余额可抬高日限） | 基础体验无需绑卡 | 一套 OpenAI 兼容代码切换数十款开源模型，最省集成成本 | 高峰期排队波动明显；部分上游免费提供方会记录提示词 |
| **Cloudflare Workers AI** | 每日 10,000 Neurons（UTC 00:00 重置） | 需 Cloudflare 账号，免费层免扣费 | 与 Workers / Pages 边缘函数同机房零冷启动，免管 Key | 偏重中小参数模型（Llama / Qwen / BGE Embedding / Whisper） |
| **Mistral La Plateforme (Experiment)** | 免费实验档，按 RPS / TPM 限流 | 需手机号验证 | 欧洲厂商原生合规叙事、代码与多语种欧洲语言表现稳健 | 实验档默认允许数据用于模型训练，正式业务需切付费档关闭训练 |

## 2. 按真实开发场景直接给选型结论
- **要做长文档解析 / 多模态原型**：优先 **Google AI Studio**，前提是输入数据必须公开或已脱敏。
- **要做极速语音对话 / 实时补全**：优先 **Groq Cloud**，并严格把单次上下文压缩在 4,000 tokens 以内避开 TPM 撞墙。
- **要在一套代码里做多模型兜底与 A/B 测试**：用 **OpenRouter** 作为统一聚合入口，但不要把 \`:free\` 路由当成无 SLA 生产后端。
- **要做边缘轻量分类、向量化（Embedding）或防滥用拦截**：直接在 **Cloudflare Workers AI** 跑，每日 10,000 Neurons 足够支撑中小流量网站。
- **涉及客户合同、简历、欧盟 GDPR/DSGVO 数据或内部代码**：**不要用任何默认保留日志的免费云端层**，直接走 [本地开源模型选型器](/local) 用 Ollama 离线跑，或在调用前用零上传工具彻底抹除 PII。

## 3. 接入前必跑的 3 分钟成本核算
先打开 [AI Token 与免费额度估算器](/calculator)，填入你预期的「单次提示词 + 历史轮数 + 日调用量」，再对照上表的 TPM/RPD 上限检查是否会触发 429。如果日活预估已接近免费层 70% 水位，务必在上线第一天就加上 [多厂商熔断降级路由](/guides/multi-provider-fallback-router)。`,
    },
    en: {
      title: '2027 Free AI API Benchmark: Groq vs. Google AI Studio vs. OpenRouter vs. Workers AI',
      description: 'Compare card-free eligibility, RPM/TPM bottlenecks, latency profiles, free-tier training policies, and commercial boundaries across the top 5 developer free AI APIs for 2027.',
      content: `Heading into 2027, almost every AI provider advertises a "Free Tier", yet only a handful remain reliable enough for real prototypes, indie side projects, and automated developer pipelines. Below is a unified engineering comparison audited in December 2026 across the five most practical developer-facing free APIs.

## 1. Side-by-Side Comparison Matrix (Audited Dec 2026)

| Provider | Quota & Reset Model | Card Required? | Engineering Sweet Spot | Key Free-Tier Trade-Off |
|---|---|---|---|---|
| **Google AI Studio (Gemini)** | Model-specific RPM / RPD / TPM (daily reset) | No card needed for free tier | Large context windows, native multimodal & JSON mode | Free-tier prompts/outputs may be used to improve Google products—**never send private/regulated data** |
| **Groq Cloud** | Per-model RPM / RPD / TPM / TPD (daily reset) | No card needed | Ultra-low TTFT and high tokens/sec for interactive UX | Tight per-minute TPM ceilings (often 6K–15K TPM) cause rapid 429s in multi-turn agents |
| **OpenRouter (\`:free\` routes)** | Daily free request cap (higher cap after small credit top-up) | No card for starter tests | One OpenAI-compatible SDK across dozens of open models | Queue spikes during peak hours; upstream free providers may log prompts |
| **Cloudflare Workers AI** | 10,000 Neurons/day (resets 00:00 UTC) | Cloudflare account (no spend) | Edge-native binding inside Workers with zero key plumbing | Focused on small/medium open weights (Llama, Qwen, BGE embeddings, Whisper) |
| **Mistral Experiment Tier** | Rate-limited free experiment tier | Phone verification | Strong European language quality & clean OpenAI-style API | Experiment tier permits training use by default; switch to paid tier for opt-out |

## 2. Fast Decision Tree by Workload
- **Long-context extraction or multimodal prototypes**: Start with **Google AI Studio** using strictly public or scrubbed inputs.
- **Real-time voice assistants or instant UI autocomplete**: Choose **Groq Cloud** and cap prompt history under 4,000 tokens to avoid TPM throttling.
- **Fast model comparisons & fallback experiments**: Route through **OpenRouter**, while treating \`:free\` endpoints as best-effort rather than SLA-backed infrastructure.
- **Edge classification, embeddings & lightweight moderation**: Run natively inside **Cloudflare Workers AI** under the 10,000 Neurons/day ceiling.
- **Private contracts, resumes, GDPR/DSGVO data, or proprietary code**: Skip cloud free tiers that log prompts—use our [Local AI Hardware Picker](/en/local) with Ollama, or sanitize sensitive fields locally before every API call.

## 3. Stress-Test Your Budget Before Shipping
Plug your expected multi-turn context size and daily request volume into the [AI Token & Free Quota Calculator](/en/calculator), then wire a bounded fallback chain using our [Multi-Provider Fallback Router Guide](/en/guides/multi-provider-fallback-router).`,
    },
  },
  {
    slug: 'prompt-caching-batch-api-cost-2027',
    date: '2026-12-17',
    category: 'cost',
    zh: {
      title: '2027 大模型 API 降本 70% 实战：Prompt Caching、Batch API 与免费层分级路由',
      description: '当免费层额度见顶后如何避免账单暴涨？系统拆解 Prompt Caching 稳定前缀写法、异步 Batch API 半价策略与 TypeScript 三级模型路由代码。',
      content: `很多团队从免费层切到付费 API 的第一个月，账单比预期高出 4–8 倍。核心原因几乎都是同一个：**把所有请求（包括固定系统提示词、离线批处理和简单分类）全打给了最贵的实时旗舰模型**。在 2027 年，用好三板斧就能把真实 API 账单压低 60%–75%。

## 第一板斧：按「字节级稳定前缀」写 Prompt Caching
主流平台（Anthropic、OpenAI、Google Gemini、DeepSeek）都已支持上下文缓存，命中缓存的输入 Token 单价可降 **50%–90%**。但 80% 的开发者其实没触发缓存，因为他们在 System Prompt 开头插了动态变量：
- **错误写法**：把 \`当前时间: 2026-12-17 17:48:02\` 或 \`用户 ID\` 写在 System Prompt 第一行——每一次请求哈希都变，缓存命中率 0%。
- **正确写法**：把不变的「角色规则 + 输出 JSON Schema + 少样本示例 + 参考知识库」全部固定在最前面，把动态时间戳和用户输入严格放到最后一条 \`user\` 消息中。

## 第二板斧：非实时任务全部切 Batch API（直接省 50%）
SEO 文案校验、历史工单打标、每日数据摘要、离线评测集跑分——这些不需要 3 秒内返回结果的任务，全部打包成 JSONL 扔给各家 **Batch API**（24 小时异步返回，标准半价），且**独立于实时 RPM/TPM 配额池**，完全不会挤占线上用户的并发额度。

## 第三板斧：TypeScript 三级模型路由（免费层 → 轻量付费 → 旗舰兜底）

\`\`\`ts
type Tier = 'local-or-free' | 'fast-paid' | 'frontier';

export function pickModelTier(task: {
  isPrivate: boolean;
  needsComplexReasoning: boolean;
  estimatedInputTokens: number;
}): Tier {
  if (task.isPrivate) return 'local-or-free'; // 隐私数据强制走本地 Ollama，绝不出网
  if (!task.needsComplexReasoning && task.estimatedInputTokens < 4000) {
    return 'local-or-free'; // 摘要、分类、格式清洗先走免费层或本地小模型
  }
  if (!task.needsComplexReasoning) return 'fast-paid'; // Flash / Mini 级低价主力
  return 'frontier'; // 仅复杂架构推理与关键代码审查调用旗舰模型
}
\`\`\`

## 上线前核算真实月度成本
建议用 [AI Token 与免费额度估算器](/calculator) 先算出「无缓存基准月耗」，再分别乘以 0.35（缓存命中率 70%+）和 0.5（离线任务切 Batch），就能在上线前拿到精确的 2027 季度 API 预算。`,
    },
    en: {
      title: 'Cutting 2027 AI API Costs by 70%: Prompt Caching, Batch APIs & Tiered Routing',
      description: 'How to graduate from free tiers without surprise bills: byte-stable Prompt Caching prefixes, 50%-off Batch API queues, and a clean TypeScript 3-tier model router.',
      content: `When teams outgrow free tiers and switch to paid inference, the first monthly bill is often 4x–8x higher than modeled. Almost every spike comes from the same anti-pattern: sending static system prompts, offline batch jobs, and trivial classification calls to a real-time frontier model. Combining three architectural habits in 2027 routinely cuts spend by 60%–75%.

## 1. Keep Prompt Prefixes Byte-Identical for Prompt Caching
Anthropic, OpenAI, Google Gemini, and DeepSeek all discount cached input prefixes by **50%–90%**, yet many apps accidentally bust their own cache:
- **Anti-pattern**: Injecting \`Current timestamp: 2026-12-17T17:48Z\` or a random \`request_id\` at the top of the system prompt—cache hit rate drops to 0%.
- **Best practice**: Place static instructions, JSON schemas, few-shot examples, and reference docs first; append volatile timestamps and user inputs only in the final \`user\` turn.

## 2. Move Offline Workloads to Batch APIs (Instant 50% Discount)
Tagging historical tickets, evaluating prompt suites, generating structured metadata, or summarizing nightly logs do not need sub-second latency. Dispatching them via asynchronous **Batch APIs** cuts token price in half and keeps background workloads isolated from your live interactive RPM/TPM limits.

## 3. Enforce a 3-Tier Router in Application Code

\`\`\`ts
type Tier = 'local-or-free' | 'fast-paid' | 'frontier';

export function pickModelTier(task: {
  isPrivate: boolean;
  needsComplexReasoning: boolean;
  estimatedInputTokens: number;
}): Tier {
  if (task.isPrivate) return 'local-or-free'; // Keep private data strictly on local Ollama
  if (!task.needsComplexReasoning && task.estimatedInputTokens < 4000) {
    return 'local-or-free'; // Route classification & formatting to free/local weights
  }
  if (!task.needsComplexReasoning) return 'fast-paid'; // Flash/Mini workhorse tier
  return 'frontier'; // Reserve flagship reasoning strictly for hard tasks
}
\`\`\`

## Model Your 2027 Monthly Run-Rate
Start with your uncached baseline in the [AI Token & Free Quota Calculator](/en/calculator), then separate interactive traffic from async batch queues before committing to a paid commitment.`,
    },
  },
  {
    slug: 'zero-cost-ai-side-project-stack-2027',
    date: '2026-12-17',
    category: 'architecture',
    zh: {
      title: '2027 独立开发者零成本 AI Side Project 技术栈：免费额度、本地模型与隐私红线',
      description: '面向圣诞与 2027 开年启动副业项目的独立开发者：如何用 Cloudflare 免费层 + 浏览器端 ONNX/WebGPU + 分级免费 API 跑出零固定月租的上线产品。',
      content: `每年年底圣诞到元旦，都是全球独立开发者（Indie Hackers）集中启动新项目的黄金窗口。2027 年做 AI 产品最大的变化在于：**你不再需要每月先烧 $100 买服务器和后端 LLM 额度才能验证想法**。把“重推理”和“轻确定性任务”拆开，完全可以做到 **0 固定月租上线**。

## 1. 零月租全栈参考架构（2027 实测可用）

| 架构层 | 零成本主力方案 | 适用上限与注意边界 |
|---|---|---|
| **前端与静态托管** | Cloudflare Pages / Workers Static Assets | 全球 CDN + 无限静态带宽，静态 SEO/GEO 速度极快 |
| **视觉与语音 AI（零 API 账单）** | 浏览器本地 ONNX / WebGPU（抠图、Whisper、Tesseract OCR） | 算力由用户设备承担，**原图/音频零上传**，天然满足欧美 GDPR 卖点 |
| **轻量云端文本推理** | Google AI Studio / Groq / Cloudflare Workers AI 免费层 | 必须加单 IP 速率限制 + \`max_tokens\` 上限 + 429 优雅降级 |
| **开发期本地编码与调试** | Ollama 本地跑 Qwen3-Coder / DeepSeek 蒸馏版 | 在 [本地模型选型器](/local) 按 16GB–64GB 内存匹配，断网零限流 |

## 2. 上线第一天必须加的 4 道防盗刷护栏
1. **绝不在前端暴露 API Key**：任何云端大模型请求必须经由 Serverless 代理（如 Cloudflare Workers）转发。
2. **输入长度与输出硬封顶**：服务端校验输入字符数并强制写死 \`max_tokens\`，防止恶意超长输入一夜打光日配额。
3. **区分“本地能做的事”和“必须调大模型的事”**：JSON 修复、正则 PII 脱敏、PDF 压缩/涂黑、图片压缩、二维码生成这类确定性任务永远放纯前端做，既省 100% Token 成本又零延迟。
4. **首日即补齐 AI 搜索（GEO）入口**：上线同时提供 \`/llms.txt\`、规范 Sitemap 与清晰结构化文档，让 ChatGPT、Perplexity 和 Claude 在回答相关问题时能直接检索并推荐你的站点。

## 3. 从 0 到 1 验证清单
先用 [AI Token 与免费额度估算器](/calculator) 核算前 1,000 名种子用户的日均 Token 消耗，再按 [429 限流与预算护栏指南](/guides/rate-limits-and-budget) 写好服务端熔断，即可安心把项目推向 Product Hunt、Hacker News 与欧美社区。`,
    },
    en: {
      title: 'The Zero-Cost 2027 AI Side-Project Stack: Free APIs, Browser AI & Privacy Guardrails',
      description: 'A practical blueprint for indie developers launching holiday & 2027 side projects with $0 fixed monthly bills using Cloudflare edge hosting, browser ONNX/WebGPU, and guarded free APIs.',
      content: `The late-December holiday break and early January are peak shipping season for indie developers. In 2027, you no longer need a $100/month cloud GPU bill to validate an AI product: splitting deterministic/media workloads into browser-local runtimes while guarding cloud free tiers lets you launch at **$0 fixed monthly cost**.

## 1. Reference $0/Month Architecture for 2027

| Layer | Zero-Cost Stack | Practical Ceiling & Guardrail |
|---|---|---|
| **Static Site & Edge API** | Cloudflare Pages / Workers | Fast global CDN, clean SEO/GEO headers, generous free request quota |
| **Media & Document AI** | Browser-local ONNX / WebGPU (cutouts, Whisper STT, OCR) | Runs on user hardware with **$0 inference bill** and native GDPR zero-upload trust |
| **Cloud Text Inference** | Google AI Studio / Groq / Cloudflare Workers AI free tiers | Always wrap behind server-side per-IP rate limits and strict \`max_tokens\` caps |
| **Local Dev & Prototyping** | Ollama open weights via [Local AI Picker](/en/local) | Zero rate limits offline on 16GB–64GB laptops |

## 2. Four Mandatory Day-One Anti-Abuse Guardrails
1. **Never ship long-lived API keys in browser bundles**: Proxy all cloud LLM calls through a serverless edge function with origin checks and per-IP quotas.
2. **Hard-cap input characters and \`max_tokens\`**: One abusive loop with 32K input tokens can drain a daily free allowance in minutes.
3. **Never pay an LLM for deterministic jobs**: Keep PDF compression/redaction, EXIF cleaning, JSON repair, and PII masking 100% client-side—faster, free, and dramatically more private.
4. **Ship GEO discovery on Day 1**: Publish \`/llms.txt\`, reciprocal \`hreflang\`, and verified documentation so AI search engines (ChatGPT, Perplexity, Claude) can cite your project accurately.

## 3. Pre-Launch Checklist
Model your first 1,000 users inside the [AI Token & Free Quota Calculator](/en/calculator) and review our [429 Rate Limits & Budget Guardrails Guide](/en/guides/rate-limits-and-budget) before posting to Show HN or Product Hunt.`,
    },
  },
  {
    slug: 'de-claude-migration-opencode-api-alternatives-2027',
    date: '2026-12-22',
    category: 'architecture',
    zh: {
      title: '2026 年底「DeClaude」迁移实战：离开 $100–$200 订阅风波，用官方 API + OpenCode + 本地模型稳跑编程 Agent',
      description: '针对 2026 年 12 月 Anthropic 加强第三方 OAuth 客户端（OpenClaw/OpenCode）风控、5 小时限流与研究限制引发的迁移潮，给出 0 封号风险的官方 API 成本核算、多模型路由配置与聊天记录本地备份方法。',
      content: `2026 年 12 月中下旬，海外开发者社区（Reddit r/ClaudeAI 与 Hacker News）爆发了被称为 **“DeClaude”** 的迁移讨论热潮：一边是消费级 Pro/Max/Ultra 订阅接入第三方 OAuth 编程外壳（如 OpenClaw / OpenCode）触发严格风控与封号，另一边是 5 小时滚动限额与 12 月 18 日公布的新一代模型研究类提问限制，让不少重度编程用户决定把主力工作流彻底从单一厂商解耦。

如果你正打算把 **$100–$200/月** 的重度订阅切换成更可控、零封号风险的**官方按量 API + 本地模型组合**，下面是一份经过工程核算的 15 分钟无痛迁移清单。

## 1. 先算清真账：$200/月订阅 vs 官方按量 API（含缓存与峰谷）

很多开发者直觉认为“官方 API 按 Token 付钱肯定比 $100/$200 订阅贵”，但在启用 **Prompt Caching（50%–90% 折扣）+ 任务分级路由** 后，绝大多数个人开发者月账单反而低 60%–85%：

| 工作流层级 | 推荐替代主力（官方 API Key，0 OAuth 封号风险） | 适用场景 | 估算月成本（中等重度） |
|---|---|---|---|
| **架构设计 & 复杂 Debug（20% 轮次）** | OpenAI Codex / Gemini 4 / Claude 官方 Console API | 高难度重构、跨文件排错 | $12 – $35 |
| **日常编码 & 测试循环（60% 轮次）** | DeepSeek V3/R1（缓存 + 夜间半价）、Gemini Flash、Kimi / GLM / MiniMax、OpenRouter | 补丁编写、单测、文档、脚本 | $3 – $15 |
| **私密代码 / 离线无限循环（20% 轮次）** | Ollama 本地开源权重（\`qwen3-coder:30b\` / \`devstral:24b\` / \`gemma4\`） | 涉密仓库、高频 lint/重构 | **$0** |
| **合计** | **多厂商官方 API + 本地混合栈** | **无 5 小时窗口锁死、无 OAuth 封号** | **$15 – $50 / 月** |

直接打开 [大模型 API 充值比价中心](/pricing)，输入你的月均输入/输出百万 Token 与 Prompt Caching 命中率，即可按美元/人民币实时对照 19 条官方渠道的真实月费。

## 2. 零封号红线：彻底放弃消费端 OAuth，改走官方 Key + 429 自动降级

1. **永远只用厂商官方 Console 签发的 API Key**（或在聚合平台如 OpenRouter / 硅基流动直接走标准 \`Authorization: Bearer\`），绝不再用任何消费端网页 Cookie 或 OAuth 逆向代理。
2. **用 LiteLLM / OpenCode 配置 3 级自动切换**：把日常主力指向高性价比官方 API，把免费层（Google AI Studio / OpenRouter \`:free\`）和本地 Ollama 挂在 Fallback 队列，遇到 429 或上游波动自动无缝切走。你可以直接在 [Token 估算与 429 路由生成器](/calculator) 一键导出可直接运行的 LiteLLM YAML 与 TypeScript SDK 代码。
3. **担心第三方中转站“偷换弱模型降智”？** 在把 Key 写入 IDE 之前，先用 [浏览器本地 API 验真与模型指纹检测](/verify) 测一遍真实返回模型 ID、Tool Calling 透传与行为分布（Key 全程留在本地浏览器内存，绝不上传服务端）。

## 3. 退订前的最后一步：100% 本地备份你的历史对话

取消订阅或担心账号风控前，建议先把重要长对话与技术方案导出成干净的离线文档。你可以把 Markdown 对话记录直接贴进零上传工具 [Oktangle ChatGPT/Claude 转 Word (.docx)](https://oktangle.com/zh/chatgpt-to-word) 或本地归档，避免历史知识资产丢失。

最后，按你的 Mac / GPU 显存去 [本地开源模型选型器](/local) 挑一款 16GB–64GB 常驻代码模型，把“被单一厂商限流或封号”的风险永久降到零。`,
    },
    en: {
      title: 'DeClaude Migration Guide (Dec 2026): Replacing $100–$200 Consumer Plans With Official APIs & Local Models',
      description: 'An objective engineering migration guide for developers leaving Claude Max/OAuth third-party harnesses in Dec 2026: real API cost math, zero-ban multi-provider fallback routing, downgrade verification, and local Ollama sizing.',
      content: `In late December 2026, a wave of developers on Reddit (r/ClaudeAI, r/LocalLLaMA) and Hacker News rallied around **“DeClaude”** after three converging friction points: stricter enforcement against third-party OAuth CLI harnesses (like OpenClaw and OpenCode) on $100–$200/month consumer tiers, rolling 5-hour session cap fatigue, and the December 18 announcement restricting certain LLM research topics on upcoming frontier releases.

Whether you are migrating fully or simply removing single-vendor lock-in from your coding stack, here is a clean, **100% ToS-compliant** engineering playbook to move from consumer subscriptions to official APIs + local open weights in 15 minutes.

## 1. Real Cost Math: $200/mo Consumer Tier vs. Official Multi-Provider APIs

Developers often assume pay-as-you-go APIs cost more than a $100–$200/month plan. Once you combine **Prompt Caching (50%–90% cached-input discounts)** with task-based model routing, most solo builders cut monthly spend by **60%–85%** while eliminating OAuth ban risk:

| Workload Tier | Recommended Official API / Local Stack | Ideal Tasks | Est. Monthly Cost |
|---|---|---|---|
| **Architecture & Hard Debugging (20%)** | OpenAI Codex / Google Gemini / Official Anthropic Console API | Multi-file refactors, tricky root-cause bugs | $12 – $35 |
| **Daily Coding & Test Loops (60%)** | DeepSeek V3/R1 (prompt cache + off-peak 50%), Gemini Flash, OpenRouter, Kimi / GLM / MiniMax | Feature patches, unit tests, docs, boilerplate | $3 – $15 |
| **Private Repos & Unlimited Loops (20%)** | Local Ollama open weights (\`qwen3-coder:30b\`, \`devstral:24b\`, \`gemma4\`) | Confidential client code, lint/test loops | **$0** |
| **Combined Hybrid Stack** | **Official API Keys + Local Fallback** | **Zero 5-hour lockouts, zero OAuth suspension risk** | **$15 – $50 / month** |

Run your exact token volume, prompt-cache hit rate, and batch discounts in our live [LLM API Pricing Comparator](/en/pricing) (19 official channels, updated Dec 2026).

## 2. Three Engineering Rules for a Ban-Proof Coding Setup

1. **Use Official API Keys Only**: Never pipe consumer web sessions or OAuth tokens into third-party agent harnesses. Route OpenCode, Cline, Aider, or custom MCP agents strictly through official console API keys or sanctioned OpenAI-compatible aggregators like OpenRouter.
2. **Generate a 3-Tier 429 Fallback Router**: Pair a low-cost primary API with free/backup providers (Google AI Studio, OpenRouter \`:free\`) and a local Ollama endpoint so rate limits never stall your workflow. Generate copy-paste **LiteLLM YAML** or **TypeScript SDK** fallback configs directly in our [AI Token Calculator & 429 Router Generator](/en/calculator).
3. **Verify Suspected Third-Party Relays Locally**: If you test budget API resellers, run them through our 100% browser-local [LLM API Model Fingerprint & Downgrade Inspector](/en/verify) to check model ID mismatches, tool-calling passthrough, and usage inflation—your API key never leaves your browser.

## 3. Back Up Important Chats Locally Before Canceling

Before downgrading or canceling any consumer AI plan, export key technical threads locally. You can convert saved Claude or ChatGPT Markdown threads into clean, shareable Word documents with zero server uploads using [Oktangle Markdown to Word (.docx)](https://oktangle.com/chatgpt-to-word).

Finally, match your 16GB–64GB laptop or workstation GPU in the [Local AI Model Picker](/en/local) so your core coding loop stays unthrottled regardless of cloud policy shifts.`,
    },
  },
  {
    slug: 'skydive-alternatives-free-vision-api-cost-2027',
    date: '2026-12-27',
    category: 'architecture',
    zh: {
      title: 'Freefall / OpenSky / DeskDive / Skyfall 省钱实战（2027）：开源 Skydive 平替的视觉 API 成本核算与免费 Token 路由',
      description: '两周内斩获 63,000+ GitHub Star 的四大开源 OpenAI Skydive 桌面 Agent 横评：拆解连续截图视觉 Token 账单陷阱，给出 Google AI Studio / OpenRouter 免费层 + 低价视觉 API + 本地 Gemma/Ollama 零成本方案。',
      content: `2026 年 12 月下旬，开源桌面接管（Computer-Use / 语音+屏幕操作）生态突然井喷：短短 14 天内，四款定位为 **OpenAI Skydive 开源平替** 的项目在 GitHub 合计突破 **63,000+ Star**——包括 **Freefall（44.6k★）**、**OpenSky（8.9k★）**、**DeskDive（6.5k★）** 与主打本地 macOS 的 **Skyfall（3.1k★）**。

几乎所有开发者在装完这四款工具后，10 分钟内都会撞上同一堵墙：**桌面 Agent 每执行一次点击都要发送高清截图，旗舰视觉模型 API 账单会在几小时内烧掉 $5–$30**。本文直接把视觉 Token 账单算透，并给出一套「免费额度 + 低价多模态 + 本地零成本」的三级路由方案。

## 1. 四款 63k★ 开源 Skydive 平替架构与 API 依赖对比

| 项目（GitHub 热度） | 核心定位与技术栈 | 最低本机开销 | 视觉/推理 API 适配方式 | 适合人群 |
|---|---|---|---|---|
| **Freefall**（44.6k★ · MIT） | 语音 + 屏幕实时交互 Agent（“你说它点”） | 中等（需麦克风 + 屏幕采集） | OpenAI 兼容端点 / Gemini / OpenRouter / 本地 Ollama | 想快速体验语音控屏的全平台开发者 |
| **OpenSky**（8.9k★） | macOS / Windows / Linux 跨平台桌面接管 | 中等 | 多模型 API Key + 视觉模型配置 | 需要在三端统一跑自动化脚本的团队 |
| **DeskDive**（6.5k★ · Rust） | ≤21 MiB 原生 Rust 二进制、\`<6 ms\` 截屏 + 原生 MCP | 极低（内存与 CPU 占用最小） | 任意 OpenAI 兼容 API + MCP Tool 扩展 | 重度效率用户、极简系统与 MCP 工作流 |
| **Skyfall**（3.1k★ · macOS） | Local-first 桌面 Agent（Gemma + Apple Core AI） | 依赖 Apple Silicon 统一内存（建议 16GB+） | 默认 100% 本地推理，零云端 Token 费 | 强隐私场景、MacBook M 系列离线用户 |

想进一步查看 Freefall 与 DeskDive 的工程源码拆解与风险评估，可结合阅读 [VyAgent Freefall 雷达分析](https://vyagent.com/radar/freefall) 与 [VyAgent DeskDive 雷达分析](https://vyagent.com/radar/deskdive)。

## 2. 账单真相：1 小时桌面 Agent 到底消耗多少视觉 Token？

桌面 Agent 与普通文字聊天的最大区别，在于**每一轮交互都要附带高分辨率截图 + 历史动作轨迹**：

- **单帧 1080p 截图**：在主流视觉分块编码（Tile Vision Encoding）下，通常折合 **1,100 – 1,800 input tokens**。
- **典型 1 小时连续操作（约 120 步，含重试与页面校验）**：仅图片输入就达到 **150,000 – 220,000 tokens**；若保留近 5 轮多图历史上下文且未开启 Prompt Caching，单小时输入很容易膨胀到 **600,000 – 900,000 tokens**！
- **费用反差**：
  - 全程硬跑旗舰闭源视觉模型（输入 $2.5–$5 / 1M tokens）：**$2.00 – $4.50 / 小时**，一天重度使用轻松突破 $20。
  - 改用 **720p 缩放 + 仅保留最近 2 帧截图 + 低价/免费视觉路由**：单小时输入压缩至 **80,000 – 140,000 tokens**，成本直接降到 **$0.00（免费层/本地）至 $0.03 / 小时**，降幅超过 **95%**。

## 3. 零账单到低成本：三级视觉 API 路由配置建议

### 第一级（开发与轻量日常 · $0）：无卡免费视觉 API
1. **Google AI Studio（Gemini Flash 免费层）**：原生多模态理解强、延迟低、免绑卡，非常适合作为 Freefall / OpenSky / DeskDive 的默认探索端点（注意 EEA/UK 之外的免费层数据条款，切勿在屏幕上暴露私密财务或客户信息）。查看最新资格细则：[Gemini API 免费层核查](/token/google-ai-studio-free)。
2. **OpenRouter \`:free\` 视觉变体**：标准账号 20 RPM / 50 RPD，累计充值满 $10 后免费池可放宽至 1,000 RPD，适合作为 429 自动切换备线。查看配额核查：[OpenRouter 免费模型限额](/token/openrouter-free-models)。

### 第二级（高频生产任务 · ~$0.02–$0.08/小时）：官方按量低价视觉 + 缓存
- 将「页面元素定位 / 简单点击」路由给高性价比视觉小模型（Gemini Flash 付费层、Qwen-VL、GPT-4o-mini 等），仅在连续 2 步失败或复杂跨应用决策时升级调用旗舰模型。
- 立刻在 [大模型 API 充值比价中心](/pricing) 勾选缓存命中率，实时对比 19 条官方渠道的美元/人民币单价；再通过 [Token 估算与 429 降级路由生成器](/calculator) 一键导出可直接挂载到 Freefall / DeskDive 的多源 Fallback 配置。

### 第三级（强隐私 & 无限循环 · $0）：100% 本地推理
- 如果你在屏幕上打开了网银、企业 ERP、税表或私有代码库，**绝对不要把原始桌面截图发往任何云端免费 API**！
- Apple Silicon（16GB–64GB）用户可直接采用 **Skyfall（Gemma + Apple Core AI）** 或在 Ollama 中拉取本地多模态权重（如 \`gemma3\` / \`qwen2.5vl\`），彻底断网零费用运行。前往 [本地开源模型硬件选型器](/local) 按本机内存一键匹配最优量化版本。
- 如确需将含敏感信息的截图或文档片段交给云端排错，请先在本地用 [Oktangle AI 隐私脱敏工具](https://oktangle.com/zh/tools/ai-redactor) 或 [本地 PDF 物理涂黑工具](https://oktangle.com/zh/redact-pdf-locally) 清理敏感字段（100% 浏览器本地运行，零上传）。

## 4. 立刻省下 80% 视觉 Token 的 4 个工程开关
1. **把截屏分辨率上限锁在 1280×720（而非 4K Retina 原图）**：UI 按钮识别准确率几乎不变，但单帧视觉 Token 立减 50%–65%。
2. **开启滑动窗口历史（只保留最近 1–2 张截图，旧步骤压缩为纯文本坐标摘要）**：直接砍掉多轮上下文的指数级膨胀。
3. **能用 MCP / CLI 解决的步骤绝不走截屏**：优先利用 DeskDive 原生 MCP 能力直接读写文件、调 API 或查数据库，仅在无 API 的 GUI 界面启用视觉循环。
4. **接入第三方 OpenAI 兼容中转前先验真**：使用 [浏览器本地 API 验真与模型指纹检测](/verify) 检查接口是否真正透传图片与 Tool Calling，避免被暗换纯文本模型导致 Agent 反复空转烧费。`,
    },
    en: {
      title: 'Freefall, OpenSky, DeskDive & Skyfall (2027): Vision API Cost Math & Free Token Setup',
      description: 'The 4 open-source OpenAI Skydive alternatives just crossed 63,000+ GitHub stars. Compare screenshot token burn and build a $0–$0.08/hr Vision API + local Ollama/Gemma fallback stack.',
      content: `In late December 2026, open-source computer-use agents erupted across GitHub: in just 14 days, four projects positioning themselves as **open-source alternatives to OpenAI Skydive** crossed **63,000+ combined stars**—led by **Freefall (44.6k★)**, **OpenSky (8.9k★)**, **DeskDive (6.5k★)**, and local-first macOS agent **Skyfall (3.1k★)**.

Almost every builder who installs them hits the same wall within 10 minutes: **continuous desktop screenshots burn vision tokens aggressively**, turning a casual afternoon test into a **$5–$30 API bill** on flagship cloud models. Below is the exact screenshot-token math and a verified 3-tier stack that drops running costs by over 95%.

## 1. Comparing the 4 Breakout Open-Source Skydive Alternatives

| Project (14d GitHub Stars) | Core Architecture | Host Footprint | Vision / LLM Backend | Best Fit |
|---|---|---|---|---|
| **Freefall** (44.6k★ · MIT) | Voice + screen computer-use agent ("talk, it clicks") | Moderate (mic + screen capture) | OpenAI-compatible APIs, Gemini, OpenRouter, Ollama | Fast voice-driven GUI automation experiments |
| **OpenSky** (8.9k★) | Cross-platform agent (macOS, Windows, Linux) | Moderate | Configurable multi-provider Vision APIs | Teams standardizing one GUI agent across 3 OSes |
| **DeskDive** (6.5k★ · Rust) | Native Rust binary (≤21 MiB), \`<6 ms\` capture + native MCP | Ultra-light | OpenAI-compatible endpoints + MCP tools | Power users combining GUI actions with MCP |
| **Skyfall** (3.1k★ · macOS) | Local-first macOS agent (Gemma + Apple Core AI) | Apple Silicon unified RAM (16GB+ rec.) | 100% on-device inference ($0 API cost) | Privacy-first Mac users running offline loops |

For deeper repository architecture trade-offs and security notes, read our companion radar reports on [Freefall at VyAgent](https://vyagent.com/radar/freefall) and [DeskDive at VyAgent](https://vyagent.com/radar/deskdive).

## 2. The Real Cost Math: What 1 Hour of GUI Screenshots Actually Burns

Unlike text-only coding agents, screen agents attach full visual frames on nearly every turn:

- **One 1080p tiled screenshot**: Typically consumes **1,100 – 1,800 input tokens** depending on vision encoder tiling.
- **1 hour of active desktop loops (~120 actions including retries)**: Raw image inputs alone consume **150,000 – 220,000 tokens**. If your agent keeps the last 5 screenshots unpruned in message history without prompt caching, hourly input volume spikes to **600,000 – 900,000 tokens**.
- **Hourly bill comparison**:
  - Flagship frontier vision API ($2.50–$5.00 / 1M input tokens): **$2.00 – $4.50 / hour** ($15–$30/day for heavy runs).
  - **720p downscaling + 2-frame history cap + tiered free/low-cost vision routing**: Cuts input volume to **80,000 – 140,000 tokens/hr** and cost to **$0.00 (free tier / local) – $0.03 / hour**—a **95%+ reduction**.

## 3. The 3-Tier Free & Low-Cost Vision Stack

### Tier 1 ($0 / Dev & Light Daily Loops): No-Card Free Vision APIs
1. **Google AI Studio (Gemini Flash Free Tier)**: Strong native multimodal grounding, fast latency, and no credit card required—ideal for prototyping Freefall, OpenSky, or DeskDive on non-sensitive screens. Verify current model eligibility and data terms on our [Gemini API Free Tier review](/en/token/google-ai-studio-free).
2. **OpenRouter \`:free\` Vision Endpoints**: Standard accounts include 20 RPM / 50 RPD (or up to 1,000 RPD once an account holds $10+ lifetime credits), making it an easy automated fallback leg. Check exact caps on [OpenRouter Free Models](/en/token/openrouter-free-models).

### Tier 2 ($0.02–$0.08/hr / High-Volume Automation): Low-Cost Paid Vision + Escalation
- Route routine button clicks and form fills to fast, low-cost vision models (Gemini Flash paid tier, Qwen-VL, GPT-4o-mini) and escalate to a flagship reasoning model only after 2 failed UI steps.
- Model your exact monthly cost with prompt caching inside the [LLM API Pricing & Top-Up Comparison](/en/pricing) and export a ready-to-run 429 fallback chain from the [Token Calculator & Fallback Router Generator](/en/calculator).

### Tier 3 ($0 Forever / Sensitive Screens): 100% Local Inference
- **Never stream screenshots containing banking portals, tax returns, customer CRMs, or production secrets to free cloud APIs.**
- On Apple Silicon (16GB–64GB), run **Skyfall** (Gemma + Apple Core AI) or pair Freefall/DeskDive with local Ollama vision weights (\`gemma3\` / \`qwen2.5vl\`). Size your exact RAM/VRAM fit with the [Local AI Model Picker](/en/local).
- Whenever you do need to share logs or document excerpts with cloud models for debugging, scrub personal identifiers 100% in browser RAM first using [Oktangle AI PII Redactor](https://oktangle.com/tools/ai-redactor) or [Oktangle Local PDF Redactor](https://oktangle.com/redact-pdf-locally).

## 4. Four Engineering Switches That Cut Vision Bills by 80% Immediately
1. **Cap capture resolution at 1280×720 instead of 4K Retina**: Preserves button/text accuracy while slashing tiled vision tokens by 50%–65% per step.
2. **Prune image history to the latest 1–2 frames**: Keep older steps as compact text coordinate summaries instead of re-sending 6 historical PNGs every turn.
3. **Prefer MCP/CLI tools over pixels whenever possible**: Use DeskDive's native MCP support for file I/O, shell commands, and API lookups; reserve vision loops strictly for legacy GUI apps.
4. **Verify third-party OpenAI-compatible endpoints before wiring keys**: Test real model IDs and tool-calling passthrough inside our zero-upload [Browser-Local API Verifier](/en/verify) so misconfigured relays don't cause silent retry loops.`,
    },
  },
]
