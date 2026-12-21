// 大模型 API 充值比价中心（/pricing 与 /en/pricing + /pricing.json + /pricing.md）
// 100% 浏览器本地实时换算：按月输入/输出用量、缓存命中率、Batch 五折与 DeepSeek 峰谷半价横向对比官方与正规聚合渠道。

import { html, raw } from 'hono/html'
import { layout } from './templates.js'
import { siteUrl } from './content.js'
import { lp } from './i18n.js'

export const PRICING_UPDATED = '2026-12-21'
export const DEFAULT_FX_CNY = 7.25

// 所有单价统一以 USD / 1M tokens 为基准（国内平台按公开人民币定价与参考汇率换算标注）
export const PRICING_MODELS = [
  {
    id: 'deepseek-v4-1-flash',
    model: 'DeepSeek-V4.1-Flash',
    provider: 'DeepSeek 官方',
    providerEn: 'DeepSeek Official',
    tier: 'economy',
    context: '1M',
    inputUsd: 0.30,
    cachedUsd: 0.006,
    outputUsd: 1.20,
    offPeakFactor: 0.5,
    batchFactor: null,
    cnyNative: { input: 2.0, cached: 0.04, output: 8.0, offPeak: true },
    payment: 'cn',
    paymentZh: '支付宝 / 微信 / 银联 / 国际卡',
    paymentEn: 'Alipay / WeChat / Card',
    minTopupZh: '¥10 起充（支持开票）',
    minTopupEn: '$2 / ¥10 min',
    hasFree: true,
    freeNoteZh: '新户注册体验额 + 夜间/周末低谷 5 折',
    freeNoteEn: 'New-user trial + 50% off-peak discount',
    url: 'https://api-docs.deepseek.com/quick_start/pricing',
    tokenSlug: null,
  },
  {
    id: 'deepseek-v4-pro',
    model: 'DeepSeek-V4-Pro',
    provider: 'DeepSeek 官方',
    providerEn: 'DeepSeek Official',
    tier: 'flagship',
    context: '1M',
    inputUsd: 1.32,
    cachedUsd: 0.044,
    outputUsd: 3.96,
    offPeakFactor: 0.5,
    batchFactor: null,
    cnyNative: { input: 9.0, cached: 0.30, output: 27.0, offPeak: true },
    payment: 'cn',
    paymentZh: '支付宝 / 微信 / 银联 / 国际卡',
    paymentEn: 'Alipay / WeChat / Card',
    minTopupZh: '¥10 起充（支持开票）',
    minTopupEn: '$2 / ¥10 min',
    hasFree: true,
    freeNoteZh: '低谷半价 + 缓存命中低至 ¥0.15/M',
    freeNoteEn: '50% off-peak + ultra-low cache hit rate',
    url: 'https://api-docs.deepseek.com/quick_start/pricing',
    tokenSlug: null,
  },
  {
    id: 'qwen4-35b-a3b',
    model: 'Qwen4-35B-A3B',
    provider: '阿里云百炼',
    providerEn: 'Alibaba Model Studio',
    tier: 'economy',
    context: '256K',
    inputUsd: 0.06,
    cachedUsd: 0.012,
    outputUsd: 0.36,
    offPeakFactor: 1,
    batchFactor: 0.5,
    payment: 'cn',
    paymentZh: '支付宝 / 对公 / 阿里云账单',
    paymentEn: 'Alipay / Cloud Billing / Card',
    minTopupZh: '按量后付费 / 资源包',
    minTopupEn: 'Pay-as-you-go / Packs',
    hasFree: true,
    freeNoteZh: '实名新人单模型 100 万 Token（90 天）',
    freeNoteEn: '1M free tokens/model for new accounts (90d)',
    url: 'https://help.aliyun.com/zh/model-studio/getting-started/models',
    tokenSlug: null,
  },
  {
    id: 'qwen3-8-flash',
    model: 'Qwen3.8 Flash',
    provider: '阿里云百炼',
    providerEn: 'Alibaba Model Studio',
    tier: 'economy',
    context: '1M',
    inputUsd: 0.15,
    cachedUsd: 0.03,
    outputUsd: 0.47,
    offPeakFactor: 1,
    batchFactor: 0.5,
    payment: 'cn',
    paymentZh: '支付宝 / 对公 / 阿里云账单',
    paymentEn: 'Alipay / Cloud Billing / Card',
    minTopupZh: '按量后付费 / 资源包',
    minTopupEn: 'Pay-as-you-go / Packs',
    hasFree: true,
    freeNoteZh: '新人免费包 + Batch 异步 5 折',
    freeNoteEn: 'New-user free pack + 50% Batch discount',
    url: 'https://help.aliyun.com/zh/model-studio/getting-started/models',
    tokenSlug: null,
  },
  {
    id: 'qwen4-max',
    model: 'Qwen4-Max',
    provider: '阿里云百炼',
    providerEn: 'Alibaba Model Studio',
    tier: 'flagship',
    context: '256K',
    inputUsd: 1.50,
    cachedUsd: 0.30,
    outputUsd: 4.50,
    offPeakFactor: 1,
    batchFactor: 0.5,
    payment: 'cn',
    paymentZh: '支付宝 / 对公 / 阿里云账单',
    paymentEn: 'Alipay / Cloud Billing / Card',
    minTopupZh: '按量后付费 / 资源包（支持开票）',
    minTopupEn: 'Pay-as-you-go / Packs',
    hasFree: true,
    freeNoteZh: '新人单模型 100 万免费额（建议开用完即停）',
    freeNoteEn: '1M new-user quota (enable auto-stop cap)',
    url: 'https://help.aliyun.com/zh/model-studio/getting-started/models',
    tokenSlug: null,
  },
  {
    id: 'glm-5-3-flash',
    model: 'GLM-5.3-Flash',
    provider: '智谱开放平台',
    providerEn: 'Zhipu AI (Z.ai)',
    tier: 'economy',
    context: '128K',
    inputUsd: 0.15,
    cachedUsd: 0.03,
    outputUsd: 0.50,
    offPeakFactor: 1,
    batchFactor: 0.5,
    payment: 'cn',
    paymentZh: '支付宝 / 微信 / 对公',
    paymentEn: 'Alipay / WeChat / Card',
    minTopupZh: '按量充值 / 资源包 / Coding Plan',
    minTopupEn: 'Prepaid / Packs / Coding Plan',
    hasFree: true,
    freeNoteZh: '轻量 Flash 含常驻免费/极低价档 + Batch 5 折',
    freeNoteEn: 'Free lightweight tier + 50% Batch API',
    url: 'https://open.bigmodel.cn/pricing',
    tokenSlug: null,
  },
  {
    id: 'glm-5-4',
    model: 'GLM-5.4 Flagship',
    provider: '智谱开放平台',
    providerEn: 'Zhipu AI (Z.ai)',
    tier: 'balanced',
    context: '128K',
    inputUsd: 1.40,
    cachedUsd: 0.26,
    outputUsd: 4.40,
    offPeakFactor: 1,
    batchFactor: 0.5,
    payment: 'cn',
    paymentZh: '支付宝 / 微信 / 对公',
    paymentEn: 'Alipay / WeChat / Card',
    minTopupZh: '按量充值 / 资源包（支持开票）',
    minTopupEn: 'Prepaid credits / Packs',
    hasFree: true,
    freeNoteZh: '新户注册赠体验金；注意 Coding Plan 禁用于后端 API',
    freeNoteEn: 'Signup bonus; Coding Plan is IDE-only',
    url: 'https://open.bigmodel.cn/pricing',
    tokenSlug: null,
  },
  {
    id: 'doubao-pro-ark',
    model: 'Doubao-Pro (火山方舟)',
    provider: '火山引擎',
    providerEn: 'ByteDance Volcano Ark',
    tier: 'economy',
    context: '256K',
    inputUsd: 0.11,
    cachedUsd: 0.022,
    outputUsd: 0.28,
    offPeakFactor: 1,
    batchFactor: 0.5,
    payment: 'cn',
    paymentZh: '支付宝 / 微信 / 对公账单',
    paymentEn: 'Alipay / WeChat / Enterprise',
    minTopupZh: '按量后付费 / 安心体验模式',
    minTopupEn: 'Pay-as-you-go / Trial mode',
    hasFree: true,
    freeNoteZh: '实名每模型 50 万+ 免费体验 Token',
    freeNoteEn: '500K+ free trial tokens per model',
    url: 'https://www.volcengine.com/docs/82379/1099320',
    tokenSlug: null,
  },
  {
    id: 'gpt-6-luna',
    model: 'GPT-6 Luna',
    provider: 'OpenAI',
    providerEn: 'OpenAI',
    tier: 'economy',
    context: '256K',
    inputUsd: 0.10,
    cachedUsd: 0.01,
    outputUsd: 0.50,
    offPeakFactor: 1,
    batchFactor: 0.5,
    payment: 'intl',
    paymentZh: '海外信用卡 / 借记卡',
    paymentEn: 'International Card',
    minTopupZh: '$5 预充起（不支持支付宝）',
    minTopupEn: '$5 min prepaid credits',
    hasFree: false,
    freeNoteZh: '无常驻免费 API；Prompt Caching 省 90%',
    freeNoteEn: 'No permanent free API; 90% cache discount',
    url: 'https://openai.com/api/pricing/',
    tokenSlug: null,
  },
  {
    id: 'gpt-6-2-sol',
    model: 'GPT-6.2 Sol',
    provider: 'OpenAI',
    providerEn: 'OpenAI',
    tier: 'balanced',
    context: '400K',
    inputUsd: 2.00,
    cachedUsd: 0.10,
    outputUsd: 10.00,
    offPeakFactor: 1,
    batchFactor: 0.5,
    payment: 'intl',
    paymentZh: '海外信用卡 / 借记卡',
    paymentEn: 'International Card',
    minTopupZh: '$5 预充起',
    minTopupEn: '$5 min prepaid credits',
    hasFree: false,
    freeNoteZh: '缓存输入 95% 折扣 + Batch 5 折',
    freeNoteEn: '95% cached input discount + 50% Batch',
    url: 'https://openai.com/api/pricing/',
    tokenSlug: null,
  },
  {
    id: 'gpt-6-3-astra',
    model: 'GPT-6.3 Astra',
    provider: 'OpenAI',
    providerEn: 'OpenAI',
    tier: 'flagship',
    context: '400K',
    inputUsd: 8.00,
    cachedUsd: 0.40,
    outputUsd: 40.00,
    offPeakFactor: 1,
    batchFactor: 0.5,
    payment: 'intl',
    paymentZh: '海外信用卡 / 借记卡',
    paymentEn: 'International Card',
    minTopupZh: '$5 预充起',
    minTopupEn: '$5 min prepaid credits',
    hasFree: false,
    freeNoteZh: '重度推理旗舰；强烈建议开启缓存与 Batch',
    freeNoteEn: 'Heavy reasoning flagship; use caching & Batch',
    url: 'https://openai.com/api/pricing/',
    tokenSlug: null,
  },
  {
    id: 'claude-haiku-5-5',
    model: 'Claude Haiku 5.5',
    provider: 'Anthropic',
    providerEn: 'Anthropic',
    tier: 'economy',
    context: '200K',
    inputUsd: 0.10,
    cachedUsd: 0.01,
    outputUsd: 0.50,
    offPeakFactor: 1,
    batchFactor: 0.5,
    payment: 'intl',
    paymentZh: '海外信用卡（风控较严）',
    paymentEn: 'International Card',
    minTopupZh: '$5 预充起',
    minTopupEn: '$5 min prepaid credits',
    hasFree: false,
    freeNoteZh: '高吞吐轻量模型；缓存读 90% 折扣',
    freeNoteEn: 'Fast lightweight tier; 90% cache read discount',
    url: 'https://www.anthropic.com/pricing',
    tokenSlug: null,
  },
  {
    id: 'claude-sonnet-5-5',
    model: 'Claude Sonnet 5.5',
    provider: 'Anthropic',
    providerEn: 'Anthropic',
    tier: 'balanced',
    context: '200K',
    inputUsd: 2.00,
    cachedUsd: 0.10,
    outputUsd: 10.00,
    offPeakFactor: 1,
    batchFactor: 0.5,
    payment: 'intl',
    paymentZh: '海外信用卡（也可经 OpenRouter / AWS Bedrock）',
    paymentEn: 'Card / AWS Bedrock / OpenRouter',
    minTopupZh: '$5 预充起',
    minTopupEn: '$5 min prepaid credits',
    hasFree: false,
    freeNoteZh: '代码与 Agent 主力；5:1 输出输入比，缓存命中极省',
    freeNoteEn: 'Coding & agent staple; strong cache savings',
    url: 'https://www.anthropic.com/pricing',
    tokenSlug: null,
  },
  {
    id: 'claude-opus-5-5',
    model: 'Claude Opus 5.5',
    provider: 'Anthropic',
    providerEn: 'Anthropic',
    tier: 'flagship',
    context: '200K',
    inputUsd: 4.00,
    cachedUsd: 0.20,
    outputUsd: 20.00,
    offPeakFactor: 1,
    batchFactor: 0.5,
    payment: 'intl',
    paymentZh: '海外信用卡 / Bedrock / Vertex',
    paymentEn: 'Card / Bedrock / Vertex',
    minTopupZh: '$5 预充起',
    minTopupEn: '$5 min prepaid credits',
    hasFree: false,
    freeNoteZh: '旗舰架构与复杂代码推理；支持 Batch 5 折',
    freeNoteEn: 'Flagship architecture & reasoning; 50% Batch',
    url: 'https://www.anthropic.com/pricing',
    tokenSlug: null,
  },
  {
    id: 'gemini-3-5-flash-lite',
    model: 'Gemini 3.5 Flash-Lite',
    provider: 'Google AI Studio',
    providerEn: 'Google AI Studio',
    tier: 'economy',
    context: '1M',
    inputUsd: 0.30,
    cachedUsd: 0.03,
    outputUsd: 2.50,
    offPeakFactor: 1,
    batchFactor: 0.5,
    payment: 'intl',
    paymentZh: '免费层免卡 / 付费层需海外卡',
    paymentEn: 'No-card Free Tier / Card for Paid',
    minTopupZh: '无最低充值（按月账单）',
    minTopupEn: 'No min top-up (GCP billing)',
    hasFree: true,
    freeNoteZh: '含无卡免费层（输出含思考 Token）',
    freeNoteEn: 'Card-free tier included (thinking tokens billed in output)',
    url: 'https://ai.google.dev/gemini-api/docs/pricing',
    tokenSlug: 'google-ai-studio-free',
  },
  {
    id: 'gemini-3-8-flash',
    model: 'Gemini 3.8 Flash',
    provider: 'Google AI Studio',
    providerEn: 'Google AI Studio',
    tier: 'balanced',
    context: '1M',
    inputUsd: 1.50,
    cachedUsd: 0.15,
    outputUsd: 7.50,
    offPeakFactor: 1,
    batchFactor: 0.5,
    payment: 'intl',
    paymentZh: '免费层免卡 / 付费层需海外卡',
    paymentEn: 'No-card Free Tier / Card for Paid',
    minTopupZh: '按月后付费（无预充门槛）',
    minTopupEn: 'Monthly postpaid via GCP',
    hasFree: true,
    freeNoteZh: '含限流免费层；支持百万上下文与多模态',
    freeNoteEn: 'Rate-limited free tier; 1M multimodal context',
    url: 'https://ai.google.dev/gemini-api/docs/pricing',
    tokenSlug: 'google-ai-studio-free',
  },
  {
    id: 'gemini-4-carbon',
    model: 'Gemini 4 Carbon',
    provider: 'Google AI Studio',
    providerEn: 'Google AI Studio',
    tier: 'flagship',
    context: '1M',
    inputUsd: 4.00,
    cachedUsd: 0.20,
    outputUsd: 20.00,
    offPeakFactor: 1,
    batchFactor: 0.5,
    payment: 'intl',
    paymentZh: '海外信用卡 / GCP 账单',
    paymentEn: 'International Card / GCP Billing',
    minTopupZh: '按月后付费',
    minTopupEn: 'Monthly postpaid via GCP',
    hasFree: false,
    freeNoteZh: '顶级深度推理旗舰；付费层专属',
    freeNoteEn: 'Top reasoning flagship; paid tier only',
    url: 'https://ai.google.dev/gemini-api/docs/pricing',
    tokenSlug: 'google-ai-studio-free',
  },
  {
    id: 'openrouter-passthrough',
    model: 'OpenRouter（多模型透传 + :free 升级）',
    provider: 'OpenRouter',
    providerEn: 'OpenRouter',
    tier: 'aggregator',
    context: '700+ 模型',
    inputUsd: 0.30,
    cachedUsd: 0.03,
    outputUsd: 1.20,
    offPeakFactor: 1,
    batchFactor: null,
    payment: 'intl',
    paymentZh: '海外卡 / 支付宝（经第三方）/ USDC',
    paymentEn: 'Card / Crypto (USDC)',
    minTopupZh: '充值 $10 解锁 :free 1,000 次/天',
    minTopupEn: '$10 lifetime top-up unlocks 1,000 :free RPD',
    hasFree: true,
    freeNoteZh: '按上游官方原价透传（充值约 5% 手续费）；示例按轻量主力折算',
    freeNoteEn: 'Pass-through official rates (~5% credit fee); sample shown at mid-light tier',
    url: 'https://openrouter.ai/models',
    tokenSlug: 'openrouter-free-models',
  },
  {
    id: 'siliconflow-aggregator',
    model: '硅基流动 SiliconFlow（开源聚合）',
    provider: '硅基流动',
    providerEn: 'SiliconFlow',
    tier: 'aggregator',
    context: '128K–256K',
    inputUsd: 0.14,
    cachedUsd: 0.028,
    outputUsd: 0.56,
    offPeakFactor: 1,
    batchFactor: null,
    payment: 'cn',
    paymentZh: '支付宝 / 微信 / 企业对公',
    paymentEn: 'Alipay / WeChat / Invoice',
    minTopupZh: '¥10 起充（支持开票）',
    minTopupEn: '¥10 min prepaid',
    hasFree: true,
    freeNoteZh: '新户赠额 + 多款轻量开源模型常驻免费',
    freeNoteEn: 'Signup bonus + free lightweight open models',
    url: 'https://siliconflow.cn/pricing',
    tokenSlug: null,
  },
]

// 官方 AI 会员订阅全球各区参考价（官网直购 vs App Store 官方低价区，100% 基于官方公开价目，非灰产代充）
export const SUBSCRIPTION_PLANS = [
  {
    id: 'chatgpt-plus',
    product: 'chatgpt',
    name: 'ChatGPT Plus',
    provider: 'OpenAI',
    usUsd: 20,
    regions: [
      { code: 'IN', zh: '印度 (Web/App Store)', en: 'India (Web/App Store)', local: '₹1,999/月', usdEst: 23.5, noteZh: '支持印度 UPI/卡', noteEn: 'UPI / local card' },
      { code: 'TR', zh: '土耳其 App Store', en: 'Turkey App Store', local: '₺499.99/月', usdEst: 14.3, noteZh: '需土区 Apple ID + 礼品卡', noteEn: 'TR Apple ID + Gift Card' },
      { code: 'NG', zh: '尼日利亚 App Store', en: 'Nigeria App Store', local: '₦9,900/月', usdEst: 6.4, noteZh: '汇率波动大，易触发风控', noteEn: 'FX volatile; strict risk checks' },
      { code: 'JP', zh: '日本 App Store', en: 'Japan App Store', local: '¥3,000/月', usdEst: 19.6, noteZh: '稳定，支持日区礼品卡', noteEn: 'Stable; JP Gift Card' },
      { code: 'US', zh: '美国官网 / App Store', en: 'US Web / App Store', local: '$20.00/月', usdEst: 20.0, noteZh: '最稳妥，支持美区礼品卡', noteEn: 'Standard; US Gift Card/Card' },
    ],
    officialUrl: 'https://openai.com/chatgpt/pricing/',
  },
  {
    id: 'chatgpt-pro',
    product: 'chatgpt',
    name: 'ChatGPT Pro',
    provider: 'OpenAI',
    usUsd: 200,
    regions: [
      { code: 'TR', zh: '土耳其 App Store', en: 'Turkey App Store', local: '₺6,999/月', usdEst: 199.0, noteZh: '接近美区原价', noteEn: 'Near US parity' },
      { code: 'US', zh: '美国官网', en: 'US Web', local: '$200.00/月', usdEst: 200.0, noteZh: '官方直充，含重度推理与 Codex 高额配额', noteEn: 'Official web billing; high Codex/reasoning limits' },
    ],
    officialUrl: 'https://openai.com/chatgpt/pricing/',
  },
  {
    id: 'claude-pro',
    product: 'claude',
    name: 'Claude Pro',
    provider: 'Anthropic',
    usUsd: 20,
    regions: [
      { code: 'TR', zh: '土耳其 App Store', en: 'Turkey App Store', local: '₺699.99/月', usdEst: 19.9, noteZh: 'App Store 内购避开官网绑卡风控', noteEn: 'App Store avoids web card declines' },
      { code: 'JP', zh: '日本 App Store', en: 'Japan App Store', local: '¥3,000/月', usdEst: 19.6, noteZh: '日区礼品卡稳定续费', noteEn: 'Reliable via JP Gift Card' },
      { code: 'US', zh: '美国官网（年付 $17/月）', en: 'US Web ($17/mo annual)', local: '$20/月 ($200/年)', usdEst: 16.67, noteZh: '官方年付立省 17%', noteEn: 'Annual plan saves 17%' },
    ],
    officialUrl: 'https://www.anthropic.com/pricing',
  },
  {
    id: 'claude-max-5x',
    product: 'claude',
    name: 'Claude Max (5x / 20x)',
    provider: 'Anthropic',
    usUsd: 100,
    regions: [
      { code: 'US', zh: '美国官网 (Max 5x)', en: 'US Web (Max 5x)', local: '$100/月', usdEst: 100.0, noteZh: '重度 Claude Code 开发者主力档', noteEn: 'Heavy Claude Code developer tier' },
      { code: 'US20', zh: '美国官网 (Max 20x)', en: 'US Web (Max 20x)', local: '$200/月', usdEst: 200.0, noteZh: '20 倍配额，适合全天候编码 Agent', noteEn: '20x capacity for full-time coding agents' },
    ],
    officialUrl: 'https://www.anthropic.com/pricing',
  },
  {
    id: 'google-ai-pro',
    product: 'gemini',
    name: 'Google AI Pro (Gemini + 2TB)',
    provider: 'Google One',
    usUsd: 19.99,
    regions: [
      { code: 'TR', zh: '土耳其 Google One', en: 'Turkey Google One', local: '₺719.99/月', usdEst: 20.5, noteZh: '含 2TB 云盘与家庭组共享（最多 5 人）', noteEn: 'Includes 2TB + family sharing (up to 5)' },
      { code: 'IN', zh: '印度 Google One', en: 'India Google One', local: '₹1,950/月', usdEst: 22.9, noteZh: '支持学生优惠活动期', noteEn: 'Student promo eligible' },
      { code: 'JP', zh: '日本 Google One', en: 'Japan Google One', local: '¥2,900/月', usdEst: 18.9, noteZh: '日元汇率下低于美区', noteEn: 'Lower than US under JPY FX' },
      { code: 'US', zh: '美国官方', en: 'US Official', local: '$19.99/月', usdEst: 19.99, noteZh: '支持 6 人家庭组平摊（人均 ~$3.3）', noteEn: 'Family sharing lowers per-seat cost' },
    ],
    officialUrl: 'https://one.google.com/about/google-ai-plans/',
  },
  {
    id: 'google-ai-ultra',
    product: 'gemini',
    name: 'Google AI Ultra (最高配额 + 30TB)',
    provider: 'Google One',
    usUsd: 249.99,
    regions: [
      { code: 'US-INTRO', zh: '美国官方（前 3 月尝鲜价）', en: 'US Official (3-mo intro)', local: '$124.99/月', usdEst: 124.99, noteZh: '新户前 3 个月半价体验', noteEn: 'Introductory 50% off first 3 months' },
      { code: 'US', zh: '美国官方标准价', en: 'US Standard', local: '$249.99/月', usdEst: 249.99, noteZh: '含最高 Gemini/视频/Antigravity 配额与 30TB', noteEn: 'Highest Gemini/video/Antigravity limits + 30TB' },
    ],
    officialUrl: 'https://one.google.com/about/google-ai-plans/',
  },
  {
    id: 'cursor-pro',
    product: 'cursor',
    name: 'Cursor Pro / Ultra',
    provider: 'Anysphere',
    usUsd: 20,
    regions: [
      { code: 'US-ANNUAL', zh: '官方年付 (Pro)', en: 'Official Annual (Pro)', local: '$16/月 ($192/年)', usdEst: 16.0, noteZh: '年付立省 20%，支持全球卡/支付宝（部分渠道）', noteEn: 'Annual saves 20%' },
      { code: 'US', zh: '官方月付 (Pro)', en: 'Official Monthly (Pro)', local: '$20/月', usdEst: 20.0, noteZh: '透明按月计费，无地域差价', noteEn: 'Flat global pricing' },
      { code: 'ULTRA', zh: '官方 Ultra 档', en: 'Official Ultra', local: '$200/月', usdEst: 200.0, noteZh: '20x 高并发 Agent 额度', noteEn: '20x high-volume agent allowance' },
    ],
    officialUrl: 'https://cursor.com/pricing',
  },
  {
    id: 'supergrok',
    product: 'grok',
    name: 'SuperGrok',
    provider: 'xAI',
    usUsd: 30,
    regions: [
      { code: 'US-ANNUAL', zh: '官网年付', en: 'Official Annual', local: '$300/年 ($25/月)', usdEst: 25.0, noteZh: '年付省 17%', noteEn: 'Annual saves 17%' },
      { code: 'US', zh: '美国官网 / App Store', en: 'US Web / App Store', local: '$30/月', usdEst: 30.0, noteZh: '官网直充免苹果税', noteEn: 'Direct web avoids App Store fee' },
    ],
    officialUrl: 'https://x.ai/grok',
  },
  {
    id: 'github-copilot-pro',
    product: 'copilot',
    name: 'GitHub Copilot Pro',
    provider: 'GitHub',
    usUsd: 10,
    regions: [
      { code: 'EDU', zh: '学生/开源维护者认证', en: 'Students & OSS Maintainers', local: '$0/月', usdEst: 0, noteZh: '通过 GitHub Education 免费认证', noteEn: 'Free via GitHub Education' },
      { code: 'ANNUAL', zh: '官方年付', en: 'Official Annual', local: '$100/年 ($8.33/月)', usdEst: 8.33, noteZh: '年付省 2 个月，全球统一定价', noteEn: 'Save 2 months annually' },
      { code: 'US', zh: '官方月付', en: 'Official Monthly', local: '$10/月', usdEst: 10.0, noteZh: '支持 PayPal 与国际卡', noteEn: 'PayPal & Card supported' },
    ],
    officialUrl: 'https://github.com/features/copilot/plans',
  },
]

const PRICING_CSS = `
.pr-hero { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 26px 28px; margin-bottom: 20px; box-shadow: var(--shadow-card); }
.pr-kicker { display: inline-flex; align-items: center; gap: 8px; font: 600 12px/1 var(--font-mono); color: var(--accent-ink); background: var(--accent-soft); border: 1px solid var(--accent-border); padding: 6px 11px; border-radius: 999px; margin-bottom: 12px; }
.pr-hero h1 { margin: 0 0 10px; font-size: clamp(24px, 3.6vw, 36px); line-height: 1.2; letter-spacing: -0.025em; }
.pr-hero p { margin: 0; color: var(--muted); max-width: 74ch; font-size: 15.5px; line-height: 1.7; }
.pr-panel { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 20px 22px; margin-bottom: 18px; box-shadow: var(--shadow-card); }
.pr-row { display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; }
.pr-row + .pr-row { margin-top: 14px; padding-top: 14px; border-top: 1px dashed var(--border-strong); }
.pr-field { display: flex; flex-direction: column; gap: 5px; min-width: 130px; flex: 1; }
.pr-field label { font-size: 12.5px; color: var(--muted); font-weight: 600; }
.pr-field input[type="number"], .pr-field select { width: 100%; padding: 8px 10px; border-radius: 9px; border: 1px solid var(--border-strong); background: var(--bg); color: var(--text); font: 500 13.5px var(--font-mono); }
.pr-field input[type="range"] { width: 100%; accent-color: var(--accent); }
.pr-chips { display: flex; flex-wrap: wrap; gap: 7px; }
.pr-chip { border: 1px solid var(--border-strong); background: var(--bg); color: var(--text); font: 500 12.5px/1.2 var(--font-sans); padding: 7px 12px; border-radius: 999px; cursor: pointer; transition: all .15s ease; }
.pr-chip:hover { border-color: var(--accent); }
.pr-chip[aria-pressed="true"] { background: var(--accent); border-color: var(--accent); color: var(--on-accent); font-weight: 600; }
.pr-toggle { display: inline-flex; align-items: center; gap: 7px; font-size: 13px; color: var(--text); padding: 7px 12px; border: 1px solid var(--border-strong); border-radius: 10px; background: var(--bg); cursor: pointer; user-select: none; }
.pr-toggle input { accent-color: var(--accent); width: 15px; height: 15px; margin: 0; }
.pr-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-bottom: 18px; }
.pr-kpi { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 14px 16px; }
.pr-kpi.hi { background: var(--accent-soft); border-color: var(--accent-border); }
.pr-kpi span { display: block; font-size: 12px; color: var(--muted); margin-bottom: 4px; }
.pr-kpi strong { display: block; font: 750 20px/1.25 var(--font-mono); color: var(--text); }
.pr-kpi.hi strong { color: var(--accent-ink); }
.pr-kpi small { display: block; font-size: 12px; color: var(--muted); margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pr-table-wrap { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; overflow-x: auto; margin-bottom: 24px; box-shadow: var(--shadow-card); }
.pr-table { width: 100%; border-collapse: collapse; min-width: 860px; font-size: 13.5px; }
.pr-table th, .pr-table td { padding: 12px 14px; text-align: left; border-bottom: 1px solid var(--border); vertical-align: middle; }
.pr-table th { font: 600 11.5px/1.3 var(--font-mono); text-transform: uppercase; letter-spacing: 0.03em; color: var(--muted); background: var(--surface-2); }
.pr-table tbody tr:hover { background: var(--surface-2); }
.pr-model { font-weight: 700; color: var(--text); font-size: 14px; }
.pr-sub { display: block; font-size: 12px; color: var(--muted); margin-top: 2px; }
.pr-num { font-family: var(--font-mono); white-space: nowrap; }
.pr-cost { font: 750 15px/1 var(--font-mono); color: var(--accent-ink); white-space: nowrap; }
.pr-badge { display: inline-block; font: 600 11px/1 var(--font-mono); padding: 3px 7px; border-radius: 999px; background: var(--surface-2); color: var(--muted); border: 1px solid var(--border); margin-left: 6px; vertical-align: middle; }
.pr-badge.best { background: var(--accent-soft); color: var(--accent-ink); border-color: var(--accent-border); }
.pr-badge.cn { background: rgba(16,185,129,0.1); color: var(--accent-ink); border-color: var(--accent-border); }
.pr-badge.off { background: rgba(245,158,11,0.14); color: #b45309; border-color: rgba(245,158,11,0.35); }
@media (prefers-color-scheme: dark) { .pr-badge.off { color: #fcd34d; } }
.pr-sec { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 26px 28px; margin-bottom: 20px; box-shadow: var(--shadow-card); }
.pr-sec h2 { margin: 0 0 12px; font-size: 19px; font-weight: 750; }
.pr-sec p, .pr-sec li { color: var(--text); line-height: 1.78; font-size: 14.5px; }
.pr-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
.pr-tab { border: 1px solid var(--border-strong); background: var(--surface); color: var(--text); font: 600 13.5px/1.2 var(--font-sans); padding: 10px 16px; border-radius: 12px; cursor: pointer; transition: all .15s ease; }
.pr-tab:hover { border-color: var(--accent); }
.pr-tab[aria-selected="true"] { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
.pr-sub-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); gap: 14px; margin-bottom: 22px; }
.pr-sub-card { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 18px; box-shadow: var(--shadow-card); display: flex; flex-direction: column; gap: 10px; }
.pr-sub-card h3 { margin: 0; font-size: 16px; font-weight: 750; display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.pr-sub-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
.pr-sub-item { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; padding: 8px 10px; border-radius: 9px; background: var(--bg); border: 1px solid var(--border); font-size: 13px; }
.pr-sub-item.cheapest { border-color: var(--accent-border); background: var(--accent-soft); }
.pr-api-pre { margin: 10px 0 0; background: var(--code-bg); border: 1px solid var(--border); border-radius: 10px; padding: 12px 14px; overflow-x: auto; font: 12.5px/1.55 var(--font-mono); color: var(--text); }
@media (max-width: 820px) {
  .pr-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .pr-hero, .pr-panel, .pr-sec { padding: 18px; }
}
`

function pricingScript(lang) {
  const isEn = lang === 'en'
  return `(function(){
    var DATA = ${JSON.stringify(PRICING_MODELS)};
    var isEn = ${JSON.stringify(isEn)};
    var currency = isEn ? 'USD' : 'CNY';
    var tier = 'all';
    var payment = 'all';
    var onlyFree = false;
    var sortBy = 'cost';
    var get = function(id){ return document.getElementById(id); };
    var tbody = get('prBody');

    function fmtMoney(usd, fx, digits) {
      var val = currency === 'CNY' ? usd * fx : usd;
      var sym = currency === 'CNY' ? '¥' : '$';
      return sym + val.toFixed(digits == null ? (val < 1 ? 3 : 2) : digits);
    }

    function computeRow(m, inM, outM, cachePct, useBatch, useOffPeak) {
      var factor = 1;
      if (useOffPeak && m.offPeakFactor < 1) factor *= m.offPeakFactor;
      if (useBatch && m.batchFactor) factor *= m.batchFactor;
      var effIn = m.inputUsd * factor;
      var effCached = (m.cachedUsd != null ? m.cachedUsd : m.inputUsd) * factor;
      var effOut = m.outputUsd * factor;
      var hitRate = Math.max(0, Math.min(95, cachePct)) / 100;
      var monthlyUsd = inM * (1 - hitRate) * effIn + inM * hitRate * effCached + outM * effOut;
      var noOptUsd = inM * m.inputUsd + outM * m.outputUsd;
      return { m: m, effIn: effIn, effCached: effCached, effOut: effOut, monthlyUsd: monthlyUsd, noOptUsd: noOptUsd, factor: factor };
    }

    function render() {
      var inM = Math.max(0, Number(get('prInM').value) || 0);
      var outM = Math.max(0, Number(get('prOutM').value) || 0);
      var cachePct = Math.max(0, Math.min(95, Number(get('prCache').value) || 0));
      var fx = Math.max(1, Number(get('prFx').value) || ${DEFAULT_FX_CNY});
      var useBatch = get('prBatch').checked;
      var useOffPeak = get('prOffPeak').checked;
      get('prCacheVal').textContent = cachePct + '%';

      var rows = DATA
        .filter(function(m){ return tier === 'all' || m.tier === tier; })
        .filter(function(m){ return payment === 'all' || m.payment === payment; })
        .filter(function(m){ return !onlyFree || m.hasFree; })
        .map(function(m){ return computeRow(m, inM, outM, cachePct, useBatch, useOffPeak); });

      rows.sort(function(a, b){
        if (sortBy === 'input') return a.effIn - b.effIn;
        if (sortBy === 'output') return a.effOut - b.effOut;
        if (sortBy === 'cached') return a.effCached - b.effCached;
        return a.monthlyUsd - b.monthlyUsd;
      });

      get('prShownCount').textContent = String(rows.length);
      if (rows.length) {
        var best = rows[0];
        get('kpiCheapest').textContent = fmtMoney(best.monthlyUsd, fx, 2);
        get('kpiCheapestName').textContent = best.m.model + ' · ' + (isEn ? best.m.providerEn : best.m.provider);
        var flagships = rows.filter(function(r){ return r.m.tier === 'flagship'; });
        if (flagships.length) {
          flagships.sort(function(a,b){ return a.monthlyUsd - b.monthlyUsd; });
          get('kpiFlagship').textContent = fmtMoney(flagships[0].monthlyUsd, fx, 2);
          get('kpiFlagshipName').textContent = flagships[0].m.model;
        } else {
          get('kpiFlagship').textContent = '–';
          get('kpiFlagshipName').textContent = isEn ? 'No flagship in filter' : '当前筛选无旗舰模型';
        }
        var saved = Math.max(0, best.noOptUsd - best.monthlyUsd);
        get('kpiSaved').textContent = fmtMoney(saved, fx, 2);
        get('kpiSavedHint').textContent = best.noOptUsd > 0
          ? (isEn ? Math.round((saved / best.noOptUsd) * 100) + '% saved via cache/batch/off-peak' : '缓存/Batch/低谷省 ' + Math.round((saved / best.noOptUsd) * 100) + '%')
          : (isEn ? 'Adjust cache or batch' : '调节缓存/低谷查看省费');
      } else {
        get('kpiCheapest').textContent = '–';
        get('kpiCheapestName').textContent = '';
        get('kpiFlagship').textContent = '–';
        get('kpiFlagshipName').textContent = '';
        get('kpiSaved').textContent = '–';
        get('kpiSavedHint').textContent = '';
      }

      tbody.innerHTML = rows.map(function(r, idx){
        var m = r.m;
        var tierMap = isEn
          ? { flagship: 'Flagship', balanced: 'Balanced', economy: 'Economy', aggregator: 'Router' }
          : { flagship: '旗舰', balanced: '主力', economy: '高性价比', aggregator: '聚合' };
        var badges = '';
        if (idx === 0) badges += '<span class="pr-badge best">' + (isEn ? 'Lowest est.' : '当前最省') + '</span>';
        if (m.payment === 'cn') badges += '<span class="pr-badge cn">' + (isEn ? 'Alipay/CNY' : '国内直充') + '</span>';
        if (useOffPeak && m.offPeakFactor < 1) badges += '<span class="pr-badge off">' + (isEn ? 'Off-Peak 50%' : '低谷 5 折') + '</span>';
        if (useBatch && m.batchFactor) badges += '<span class="pr-badge off">Batch 50%</span>';
        var link = m.tokenSlug
          ? '<a href="' + (isEn ? '/en' : '') + '/token/' + m.tokenSlug + '">' + (isEn ? 'Free tier details' : '免费额度详情') + '</a> · '
          : '';
        return '<tr>'
          + '<td><div class="pr-model">' + m.model + badges + '</div><span class="pr-sub">' + (isEn ? m.providerEn : m.provider) + ' · ' + tierMap[m.tier] + ' · ' + m.context + '</span></td>'
          + '<td class="pr-num">' + fmtMoney(r.effIn, fx, 3) + '</td>'
          + '<td class="pr-num">' + fmtMoney(r.effCached, fx, 3) + '</td>'
          + '<td class="pr-num">' + fmtMoney(r.effOut, fx, 3) + '</td>'
          + '<td class="pr-cost">' + fmtMoney(r.monthlyUsd, fx, 2) + '</td>'
          + '<td><div>' + (isEn ? m.paymentEn : m.paymentZh) + '</div><span class="pr-sub">' + (isEn ? m.minTopupEn : m.minTopupZh) + '</span></td>'
          + '<td><div style="font-size:12.5px;color:var(--muted)">' + (isEn ? m.freeNoteEn : m.freeNoteZh) + '</div><div style="margin-top:4px;font-size:12px">' + link + '<a href="' + m.url + '" target="_blank" rel="noopener noreferrer">' + (isEn ? 'Official pricing ↗' : '官方定价 ↗') + '</a></div></td>'
          + '</tr>';
      }).join('');
    }

    document.querySelectorAll('[data-pr-cur]').forEach(function(btn){
      btn.addEventListener('click', function(){
        currency = btn.getAttribute('data-pr-cur');
        document.querySelectorAll('[data-pr-cur]').forEach(function(b){ b.setAttribute('aria-pressed', String(b === btn)); });
        render();
      });
    });
    document.querySelectorAll('[data-pr-tier]').forEach(function(btn){
      btn.addEventListener('click', function(){
        tier = btn.getAttribute('data-pr-tier');
        document.querySelectorAll('[data-pr-tier]').forEach(function(b){ b.setAttribute('aria-pressed', String(b === btn)); });
        render();
      });
    });
    document.querySelectorAll('[data-pr-pay]').forEach(function(btn){
      btn.addEventListener('click', function(){
        payment = btn.getAttribute('data-pr-pay');
        document.querySelectorAll('[data-pr-pay]').forEach(function(b){ b.setAttribute('aria-pressed', String(b === btn)); });
        render();
      });
    });
    document.querySelectorAll('[data-pr-preset]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var p = btn.getAttribute('data-pr-preset').split(',');
        get('prInM').value = p[0];
        get('prOutM').value = p[1];
        get('prCache').value = p[2];
        render();
      });
    });
    ['prInM','prOutM','prCache','prFx','prBatch','prOffPeak'].forEach(function(id){
      get(id).addEventListener('input', render);
      get(id).addEventListener('change', render);
    });
    get('prOnlyFree').addEventListener('change', function(e){ onlyFree = e.target.checked; render(); });
    get('prSort').addEventListener('change', function(e){ sortBy = e.target.value; render(); });

    // Top-level section tabs (API / Subscriptions / Open API)
    var tabBtns = document.querySelectorAll('[data-pr-section]');
    tabBtns.forEach(function(btn){
      btn.addEventListener('click', function(){
        var target = btn.getAttribute('data-pr-section');
        tabBtns.forEach(function(b){ b.setAttribute('aria-selected', String(b === btn)); });
        ['api','subs','openapi','ecosystem'].forEach(function(sec){
          var el = get('sec-' + sec);
          if (el) el.hidden = sec !== target;
        });
      });
    });

    // Subscription product filter
    var subBtns = document.querySelectorAll('[data-sub-filter]');
    subBtns.forEach(function(btn){
      btn.addEventListener('click', function(){
        var f = btn.getAttribute('data-sub-filter');
        subBtns.forEach(function(b){ b.setAttribute('aria-pressed', String(b === btn)); });
        document.querySelectorAll('[data-sub-product]').forEach(function(card){
          card.hidden = f !== 'all' && card.getAttribute('data-sub-product') !== f;
        });
      });
    });

    render();
  })();`
}

function renderPricingPage(lang, env) {
  const isEn = lang === 'en'
  const t = (zh, en) => (isEn ? en : zh)
  const path = '/pricing'
  const name = t(
    '大模型 API 充值比价中心（2026–2027 官方与正规聚合渠道）',
    'LLM API Pricing & Top-Up Comparison (2026–2027 Official & Aggregators)',
  )
  const description = t(
    '横向对比 DeepSeek V4、OpenAI GPT-6、Claude 5.5、Gemini 4/3.8、阿里百炼 Qwen4、智谱 GLM-5、火山豆包与 OpenRouter/硅基流动的百万 Token 单价、缓存折扣、Batch 五折、峰谷半价与国内直充方式。',
    'Compare per-million-token API rates, prompt caching discounts, 50% Batch API, DeepSeek off-peak pricing, and top-up methods across OpenAI, Anthropic, Gemini, DeepSeek, Qwen, GLM, and OpenRouter.',
  )

  const body = html`
    <style>${raw(PRICING_CSS)}</style>
    <section class="pr-hero">
      <div class="pr-kicker">${t('官方公开定价核查 · 开放只读比价 API · 更新于 ' + PRICING_UPDATED, 'Official Pricing & Public API · Updated ' + PRICING_UPDATED)}</div>
      <h1>${name}</h1>
      <p>${t(
        '免费额度用完后怎么充最划算？一站对比官方 API 百万 Token 按量价（支持缓存/Batch/峰谷换算）与 ChatGPT、Claude、Gemini、Cursor、Grok 的全球官方/App Store 低价区订阅价，并向开发者与 AI Agent 开放免费只读比价接口（/api/pricing 与 /api/subscriptions）。',
        'Compare official per-million-token LLM API pricing (with caching, Batch 50%, and DeepSeek off-peak) alongside global official & App Store regional AI subscriptions—plus free read-only JSON APIs (/api/pricing & /api/subscriptions) for developers and agents.',
      )}</p>
    </section>

    <div class="pr-tabs" role="tablist" aria-label="${t('比价频道切换', 'Comparison channels')}">
      <button type="button" class="pr-tab" role="tab" data-pr-section="api" aria-selected="true">${t('1. 官方 API 按量比价', '1. Official API Pricing')}</button>
      <button type="button" class="pr-tab" role="tab" data-pr-section="subs" aria-selected="false">${t('2. AI 会员全球官方低价区', '2. Global Subscription Plans')}</button>
      <button type="button" class="pr-tab" role="tab" data-pr-section="openapi" aria-selected="false">${t('3. 对外开放只读比价 API', '3. Public Pricing JSON API')}</button>
      <button type="button" class="pr-tab" role="tab" data-pr-section="ecosystem" aria-selected="false">${t('4. 全网比价与检测工具导航', '4. External Price & Probe Radar')}</button>
    </div>

    <div id="sec-api">

    <section class="pr-panel" aria-label="${t('比价筛选与参数', 'Pricing filters and workload')}">
      <div class="pr-row">
        <div class="pr-field">
          <label for="prInM">${t('每月输入（百万 Token）', 'Monthly Input (M tokens)')}</label>
          <input id="prInM" type="number" min="0" max="100000" step="1" value="30" />
        </div>
        <div class="pr-field">
          <label for="prOutM">${t('每月输出（百万 Token）', 'Monthly Output (M tokens)')}</label>
          <input id="prOutM" type="number" min="0" max="100000" step="1" value="6" />
        </div>
        <div class="pr-field">
          <label for="prCache">${t('Prompt 缓存命中率：', 'Prompt Cache Hit: ')}<strong id="prCacheVal">50%</strong></label>
          <input id="prCache" type="range" min="0" max="90" step="5" value="50" />
        </div>
        <div class="pr-field" style="max-width:130px">
          <label for="prFx">${t('汇率 (CNY/USD)', 'FX (CNY/USD)')}</label>
          <input id="prFx" type="number" min="1" max="20" step="0.05" value="${DEFAULT_FX_CNY}" />
        </div>
        <div class="pr-field" style="max-width:165px">
          <label for="prSort">${t('排序方式', 'Sort by')}</label>
          <select id="prSort">
            <option value="cost">${t('月估总价最低', 'Lowest monthly est.')}</option>
            <option value="input">${t('输入单价最低', 'Lowest input rate')}</option>
            <option value="cached">${t('缓存命中最低', 'Lowest cached rate')}</option>
            <option value="output">${t('输出单价最低', 'Lowest output rate')}</option>
          </select>
        </div>
      </div>

      <div class="pr-row" style="align-items:center">
        <div class="pr-chips" role="group" aria-label="${t('货币切换', 'Currency')}">
          <button type="button" class="pr-chip" data-pr-cur="CNY" aria-pressed="${!isEn ? 'true' : 'false'}">¥ CNY</button>
          <button type="button" class="pr-chip" data-pr-cur="USD" aria-pressed="${isEn ? 'true' : 'false'}">$ USD</button>
        </div>
        <div class="pr-chips" role="group" aria-label="${t('快速场景', 'Quick workloads')}">
          <button type="button" class="pr-chip" data-pr-preset="5,1,20">${t('个人轻度 5M/1M', 'Indie 5M/1M')}</button>
          <button type="button" class="pr-chip" data-pr-preset="30,6,50">${t('IDE/Agent 30M/6M', 'Agent 30M/6M')}</button>
          <button type="button" class="pr-chip" data-pr-preset="200,30,70">${t('生产高并发 200M/30M', 'Prod 200M/30M')}</button>
        </div>
        <label class="pr-toggle"><input id="prOffPeak" type="checkbox" checked /> ${t('DeepSeek 低谷 5 折', 'DeepSeek Off-Peak 50%')}</label>
        <label class="pr-toggle"><input id="prBatch" type="checkbox" /> ${t('Batch 异步 5 折', 'Batch API 50% off')}</label>
        <label class="pr-toggle"><input id="prOnlyFree" type="checkbox" /> ${t('仅看含免费额度', 'Free tier available')}</label>
      </div>

      <div class="pr-row" style="align-items:center">
        <div class="pr-chips" role="group" aria-label="${t('模型档位', 'Tier filter')}">
          <button type="button" class="pr-chip" data-pr-tier="all" aria-pressed="true">${t('全部档位', 'All tiers')}</button>
          <button type="button" class="pr-chip" data-pr-tier="flagship" aria-pressed="false">${t('旗舰推理', 'Flagship')}</button>
          <button type="button" class="pr-chip" data-pr-tier="balanced" aria-pressed="false">${t('主力均衡', 'Balanced')}</button>
          <button type="button" class="pr-chip" data-pr-tier="economy" aria-pressed="false">${t('极速高性价比', 'Economy')}</button>
          <button type="button" class="pr-chip" data-pr-tier="aggregator" aria-pressed="false">${t('多模型聚合', 'Aggregators')}</button>
        </div>
        <div class="pr-chips" role="group" aria-label="${t('充值方式', 'Payment filter')}">
          <button type="button" class="pr-chip" data-pr-pay="all" aria-pressed="true">${t('全部支付', 'All payments')}</button>
          <button type="button" class="pr-chip" data-pr-pay="cn" aria-pressed="false">${t('国内直充 (支付宝/微信)', 'Alipay / WeChat')}</button>
          <button type="button" class="pr-chip" data-pr-pay="intl" aria-pressed="false">${t('海外信用卡 / Crypto', 'Intl Card / Crypto')}</button>
        </div>
      </div>
    </section>

    <div class="pr-kpis">
      <div class="pr-kpi hi">
        <span>${t('当前筛选最省月估', 'Lowest Est. Monthly')}</span>
        <strong id="kpiCheapest">–</strong>
        <small id="kpiCheapestName"></small>
      </div>
      <div class="pr-kpi">
        <span>${t('旗舰模型最省月估', 'Lowest Flagship Est.')}</span>
        <strong id="kpiFlagship">–</strong>
        <small id="kpiFlagshipName"></small>
      </div>
      <div class="pr-kpi">
        <span>${t('缓存/折扣预计省下', 'Est. Discount Savings')}</span>
        <strong id="kpiSaved">–</strong>
        <small id="kpiSavedHint"></small>
      </div>
      <div class="pr-kpi">
        <span>${t('匹配官方渠道数', 'Matching Channels')}</span>
        <strong id="prShownCount">${PRICING_MODELS.length}</strong>
        <small>${t('支持 /pricing.json 机器读取', 'JSON feed at /pricing.json')}</small>
      </div>
    </div>

    <div class="pr-table-wrap">
      <table class="pr-table">
        <thead>
          <tr>
            <th>${t('模型与官方渠道', 'Model & Official Provider')}</th>
            <th>${t('输入 / 1M', 'Input / 1M')}</th>
            <th>${t('缓存命中 / 1M', 'Cached / 1M')}</th>
            <th>${t('输出 / 1M', 'Output / 1M')}</th>
            <th>${t('月估费用', 'Est. / Month')}</th>
            <th>${t('充值与开票', 'Top-Up & Billing')}</th>
            <th>${t('免费衔接与来源', 'Free Bridge & Source')}</th>
          </tr>
        </thead>
        <tbody id="prBody"></tbody>
      </table>
    </div>
    </div>

    <div id="sec-subs" hidden>
      <section class="pr-panel">
        <div class="pr-chips" role="group" aria-label="${t('按平台筛选订阅', 'Filter subscriptions by platform')}">
          <button type="button" class="pr-chip" data-sub-filter="all" aria-pressed="true">${t('全部会员', 'All plans')}</button>
          <button type="button" class="pr-chip" data-sub-filter="chatgpt" aria-pressed="false">ChatGPT</button>
          <button type="button" class="pr-chip" data-sub-filter="claude" aria-pressed="false">Claude</button>
          <button type="button" class="pr-chip" data-sub-filter="gemini" aria-pressed="false">Gemini / Google AI</button>
          <button type="button" class="pr-chip" data-sub-filter="cursor" aria-pressed="false">Cursor</button>
          <button type="button" class="pr-chip" data-sub-filter="grok" aria-pressed="false">Grok</button>
          <button type="button" class="pr-chip" data-sub-filter="copilot" aria-pressed="false">GitHub Copilot</button>
        </div>
        <p class="pr-sub" style="margin-top:10px">${t(
          '说明：以下均为官方官网与官方 App Store / Google One 公开标价（按参考汇率 $1 ≈ ¥' + DEFAULT_FX_CNY + ' 折算），不收录第三方灰产成品号或共享黑号。需要保护海外账号安全或测试表单格式？配套本地零上传工具：',
          'Note: All figures reflect official web / App Store / Google One pricing (reference FX $1 ≈ ¥' + DEFAULT_FX_CNY + '). No gray-market resellers listed. Need privacy-first companion tools? ',
        )}<a href="${isEn ? 'https://oktangle.com/tools/totp-authenticator' : 'https://oktangle.com/zh/tools/totp-authenticator'}" target="_blank" rel="noopener">${t('Oktangle 本地 TOTP 2FA 验证器', 'Oktangle Local 2FA TOTP')}</a> · <a href="${isEn ? 'https://oktangle.com/tools/test-address' : 'https://oktangle.com/zh/tools/test-address'}" target="_blank" rel="noopener">${t('多国测试地址格式参考', 'Multi-Country Test Address Tool')}</a></p>
      </section>
      <div class="pr-sub-grid">
        ${SUBSCRIPTION_PLANS.map((plan) => {
          const sorted = [...plan.regions].sort((a, b) => a.usdEst - b.usdEst)
          const minUsd = sorted[0]?.usdEst ?? plan.usUsd
          return html`
            <div class="pr-sub-card" data-sub-product="${plan.product}">
              <h3>
                <span>${plan.name}</span>
                <span class="pr-badge best">${t(`美区 $${plan.usUsd}/月`, `US $${plan.usUsd}/mo`)}</span>
              </h3>
              <span class="pr-sub">${plan.provider} · <a href="${plan.officialUrl}" target="_blank" rel="noopener noreferrer">${t('官方定价页 ↗', 'Official pricing ↗')}</a></span>
              <ul class="pr-sub-list">
                ${sorted.map((reg, idx) => {
                  const savePct = plan.usUsd > 0 && reg.usdEst < plan.usUsd ? Math.round(((plan.usUsd - reg.usdEst) / plan.usUsd) * 100) : 0
                  const cnyEst = Math.round(reg.usdEst * DEFAULT_FX_CNY)
                  return html`
                    <li class="pr-sub-item${idx === 0 && reg.usdEst === minUsd ? ' cheapest' : ''}">
                      <div>
                        <strong>${isEn ? reg.en : reg.zh}</strong>
                        <span class="pr-sub">${isEn ? reg.noteEn : reg.noteZh}</span>
                      </div>
                      <div style="text-align:right;white-space:nowrap">
                        <div class="pr-num"><strong>${reg.local}</strong></div>
                        <span class="pr-sub">≈ $${reg.usdEst.toFixed(2)} / ¥${cnyEst}${savePct > 0 ? ` (-${savePct}%)` : ''}</span>
                      </div>
                    </li>
                  `
                })}
              </ul>
            </div>
          `
        })}
      </div>
    </div>

    <div id="sec-openapi" hidden>
      <section class="pr-sec">
        <h2>${t('免费对外开放比价只读 API（CORS 直连 · 免 Key）', 'Public Read-Only Pricing API (CORS Enabled · No Key Required)')}</h2>
        <p>${t(
          'FreeTokenBox 对外提供标准化 JSON / Markdown 比价数据源，可直接接入你的比价前端、价格监控脚本、CI 预算告警或 AI Agent 工作流：',
          'Consume FreeTokenBox pricing datasets directly in your web app, CI cost guardrails, or AI agent workflows:',
        )}</p>
        <pre class="pr-api-pre"><code># 1) 官方 API 动态比价（支持档位/支付/汇率/缓存命中/Batch/低谷过滤与实时月费计算）
GET ${siteUrl(env)}/api/pricing?tier=flagship&amp;payment=cn&amp;inM=30&amp;outM=6&amp;cacheHit=50&amp;offPeak=1

# 2) AI 会员订阅全球官方低价区 JSON
GET ${siteUrl(env)}/api/subscriptions?product=chatgpt

# 3) 静态全量快照与 LLM Markdown 表
GET ${siteUrl(env)}/pricing.json
GET ${siteUrl(env)}/pricing.md</code></pre>
        <p style="margin-top:12px" class="pr-sub">${t(
          '接口默认返回 Access-Control-Allow-Origin: * 与 1 小时边缘缓存；如需同步官方定价变动或提交渠道更新，欢迎在 GitHub Issues 附官方定价链接反馈。',
          'All endpoints ship with CORS headers and 1-hour edge caching. Submit official pricing updates via GitHub Issues with primary documentation links.',
        )}</p>
      </section>
    </div>

    <div id="sec-ecosystem" hidden>
      <section class="pr-sec">
        <h2>${t('全网 AI 比价、App Store 跨区价与模型检测工具导航（第三方生态）', 'External AI Price Trackers, App Store Regional Tools & Model Fingerprint Probes')}</h2>
        <p class="pr-sub" style="margin-bottom:14px">${t(
          '以下为社区常用的第三方独立比价与检测工具索引，供横向交叉核对参考。FreeTokenBox 与下列网站均无隶属或交易关系；使用任何第三方中转或非官方渠道前，请先用本站 ',
          'Independent community price trackers and model verification tools for cross-checking. FreeTokenBox is not affiliated with any listed third-party site. Before trusting an unofficial relay, test it locally with our ',
        )}<a href="${lp(lang, '/verify')}">${t('AI 模型真伪与 API 照妖镜', 'Local API Model Inspector')}</a>。</p>
        <div class="pr-sub-grid">
          <div class="pr-sub-card">
            <h3><span>OpenPrice</span><span class="pr-badge best">${t('开源比价', 'Open Source')}</span></h3>
            <p class="pr-sub" style="margin:0">${t('开源 AI 订阅比价、App Store 各区低价榜与中转站倍率/延迟监测聚合平台。', 'Open-source AI subscription & API relay price/latency comparison hub.')}</p>
            <a href="https://www.openprice.cc/official-prices" target="_blank" rel="noopener noreferrer">openprice.cc ↗</a>
          </div>
          <div class="pr-sub-card">
            <h3><span>AppStorePrice</span><span class="pr-badge">${t('App Store 跨区', 'App Store FX')}</span></h3>
            <p class="pr-sub" style="margin:0">${t('按 Apple App ID（如 ChatGPT 6448311069）直接查询全球各区 App Store 官方内购实时标价。', 'Query real-time global App Store regional subscription pricing by Apple App ID.')}</p>
            <a href="https://appstoreprice.org/zh/apps/6448311069" target="_blank" rel="noopener noreferrer">appstoreprice.org ↗</a>
          </div>
          <div class="pr-sub-card">
            <h3><span>PriceRadar</span><span class="pr-badge">${t('跨区订阅比价', 'Regional Tracker')}</span></h3>
            <p class="pr-sub" style="margin:0">${t('跟踪全球主流 AI 与数字订阅服务的官方跨区价格排行与汇率换算。', 'Tracks global regional pricing and currency conversions for AI and SaaS plans.')}</p>
            <a href="https://priceradar.store/zh" target="_blank" rel="noopener noreferrer">priceradar.store ↗</a>
          </div>
          <div class="pr-sub-card">
            <h3><span>HMD 比价参考</span><span class="pr-badge">${t('价格追踪', 'Price Watch')}</span></h3>
            <p class="pr-sub" style="margin:0">${t('社区维护的数字订阅与服务跨区价格参考站。', 'Community-maintained cross-region digital pricing reference.')}</p>
            <a href="https://hmd.ngo" target="_blank" rel="noopener noreferrer">hmd.ngo ↗</a>
          </div>
          <div class="pr-sub-card">
            <h3><span>模型指纹检测 (lm.ikale.io)</span><span class="pr-badge best">${t('模型真伪检测', 'Fingerprinting')}</span></h3>
            <p class="pr-sub" style="margin:0">${t('基于随机整数行为采样指纹检测疑似套壳或降智模型，可与本站本地 /verify 探针配合交叉验证。', 'Behavioral model fingerprinting via sampling bias—pair with our local /en/verify inspector.')}</p>
            <a href="https://lm.ikale.io" target="_blank" rel="noopener noreferrer">lm.ikale.io ↗</a>
          </div>
          <div class="pr-sub-card">
            <h3><span>TokenNav / 爱比价</span><span class="pr-badge off">${t('中转目录 · 注意隐私', 'Relays · Check Risk')}</span></h3>
            <p class="pr-sub" style="margin:0">${t('聚合多家第三方 API 中转站按模型与支付方式筛选；第三方中转无官方 SLA，严禁发送敏感或商业机密数据。', 'Directories comparing third-party API relays; never send confidential data to unverified relays.')}</p>
            <div><a href="https://tokennav.cc" target="_blank" rel="noopener noreferrer">tokennav.cc ↗</a> · <a href="https://aibijia.org" target="_blank" rel="noopener noreferrer">aibijia.org ↗</a></div>
          </div>
        </div>
      </section>
    </div>

    <article class="pr-sec">
      <h2>${t('大模型 API 充值避坑指南（2026–2027）', 'LLM API Top-Up & Billing Checklist (2026–2027)')}</h2>
      <ul>
        <li><strong>${t('先算 Prompt Caching 与峰谷价，再看标牌价', 'Calculate prompt caching & off-peak before list prices')}</strong>：${t(
          '在多轮 Agent 与 IDE 编程场景中，输入 Token 常占总消耗 85%–90%。开启 Prompt Caching 后，OpenAI/Anthropic/DeepSeek 的缓存命中输入单价可降 90%–98%；DeepSeek V4 在夜间与周末低谷时段更是直接 5 折。',
          'In multi-turn coding and agent workflows, input tokens often make up 85%–90% of volume. Prompt caching cuts repeated prefix cost by 90%–98%, while DeepSeek off-peak windows halve both input and output rates.',
        )}</li>
        <li><strong>${t('严格区分「按量 API」与「Coding Plan 订阅包」', 'Separate pay-as-you-go APIs from IDE Coding Plans')}</strong>：${t(
          '部分厂商推出的低价 Coding Plan 订阅套餐明确禁止接入后端生产接口或自动化脚本；面向用户的应用务必使用标准按量付费 API 或企业资源包，并设置每日/每月硬性消费封顶。',
          'Monthly IDE Coding Plans typically forbid automated backend scripts or multi-user SaaS traffic in their terms. Use standard pay-as-you-go API billing with hard spend caps for apps.',
        )}</li>
        <li><strong>${t('OpenRouter $10 杠杆策略', 'The OpenRouter $10 unlock leverage')}</strong>：${t(
          '如果只想充一小笔钱测试几十家海外模型，在 OpenRouter 一次性充值 $10 不仅能按原价透传调用旗舰模型，还会把账号下 `:free` 免费模型的每日上限从 50 次解锁至 1,000 次。',
          'A one-time $10 credit purchase on OpenRouter both funds pass-through paid models and raises your `:free` model daily allowance from 50 RPD to 1,000 RPD.',
        )}</li>
        <li><strong>${t('为什么不收录第三方低价拼车/代充站？', 'Why we exclude gray-market resellers & shared accounts')}</strong>：${t(
          '低价“中转拼车”常伴随提示词日志留存、随时跑路、掺杂降级小模型与封号风险。本站仅对比厂商官方直连、公有云平台（阿里云百炼、火山方舟、GCP）及透明透传聚合商，保障合规与数据边界。',
          'Unofficial low-cost credit resellers carry prompt-logging, silent model-downgrade, and account-ban risks. FreeTokenBox only compares official direct endpoints, regulated clouds, and transparent routers.',
        )}</li>
      </ul>
      <p style="margin-top:14px">
        <a href="${lp(lang, '/calculator')}">${t('用 Token 计算器精算多轮上下文与 MCP 膨胀 →', 'Model multi-turn & MCP schema bloat in the Calculator →')}</a> ·
        <a href="${lp(lang, '/local')}">${t('想零调用费？看看本机能跑哪些离线开源模型 →', 'Want $0/token? Check Local Offline AI Models →')}</a>
      </p>
    </article>

    <script id="pricing-comparator-script">${raw(pricingScript(lang))}</script>
  `

  return layout({
    title: name + ' · FreeTokenBox',
    description,
    path,
    env,
    lang,
    breadcrumbs: [{ name: t('首页', 'Home'), url: '/' }, { name: t('大模型充值比价', 'API Pricing') }],
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name,
      url: siteUrl(env) + lp(lang, path),
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      dateModified: PRICING_UPDATED,
    },
    body,
  })
}

export function registerPricing(app) {
  app.get('/pricing', (c) => c.html(renderPricingPage('zh', c.env)))
  app.get('/en/pricing', (c) => c.html(renderPricingPage('en', c.env)))

  // 对外开放只读比价 API（支持筛选与按工作负载实时估算月费，带 CORS）
  app.get('/api/pricing', (c) => {
    const q = c.req.query()
    const tier = (q.tier || 'all').toLowerCase()
    const payment = (q.payment || 'all').toLowerCase()
    const onlyFree = q.free === '1' || q.free === 'true'
    const inM = Math.max(0, Number(q.inM ?? 30) || 0)
    const outM = Math.max(0, Number(q.outM ?? 6) || 0)
    const cacheHit = Math.max(0, Math.min(95, Number(q.cacheHit ?? 50) || 0))
    const fx = Math.max(1, Number(q.fx ?? DEFAULT_FX_CNY) || DEFAULT_FX_CNY)
    const useOffPeak = q.offPeak !== '0' && q.offPeak !== 'false'
    const useBatch = q.batch === '1' || q.batch === 'true'
    const hitRate = cacheHit / 100

    const items = PRICING_MODELS
      .filter((m) => tier === 'all' || m.tier === tier)
      .filter((m) => payment === 'all' || m.payment === payment)
      .filter((m) => !onlyFree || m.hasFree)
      .map((m) => {
        let factor = 1
        if (useOffPeak && m.offPeakFactor < 1) factor *= m.offPeakFactor
        if (useBatch && m.batchFactor) factor *= m.batchFactor
        const effIn = Number((m.inputUsd * factor).toFixed(4))
        const effCached = Number(((m.cachedUsd ?? m.inputUsd) * factor).toFixed(4))
        const effOut = Number((m.outputUsd * factor).toFixed(4))
        const estMonthlyUsd = Number((inM * (1 - hitRate) * effIn + inM * hitRate * effCached + outM * effOut).toFixed(4))
        return {
          ...m,
          effective_input_usd: effIn,
          effective_cached_usd: effCached,
          effective_output_usd: effOut,
          est_monthly_usd: estMonthlyUsd,
          est_monthly_cny: Number((estMonthlyUsd * fx).toFixed(2)),
        }
      })
      .sort((a, b) => a.est_monthly_usd - b.est_monthly_usd)

    c.header('Access-Control-Allow-Origin', '*')
    return c.json({
      updated: PRICING_UPDATED,
      fx_cny_per_usd: fx,
      workload: { input_m_tokens: inM, output_m_tokens: outM, cache_hit_pct: cacheHit, off_peak: useOffPeak, batch: useBatch },
      total: items.length,
      items,
    })
  })

  app.get('/api/subscriptions', (c) => {
    const product = (c.req.query('product') || 'all').toLowerCase()
    const fx = Math.max(1, Number(c.req.query('fx') ?? DEFAULT_FX_CNY) || DEFAULT_FX_CNY)
    const items = SUBSCRIPTION_PLANS
      .filter((p) => product === 'all' || p.product === product)
      .map((p) => ({
        ...p,
        regions: [...p.regions]
          .sort((a, b) => a.usdEst - b.usdEst)
          .map((r) => ({ ...r, cnyEst: Math.round(r.usdEst * fx) })),
      }))
    c.header('Access-Control-Allow-Origin', '*')
    return c.json({ updated: PRICING_UPDATED, fx_cny_per_usd: fx, total: items.length, items })
  })

  app.get('/pricing.json', (c) => {
    c.header('Access-Control-Allow-Origin', '*')
    return c.json({
      updated: PRICING_UPDATED,
      fx_cny_per_usd: DEFAULT_FX_CNY,
      unit: 'USD per 1M tokens',
      models: PRICING_MODELS,
      subscriptions: SUBSCRIPTION_PLANS,
    })
  })
  app.get('/pricing.md', (c) => {
    const lines = [
      '# FreeTokenBox — LLM API Pricing & Global Subscription Comparison',
      '',
      `Updated: ${PRICING_UPDATED} | Reference FX: 1 USD = ${DEFAULT_FX_CNY} CNY | Unit: USD per 1M tokens`,
      '',
      '## Official LLM API Rates',
      '',
      '| Model | Provider | Tier | Input | Cached | Output | Off-Peak | Batch | Payment | Source |',
      '|---|---|---|---:|---:|---:|---|---|---|---|',
      ...PRICING_MODELS.map(
        (m) =>
          `| ${m.model} | ${m.providerEn} | ${m.tier} | $${m.inputUsd.toFixed(3)} | $${(m.cachedUsd ?? m.inputUsd).toFixed(3)} | $${m.outputUsd.toFixed(3)} | ${m.offPeakFactor < 1 ? '50%' : '—'} | ${m.batchFactor ? '50%' : '—'} | ${m.paymentEn} | ${m.url} |`,
      ),
      '',
      '## Official Global AI Subscriptions (Selected Regions)',
      '',
      '| Plan | Provider | US Official | Lowest Official Region | Est. USD | Source |',
      '|---|---|---:|---|---:|---|',
      ...SUBSCRIPTION_PLANS.map((p) => {
        const low = [...p.regions].sort((a, b) => a.usdEst - b.usdEst)[0]
        return `| ${p.name} | ${p.provider} | $${p.usUsd} | ${low.en} (${low.local}) | $${low.usdEst.toFixed(2)} | ${p.officialUrl} |`
      }),
    ]
    return c.text(lines.join('\n') + '\n', 200, { 'Content-Type': 'text/markdown; charset=utf-8' })
  })
}
