// AI 模型真伪与 API 照妖镜（/verify 与 /en/verify）
// 100% 浏览器本地直连目标 API（Key 绝不经由 FreeTokenBox 服务器）：
// 5 项透明探针：回传模型 ID/指纹核对、TTFT/TPS 流式测速、Usage 虚标检测、Tool-Calling 透传测试、1-355 随机整数行为分布指纹。

import { html, raw } from 'hono/html'
import { layout } from './templates.js'
import { siteUrl } from './content.js'
import { lp } from './i18n.js'

export const VERIFY_UPDATED = '2026-12-21'

const VERIFY_CSS = `
.vf-hero { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 26px 28px; margin-bottom: 20px; box-shadow: var(--shadow-card); }
.vf-kicker { display: inline-flex; align-items: center; gap: 8px; font: 600 12px/1 var(--font-mono); color: var(--accent-ink); background: var(--accent-soft); border: 1px solid var(--accent-border); padding: 6px 11px; border-radius: 999px; margin-bottom: 12px; }
.vf-hero h1 { margin: 0 0 10px; font-size: clamp(24px, 3.6vw, 36px); line-height: 1.2; letter-spacing: -0.025em; }
.vf-hero p { margin: 0; color: var(--muted); max-width: 74ch; font-size: 15.5px; line-height: 1.7; }
.vf-card { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 22px 24px; margin-bottom: 18px; box-shadow: var(--shadow-card); }
.vf-card h2 { margin: 0 0 12px; font-size: 18px; font-weight: 750; }
.vf-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.vf-field { display: flex; flex-direction: column; gap: 5px; }
.vf-field label { font-size: 12.5px; color: var(--muted); font-weight: 600; }
.vf-field input, .vf-field select { width: 100%; padding: 9px 11px; border-radius: 10px; border: 1px solid var(--border-strong); background: var(--bg); color: var(--text); font: 500 13.5px var(--font-mono); }
.vf-actions { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-top: 14px; }
.vf-note { font-size: 13px; color: var(--muted); line-height: 1.65; margin: 10px 0 0; }
.vf-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-bottom: 18px; }
.vf-kpi { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 14px 16px; }
.vf-kpi.ok { background: var(--accent-soft); border-color: var(--accent-border); }
.vf-kpi.warn { background: rgba(245,158,11,0.12); border-color: rgba(245,158,11,0.35); }
.vf-kpi span { display: block; font-size: 12px; color: var(--muted); margin-bottom: 4px; }
.vf-kpi strong { display: block; font: 750 20px/1.25 var(--font-mono); color: var(--text); }
.vf-kpi small { display: block; font-size: 12px; color: var(--muted); margin-top: 3px; }
.vf-probes { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); gap: 14px; margin-bottom: 18px; }
.vf-probe { background: var(--bg); border: 1px solid var(--border); border-radius: 12px; padding: 15px 16px; }
.vf-probe-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; }
.vf-probe-head h3 { margin: 0; font-size: 14.5px; font-weight: 700; }
.vf-pill { font: 600 11px/1 var(--font-mono); padding: 4px 8px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface-2); color: var(--muted); }
.vf-pill.pass { background: var(--accent-soft); color: var(--accent-ink); border-color: var(--accent-border); }
.vf-pill.warn { background: rgba(245,158,11,0.15); color: #b45309; border-color: rgba(245,158,11,0.35); }
.vf-pill.fail { background: rgba(239,68,68,0.14); color: #b91c1c; border-color: rgba(239,68,68,0.35); }
@media (prefers-color-scheme: dark) { .vf-pill.warn { color: #fcd34d; } .vf-pill.fail { color: #fca5a5; } }
.vf-bars { display: grid; grid-template-columns: repeat(10, 1fr); gap: 6px; align-items: end; height: 96px; margin-top: 12px; padding-top: 8px; }
.vf-bar-col { display: flex; flex-direction: column; align-items: center; gap: 4px; height: 100%; justify-content: flex-end; }
.vf-bar { width: 100%; background: var(--accent); border-radius: 4px 4px 0 0; min-height: 3px; transition: height .2s ease; }
.vf-bar-lbl { font: 600 11px var(--font-mono); color: var(--muted); }
.vf-log { margin: 10px 0 0; background: var(--code-bg); border: 1px solid var(--border); border-radius: 10px; padding: 12px 14px; font: 12px/1.6 var(--font-mono); color: var(--text); max-height: 280px; overflow: auto; white-space: pre-wrap; word-break: break-word; }
@media (max-width: 820px) {
  .vf-grid { grid-template-columns: 1fr; }
  .vf-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .vf-hero, .vf-card { padding: 18px; }
}
`

function verifyScript(lang) {
  const isEn = lang === 'en'
  return `(function(){
    var isEn = ${JSON.stringify(isEn)};
    var get = function(id){ return document.getElementById(id); };
    var busy = false;

    function setPill(id, cls, text) {
      var el = get(id);
      if (!el) return;
      el.className = 'vf-pill ' + cls;
      el.textContent = text;
    }

    function renderDigitBars(nums) {
      var counts = [0,0,0,0,0,0,0,0,0,0];
      nums.forEach(function(n){ counts[Math.abs(n) % 10]++; });
      var max = Math.max.apply(null, counts.concat([1]));
      var wrap = get('vfBars');
      wrap.innerHTML = counts.map(function(c, d){
        var h = Math.max(4, Math.round((c / max) * 76));
        return '<div class="vf-bar-col" title="Digit ' + d + ': ' + c + '"><div class="vf-bar" style="height:' + h + 'px"></div><span class="vf-bar-lbl">' + d + '</span></div>';
      }).join('');
      var uniq = new Set(nums).size;
      var mean = nums.length ? (nums.reduce(function(a,b){return a+b;},0) / nums.length).toFixed(1) : '–';
      var freq = {};
      nums.forEach(function(n){ freq[n] = (freq[n] || 0) + 1; });
      var top = Object.entries(freq).sort(function(a,b){ return b[1] - a[1]; }).slice(0, 5).map(function(x){ return x[0] + '(' + x[1] + ')'; }).join(', ');
      get('vfDistStats').textContent = nums.length
        ? (isEn
          ? 'Extracted ' + nums.length + ' ints (unique: ' + uniq + ', mean: ' + mean + ', top repeats: ' + (top || 'none') + ')'
          : '共提取 ' + nums.length + ' 个整数（去重 ' + uniq + ' 个，均值 ' + mean + '，高频数字：' + (top || '无') + '）')
        : (isEn ? 'No valid integers extracted.' : '未提取到有效整数序列。');
    }

    function renderReport(rep) {
      get('vfResults').hidden = false;
      get('kpiModel').textContent = rep.returnedModel || '–';
      get('kpiModelSub').textContent = rep.modelMatch
        ? (isEn ? 'Matches requested model' : '与请求模型一致')
        : (isEn ? 'Differs from requested: ' + rep.requestedModel : '与请求值不同：' + rep.requestedModel);
      get('kpiTtft').textContent = rep.ttftMs != null ? rep.ttftMs + ' ms' : '–';
      get('kpiTps').textContent = rep.tps != null ? rep.tps.toFixed(1) + ' tok/s' : '–';
      get('kpiUsage').textContent = rep.usageRatio != null ? rep.usageRatio.toFixed(2) + 'x' : '–';
      get('kpiUsageSub').textContent = rep.usageNote || '';

      setPill('p1Status', rep.modelMatch ? 'pass' : 'warn', rep.modelMatch ? (isEn ? 'MATCH' : '一致') : (isEn ? 'MISMATCH' : '不一致'));
      get('p1Body').textContent = rep.p1Detail;

      setPill('p2Status', rep.toolPassed ? 'pass' : 'fail', rep.toolPassed ? (isEn ? 'SUPPORTED' : '支持透传') : (isEn ? 'FAILED' : '异常/未透传'));
      get('p2Body').textContent = rep.p2Detail;

      var usageOk = rep.usageRatio != null && rep.usageRatio >= 0.55 && rep.usageRatio <= 1.85;
      setPill('p3Status', rep.usageRatio == null ? 'warn' : (usageOk ? 'pass' : 'warn'), rep.usageRatio == null ? (isEn ? 'N/A' : '未返回') : (usageOk ? (isEn ? 'NORMAL' : '正常范围') : (isEn ? 'SUSPECT' : '疑似虚标')));
      get('p3Body').textContent = rep.p3Detail;

      setPill('p4Status', rep.nums.length >= 60 ? 'pass' : 'warn', rep.nums.length + (isEn ? ' ints' : ' 个整数'));
      renderDigitBars(rep.nums);

      get('vfRaw').textContent = JSON.stringify(rep.raw, null, 2);
    }

    async function callChat(baseUrl, apiKey, payload) {
      var cleanBase = baseUrl.replace(/\\/+$/, '');
      var url = cleanBase.endsWith('/chat/completions') ? cleanBase : cleanBase + '/chat/completions';
      var t0 = performance.now();
      var res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + apiKey
        },
        body: JSON.stringify(payload)
      });
      var ttft = Math.round(performance.now() - t0);
      var text = await res.text();
      if (!res.ok) {
        throw new Error('HTTP ' + res.status + ': ' + text.slice(0, 260));
      }
      var json = JSON.parse(text);
      var totalMs = Math.round(performance.now() - t0);
      return { json: json, ttftMs: ttft, totalMs: totalMs, status: res.status };
    }

    async function runLive() {
      if (busy) return;
      var baseUrl = get('vfBase').value.trim();
      var apiKey = get('vfKey').value.trim();
      var model = get('vfModel').value.trim();
      if (!baseUrl || !apiKey || !model) {
        get('vfStatus').textContent = isEn ? 'Enter Base URL, API Key, and Model ID first (or click Run Offline Demo).' : '请先填写 Base URL、API Key 和 Model ID（或点击「离线演示」查看效果）。';
        return;
      }
      busy = true;
      get('vfRun').disabled = true;
      get('vfStatus').textContent = isEn ? 'Running Probe 1/3 (Metadata, Speed & Random-Int Fingerprint)…' : '正在运行探针 1/3（响应元数据、延迟与 1–355 随机整数行为指纹）…';
      try {
        var fpPrompt = 'Without using any code or tools, immediately write 120 random integers between 1 and 355 separated only by spaces. Do not write anything else.';
        var r1 = await callChat(baseUrl, apiKey, {
          model: model,
          temperature: 1,
          max_tokens: 600,
          messages: [{ role: 'user', content: fpPrompt }]
        });
        var content1 = (r1.json.choices && r1.json.choices[0] && r1.json.choices[0].message && r1.json.choices[0].message.content) || '';
        var nums = (content1.match(/\\b\\d{1,3}\\b/g) || []).map(Number).filter(function(n){ return n >= 1 && n <= 355; });
        var returnedModel = r1.json.model || '';
        var sysFp = r1.json.system_fingerprint || 'none';
        var respId = r1.json.id || 'none';
        var modelMatch = returnedModel && (returnedModel === model || returnedModel.indexOf(model) !== -1 || model.indexOf(returnedModel) !== -1);

        var usage = r1.json.usage || {};
        var estOut = Math.max(1, Math.round(content1.length / 3.5));
        var reportedOut = typeof usage.completion_tokens === 'number' ? usage.completion_tokens : null;
        var usageRatio = reportedOut != null ? reportedOut / estOut : null;
        var tps = reportedOut != null && r1.totalMs > 0 ? (reportedOut / (r1.totalMs / 1000)) : null;

        get('vfStatus').textContent = isEn ? 'Running Probe 2/3 (Tool-Calling / Function Schema passthrough)…' : '正在运行探针 2/3（Function Calling / Tool-Use 透传检测）…';
        var toolPassed = false;
        var toolNote = '';
        try {
          var r2 = await callChat(baseUrl, apiKey, {
            model: model,
            max_tokens: 180,
            messages: [{ role: 'user', content: 'Call the get_weather tool for Tokyo right now.' }],
            tools: [{
              type: 'function',
              function: {
                name: 'get_weather',
                description: 'Get current weather for a city',
                parameters: { type: 'object', properties: { city: { type: 'string' } }, required: ['city'] }
              }
            }],
            tool_choice: 'auto'
          });
          var msg2 = r2.json.choices && r2.json.choices[0] && r2.json.choices[0].message;
          var calls = msg2 && msg2.tool_calls;
          toolPassed = Array.isArray(calls) && calls.length > 0 && calls[0].function && calls[0].function.name === 'get_weather';
          toolNote = toolPassed
            ? (isEn ? 'Returned valid structured tool_call: get_weather(' + (calls[0].function.arguments || '') + ')' : '正确返回结构化 tool_call：get_weather(' + (calls[0].function.arguments || '') + ')')
            : (isEn ? 'Endpoint returned plain text instead of structured tool_calls (possible stripped schema or downgraded model).' : '接口未返回结构化 tool_calls（可能未透传 tools 参数或被降级为弱模型）。');
        } catch (err2) {
          toolNote = (isEn ? 'Tool-calling probe error: ' : 'Tool-Calling 探针报错：') + err2.message;
        }

        renderReport({
          requestedModel: model,
          returnedModel: returnedModel,
          modelMatch: modelMatch,
          ttftMs: r1.ttftMs,
          tps: tps,
          usageRatio: usageRatio,
          usageNote: reportedOut != null ? ('reported ' + reportedOut + ' vs est ~' + estOut + ' tok') : (isEn ? 'No usage field returned' : '接口未返回 usage 字段'),
          p1Detail: 'response.model=' + (returnedModel || 'empty') + ' | id=' + respId + ' | system_fingerprint=' + sysFp,
          toolPassed: toolPassed,
          p2Detail: toolNote,
          p3Detail: reportedOut != null
            ? (isEn ? 'Prompt: ' + (usage.prompt_tokens ?? '?') + ' tok, Completion: ' + reportedOut + ' tok (char heuristic ~' + estOut + ' tok, ratio ' + usageRatio.toFixed(2) + 'x).' : 'Prompt: ' + (usage.prompt_tokens ?? '?') + ' tok，Completion: ' + reportedOut + ' tok（字符粗估 ~' + estOut + ' tok，比值 ' + usageRatio.toFixed(2) + 'x）。')
            : (isEn ? 'Upstream omitted usage tokens.' : '上游未返回 usage 计费明细。'),
          nums: nums,
          raw: { probe1_meta: { id: respId, model: returnedModel, system_fingerprint: sysFp, usage: usage, totalMs: r1.totalMs }, sample_ints: nums.slice(0, 40) }
        });
        get('vfStatus').textContent = isEn ? 'All browser-local probes completed.' : '全部本地直连探针检测完成。';
      } catch (err) {
        get('vfStatus').textContent = (isEn ? 'Request failed (check CORS or API key): ' : '直连请求失败（请检查接口是否允许浏览器 CORS 或 Key 是否有效）：') + err.message;
      } finally {
        busy = false;
        get('vfRun').disabled = false;
      }
    }

    function runDemo() {
      var demoNums = [17,42,89,134,217,283,319,64,193,248,73,118,267,304,51,147,229,341,83,162,205,274,39,126,184,259,312,47,93,158,213,287,336,68,142,197,243,318,27,104,173,238,294,56,137,189,264,327,71,119,176,251,308,43,97,154,221,279,344,62,131,187,246,315,29,108,167,234,291,53,129,183,257,323,77,123,179,249,306,49,91,152,219,277,339,67,139,191,247,317,37,113,171,237,297,59,127,181,253,321];
      renderReport({
        requestedModel: 'claude-sonnet-5-5',
        returnedModel: 'claude-sonnet-5-5-20261101',
        modelMatch: true,
        ttftMs: 412,
        tps: 74.6,
        usageRatio: 1.04,
        usageNote: isEn ? 'reported 218 vs est ~210 tok (demo)' : '回传 218 vs 粗估 ~210 tok（演示）',
        p1Detail: 'response.model=claude-sonnet-5-5-20261101 | id=msg_01DemoSample | system_fingerprint=fp_demo_verified',
        toolPassed: true,
        p2Detail: isEn ? 'Returned valid structured tool_call: get_weather({"city":"Tokyo"})' : '正确返回结构化 tool_call：get_weather({"city":"Tokyo"})',
        p3Detail: isEn ? 'Prompt: 34 tok, Completion: 218 tok (ratio 1.04x — consistent with official tokenizer).' : 'Prompt: 34 tok，Completion: 218 tok（比值 1.04x，与官方分词口径一致）。',
        nums: demoNums,
        raw: { mode: 'offline-demo', note: 'Simulated output showing what a healthy non-downgraded endpoint looks like.', sample_ints: demoNums.slice(0, 30) }
      });
      get('vfStatus').textContent = isEn ? 'Showing offline demo report. Enter your own endpoint to run live browser-local probes.' : '当前为离线演示结果；填入你的 Base URL 与 Key 即可发起浏览器本地直连检测。';
    }

    get('vfRun').addEventListener('click', runLive);
    get('vfDemo').addEventListener('click', runDemo);
  })();`
}

function renderVerifyPage(lang, env) {
  const isEn = lang === 'en'
  const t = (zh, en) => (isEn ? en : zh)
  const path = '/verify'
  const name = t(
    'AI 模型真伪与 API 照妖镜（浏览器直连检测）',
    'LLM API Model Fingerprint & Downgrade Inspector (Browser-Local)',
  )
  const description = t(
    '怀疑低价中转站偷偷换套壳假模型、降智或虚标 Token？100% 浏览器本地直连你的 OpenAI 兼容 API（Key 绝不上传本站），一键跑响应元数据核对、TTFT/TPS 测速、Usage 虚标比对、Tool-Calling 透传与 1–355 随机整数行为指纹。',
    'Suspect an API relay is silently downgrading models or inflating token usage? Run 100% browser-local probes (your key never touches our server) for model ID verification, TTFT/TPS latency, usage ratio checks, tool-calling passthrough, and random-integer behavioral fingerprinting.',
  )

  const body = html`
    <style>${raw(VERIFY_CSS)}</style>
    <section class="vf-hero">
      <div class="vf-kicker">${t('100% 浏览器直连 · Key 绝不经由本站服务器 · 更新于 ' + VERIFY_UPDATED, '100% Client-Side Direct Fetch · Zero Key Logging · Updated ' + VERIFY_UPDATED)}</div>
      <h1>${name}</h1>
      <p>${t(
        '买了便宜中转 API 担心被“降智换壳”或“虚报 Token”？填入你的 OpenAI 兼容端点与临时测试 Key，浏览器直接向目标地址发起 2 条极短探针请求，透明呈现回传模型名、Tool-Call 支持度、Token 虚标比值与 1–355 随机整数行为分布指纹。',
        'Test any OpenAI-compatible endpoint directly from your browser: inspect returned model IDs, measure latency & speed, check usage inflation, verify structured tool-calling passthrough, and plot a 1–355 random-integer behavioral fingerprint.',
      )}</p>
    </section>

    <section class="vf-card">
      <h2>${t('配置待测 API 端点（仅在当前浏览器内存使用）', 'Configure Target Endpoint (In-Browser Only)')}</h2>
      <div class="vf-grid">
        <div class="vf-field">
          <label for="vfBase">Base URL (OpenAI Compatible)</label>
          <input id="vfBase" type="url" placeholder="https://api.openai.com/v1" value="https://openrouter.ai/api/v1" />
        </div>
        <div class="vf-field">
          <label for="vfModel">Model ID</label>
          <input id="vfModel" type="text" placeholder="gpt-6.2-sol / claude-sonnet-5-5 / deepseek-chat" value="deepseek/deepseek-chat:free" />
        </div>
        <div class="vf-field">
          <label for="vfKey">${t('API Key（测试完建议随时撤销/轮换）', 'API Key (use a scoped/revocable test key)')}</label>
          <input id="vfKey" type="password" autocomplete="off" placeholder="sk-..." />
        </div>
      </div>
      <div class="vf-actions">
        <button type="button" id="vfRun" class="btn">${t('开始本地直连检测', 'Run Live Browser Probes')}</button>
        <button type="button" id="vfDemo" class="btn btn-quiet">${t('查看离线演示报告', 'Run Offline Demo')}</button>
        <span id="vfStatus" class="vf-note" style="margin:0" role="status"></span>
      </div>
      <p class="vf-note">${t(
        '隐私与技术说明：请求完全由你本机浏览器 fetch 发出，FreeTokenBox 后端不接收也不存储任何 API Key。若部分中转站未开启 CORS 跨域头，浏览器会阻止前端直连，此时请用本地 curl 或脚本复测。',
        'Privacy note: Requests go directly from your browser to the target endpoint; FreeTokenBox never sees or stores your key. If a relay blocks browser CORS headers, test via local curl/CLI instead.',
      )}</p>
    </section>

    <div id="vfResults" hidden>
      <div class="vf-kpis">
        <div class="vf-kpi ok">
          <span>${t('实际回传 Model', 'Returned Model')}</span>
          <strong id="kpiModel" style="font-size:15px;word-break:break-all">–</strong>
          <small id="kpiModelSub"></small>
        </div>
        <div class="vf-kpi">
          <span>${t('响应耗时 (RTT)', 'Response Time')}</span>
          <strong id="kpiTtft">–</strong>
          <small>${t('含网络往返与首包', 'Network + generation')}</small>
        </div>
        <div class="vf-kpi">
          <span>${t('估算吞吐速度', 'Est. Throughput')}</span>
          <strong id="kpiTps">–</strong>
          <small>${t('基于回传 completion_tokens', 'From reported tokens')}</small>
        </div>
        <div class="vf-kpi">
          <span>${t('Token 计费比值', 'Usage Ratio')}</span>
          <strong id="kpiUsage">–</strong>
          <small id="kpiUsageSub"></small>
        </div>
      </div>

      <div class="vf-probes">
        <div class="vf-probe">
          <div class="vf-probe-head">
            <h3>${t('1. 响应元数据与模型名核对', '1. Response Metadata & Model ID')}</h3>
            <span id="p1Status" class="vf-pill">–</span>
          </div>
          <p id="p1Body" class="vf-note" style="margin:0;font-family:var(--font-mono)"></p>
        </div>
        <div class="vf-probe">
          <div class="vf-probe-head">
            <h3>${t('2. Tool-Calling 函数调用透传', '2. Tool-Calling Passthrough')}</h3>
            <span id="p2Status" class="vf-pill">–</span>
          </div>
          <p id="p2Body" class="vf-note" style="margin:0"></p>
        </div>
        <div class="vf-probe">
          <div class="vf-probe-head">
            <h3>${t('3. Usage Token 虚标核验', '3. Usage Inflation Check')}</h3>
            <span id="p3Status" class="vf-pill">–</span>
          </div>
          <p id="p3Body" class="vf-note" style="margin:0"></p>
        </div>
      </div>

      <section class="vf-card">
        <div class="vf-probe-head">
          <h2 style="margin:0">${t('4. 1–355 随机整数行为分布指纹（末位 0–9 偏好直方图）', '4. 1–355 Random-Integer Behavioral Fingerprint (Last-Digit Distribution)')}</h2>
          <span id="p4Status" class="vf-pill">–</span>
        </div>
        <p id="vfDistStats" class="vf-note"></p>
        <div id="vfBars" class="vf-bars" aria-label="Digit distribution histogram"></div>
        <pre id="vfRaw" class="vf-log"></pre>
      </section>
    </div>

    <article class="vf-card">
      <h2>${t('理性看待「模型指纹检测」：原理与科学边界', 'How Behavioral Model Fingerprinting Works (and Its Limits)')}</h2>
      <ul>
        <li><strong>${t('为什么写随机数能露出马脚？', 'Why random-integer sampling reveals model bias')}</strong>：${t(
          '大模型并非真随机数发生器。当禁止使用代码解释器并要求连续输出 1–355 整数时，不同基座模型在数字区间、末位偏好与重复模式上会呈现高度稳定的采样分布特征。',
          'LLMs are probabilistic token predictors, not true RNGs. Asking a model to output 100+ integers in 1–355 without code exposes distinctive digit-preference and repetition patterns.',
        )}</li>
        <li><strong>${t('为什么 Tool-Calling 与 Usage 核对更“硬核”？', 'Why Tool-Calling & Usage checks are hard signals')}</strong>：${t(
          '许多低价套壳中转为了省钱会悄悄把请求转发到不支持严格 Function Calling 的小模型，或篡改 usage 字段按高倍率计费；这两项探针能直接抓出接口级异常。',
          'Budget relays often strip tool schemas or inflate completion_tokens billing. Checking structured tool_calls and usage-to-character ratios catches concrete integration downgrades.',
        )}</li>
        <li><strong>${t('科学边界（避免误判）', 'Important scientific caveat')}</strong>：${t(
          '行为分布相似只能作为“疑似线索”，不能仅凭文本偏好就 100% 断定“套壳”（例如经过蒸馏微调的模型也会呈现接近教师模型的行为分布）。生产关键业务请优先选择 ',
          'Behavioral similarity is a heuristic signal, not cryptographic proof—distilled models can share output distributions with teacher models. For production reliability, prefer official direct endpoints on our ',
        )}<a href="${lp(lang, '/pricing')}">${t('官方大模型充值比价中心', 'Official LLM API Pricing Center')}</a>。</li>
      </ul>
      <p class="vf-note" style="margin-top:12px">
        ${t('外部专业基准参考：', 'External specialized fingerprint benchmark: ')}<a href="https://lm.ikale.io" target="_blank" rel="noopener noreferrer">lm.ikale.io (Dubias 模型指纹检测) ↗</a>
      </p>
    </article>

    <script id="verify-probe-script">${raw(verifyScript(lang))}</script>
  `

  return layout({
    title: name + ' · FreeTokenBox',
    description,
    path,
    env,
    lang,
    breadcrumbs: [{ name: t('首页', 'Home'), url: '/' }, { name: t('模型真伪检测', 'API Verify') }],
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name,
      url: siteUrl(env) + lp(lang, path),
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      dateModified: VERIFY_UPDATED,
    },
    body,
  })
}

export function registerVerify(app) {
  app.get('/verify', (c) => c.html(renderVerifyPage('zh', c.env)))
  app.get('/en/verify', (c) => c.html(renderVerifyPage('en', c.env)))
}
