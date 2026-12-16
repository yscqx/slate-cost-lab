(function () {
  "use strict";

  const OFFICIAL_SOURCES = [
    { name: "Anthropic", url: "https://www.anthropic.com/pricing" },
    { name: "OpenAI", url: "https://openai.com/api/pricing" },
    { name: "Google Gemini", url: "https://ai.google.dev/pricing" },
    { name: "DeepSeek", url: "https://api-docs.deepseek.com/quick_start/pricing" },
    { name: "阿里云百炼", url: "https://help.aliyun.com/zh/model-studio/getting-started/models" },
    { name: "火山方舟", url: "https://www.volcengine.com/docs/82379/1099320" },
  ];

  // Reference preset defaults in USD (editable by user; verify on official console before formal quote).
  const MODEL_OPTIONS = [
    {
      id: "claude-sonnet-5-5",
      labelCn: "Claude Sonnet 5.5 -> Haiku 5.5（参考预设）",
      labelEn: "Claude Sonnet 5.5 -> Haiku 5.5 (Ref)",
      inPer1M: 2.00,
      cachePer1M: 0.10,
      outPer1M: 10.00,
      fastName: "Claude Haiku 5.5",
      fastInPer1M: 0.10,
      fastCachePer1M: 0.01,
      fastOutPer1M: 0.50,
      cacheThreshold: 1024,
      batchDiscountPct: 50,
    },
    {
      id: "claude-opus-5-5",
      labelCn: "Claude Opus 5.5 -> Haiku 5.5（参考预设）",
      labelEn: "Claude Opus 5.5 -> Haiku 5.5 (Ref)",
      inPer1M: 4.00,
      cachePer1M: 0.20,
      outPer1M: 20.00,
      fastName: "Claude Haiku 5.5",
      fastInPer1M: 0.10,
      fastCachePer1M: 0.01,
      fastOutPer1M: 0.50,
      cacheThreshold: 1024,
      batchDiscountPct: 50,
    },
    {
      id: "gpt-5.4",
      labelCn: "GPT-5.4 -> GPT-5 mini（参考预设）",
      labelEn: "GPT-5.4 -> GPT-5 mini (Ref)",
      inPer1M: 2.50,
      cachePer1M: 0.25,
      outPer1M: 15.00,
      fastName: "GPT-5 mini",
      fastInPer1M: 0.25,
      fastCachePer1M: 0.025,
      fastOutPer1M: 2.00,
      cacheThreshold: 1024,
      batchDiscountPct: 50,
    },
    {
      id: "gpt-5",
      labelCn: "GPT-5 -> GPT-5 mini（参考预设）",
      labelEn: "GPT-5 -> GPT-5 mini (Ref)",
      inPer1M: 1.25,
      cachePer1M: 0.125,
      outPer1M: 10.00,
      fastName: "GPT-5 mini",
      fastInPer1M: 0.25,
      fastCachePer1M: 0.025,
      fastOutPer1M: 2.00,
      cacheThreshold: 1024,
      batchDiscountPct: 50,
    },
    {
      id: "gpt-4o",
      labelCn: "GPT-4o -> GPT-5 mini（参考预设）",
      labelEn: "GPT-4o -> GPT-5 mini (Ref)",
      inPer1M: 2.50,
      cachePer1M: 1.25,
      outPer1M: 10.00,
      fastName: "GPT-5 mini",
      fastInPer1M: 0.25,
      fastCachePer1M: 0.025,
      fastOutPer1M: 2.00,
      cacheThreshold: 1024,
      batchDiscountPct: 50,
    },
    {
      id: "gemini-4-neon",
      labelCn: "Gemini 4 Neon -> Gemini 3.8 Flash（参考预设）",
      labelEn: "Gemini 4 Neon -> Gemini 3.8 Flash (Ref)",
      inPer1M: 3.00,
      cachePer1M: 0.15,
      outPer1M: 15.00,
      fastName: "Gemini 3.8 Flash",
      fastInPer1M: 0.75,
      fastCachePer1M: 0.075,
      fastOutPer1M: 3.75,
      cacheThreshold: 2048,
      batchDiscountPct: 50,
    },
    {
      id: "deepseek-v4-pro",
      labelCn: "DeepSeek-V4-Pro -> DeepSeek-V4.1-Flash（参考预设）",
      labelEn: "DeepSeek-V4-Pro -> DeepSeek-V4.1-Flash (Ref)",
      inPer1M: 1.32,
      cachePer1M: 0.044,
      outPer1M: 3.96,
      fastName: "DeepSeek-V4.1-Flash",
      fastInPer1M: 0.30,
      fastCachePer1M: 0.006,
      fastOutPer1M: 1.20,
      cacheThreshold: 1024,
      batchDiscountPct: 0,
    },
    {
      id: "qwen4-max",
      labelCn: "阿里云百炼 Qwen4-Max -> Qwen-Flash（参考预设）",
      labelEn: "Bailian Qwen4-Max -> Qwen-Flash (Ref)",
      inPer1M: 10.00 / 7.20,
      cachePer1M: 1.00 / 7.20,
      outPer1M: 30.00 / 7.20,
      fastName: "Qwen-Flash",
      fastInPer1M: 0.15 / 7.20,
      fastCachePer1M: 0.015 / 7.20,
      fastOutPer1M: 1.50 / 7.20,
      cacheThreshold: 1024,
      batchDiscountPct: 0,
    },
    {
      id: "doubao-seed-2.1-pro",
      labelCn: "火山方舟 Doubao-Seed-2.1-Pro -> 2.2-Turbo（参考预设）",
      labelEn: "Volcano Ark Doubao-Seed-2.1-Pro -> 2.2-Turbo (Ref)",
      inPer1M: 6.00 / 7.20,
      cachePer1M: 1.20 / 7.20,
      outPer1M: 30.00 / 7.20,
      fastName: "Doubao-Seed-2.2-Turbo",
      fastInPer1M: 3.00 / 7.20,
      fastCachePer1M: 0.15 / 7.20,
      fastOutPer1M: 15.00 / 7.20,
      cacheThreshold: 1024,
      batchDiscountPct: 0,
    },
  ];

  const SCENARIO_PRESETS = [
    {
      id: "support_rag",
      nameCn: "客服 / RAG 知识库（高改造价值）",
      nameEn: "Support / RAG Agent (High ROI)",
      modelId: "claude-sonnet-5-5",
      reqs: 180000,
      inTok: 4200,
      outTok: 320,
      prefixRatio: 70,
      curCache: 5,
      simplePct: 55,
      batchPct: 15,
      wastePct: 12,
      retryRecoveryPct: 75,
      setupFeeUsd: 590,
    },
    {
      id: "long_output",
      nameCn: "长输出写作（反例 · 谨慎改造）",
      nameEn: "Long-Output Writing (Caution)",
      modelId: "gpt-5.4",
      reqs: 40000,
      inTok: 600,
      outTok: 2200,
      prefixRatio: 20,
      curCache: 0,
      simplePct: 0,
      batchPct: 0,
      wastePct: 0,
      retryRecoveryPct: 75,
      setupFeeUsd: 590,
    },
    {
      id: "low_spend",
      nameCn: "低消耗项目（反例 · 无需花钱改）",
      nameEn: "Low Spend (Skip Paid Audit)",
      modelId: "deepseek-v4-pro",
      reqs: 25000,
      inTok: 1200,
      outTok: 200,
      prefixRatio: 40,
      curCache: 30,
      simplePct: 15,
      batchPct: 0,
      wastePct: 2,
      retryRecoveryPct: 75,
      setupFeeUsd: 390,
    },
    {
      id: "cn_bailian",
      nameCn: "国内客服/CRM 工作流（百炼 Qwen）",
      nameEn: "CN Workflow (Bailian Qwen)",
      modelId: "qwen4-max",
      reqs: 240000,
      inTok: 3800,
      outTok: 260,
      prefixRatio: 65,
      curCache: 0,
      simplePct: 60,
      batchPct: 0,
      wastePct: 10,
      retryRecoveryPct: 75,
      setupFeeUsd: 2499 / 7.20,
    },
  ];

  const DEMO_CASE = {
    before: {
      monthlyUsd: 3840,
      cacheHitPct: 6.2,
      wasteUsd: 540,
      availabilityPct: 98.4,
      keys: [
        { alias: "support-agent-prod", model: "Claude Sonnet 5.5", beforeUsd: 1380, afterUsd: 495, capUsd: 600, cachePct: 4.1, statusBefore: "uncapped", statusAfter: "ok" },
        { alias: "sales-sdr-copilot", model: "GPT-5.4 -> GPT-5 mini", beforeUsd: 960, afterUsd: 265, capUsd: 400, cachePct: 0.0, statusBefore: "uncapped", statusAfter: "ok" },
        { alias: "nightly-ticket-tagger", model: "Claude Opus 5.5 -> Haiku 5.5 + Batch", beforeUsd: 780, afterUsd: 112, capUsd: 200, cachePct: 0.0, statusBefore: "uncapped", statusAfter: "ok" },
        { alias: "intern-sandbox-test", model: "Claude Sonnet 5.5 (Retry Loop)", beforeUsd: 540, afterUsd: 50, capUsd: 50, cachePct: 2.0, statusBefore: "runaway", statusAfter: "capped" },
        { alias: "eng-code-review", model: "Claude Haiku 5.5", beforeUsd: 180, afterUsd: 118, capUsd: 200, cachePct: 38.0, statusBefore: "ok", statusAfter: "ok" },
      ],
    },
    after: {
      monthlyUsd: 1040,
      cacheHitPct: 84.5,
      wasteUsd: 0,
      availabilityPct: 99.94,
    },
    savingsParts: [
      { key: "routing", usd: 1185, color: "fill-accent" },
      { key: "cache", usd: 890, color: "fill-green" },
      { key: "guardrail", usd: 490, color: "fill-amber" },
      { key: "batch", usd: 235, color: "fill-muted" },
    ],
  };

  const ALERTS = {
    cn: [
      "[飞书/企微 Webhook 告警] 触发网关预算熔断\n- Sub-Key: intern-sandbox-test\n- 本月已消耗: $50.00 / 预算上限 $50.00 (100.0%)\n- 异常特征: 60 秒内连续触发 42 次 HTTP 429 重试\n- 网关动作: 已阻断该 Key 请求，未影响其他业务线",
      "[Telegram / 飞书降级告警] 主上游异常，已自动切换备用路由\n- 业务线: support-agent-prod\n- 故障上游: anthropic/claude-sonnet-5-5 (5xx 错误率升至 14.2%)\n- 网关动作: 已切换至 Vertex AI / OpenRouter 官方备线，P95 延迟 1.4s",
      "[每日成本早报] 昨日 FinOps 摘要\n- 昨日总消耗: $34.10（处于预算区间）\n- Prompt Cache 命中率: 85.4%\n- 高占比 Key Top1: support-agent-prod ($16.20)",
    ],
    en: [
      "[Slack / Lark Webhook] Gateway Budget Breaker Triggered\n- Sub-Key: intern-sandbox-test\n- Monthly Spend: $50.00 / $50.00 Cap (100.0%)\n- Anomaly: 42 consecutive HTTP 429 retry calls in 60s\n- Action: Key blocked cleanly; production keys unaffected",
      "[Gateway Failover Alert] Upstream Spike -> Fallback Routed\n- Key: support-agent-prod\n- Primary: anthropic/claude-sonnet-5-5 (5xx rate hit 14.2%)\n- Action: Shifted traffic to official Vertex AI / OpenRouter fallback; P95 1.4s",
      "[Daily FinOps Digest] Yesterday Summary\n- Total Spend: $34.10 (Within budget)\n- Prompt Cache Hit Rate: 85.4%\n- Top Key: support-agent-prod ($16.20)",
    ],
  };

  const SERVICE_OFFERS = [
    {
      id: "audit",
      titleCn: "AI 账单深度体检",
      titleEn: "AI Spend Deep Audit",
      priceRmb: 399,
      priceUsd: 49,
      suffixCn: "",
      suffixEn: "",
      descCn: "脱敏日志全面审计 + 逐条 Prompt 定位 + 三档可落地改造清单（可抵扣实施费）",
      descEn: "Full redacted log audit + prompt prefix review + 3-tier remediation roadmap (credited toward build)",
    },
    {
      id: "gateway",
      titleCn: "企业多模型网关部署",
      titleEn: "Compliant BYOK Gateway",
      priceRmb: 1999,
      priceUsd: 490,
      suffixCn: "",
      suffixEn: "",
      descCn: "LiteLLM/New-API 部署 + 10 分钟 BYOK 开户 + 分 Key 预算熔断 + 群告警",
      descEn: "LiteLLM/New-API setup + 10-min BYOK onboarding + per-key budget caps + webhook alerts",
    },
    {
      id: "optimize",
      titleCn: "缓存及分流降本优化",
      titleEn: "Cache & Routing Overhaul",
      priceRmb: 2499,
      priceUsd: 790,
      suffixCn: "",
      suffixEn: "",
      descCn: "含网关部署 + 核心 Prompt Cache 前缀重构 + 大小模型分层与样本质量评测",
      descEn: "Gateway + prompt cache prefix refactoring + tiered routing + redacted sample quality eval",
    },
    {
      id: "retainer",
      titleCn: "月度技术托管与月报",
      titleEn: "Monthly FinOps Retainer",
      priceRmb: 999,
      priceUsd: 199,
      suffixCn: "/月起",
      suffixEn: "/mo+",
      descCn: "月度账单复盘报告 + 新模型路由调优 + 异常告警值守与轻工作流微调",
      descEn: "Monthly spend teardown report + routing tuning + alert coverage + light workflow updates",
    },
  ];

  // 40 anonymized sample records matching audit-engine/sample_logs.jsonl patterns
  const SAMPLE_LOGS = (() => {
    const rows = [];
    for (let i = 0; i < 12; i++) {
      rows.push({
        ts: `2026-12-16T04:01:${String(i * 4).padStart(2, "0")}Z`,
        api_key_alias: "support-agent-prod",
        model: "claude-sonnet-5-5",
        task_type: "support_qa",
        input_tokens: 4800 + (i % 4) * 140,
        cached_input_tokens: 0,
        static_prefix_tokens: 3800,
        output_tokens: 340 + (i % 3) * 35,
        status: 200,
        is_retry: false,
        system_prefix_sample: `2026-12-16T04:01:${String(i * 4).padStart(2, "0")}Z | req_882${i} | You are Acme Support Agent...`,
      });
    }
    for (let i = 0; i < 10; i++) {
      rows.push({
        ts: `2026-12-16T04:03:${String(i * 5).padStart(2, "0")}Z`,
        api_key_alias: "sales-sdr-copilot",
        model: "gpt-5.4",
        task_type: i % 2 === 0 ? "intent_classify" : "json_extract",
        input_tokens: 2550 + (i % 4) * 110,
        cached_input_tokens: 0,
        static_prefix_tokens: 1800,
        output_tokens: 150 + (i % 3) * 20,
        status: 200,
        is_retry: false,
        system_prefix_sample: `user_id=u_10${i} | Classify CRM lead intent into JSON...`,
      });
    }
    for (let i = 0; i < 5; i++) {
      rows.push({
        ts: `2026-12-16T04:05:${String(i * 10).padStart(2, "0")}Z`,
        api_key_alias: "nightly-tagger",
        model: "claude-opus-5-5",
        task_type: "ticket_tag",
        input_tokens: 3500 + i * 60,
        cached_input_tokens: 0,
        static_prefix_tokens: 2400,
        output_tokens: 120,
        status: 200,
        is_retry: false,
        is_async_eligible: true,
        system_prefix_sample: "Static taxonomy prompt v2",
      });
    }
    for (let i = 0; i < 5; i++) {
      rows.push({
        ts: `2026-12-16T04:06:5${i}Z`,
        api_key_alias: "intern-sandbox-test",
        model: "claude-sonnet-5-5",
        task_type: "agent_loop",
        input_tokens: 11800 + i * 250,
        cached_input_tokens: 0,
        static_prefix_tokens: 4000,
        output_tokens: 120,
        status: i === 4 ? 200 : i === 2 ? 500 : 429,
        is_retry: true,
        system_prefix_sample: "session_id=loop_1 | Autonomous test runner",
      });
    }
    for (let i = 0; i < 4; i++) {
      rows.push({
        ts: `2026-12-16T04:07:${String(i * 12).padStart(2, "0")}Z`,
        api_key_alias: "cn-ops-helper",
        model: "qwen4-max",
        task_type: "summary_short",
        input_tokens: 4000 + i * 110,
        cached_input_tokens: 0,
        static_prefix_tokens: 3100,
        output_tokens: 205,
        status: 200,
        is_retry: false,
        system_prefix_sample: `2026-12-16T04:07:${String(i * 12).padStart(2, "0")}Z | 客服工单摘要规则`,
      });
    }
    for (let i = 0; i < 4; i++) {
      rows.push({
        ts: `2026-12-16T04:08:${String(i * 12).padStart(2, "0")}Z`,
        api_key_alias: "eng-code-review",
        model: "claude-haiku-5-5",
        task_type: "pr_lint",
        input_tokens: 3200 + i * 80,
        cached_input_tokens: 2600,
        static_prefix_tokens: 2600,
        output_tokens: 380,
        status: 200,
        is_retry: false,
        system_prefix_sample: "Static PR checklist v4",
      });
    }
    return rows;
  })();

  const SIMPLE_TASK_RE = /(classify|extract|tag|summary|format|translate)/i;
  const VOLATILE_PREFIX_RE = /(\d{4}-\d{2}-\d{2}[T\s]\d{2}:\d{2}|req_[a-zA-Z0-9]+|uuid|session_id|user_id\s*[:=])/i;

  const TEXT = {
    cn: {
      brandKicker: "简石 · SLATE",
      brandTitle: "3 分钟查清大模型 API 账单：钱花在哪、能不能省、值不值得改",
      complianceBadge: "官方接口直连（BYOK）· 账号与账单归客户自有",
      honestyBadge: "参考预设与离线测算 · 非客户实绩或节省承诺",
      brandSub: "官方账号直连 · 脱敏账单本地解析 · 分 Key 预算上限与 Prompt Cache 降本",
      btnPrint: "打印 / PDF",
      tabMonitor: "3. 网关治理 & 案例演示",
      tabCalc: "1. 账单测算 & 诊断报告",
      tabImporter: "2. 本地账单导入解析（零上传）",
      scenarioHeading: "模拟示例：12 人 SaaS / AI 工作流团队（30 天对比）",
      scenarioSub: "展示「裸调官方 API」与「网关预算保护 + Prompt Cache 改造」的工程结构与示例变化",
      btnBefore: "改造前（无治理裸调）",
      btnAfter: "改造后（FinOps 已落地）",
      chartTitle: "示例降本结构拆解（模拟 -72.9%）",
      chartSub: "展示大小模型分流、Prompt Cache 命中、预算熔断与 Batch 批处理的工程切入点",
      alertTitle: "消费阈值与异常告警联动（飞书 / 企微 / Telegram）",
      alertSub: "触达预设预算比例或 429/5xx 报错阈值时，自动触发 Webhook 群通知",
      btnCycleAlert: "切换告警场景 / 下一条",
      keysTitle: "员工 / 业务线 Virtual Sub-Key 分权与预算上限",
      keysSub: "每个部门/脚本独立分配 Sub-Key 并设月预算上限与软预警，降低异常脚本持续超支风险",
      diffTitle: "Prompt Cache 击穿排查实录（高频工程缺陷）",
      diffSub: "将动态时间戳与 Request ID 下沉到结尾后，固定前缀即可按规则参与官方缓存读计费",
      calcInputTitle: "01 / 业务负载、假设参数与可编辑单价",
      calcInputSub: "模型预设仅作参考默认值，正式报价前请核对各平台最新控制台单价并按需手改",
      lblModel: "模型参考预设（自动填充下方默认单价与门槛）",
      lblReqs: "月调用总次数",
      lblInTok: "平均 Input Tokens / 次",
      lblOutTok: "平均 Output Tokens / 次",
      lblSetupFee: "一次性改造 / 部署费",
      lblPrefixRatio: "固定前缀 / 知识库占比",
      lblCurCache: "当前 Cache 读占比（按输入Token）",
      lblSimplePct: "可下沉轻量模型占比",
      lblBatchPct: "可转异步 Batch 任务占比",
      lblWastePct: "预估 429 重试循环 / 无上限损耗占比",
      assumptionsDivider: "严谨审计参数（独立可调 · 不写死乐观假设）",
      lblCacheThreshold: "缓存最小生效门槛 (Tokens)",
      lblBatchDiscount: "Batch 折扣比例 (%)",
      lblRetryRecovery: "重试损耗可消除比例 (%)",
      lblFxRate: "USD / RMB 换算汇率",
      ratesDivider: "可编辑模型单价（每百万 Tokens · 当前显示币种）",
      lblRateMainIn: "主模型 · Input",
      lblRateMainCache: "主模型 · Cache 读",
      lblRateMainOut: "主模型 · Output",
      lblRateFastIn: "轻量模型 · Input",
      lblRateFastCache: "轻量模型 · Cache 读（独立）",
      lblRateFastOut: "轻量模型 · Output",
      calcOutTitle: "02 / 正式商业诊断报告（三档方案）",
      calcOutSub: "填写客户信息即可直接打印 PDF 或复制报告",
      btnScnCon: "保守",
      btnScnExp: "中性",
      btnScnOpt: "乐观",
      lblRepClient: "客户 / 团队名称",
      lblRepAuditId: "审计编号",
      lblRepPeriod: "审计评估周期",
      lblRepContact: "顾问署名 / 联系方式",
      offersHeading: "推荐落地服务方案（按诊断结果匹配）",
      qualityGateNote: "上线前验收门禁：必须先用同一批脱敏样本对比正确率、P95 延迟与重试损耗；若质量不达标，立即保留原主模型路由。",
      methodSummary: "计算口径与边界限制",
      methodText: "顺序对账模型：1) 消除部分异常重试损耗 -> 2) 简单任务按比例路由至轻量模型（含独立小模型缓存单价，若小模型反而更贵将如实记为负收益） -> 3) 若固定前缀 tokens >= 生效门槛，按三档缓存利用率（保守 55% / 中性 75% / 乐观 85%）提升缓存读占比 -> 4) 对改造后其余常规成本的异步占比应用可调 Batch 折扣。各分项变动之和严格等于净节省总额；未含缓存写入溢价、显式存储小时费与税费。",
      btnCopy: "复制正式诊断报告 Markdown",
      copied: "已复制到剪贴板！",
      btnDownload: "下载 .md 报告",
      impTitle: "本地账单 / 调用日志分析器（纯浏览器本地解析 · 零上传）",
      impSub: "客户无需提供 API Key 或后台权限，只需导出脱敏 CSV 或 JSONL 用量日志即可 3 分钟定位高成本环节",
      impPrivacyBadge: "100% 本地 FileReader 解析 · 数据不离开浏览器",
      dropzoneLabel: "将脱敏 CSV / JSONL / JSON 账单或调用日志拖入此处，或点击下方按钮选择文件",
      btnPickFile: "选择本地账单文件 (CSV / JSONL)",
      btnLoadSampleLogs: "一键加载 40 条脱敏示例日志",
      impFormatHint: "支持常见字段：model, input_tokens/prompt_tokens, cached_input_tokens, output_tokens/completion_tokens, cost_usd, api_key_alias/service, status, task_type",
      lblImportDays: "日志抽样覆盖天数（用于折算 30 天）",
      btnSyncToCalc: "一键同步到计算器 & 生成商业报告",
      impModelTitle: "按模型统计",
      impKeyTitle: "按业务线 / Sub-Key 统计",
      impFindingsTitle: "自动诊断出的高成本点与建议动作",
      footer: "简石 · Slate 架构与口径声明：本工具用于官方账号直连（BYOK）网关架构演示与离线成本测算，账号密钥与账单均归客户自有；模型单价为可编辑参考预设，正式报价前请核对官方控制台。",
      kpiLabels: {
        spend: "30 天 API 总账单",
        cache: "Prompt Cache 命中率",
        waste: "异常重试 / 跑飞浪费",
        uptime: "多上游可用成功率",
      },
      parts: {
        retry: "网关熔断与重试治理（按可消除比例）",
        guardrail: "单 Key 预算上限 + 重试熔断（拦住死循环）",
        routing: "大小模型分层路由（含独立小模型缓存价）",
        cache: "Prompt Cache 固定前缀对齐",
        batch: "非实时任务 Batch 批处理折扣",
      },
      tableHeaders: ["Sub-Key 别名", "路由策略", "当月消费", "预算上限", "Cache 命中", "状态"],
      statusLabels: { ok: "正常", uncapped: "未设上限", runaway: "重试跑飞", capped: "已达上限拦截" },
      heroCalcLabels: {
        current: "基线月费",
        projected: "方案月费",
        savings: "净节省 / 月",
      },
      scenarioHeaders: ["方案档位", "缓存利用率", "方案月费", "净节省 / 月", "降幅", "静态回本"],
      scenarioNames: { conservative: "保守", expected: "中性（默认）", optimistic: "乐观" },
      invalidMsg: "请检查输入：数值不能为负，汇率必须 > 0，且 Cache 读单价不能高于标准 Input 单价。",
      serviceCta: "国内交付：微信/支付宝沟通并 50% 定金启动 ｜ 海外直客：预约 15m 免费诊断或 X DM，支持 USDC (Base / Arbitrum / TRC20) 结算（Payoneer / Stripe 通道按需配置）。",
    },
    en: {
      brandKicker: "SLATE · AI API COST LAB",
      brandTitle: "Audit Your LLM API Bill in 3 Minutes: What's Worth Fixing",
      complianceBadge: "Direct Official APIs · Bring Your Own Keys (BYOK)",
      honestyBadge: "Reference Presets & Offline Estimate · No Guarantee",
      brandSub: "Direct Official APIs (BYOK) · Local Zero-Upload Bill Audit · Per-Key Budget Caps & Prompt Caching",
      btnPrint: "Print / PDF",
      tabMonitor: "3. Gateway Governance & Case Demo",
      tabCalc: "1. Bill Audit & Commercial Report",
      tabImporter: "2. Local CSV / JSONL Bill Importer",
      scenarioHeading: "Illustrative Example: 12-Person AI SaaS / Workflow Team (30 Days)",
      scenarioSub: "Compares uncapped direct API calls vs. gateway budget caps + prompt cache prefix restructuring",
      btnBefore: "Before (Uncapped Direct Calls)",
      btnAfter: "After (FinOps Implemented)",
      chartTitle: "Illustrative Savings Breakdown (-72.9% Example)",
      chartSub: "Engineering levers across tiered routing, prompt cache alignment, budget caps, and batch offload",
      alertTitle: "Budget & Error Threshold Alerts (Slack / Lark / Telegram)",
      alertSub: "Fires automated webhook notifications when spend ratios or 429/5xx error thresholds trip",
      btnCycleAlert: "Next Alert Scenario",
      keysTitle: "Per-Team / Service Virtual Sub-Keys & Budget Caps",
      keysSub: "Isolate each service with dedicated sub-keys, monthly hard caps, and soft warnings to contain runaway loops",
      diffTitle: "Prompt Cache Busting Root-Cause Fix (Common Bug)",
      diffSub: "Moving volatile timestamps and request IDs out of index 0 lets the static prefix qualify for cached input billing",
      calcInputTitle: "01 / Workload, Audit Assumptions & Editable Rates",
      calcInputSub: "Presets are illustrative defaults only—verify exact console rates with official docs before formal quoting",
      lblModel: "Reference Model Preset (Populates Rates & Threshold)",
      lblReqs: "Monthly Requests",
      lblInTok: "Avg Input Tokens / Call",
      lblOutTok: "Avg Output Tokens / Call",
      lblSetupFee: "One-Time Setup / Audit Fee",
      lblPrefixRatio: "Static System / KB Prefix Share",
      lblCurCache: "Current Cached Input Share (by Tokens)",
      lblSimplePct: "Simple Tasks Routable to Fast Tier",
      lblBatchPct: "Async Tasks Eligible for Batch API",
      lblWastePct: "Est. 429 Retry / Uncapped Overhead",
      assumptionsDivider: "Audit Assumptions (Editable · No Optimistic Hardcoding)",
      lblCacheThreshold: "Cache Min Threshold (Tokens)",
      lblBatchDiscount: "Batch Discount (%)",
      lblRetryRecovery: "Recoverable Retry Waste (%)",
      lblFxRate: "USD / RMB FX Rate",
      ratesDivider: "Editable Unit Rates (per 1M tokens · active currency)",
      lblRateMainIn: "Main · Input",
      lblRateMainCache: "Main · Cache Read",
      lblRateMainOut: "Main · Output",
      lblRateFastIn: "Fast Tier · Input",
      lblRateFastCache: "Fast Tier · Cache Read (Indep.)",
      lblRateFastOut: "Fast Tier · Output",
      calcOutTitle: "02 / Branded Commercial Report (3 Scenarios)",
      calcOutSub: "Customize client metadata, print a clean PDF, or copy Markdown",
      btnScnCon: "Conservative",
      btnScnExp: "Expected",
      btnScnOpt: "Optimistic",
      lblRepClient: "Client / Team Name",
      lblRepAuditId: "Audit ID",
      lblRepPeriod: "Audit Window",
      lblRepContact: "Consultant / Contact",
      offersHeading: "Recommended Service Packages (Matched to Audit)",
      qualityGateNote: "Pre-Rollout Quality Gate: Benchmark accuracy, p95 latency, and retry behavior on matched redacted samples before switching production traffic; retain the primary route if quality fails.",
      methodSummary: "Reconciled Formulas & Scope Limits",
      methodText: "Sequential reconciled deltas: 1) recoverable retry reduction -> 2) tiered routing to fast tier using independent fast-tier cache read rate (negative savings shown honestly if fast tier costs more) -> 3) if static prefix >= threshold, raise cache share to Conservative (55%) / Expected (75%) / Optimistic (85%) of static prefix -> 4) editable Batch API discount on async portion. Breakdown deltas always sum exactly to Net Savings. Excludes cache-write premiums, explicit storage fees, and taxes.",
      btnCopy: "Copy Commercial Report Markdown",
      copied: "Copied to clipboard!",
      btnDownload: "Download .md Report",
      impTitle: "Local CSV / JSONL Bill Importer (Zero Upload · Browser-Only)",
      impSub: "Clients keep full privacy—no API keys or console access needed. Drop redacted CSV/JSONL exports to diagnose spend in 3 minutes",
      impPrivacyBadge: "100% Local FileReader · Data Never Leaves Browser",
      dropzoneLabel: "Drop a redacted CSV / JSONL / JSON usage export here, or click to select a file",
      btnPickFile: "Choose Local CSV / JSONL File",
      btnLoadSampleLogs: "Load 40 Anonymized Sample Logs",
      impFormatHint: "Supported fields: model, input_tokens/prompt_tokens, cached_input_tokens, output_tokens/completion_tokens, cost_usd, api_key_alias/service, status, task_type",
      lblImportDays: "Sample Window (Days, for 30-day projection)",
      btnSyncToCalc: "Sync Metrics to Calculator & Report",
      impModelTitle: "Spend by Model",
      impKeyTitle: "Spend by Sub-Key / Service",
      impFindingsTitle: "Automated Cost & Anomaly Findings",
      footer: "Slate Architecture & Scope Notice: Built for direct official-provider (BYOK) gateway demos and offline cost estimation, where accounts, keys, and billing remain client-owned. Verify live console rates before formal quoting.",
      kpiLabels: {
        spend: "30-Day API Bill",
        cache: "Prompt Cache Hit Rate",
        waste: "Retry / Runaway Waste",
        uptime: "Multi-Upstream Availability",
      },
      parts: {
        retry: "Budget Caps & Retry Recovery (Editable %)",
        guardrail: "Per-Key Budget Caps & Retry Circuit Breaker",
        routing: "Tiered Routing (w/ Independent Fast Cache Rate)",
        cache: "Prompt Cache Prefix Alignment",
        batch: "Async Batch API Discount",
      },
      tableHeaders: ["Sub-Key Alias", "Routing Policy", "Spend", "Budget Cap", "Cache Hit", "Status"],
      statusLabels: { ok: "Healthy", uncapped: "Uncapped", runaway: "Retry Loop", capped: "Cap Triggered" },
      heroCalcLabels: {
        current: "Baseline / Mo",
        projected: "Scenario / Mo",
        savings: "Net Savings / Mo",
      },
      scenarioHeaders: ["Scenario", "Cache Util.", "Projected / Mo", "Net Savings / Mo", "Reduction", "Payback"],
      scenarioNames: { conservative: "Conservative", expected: "Expected (Base)", optimistic: "Optimistic" },
      invalidMsg: "Check inputs: values cannot be negative, FX rate must be > 0, and Cache Read rate cannot exceed Input rate.",
      serviceCta: "Domestic: WeChat/Alipay (50% deposit) | Overseas Direct: Free 15m Call / X DM, settled in USDC (Base / Arbitrum / TRC20) with Payoneer/Stripe optional.",
    },
  };

  const state = {
    lang: "cn",
    currency: "USD",
    monitorState: "after",
    alertIdx: 0,
    activePreset: "support_rag",
    activeScenario: "expected",
    importedSummary: null,
  };

  const el = (id) => document.getElementById(id);

  function fxRate() {
    const val = parseFloat(el("calcFxRate").value);
    return Number.isFinite(val) && val > 0 ? val : 7.20;
  }

  function sym() {
    return state.currency === "RMB" ? "¥" : "$";
  }

  function factor() {
    return state.currency === "RMB" ? fxRate() : 1;
  }

  function fmtActive(amount) {
    const sign = amount < 0 ? "-" : "";
    const abs = Math.abs(amount);
    if (state.currency === "RMB") {
      return abs >= 100 ? `${sign}¥${Math.round(abs).toLocaleString("en-US")}` : `${sign}¥${abs.toFixed(2)}`;
    }
    return abs >= 100 ? `${sign}$${Math.round(abs).toLocaleString("en-US")}` : `${sign}$${abs.toFixed(2)}`;
  }

  function fmtSignedDelta(delta) {
    if (Math.abs(delta) < 0.005) return fmtActive(0);
    // Positive delta means savings (cost reduced -> show -$X); negative delta means cost increased -> show +$X
    return delta > 0 ? `-${fmtActive(delta)}` : `+${fmtActive(Math.abs(delta))}`;
  }

  function fmtUsdConverted(usdAmount) {
    return fmtActive(usdAmount * factor());
  }

  function roundInputRate(val) {
    return Number(val.toFixed(4));
  }

  function applyModelToRates(modelId) {
    const m = MODEL_OPTIONS.find((item) => item.id === modelId) || MODEL_OPTIONS[0];
    const mult = factor();
    el("rateMainIn").value = roundInputRate(m.inPer1M * mult);
    el("rateMainCache").value = roundInputRate(m.cachePer1M * mult);
    el("rateMainOut").value = roundInputRate(m.outPer1M * mult);
    el("rateFastIn").value = roundInputRate(m.fastInPer1M * mult);
    el("rateFastCache").value = roundInputRate(m.fastCachePer1M * mult);
    el("rateFastOut").value = roundInputRate(m.fastOutPer1M * mult);
    el("calcCacheThreshold").value = m.cacheThreshold;
    el("calcBatchDiscount").value = m.batchDiscountPct;
  }

  function convertEditableRates(fromCur, toCur) {
    if (fromCur === toCur) return;
    const fx = fxRate();
    const mult = toCur === "RMB" ? fx : 1 / fx;
    ["rateMainIn", "rateMainCache", "rateMainOut", "rateFastIn", "rateFastCache", "rateFastOut"].forEach((id) => {
      const num = parseFloat(el(id).value);
      if (Number.isFinite(num)) {
        el(id).value = roundInputRate(num * mult);
      }
    });
    const fee = parseFloat(el("calcSetupFee").value);
    if (Number.isFinite(fee)) {
      el("calcSetupFee").value = Math.round(fee * mult);
    }
  }

  function populateModelSelect() {
    const select = el("calcModel");
    const current = select.value || MODEL_OPTIONS[0].id;
    select.innerHTML = MODEL_OPTIONS.map(
      (m) => `<option value="${m.id}">${state.lang === "cn" ? m.labelCn : m.labelEn}</option>`
    ).join("");
    select.value = current;
  }

  function renderPresetButtons() {
    el("presetRow").innerHTML = SCENARIO_PRESETS.map(
      (p) =>
        `<button type="button" class="preset-btn ${state.activePreset === p.id ? "active" : ""}" data-preset="${p.id}">${
          state.lang === "cn" ? p.nameCn : p.nameEn
        }</button>`
    ).join("");

    el("presetRow").querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => applyPreset(btn.getAttribute("data-preset")));
    });
  }

  function applyPreset(presetId) {
    const p = SCENARIO_PRESETS.find((item) => item.id === presetId) || SCENARIO_PRESETS[0];
    state.activePreset = p.id;
    el("calcModel").value = p.modelId;
    applyModelToRates(p.modelId);
    el("calcReqs").value = p.reqs;
    el("calcInputTok").value = p.inTok;
    el("calcOutputTok").value = p.outTok;
    el("calcPrefixRatio").value = p.prefixRatio;
    el("calcCurCache").value = p.curCache;
    el("calcSimplePct").value = p.simplePct;
    el("calcBatchPct").value = p.batchPct;
    el("calcWastePct").value = p.wastePct;
    el("calcRetryRecovery").value = p.retryRecoveryPct;
    el("calcSetupFee").value = Math.round(p.setupFeeUsd * factor());
    renderPresetButtons();
    renderCalculator();
  }

  function renderTopCopy() {
    const t = TEXT[state.lang];
    document.documentElement.lang = state.lang === "cn" ? "zh-CN" : "en";
    [
      ["brandKicker", t.brandKicker],
      ["brandTitle", t.brandTitle],
      ["complianceBadge", t.complianceBadge],
      ["honestyBadge", t.honestyBadge],
      ["brandSub", t.brandSub],
      ["btnPrintTop", t.btnPrint],
      ["btnPrintCalc", t.btnPrint],
      ["tabMonitorBtn", t.tabMonitor],
      ["tabCalcBtn", t.tabCalc],
      ["tabImporterBtn", t.tabImporter],
      ["scenarioHeading", t.scenarioHeading],
      ["scenarioSub", t.scenarioSub],
      ["btnStateBefore", t.btnBefore],
      ["btnStateAfter", t.btnAfter],
      ["chartTitle", t.chartTitle],
      ["chartSub", t.chartSub],
      ["alertTitle", t.alertTitle],
      ["alertSub", t.alertSub],
      ["btnCycleAlert", t.btnCycleAlert],
      ["keysTitle", t.keysTitle],
      ["keysSub", t.keysSub],
      ["diffTitle", t.diffTitle],
      ["diffSub", t.diffSub],
      ["calcInputTitle", t.calcInputTitle],
      ["calcInputSub", t.calcInputSub],
      ["lblModel", t.lblModel],
      ["lblReqs", t.lblReqs],
      ["lblInTok", t.lblInTok],
      ["lblOutTok", t.lblOutTok],
      ["lblPrefixRatio", t.lblPrefixRatio],
      ["lblCurCache", t.lblCurCache],
      ["lblSimplePct", t.lblSimplePct],
      ["lblBatchPct", t.lblBatchPct],
      ["lblWastePct", t.lblWastePct],
      ["assumptionsDivider", t.assumptionsDivider],
      ["lblCacheThreshold", t.lblCacheThreshold],
      ["lblBatchDiscount", t.lblBatchDiscount],
      ["lblRetryRecovery", t.lblRetryRecovery],
      ["lblFxRate", t.lblFxRate],
      ["lblRateMainIn", t.lblRateMainIn],
      ["lblRateMainCache", t.lblRateMainCache],
      ["lblRateMainOut", t.lblRateMainOut],
      ["lblRateFastIn", t.lblRateFastIn],
      ["lblRateFastCache", t.lblRateFastCache],
      ["lblRateFastOut", t.lblRateFastOut],
      ["calcOutTitle", t.calcOutTitle],
      ["calcOutSub", t.calcOutSub],
      ["btnScnCon", t.btnScnCon],
      ["btnScnExp", t.btnScnExp],
      ["btnScnOpt", t.btnScnOpt],
      ["lblRepClient", t.lblRepClient],
      ["lblRepAuditId", t.lblRepAuditId],
      ["lblRepPeriod", t.lblRepPeriod],
      ["lblRepContact", t.lblRepContact],
      ["offersHeading", t.offersHeading],
      ["qualityGateNote", t.qualityGateNote],
      ["methodSummary", t.methodSummary],
      ["methodText", t.methodText],
      ["btnCopyAudit", t.btnCopy],
      ["btnDownloadAudit", t.btnDownload],
      ["impTitle", t.impTitle],
      ["impSub", t.impSub],
      ["impPrivacyBadge", t.impPrivacyBadge],
      ["dropzoneLabel", t.dropzoneLabel],
      ["btnPickFile", t.btnPickFile],
      ["btnLoadSampleLogs", t.btnLoadSampleLogs],
      ["impFormatHint", t.impFormatHint],
      ["lblImportDays", t.lblImportDays],
      ["btnSyncToCalc", t.btnSyncToCalc],
      ["impModelTitle", t.impModelTitle],
      ["impKeyTitle", t.impKeyTitle],
      ["impFindingsTitle", t.impFindingsTitle],
      ["footerNote", t.footer],
    ].forEach(([id, txt]) => {
      el(id).textContent = txt;
    });

    el("lblSetupFee").textContent = `${t.lblSetupFee} (${sym()})`;
    el("ratesDivider").textContent = `${t.ratesDivider} (${sym()}/1M)`;
    el("serviceCtaStrip").textContent = t.serviceCta;

    const prefixLabel =
      state.lang === "cn"
        ? "<strong>官方定价核验来源（预设非实时报价）：</strong>"
        : "<strong>Verify Official Console Pricing:</strong>";
    el("sourceLinks").innerHTML =
      prefixLabel +
      OFFICIAL_SOURCES.map(
        (s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name}</a>`
      ).join("");
  }

  function renderMonitor() {
    const t = TEXT[state.lang];
    const isAfter = state.monitorState === "after";
    const cur = isAfter ? DEMO_CASE.after : DEMO_CASE.before;

    const kpis = [
      {
        label: t.kpiLabels.spend,
        value: fmtUsdConverted(cur.monthlyUsd),
        delta: isAfter
          ? state.lang === "cn"
            ? `示例较改造前降 ${fmtUsdConverted(2800)} (-72.9%)`
            : `Example reduction ${fmtUsdConverted(2800)}/mo (-72.9%)`
          : state.lang === "cn"
          ? "无缓存、无分流、无预算上限"
          : "No caching, no routing, uncapped keys",
        cls: isAfter ? "good" : "warn",
        highlight: isAfter,
      },
      {
        label: t.kpiLabels.cache,
        value: cur.cacheHitPct.toFixed(1) + "%",
        delta: isAfter
          ? state.lang === "cn"
            ? "静态前缀置顶，命中缓存读折扣"
            : "Static prefix pinned for cache reads"
          : state.lang === "cn"
          ? "动态时间戳放头部导致缓存失效"
          : "Dynamic timestamp busts prefix cache",
        cls: isAfter ? "good" : "warn",
        highlight: false,
      },
      {
        label: t.kpiLabels.waste,
        value: fmtUsdConverted(cur.wasteUsd),
        delta: isAfter
          ? state.lang === "cn"
            ? "由单 Key 预算上限与熔断拦截"
            : "Contained via key caps & circuit breaker"
          : state.lang === "cn"
          ? "测试脚本 429 重试循环超支"
          : "Overnight 429 retry loop overspend",
        cls: isAfter ? "good" : "warn",
        highlight: false,
      },
      {
        label: t.kpiLabels.uptime,
        value: cur.availabilityPct.toFixed(2) + "%",
        delta: isAfter
          ? state.lang === "cn"
            ? "主备官方通道自动故障转移"
            : "Official multi-provider auto-failover"
          : state.lang === "cn"
          ? "单一供应商限流易致调用中断"
          : "Single-provider limits cause errors",
        cls: isAfter ? "good" : "",
        highlight: false,
      },
    ];

    el("kpiGrid").innerHTML = kpis
      .map(
        (k) => `
      <div>
        <div class="hero-item-label">${k.label}</div>
        <div class="hero-item-value ${k.highlight ? "highlight" : ""}">${k.value}</div>
        <div class="hero-item-delta ${k.cls}">${k.delta}</div>
      </div>`
      )
      .join("");

    const maxSaving = Math.max(...DEMO_CASE.savingsParts.map((p) => p.usd));
    el("breakdownBars").innerHTML = DEMO_CASE.savingsParts
      .map((p) => {
        const pct = Math.round((p.usd / maxSaving) * 100);
        return `
        <div class="bar-row">
          <div class="bar-header">
            <span>${t.parts[p.key]}</span>
            <strong class="mono">${fmtUsdConverted(p.usd)}/mo</strong>
          </div>
          <div class="bar-track">
            <div class="bar-fill ${p.color}" style="width: ${pct}%"></div>
          </div>
        </div>`;
      })
      .join("");

    el("alertPreview").textContent = ALERTS[state.lang][state.alertIdx % ALERTS[state.lang].length];

    el("keysTableHead").innerHTML = t.tableHeaders.map((h) => `<th>${h}</th>`).join("");
    el("keysTableBody").innerHTML = DEMO_CASE.before.keys
      .map((row) => {
        const spend = isAfter ? row.afterUsd : row.beforeUsd;
        const capStr = isAfter ? fmtUsdConverted(row.capUsd) : state.lang === "cn" ? "未设限" : "Uncapped";
        const cacheStr = isAfter
          ? row.alias === "intern-sandbox-test"
            ? "74.0%"
            : "85.2%"
          : row.cachePct.toFixed(1) + "%";
        const statusKey = isAfter ? row.statusAfter : row.statusBefore;
        const badgeCls =
          statusKey === "ok" ? "badge-green" : statusKey === "capped" ? "badge-amber" : "badge-red";
        return `
        <tr>
          <td class="mono">${row.alias}</td>
          <td>${row.model}</td>
          <td class="mono">${fmtUsdConverted(spend)}</td>
          <td class="mono">${capStr}</td>
          <td class="mono">${cacheStr}</td>
          <td><span class="badge ${badgeCls}">${t.statusLabels[statusKey]}</span></td>
        </tr>`;
      })
      .join("");

    if (state.lang === "cn") {
      el("diffBad").innerHTML =
        `<div style="margin-bottom:6px;color:var(--red);font-weight:700">改造前：每次请求前缀不同 -> 0% Cache 命中</div>` +
        `system: "<span class="hl-bad">[2026-12-16T04:01:02Z] req_8821a | user_id=u_942</span><br>` +
        `你是企业级 SaaS 售后专家，请严格依据以下 3,800 tokens 知识库与 JSON Schema 作答...<br>[3,800 tokens 静态手册]"`;
      el("diffGood").innerHTML =
        `<div style="margin-bottom:6px;color:var(--green);font-weight:700">改造后：静态前缀置顶 -> 可触发官方缓存读折扣</div>` +
        `system: "<span class="hl-good">你是企业级 SaaS 售后专家，请严格依据以下 3,800 tokens 知识库与 JSON Schema 作答...<br>[3,800 tokens 静态手册]</span>"<br>` +
        `user: "<span class="hl-good">[时间: 2026-12-16 04:01 | user_id: u_942]</span><br>用户问题：..."`;
    } else {
      el("diffBad").innerHTML =
        `<div style="margin-bottom:6px;color:var(--red);font-weight:700">Before: Volatile Prefix at Index 0 -> 0% Cache Hit</div>` +
        `system: "<span class="hl-bad">[2026-12-16T04:01:02Z] req_8821a | user_id=u_942</span><br>` +
        `You are Tier-2 SaaS Support Agent. Follow this 3,800-token SOP & JSON Schema...<br>[3,800 static tokens]"`;
      el("diffGood").innerHTML =
        `<div style="margin-bottom:6px;color:var(--green);font-weight:700">After: Static Prefix Pinned -> Eligible for Cache Read Rates</div>` +
        `system: "<span class="hl-good">You are Tier-2 SaaS Support Agent. Follow this 3,800-token SOP & JSON Schema...<br>[3,800 static tokens]</span>"<br>` +
        `user: "<span class="hl-good">[ts=2026-12-16T04:01 | user_id=u_942]</span><br>Customer Question: ..."`;
    }
  }

  function computeScenario(params, profile) {
    const {
      reqs,
      inTok,
      outTok,
      prefixRatio,
      curCache,
      simplePct,
      batchPct,
      wastePct,
      cacheThreshold,
      batchDiscount,
      retryRecovery,
      rMainIn,
      rMainCache,
      rMainOut,
      rFastIn,
      rFastCache,
      rFastOut,
    } = params;

    const inM = (reqs * inTok) / 1_000_000;
    const outM = (reqs * outTok) / 1_000_000;

    const cleanBase = inM * (rMainIn * (1 - curCache) + rMainCache * curCache) + outM * rMainOut;
    const retryOverhead = cleanBase * wastePct;
    const baselineTotal = cleanBase + retryOverhead;

    // 1. Retry governance delta
    const effRetryRec =
      profile === "conservative"
        ? Math.min(0.50, retryRecovery)
        : profile === "optimistic"
        ? Math.min(0.90, Math.max(retryRecovery, 0.90))
        : retryRecovery;
    const retryDelta = retryOverhead * effRetryRec;
    const afterRetry = baselineTotal - retryDelta;

    // 2. Tiered routing delta (unclamped; can be negative if fast tier is pricier)
    const effSimple = profile === "conservative" ? simplePct * 0.80 : simplePct;
    const routedBefore = effSimple * cleanBase;
    const routedAfter = effSimple * (inM * (rFastIn * (1 - curCache) + rFastCache * curCache) + outM * rFastOut);
    const routingDelta = routedBefore - routedAfter;
    const afterRouting = afterRetry - routingDelta;

    // 3. Prompt cache alignment delta
    const cacheUtil = profile === "conservative" ? 0.55 : profile === "optimistic" ? 0.85 : 0.75;
    const prefixTokens = inTok * prefixRatio;
    const targetCache = prefixTokens >= cacheThreshold ? Math.max(curCache, prefixRatio * cacheUtil) : curCache;
    const addedCacheInM = Math.max(0, inM * (targetCache - curCache));
    const cacheDelta =
      (1 - effSimple) * addedCacheInM * (rMainIn - rMainCache) +
      effSimple * addedCacheInM * (rFastIn - rFastCache);
    const afterCache = afterRouting - cacheDelta;

    // 4. Async Batch API delta
    const cleanPostCache = Math.max(0, cleanBase - routingDelta - cacheDelta);
    const batchDelta = cleanPostCache * batchPct * batchDiscount;
    // Exact algebraic identity: sum of deltas === netSavings
    const rawProjected = afterCache - batchDelta;
    const netSavings = baselineTotal - rawProjected;
    const reductionPct = baselineTotal > 0 ? (netSavings / baselineTotal) * 100 : 0;

    return {
      profile,
      cacheUtilPct: Math.round(cacheUtil * 100),
      baselineTotal,
      projectedTotal: rawProjected,
      netSavings,
      reductionPct,
      retryDelta,
      routingDelta,
      cacheDelta,
      batchDelta,
      sumDeltas: retryDelta + routingDelta + cacheDelta + batchDelta,
    };
  }

  function renderCalculator() {
    const t = TEXT[state.lang];
    const form = el("calcForm");

    el("valPrefixRatio").textContent = el("calcPrefixRatio").value + "%";
    el("valCurCache").textContent = el("calcCurCache").value + "%";
    el("valSimplePct").textContent = el("calcSimplePct").value + "%";
    el("valBatchPct").textContent = el("calcBatchPct").value + "%";
    el("valWastePct").textContent = el("calcWastePct").value + "%";

    const rMainIn = parseFloat(el("rateMainIn").value);
    const rMainCache = parseFloat(el("rateMainCache").value);
    const rMainOut = parseFloat(el("rateMainOut").value);
    const rFastIn = parseFloat(el("rateFastIn").value);
    const rFastCache = parseFloat(el("rateFastCache").value);
    const rFastOut = parseFloat(el("rateFastOut").value);
    const fx = parseFloat(el("calcFxRate").value);

    const customValid =
      Number.isFinite(fx) &&
      fx > 0 &&
      Number.isFinite(rMainIn) &&
      Number.isFinite(rMainCache) &&
      rMainCache <= rMainIn &&
      Number.isFinite(rFastIn) &&
      Number.isFinite(rFastCache) &&
      rFastCache <= rFastIn;

    if (!form.checkValidity() || !customValid) {
      el("calcHero").innerHTML = `<div style="grid-column:1/-1;color:#fecaca;font-size:13px;">${t.invalidMsg}</div>`;
      el("scenarioTableHead").innerHTML = "";
      el("scenarioTableBody").innerHTML = "";
      el("calcAdvice").className = "advice-box caution";
      el("calcAdvice").textContent = t.invalidMsg;
      el("calcSavingsBars").innerHTML = "";
      el("reconcileLine").textContent = "";
      el("auditMarkdownPreview").textContent = "";
      return;
    }

    const params = {
      reqs: parseFloat(el("calcReqs").value),
      inTok: parseFloat(el("calcInputTok").value),
      outTok: parseFloat(el("calcOutputTok").value),
      setupFee: parseFloat(el("calcSetupFee").value),
      prefixRatio: Number(el("calcPrefixRatio").value) / 100,
      curCache: Number(el("calcCurCache").value) / 100,
      simplePct: Number(el("calcSimplePct").value) / 100,
      batchPct: Number(el("calcBatchPct").value) / 100,
      wastePct: Number(el("calcWastePct").value) / 100,
      cacheThreshold: parseFloat(el("calcCacheThreshold").value),
      batchDiscount: parseFloat(el("calcBatchDiscount").value) / 100,
      retryRecovery: parseFloat(el("calcRetryRecovery").value) / 100,
      rMainIn,
      rMainCache,
      rMainOut,
      rFastIn,
      rFastCache,
      rFastOut,
    };

    const scenarios = {
      conservative: computeScenario(params, "conservative"),
      expected: computeScenario(params, "expected"),
      optimistic: computeScenario(params, "optimistic"),
    };
    const active = scenarios[state.activeScenario];

    el("calcHero").innerHTML = [
      { label: t.heroCalcLabels.current, value: fmtActive(active.baselineTotal), hl: false },
      { label: t.heroCalcLabels.projected, value: fmtActive(active.projectedTotal), hl: false },
      {
        label: t.heroCalcLabels.savings,
        value: `${fmtActive(active.netSavings)} (${active.reductionPct >= 0 ? "-" : "+"}${Math.abs(active.reductionPct).toFixed(1)}%)`,
        hl: active.netSavings > 0,
      },
    ]
      .map(
        (item) => `
      <div>
        <div class="hero-item-label">${item.label}</div>
        <div class="hero-item-value ${item.hl ? "highlight" : ""}" style="font-size:20px;">${item.value}</div>
      </div>`
      )
      .join("");

    el("scenarioTableHead").innerHTML = t.scenarioHeaders.map((h) => `<th>${h}</th>`).join("");
    el("scenarioTableBody").innerHTML = ["conservative", "expected", "optimistic"]
      .map((key) => {
        const s = scenarios[key];
        const pbMonths = s.netSavings > 0.01 ? params.setupFee / s.netSavings : Infinity;
        const pbText =
          params.setupFee <= 0
            ? state.lang === "cn"
              ? "0 月"
              : "0 mo"
            : pbMonths === Infinity || pbMonths > 24
            ? state.lang === "cn"
              ? ">24 月"
              : ">24 mo"
            : `${pbMonths.toFixed(1)} ${state.lang === "cn" ? "月" : "mo"}`;
        return `
        <tr class="${key === state.activeScenario ? "row-highlight" : ""}">
          <td>${t.scenarioNames[key]}</td>
          <td class="mono">${s.cacheUtilPct}%</td>
          <td class="mono">${fmtActive(s.projectedTotal)}</td>
          <td class="mono">${fmtActive(s.netSavings)}</td>
          <td class="mono">${s.reductionPct >= 0 ? "-" : "+"}${Math.abs(s.reductionPct).toFixed(1)}%</td>
          <td class="mono">${pbText}</td>
        </tr>`;
      })
      .join("");

    const netSavingsUsd = state.currency === "RMB" ? active.netSavings / fx : active.netSavings;
    const paybackMonths = active.netSavings > 0.01 ? params.setupFee / active.netSavings : Infinity;
    const paybackDays = active.netSavings > 0.01 ? Math.ceil((params.setupFee / active.netSavings) * 30) : Infinity;

    const lowRoi =
      active.netSavings <= 0.01 ||
      active.reductionPct < 8 ||
      netSavingsUsd < 40 ||
      (params.setupFee > 0 && paybackMonths > 6);

    const adviceEl = el("calcAdvice");
    if (lowRoi) {
      adviceEl.className = "advice-box caution";
      adviceEl.textContent =
        state.lang === "cn"
          ? `理性结论（${t.scenarioNames[state.activeScenario]}）：预计月省仅 ${fmtActive(active.netSavings)}，不建议为单纯降本付费做复杂改造。若核心诉求是防异常脚本超支，可仅部署基础分 Key 预算上限。`
          : `Honest Verdict (${t.scenarioNames[state.activeScenario]}): Est. savings are only ${fmtActive(active.netSavings)}/mo. Skip paid cost optimization unless you primarily want per-key hard budget caps.`;
    } else {
      adviceEl.className = "advice-box good";
      const pbStr =
        params.setupFee <= 0
          ? state.lang === "cn"
            ? "0 天"
            : "0 days"
          : state.lang === "cn"
          ? `约 ${paybackDays} 天（${paybackMonths.toFixed(1)} 个月）`
          : `~${paybackDays} days (${paybackMonths.toFixed(1)} mo)`;
      adviceEl.textContent =
        state.lang === "cn"
          ? `评估结论（${t.scenarioNames[state.activeScenario]}）：预计每月净省 ${fmtActive(active.netSavings)}（降幅 ${active.reductionPct.toFixed(1)}%），按 ${fmtActive(params.setupFee)} 改造费测算静态回本约 ${pbStr}。`
          : `Assessment (${t.scenarioNames[state.activeScenario]}): Est. savings of ${fmtActive(active.netSavings)}/mo (-${active.reductionPct.toFixed(1)}%). Against ${fmtActive(params.setupFee)} setup fee, simple payback is ${pbStr}.`;
    }

    const barItems = [
      { label: t.parts.routing, val: active.routingDelta, cls: "fill-accent" },
      { label: t.parts.cache, val: active.cacheDelta, cls: "fill-green" },
      { label: t.parts.retry, val: active.retryDelta, cls: "fill-amber" },
      { label: t.parts.batch, val: active.batchDelta, cls: "fill-muted" },
    ];
    const maxAbs = Math.max(1, ...barItems.map((b) => Math.abs(b.val)));

    el("calcSavingsBars").innerHTML = barItems
      .map((b) => {
        const w = Math.round((Math.abs(b.val) / maxAbs) * 100);
        const isNeg = b.val < -0.005;
        const negTag = isNeg ? (state.lang === "cn" ? "（成本增加）" : " (cost increase)") : "";
        return `
        <div class="bar-row">
          <div class="bar-header">
            <span>${b.label}${negTag}</span>
            <strong class="mono" style="color:${isNeg ? "var(--red)" : "inherit"}">${fmtSignedDelta(b.val)}/mo</strong>
          </div>
          <div class="bar-track">
            <div class="bar-fill ${isNeg ? "fill-neg" : b.cls}" style="width:${w}%"></div>
          </div>
        </div>`;
      })
      .join("");

    el("reconcileLine").textContent =
      state.lang === "cn"
        ? `分项净节省对账：分流 (${fmtActive(active.routingDelta)}) + 缓存 (${fmtActive(active.cacheDelta)}) + 重试治理 (${fmtActive(active.retryDelta)}) + Batch (${fmtActive(active.batchDelta)}) = ${fmtActive(active.sumDeltas)}（总净节省 ${fmtActive(active.netSavings)}）`
        : `Reconciliation Check: Routing (${fmtActive(active.routingDelta)}) + Cache (${fmtActive(active.cacheDelta)}) + Retry (${fmtActive(active.retryDelta)}) + Batch (${fmtActive(active.batchDelta)}) = ${fmtActive(active.sumDeltas)} (Net Savings ${fmtActive(active.netSavings)})`;

    // P1 Contextual Service Recommendation Cards
    let recOfferId = "optimize";
    if (lowRoi) {
      recOfferId = params.wastePct >= 0.08 ? "gateway" : "audit";
    } else if (active.retryDelta > active.cacheDelta + active.routingDelta) {
      recOfferId = "gateway";
    } else if (netSavingsUsd >= 1200) {
      recOfferId = "optimize";
    }

    el("serviceOffers").innerHTML = SERVICE_OFFERS.map((o) => {
      const priceText =
        state.currency === "RMB"
          ? `¥${o.priceRmb.toLocaleString("en-US")}${o.suffixCn}`
          : `$${o.priceUsd.toLocaleString("en-US")}${o.suffixEn}`;
      const isRec = o.id === recOfferId;
      return `
      <div class="offer-card ${isRec ? "recommended" : ""}">
        <div class="offer-top">
          <span class="offer-title">${state.lang === "cn" ? o.titleCn : o.titleEn}</span>
          ${isRec ? `<span class="badge badge-green">${state.lang === "cn" ? "推荐匹配" : "Best Fit"}</span>` : ""}
        </div>
        <div class="offer-price">${priceText}</div>
        <div class="offer-desc">${state.lang === "cn" ? o.descCn : o.descEn}</div>
      </div>`;
    }).join("");

    const clientName = el("repClientName").value.trim() || "Client";
    const auditId = el("repAuditId").value.trim() || "SLT-001";
    const period = el("repPeriod").value.trim() || "30d";
    const contact = el("repBrandContact").value.trim() || "简石 · Slate";
    const modelObj = MODEL_OPTIONS.find((m) => m.id === el("calcModel").value) || MODEL_OPTIONS[0];
    const modelName = (state.lang === "cn" ? modelObj.labelCn : modelObj.labelEn).split(" -> ")[0];
    const recOffer = SERVICE_OFFERS.find((o) => o.id === recOfferId) || SERVICE_OFFERS[2];
    const recPrice =
      state.currency === "RMB"
        ? `¥${recOffer.priceRmb}${recOffer.suffixCn}`
        : `$${recOffer.priceUsd}${recOffer.suffixEn}`;

    const md =
      state.lang === "cn"
        ? `# LLM API 成本诊断与优化建议报告\n` +
          `- **客户名称**：${clientName}\n` +
          `- **审计编号**：${auditId} ｜ **评估周期**：${period}\n` +
          `- **顾问联系方式**：${contact}\n` +
          `- **模型与单价口径**：${modelName}（主 In ${fmtActive(rMainIn)} / Cache ${fmtActive(rMainCache)} / Out ${fmtActive(rMainOut)}；轻量 In ${fmtActive(rFastIn)} / Cache ${fmtActive(rFastCache)} / Out ${fmtActive(rFastOut)}）\n` +
          `- **调用规模**：${params.reqs.toLocaleString()} 次/月（平均 ${params.inTok} in / ${params.outTok} out）\n\n` +
          `## 一、三档方案对比（月度折算）\n` +
          `| 方案 | 缓存利用率 | 基线月费 | 方案月费 | 净节省 / 月 | 降幅 |\n` +
          `|---|---:|---:|---:|---:|---:|\n` +
          `|\u200b 保守 | 55% | ${fmtActive(scenarios.conservative.baselineTotal)} | ${fmtActive(scenarios.conservative.projectedTotal)} | ${fmtActive(scenarios.conservative.netSavings)} | ${scenarios.conservative.reductionPct.toFixed(1)}% |\n` +
          `|\u200b 中性 | 75% | ${fmtActive(scenarios.expected.baselineTotal)} | ${fmtActive(scenarios.expected.projectedTotal)} | ${fmtActive(scenarios.expected.netSavings)} | ${scenarios.expected.reductionPct.toFixed(1)}% |\n` +
          `|\u200b 乐观 | 85% | ${fmtActive(scenarios.optimistic.baselineTotal)} | ${fmtActive(scenarios.optimistic.projectedTotal)} | ${fmtActive(scenarios.optimistic.netSavings)} | ${scenarios.optimistic.reductionPct.toFixed(1)}% |\n\n` +
          `## 二、当前选中档位明细（${t.scenarioNames[state.activeScenario]}）\n` +
          `- 大小模型分层路由：${fmtActive(active.routingDelta)}/月\n` +
          `- Prompt Cache 前缀对齐（门槛 ${params.cacheThreshold} tokens）：${fmtActive(active.cacheDelta)}/月\n` +
          `- 预算上限与重试治理（可消除 ${Math.round(params.retryRecovery * 100)}%）：${fmtActive(active.retryDelta)}/月\n` +
          `- 异步 Batch API（${Math.round(params.batchDiscount * 100)}% 折扣）：${fmtActive(active.batchDelta)}/月\n` +
          `- **对账总净节省**：**${fmtActive(active.netSavings)}/月**\n\n` +
          `## 三、诊断结论与推荐套餐\n` +
          `- ${adviceEl.textContent}\n` +
          `- **推荐方案**：**${recOffer.titleCn}（${recPrice}）** — ${recOffer.descCn}\n` +
          `- **上线前门禁**：须用同批脱敏样本比对正确率、P95 延迟与重试损耗，未通过保留原主路由；正式报价前请核对官方控制台实时单价。`
        : `# LLM API Cost Audit & Commercial Proposal\n` +
          `- **Client**: ${clientName}\n` +
          `- **Audit ID**: ${auditId} | **Window**: ${period}\n` +
          `- **Consultant Contact**: ${contact}\n` +
          `- **Model & Rates**: ${modelName} (Main In ${fmtActive(rMainIn)} / Cache ${fmtActive(rMainCache)} / Out ${fmtActive(rMainOut)}; Fast In ${fmtActive(rFastIn)} / Cache ${fmtActive(rFastCache)} / Out ${fmtActive(rFastOut)})\n` +
          `- **Workload**: ${params.reqs.toLocaleString()} reqs/mo (avg ${params.inTok} in / ${params.outTok} out)\n\n` +
          `## 1. Three-Scenario Comparison\n` +
          `| Scenario | Cache Util. | Baseline / Mo | Projected / Mo | Net Savings / Mo | Reduction |\n` +
          `|---|---:|---:|---:|---:|---:|\n` +
          `| Conservative | 55% | ${fmtActive(scenarios.conservative.baselineTotal)} | ${fmtActive(scenarios.conservative.projectedTotal)} | ${fmtActive(scenarios.conservative.netSavings)} | ${scenarios.conservative.reductionPct.toFixed(1)}% |\n` +
          `| Expected | 75% | ${fmtActive(scenarios.expected.baselineTotal)} | ${fmtActive(scenarios.expected.projectedTotal)} | ${fmtActive(scenarios.expected.netSavings)} | ${scenarios.expected.reductionPct.toFixed(1)}% |\n` +
          `| Optimistic | 85% | ${fmtActive(scenarios.optimistic.baselineTotal)} | ${fmtActive(scenarios.optimistic.projectedTotal)} | ${fmtActive(scenarios.optimistic.netSavings)} | ${scenarios.optimistic.reductionPct.toFixed(1)}% |\n\n` +
          `## 2. Reconciled Breakdown (${t.scenarioNames[state.activeScenario]})\n` +
          `- Tiered Routing: ${fmtActive(active.routingDelta)}/mo\n` +
          `- Prompt Cache Alignment (>=${params.cacheThreshold} tokens): ${fmtActive(active.cacheDelta)}/mo\n` +
          `- Retry & Budget Governance (${Math.round(params.retryRecovery * 100)}% recovery): ${fmtActive(active.retryDelta)}/mo\n` +
          `- Batch API Offload (${Math.round(params.batchDiscount * 100)}% off): ${fmtActive(active.batchDelta)}/mo\n` +
          `- **Total Reconciled Net Savings**: **${fmtActive(active.netSavings)}/mo**\n\n` +
          `## 3. Verdict & Recommended Package\n` +
          `- ${adviceEl.textContent}\n` +
          `- **Recommended Package**: **${recOffer.titleEn} (${recPrice})** — ${recOffer.descEn}\n` +
          `- **Pre-Rollout Gate**: Verify accuracy and p95 latency on matched redacted samples before production switch; confirm live official rates prior to final invoicing.`;

    el("auditMarkdownPreview").textContent = md;
  }

  // ---------------- TAB 3: Local Zero-Upload CSV / JSONL Importer ----------------
  function parseCsv(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const next = text[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') {
          cell += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          cell += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(cell.trim());
        cell = "";
      } else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && next === "\n") i++;
        row.push(cell.trim());
        if (row.some((c) => c !== "")) rows.push(row);
        row = [];
        cell = "";
      } else {
        cell += ch;
      }
    }
    if (cell !== "" || row.length > 0) {
      row.push(cell.trim());
      if (row.some((c) => c !== "")) rows.push(row);
    }
    if (rows.length < 2) return [];
    const headers = rows[0].map((h) => h.toLowerCase().trim());
    return rows.slice(1).map((vals) => {
      const obj = {};
      headers.forEach((h, idx) => {
        obj[h] = vals[idx] ?? "";
      });
      return obj;
    });
  }

  function parseLogsText(rawText) {
    const trimmed = rawText.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith("[")) {
      const parsed = JSON.parse(trimmed);
      return Array.isArray(parsed) ? parsed : [];
    }
    if (trimmed.startsWith("{")) {
      return trimmed
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => JSON.parse(line));
    }
    return parseCsv(trimmed);
  }

  function lookupRateUsd(modelName) {
    const lower = String(modelName || "").toLowerCase();
    for (const m of MODEL_OPTIONS) {
      if (lower.includes(m.id.toLowerCase())) {
        return { inPer1M: m.inPer1M, cachePer1M: m.cachePer1M, outPer1M: m.outPer1M, presetId: m.id };
      }
      if (lower.includes(m.fastName.toLowerCase().replace(/\s+/g, "-")) || lower.includes(m.fastName.toLowerCase())) {
        return { inPer1M: m.fastInPer1M, cachePer1M: m.fastCachePer1M, outPer1M: m.fastOutPer1M, presetId: m.id };
      }
    }
    if (lower.includes("haiku")) return { inPer1M: 0.10, cachePer1M: 0.01, outPer1M: 0.50, presetId: "claude-sonnet-5-5" };
    if (lower.includes("mini")) return { inPer1M: 0.25, cachePer1M: 0.025, outPer1M: 2.00, presetId: "gpt-5.4" };
    if (lower.includes("flash")) return { inPer1M: 0.30, cachePer1M: 0.015, outPer1M: 1.50, presetId: "gemini-4-neon" };
    return { inPer1M: 2.00, cachePer1M: 0.10, outPer1M: 10.00, presetId: "claude-sonnet-5-5" };
  }

  function analyzeImportedRecords(records) {
    const sampleDays = Math.max(0.001, parseFloat(el("importSampleDays").value) || 1);
    const scale30 = 30 / sampleDays;

    const byModel = {};
    const byKey = {};
    let totalSpendUsd = 0;
    let totalIn = 0;
    let totalCached = 0;
    let totalOut = 0;
    let retryCount = 0;
    let retrySpendUsd = 0;
    let simpleFlagshipCount = 0;
    let cacheIssueCount = 0;
    const volatileSamples = [];

    records.forEach((raw) => {
      const model = String(raw.model || raw.model_name || "unknown-model").trim();
      const keyAlias = String(raw.api_key_alias || raw.key || raw.api_key_name || raw.service || raw.team || "default-key").trim();
      const inTok = Math.max(0, Number(raw.input_tokens ?? raw.prompt_tokens ?? 0) || 0);
      const cachedTok = Math.min(inTok, Math.max(0, Number(raw.cached_input_tokens ?? raw.cached_tokens ?? raw.cache_read_input_tokens ?? 0) || 0));
      const outTok = Math.max(0, Number(raw.output_tokens ?? raw.completion_tokens ?? 0) || 0);
      const status = Number(raw.status ?? 200) || 200;
      const isRetry = String(raw.is_retry).toLowerCase() === "true" || raw.is_retry === true || status >= 400;
      const taskType = String(raw.task_type || raw.task || "general");
      const prefixSample = String(raw.system_prefix_sample || raw.prompt_prefix || "");

      const rateInfo = lookupRateUsd(model);
      const rawCost = raw.cost_usd ?? raw.cost ?? raw.spend ?? raw.amount;
      let costUsd = rawCost !== undefined && rawCost !== "" && Number.isFinite(Number(rawCost)) ? Number(rawCost) : null;
      if (costUsd === null) {
        costUsd = ((inTok - cachedTok) * rateInfo.inPer1M + cachedTok * rateInfo.cachePer1M + outTok * rateInfo.outPer1M) / 1_000_000;
      }

      totalSpendUsd += costUsd;
      totalIn += inTok;
      totalCached += cachedTok;
      totalOut += outTok;

      if (!byModel[model]) byModel[model] = { calls: 0, usd: 0, inTok: 0, cachedTok: 0, presetId: rateInfo.presetId };
      byModel[model].calls += 1;
      byModel[model].usd += costUsd;
      byModel[model].inTok += inTok;
      byModel[model].cachedTok += cachedTok;

      if (!byKey[keyAlias]) byKey[keyAlias] = { calls: 0, errors: 0, usd: 0 };
      byKey[keyAlias].calls += 1;
      byKey[keyAlias].usd += costUsd;
      if (status >= 400 || isRetry) byKey[keyAlias].errors += 1;

      if (isRetry) {
        retryCount += 1;
        retrySpendUsd += costUsd;
      } else {
        if (inTok >= 1024 && cachedTok === 0) {
          cacheIssueCount += 1;
          if (VOLATILE_PREFIX_RE.test(prefixSample) && volatileSamples.length < 2) {
            volatileSamples.push(prefixSample.slice(0, 72));
          }
        }
        const isSmallModel = /(haiku|mini|flash|turbo)/i.test(model);
        if (!isSmallModel && (SIMPLE_TASK_RE.test(taskType) || (outTok > 0 && outTok <= 220 && inTok <= 3500))) {
          simpleFlagshipCount += 1;
        }
      }
    });

    const n = records.length;
    const topModelEntry = Object.entries(byModel).sort((a, b) => b[1].usd - a[1].usd)[0];
    return {
      count: n,
      sampleDays,
      scale30,
      sampleSpendUsd: totalSpendUsd,
      monthlySpendUsd: totalSpendUsd * scale30,
      monthlyReqs: Math.round(n * scale30),
      avgInTok: n > 0 ? Math.round(totalIn / n) : 0,
      avgOutTok: n > 0 ? Math.round(totalOut / n) : 0,
      cacheHitPct: totalIn > 0 ? (totalCached / totalIn) * 100 : 0,
      retryCount,
      retryPct: totalSpendUsd > 0 ? Math.min(35, Math.round((retrySpendUsd / totalSpendUsd) * 100)) : 0,
      simplePct: n > 0 ? Math.min(85, Math.round((simpleFlagshipCount / n) * 100)) : 0,
      cacheIssueCount,
      volatileSamples,
      topPresetId: topModelEntry ? topModelEntry[1].presetId : "claude-sonnet-5-5",
      byModel,
      byKey,
    };
  }

  function renderImporter() {
    const s = state.importedSummary;
    if (!s) {
      el("importHeroWrap").style.display = "none";
      el("importTablesWrap").style.display = "none";
      el("importFindingsWrap").style.display = "none";
      el("btnSyncToCalc").disabled = true;
      return;
    }

    el("importHeroWrap").style.display = "block";
    el("importTablesWrap").style.display = "grid";
    el("importFindingsWrap").style.display = "block";
    el("btnSyncToCalc").disabled = false;

    const isCn = state.lang === "cn";
    el("importHero").innerHTML = [
      { label: isCn ? "已解析请求条数" : "Parsed Calls", value: s.count.toLocaleString(), sub: isCn ? `折算月调用 ~${s.monthlyReqs.toLocaleString()}` : `~${s.monthlyReqs.toLocaleString()} reqs/mo` },
      { label: isCn ? "折算 30 天支出" : "Est. 30-Day Spend", value: fmtUsdConverted(s.monthlySpendUsd), sub: isCn ? `样本花费 ${fmtUsdConverted(s.sampleSpendUsd)}` : `Sample ${fmtUsdConverted(s.sampleSpendUsd)}` },
      { label: isCn ? "实测 Cache 命中率" : "Observed Cache Hit", value: s.cacheHitPct.toFixed(1) + "%", sub: isCn ? `${s.cacheIssueCount} 条长输入未命中` : `${s.cacheIssueCount} long uncached calls` },
      { label: isCn ? "异常 / 重试请求" : "Errors / Retries", value: String(s.retryCount), sub: isCn ? `占样本费用约 ${s.retryPct}%` : `~${s.retryPct}% of sample cost` },
    ]
      .map(
        (item) => `
      <div>
        <div class="hero-item-label">${item.label}</div>
        <div class="hero-item-value" style="font-size:21px;">${item.value}</div>
        <div class="hero-item-delta">${item.sub}</div>
      </div>`
      )
      .join("");

    el("importModelHead").innerHTML = (isCn ? ["模型", "请求数", "Cache 命中", "折算月费"] : ["Model", "Calls", "Cache Hit", "30d Spend"])
      .map((h) => `<th>${h}</th>`)
      .join("");
    el("importModelBody").innerHTML = Object.entries(s.byModel)
      .sort((a, b) => b[1].usd - a[1].usd)
      .map(([name, m]) => {
        const hit = m.inTok > 0 ? ((m.cachedTok / m.inTok) * 100).toFixed(1) + "%" : "0.0%";
        return `<tr><td class="mono">${name}</td><td class="mono">${m.calls}</td><td class="mono">${hit}</td><td class="mono">${fmtUsdConverted(m.usd * s.scale30)}</td></tr>`;
      })
      .join("");

    el("importKeyHead").innerHTML = (isCn ? ["Sub-Key / 业务线", "请求数", "异常数", "折算月费"] : ["Sub-Key / Service", "Calls", "Errors", "30d Spend"])
      .map((h) => `<th>${h}</th>`)
      .join("");
    el("importKeyBody").innerHTML = Object.entries(s.byKey)
      .sort((a, b) => b[1].usd - a[1].usd)
      .map(
        ([name, k]) =>
          `<tr><td class="mono">${name}</td><td class="mono">${k.calls}</td><td class="mono">${k.errors}</td><td class="mono">${fmtUsdConverted(k.usd * s.scale30)}</td></tr>`
      )
      .join("");

    const findings = [];
    if (s.cacheIssueCount > 0) {
      findings.push({
        cls: "warn",
        text: isCn
          ? `发现 ${s.cacheIssueCount} 条 >=1,024 tokens 长输入请求未命中缓存${
              s.volatileSamples.length ? `（检测到头部动态字段示例：${s.volatileSamples[0]}）` : ""
            }，建议将静态系统提示词与知识库置顶。`
          : `Detected ${s.cacheIssueCount} long-input calls (>=1,024 tokens) with 0 cache reads${
              s.volatileSamples.length ? ` (volatile prefix sample: ${s.volatileSamples[0]})` : ""
            }. Pin static instructions at index 0.`,
      });
    }
    if (s.simplePct > 0) {
      findings.push({
        cls: "",
        text: isCn
          ? `约 ${s.simplePct}% 的请求属于轻量分类/提取/短输出任务却在使用主旗舰模型，可直接在网关拆分 fast-tier 分流。`
          : `Roughly ${s.simplePct}% of calls appear to be simple classification/extraction/short tasks hitting flagship models—good candidates for fast-tier routing.`,
      });
    }
    if (s.retryCount > 0) {
      findings.push({
        cls: "bad",
        text: isCn
          ? `检测到 ${s.retryCount} 条 429/5xx 异常或重试请求（占样本费用约 ${s.retryPct}%），建议立刻上线单 Key 预算熔断与群告警。`
          : `Found ${s.retryCount} error/retry calls (~${s.retryPct}% of sample spend). Enforce per-key budget caps and retry circuit breakers.`,
      });
    }
    if (!findings.length) {
      findings.push({
        cls: "",
        text: isCn ? "样本结构较健康，可继续核对真实长前缀与批处理比例。" : "Log sample looks healthy; verify prompt prefix structure and async batch opportunities.",
      });
    }

    el("importFindings").innerHTML = findings
      .map((f) => `<div class="finding-item ${f.cls}">${f.text}</div>`)
      .join("");
  }

  function processImportedText(rawText) {
    try {
      const records = parseLogsText(rawText);
      if (!records.length) {
        alert(state.lang === "cn" ? "未解析到有效记录，请检查 CSV 或 JSONL 格式。" : "No valid records parsed. Check CSV/JSONL format.");
        return;
      }
      state.importedSummary = analyzeImportedRecords(records);
      renderImporter();
    } catch (err) {
      alert((state.lang === "cn" ? "本地解析失败：" : "Local parse error: ") + err.message);
    }
  }

  function renderAll() {
    renderTopCopy();
    populateModelSelect();
    renderPresetButtons();
    renderMonitor();
    renderCalculator();
    renderImporter();
  }

  // Event bindings
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-lang]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.lang = btn.getAttribute("data-lang");
      renderAll();
    });
  });

  document.querySelectorAll("[data-currency]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextCur = btn.getAttribute("data-currency");
      if (nextCur === state.currency) return;
      const prevCur = state.currency;
      document.querySelectorAll("[data-currency]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.currency = nextCur;
      convertEditableRates(prevCur, nextCur);
      renderTopCopy();
      renderMonitor();
      renderCalculator();
      renderImporter();
    });
  });

  function switchTab(tabName) {
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-tab") === tabName);
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === "panel-" + tabName);
    });
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
  });

  document.querySelectorAll("[data-state]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-state]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.monitorState = btn.getAttribute("data-state");
      renderMonitor();
    });
  });

  document.querySelectorAll("[data-scn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-scn]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.activeScenario = btn.getAttribute("data-scn");
      renderCalculator();
    });
  });

  el("btnCycleAlert").addEventListener("click", () => {
    state.alertIdx += 1;
    renderMonitor();
  });

  el("calcModel").addEventListener("change", () => {
    state.activePreset = "";
    renderPresetButtons();
    applyModelToRates(el("calcModel").value);
    renderCalculator();
  });

  [
    "calcReqs",
    "calcInputTok",
    "calcOutputTok",
    "calcSetupFee",
    "calcPrefixRatio",
    "calcCurCache",
    "calcSimplePct",
    "calcBatchPct",
    "calcWastePct",
    "calcCacheThreshold",
    "calcBatchDiscount",
    "calcRetryRecovery",
    "rateMainIn",
    "rateMainCache",
    "rateMainOut",
    "rateFastIn",
    "rateFastCache",
    "rateFastOut",
    "repClientName",
    "repAuditId",
    "repPeriod",
    "repBrandContact",
  ].forEach((id) => {
    el(id).addEventListener("input", () => {
      state.activePreset = "";
      renderPresetButtons();
      renderCalculator();
    });
  });

  el("calcFxRate").addEventListener("input", () => {
    renderMonitor();
    renderCalculator();
    renderImporter();
  });

  el("btnPrintTop").addEventListener("click", () => window.print());
  el("btnPrintCalc").addEventListener("click", () => window.print());

  el("btnCopyAudit").addEventListener("click", () => {
    const text = el("auditMarkdownPreview").textContent;
    if (!text) return;
    const btn = el("btnCopyAudit");
    const orig = TEXT[state.lang].btnCopy;
    const done = () => {
      btn.textContent = TEXT[state.lang].copied;
      setTimeout(() => {
        btn.textContent = orig;
      }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {
        fallbackCopy(text);
        done();
      });
    } else {
      fallbackCopy(text);
      done();
    }
  });

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  el("btnDownloadAudit").addEventListener("click", () => {
    const text = el("auditMarkdownPreview").textContent;
    if (!text) return;
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(el("repAuditId").value.trim() || "slate-audit").toLowerCase()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  });

  // Importer events
  el("btnPickFile").addEventListener("click", () => el("fileInput").click());
  el("fileInput").addEventListener("change", (ev) => {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => processImportedText(String(e.target.result || ""));
    reader.readAsText(file, "utf-8");
  });

  const dz = el("dropzone");
  dz.addEventListener("dragover", (e) => {
    e.preventDefault();
    dz.classList.add("dragover");
  });
  dz.addEventListener("dragleave", () => dz.classList.remove("dragover"));
  dz.addEventListener("drop", (e) => {
    e.preventDefault();
    dz.classList.remove("dragover");
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => processImportedText(String(ev.target.result || ""));
    reader.readAsText(file, "utf-8");
  });

  el("btnLoadSampleLogs").addEventListener("click", () => {
    el("importSampleDays").value = "0.005";
    state.importedSummary = analyzeImportedRecords(SAMPLE_LOGS);
    renderImporter();
  });

  el("importSampleDays").addEventListener("input", () => {
    if (state.importedSummary) {
      // Re-scale existing imported summary cleanly by reloading current records if sample, or recompute factor
      const newDays = Math.max(0.001, parseFloat(el("importSampleDays").value) || 1);
      const oldScale = state.importedSummary.scale30;
      const newScale = 30 / newDays;
      const ratio = newScale / oldScale;
      state.importedSummary.sampleDays = newDays;
      state.importedSummary.scale30 = newScale;
      state.importedSummary.monthlySpendUsd *= ratio;
      state.importedSummary.monthlyReqs = Math.round(state.importedSummary.count * newScale);
      renderImporter();
    }
  });

  el("btnSyncToCalc").addEventListener("click", () => {
    const s = state.importedSummary;
    if (!s) return;
    state.activePreset = "";
    el("calcModel").value = s.topPresetId;
    applyModelToRates(s.topPresetId);
    el("calcReqs").value = s.monthlyReqs;
    el("calcInputTok").value = s.avgInTok;
    el("calcOutputTok").value = s.avgOutTok;
    el("calcCurCache").value = Math.min(90, Math.round(s.cacheHitPct));
    el("calcSimplePct").value = Math.min(90, s.simplePct);
    el("calcWastePct").value = Math.min(35, s.retryPct);
    el("calcPrefixRatio").value = s.cacheIssueCount > 0 ? 65 : 40;
    renderPresetButtons();
    renderCalculator();
    switchTab("calculator");
  });

  // Initial load
  populateModelSelect();
  applyPreset("support_rag");
  renderTopCopy();
  renderMonitor();
  renderImporter();
})();
