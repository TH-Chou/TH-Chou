(() => {
  const DOSSIERS = {
    infocom: {
      kicker: "01 / RESEARCH · TJU TANKLAB RA · 2025.04–2026.12",
      title: "IEEE INFOCOM 2027",
      sub: "CCF-A · 第一作者已录用 · 非认证 DAG-BFT 分叉攻击防御",
      facts: [["ROLE", "1st Author"], ["STATUS", "Accepted"], ["SCOPE", "DAG-BFT Security"]],
      zh: "针对 Mysticeti 等部分同步非认证 DAG-BFT 协议的同轮拜占庭分叉攻击，在存储与共识之间增设签名资格层：以 LSA 在每源轮次仅保留单条直接资格路径，借普通提案在 GST 后 2 轮内暴露冲突并隔离恶意源；以 ERA 借 2f+1 签名视图 2 轮闭合恢复且无额外正常路径消息。一作主导攻击建模、安全性/活性证明、Rust 原型（Tokio/Ed25519/WAL）、GCP 10/20 节点对比评测与论文撰写。",
      en: "Introduces a signed eligibility layer between storage and consensus: LSA retains one durable direct path per source-round and exposes conflicts within 2 post-GST rounds via ordinary proposals; ERA closes conflicts in 2 rounds via 2f+1 signed views with zero extra normal-path messages. First author across modeling, proofs, Rust prototype, GCP evaluation, and writing.",
      tags: ["RUST", "TOKIO", "ED25519", "WAL", "GCP 10/20N", "DAG-BFT"],
      links: [{ label: "DBLP ↗", href: "https://dblp.org/db/conf/infocom" }]
    },
    nsdi: {
      kicker: "02 / RESEARCH · TJU TANKLAB RA · 2025.04–2026.12",
      title: "USENIX NSDI 2027",
      sub: "CCF-A · 第二作者已录用 · 高吞吐短轮次异步 DAG-BFT",
      facts: [["ROLE", "2nd Author"], ["STATUS", "Accepted"], ["SCOPE", "Async DAG-BFT"]],
      zh: "面向高延迟广域网认证 DAG-BFT 共识：将当前块 QC 嵌入同 proposer 下一轮区块，消除独立证书广播，使认证轮次由 3 个消息延迟缩至 2 个；以 latest-known references 校验嵌入式 QC 因果历史，结合四轮 wave、common coin 与同源双链 QC 锚点完成异步全序提交。二作参与核心机制推导、Narwhal-derived Rust 原型实现及 Tusk/Wahoo 同栈复现，主导 GCP 五区域 10/20 节点 WAN、受控 RTT 与崩溃容错评测。",
      en: "Embeds each block's QC into the same proposer's next block to remove standalone certificate dissemination (3→2 message delays per certified round), validates causal history via latest-known references, and orders asynchronously with 4-round waves, common coin, and a two-link QC anchor. Second author leading WAN, RTT sweep, and crash-fault evaluation.",
      tags: ["RUST", "NARWHAL", "ASYNC BFT", "5-REGION WAN", "RTT SWEEP"],
      links: [{ label: "DBLP ↗", href: "https://dblp.org/db/conf/nsdi" }]
    },
    ccs: {
      kicker: "03 / RESEARCH · TJU TANKLAB RA · 2026.10–PRESENT",
      title: "ACM CCS 2027",
      sub: "CCF-A · 第一作者在投 · LLM 多智能体可审计隐私证据交换",
      facts: [["ROLE", "1st Author"], ["STATUS", "Under Review"], ["SCOPE", "Agent Privacy"]],
      zh: "研究多智能体协作中的上下文锚定、投毒放大与中继去重导致的归属侧信道泄漏：成员先独立提交证据编号，发布端去重匿名按内容序下发单份原文；中继仅在全体审计员可公开验证接收方持有时省略发送，端侧先签逐项 Ed25519 回执再私密去重，并刻画多审计员最小私密派发下界。一作主导侧信道发现、理论证明、Python 运行时与可复现审计包开发及三模型四基准评测。",
      en: "Mitigates context anchoring, amplified poisoning, and delivery-log authorship side channels in LLM multi-agent debate via independent ID commitment, content-ordered deduplicated boards, public-verifiability omission, pre-cache Ed25519 receipts, and multi-auditor private-dispatch bounds. First author across theory, Python runtime, audit artifact, and 3×4 evaluation.",
      tags: ["LLM SECURITY", "PRIVACY BOUNDS", "ED25519", "PYTHON", "AUDITABLE"],
      links: [{ label: "DBLP ↗", href: "https://dblp.org/db/conf/ccs" }]
    },
    social: {
      kicker: "04 / RESEARCH · WANG MIAO TEAM · PRE-TRANSFER",
      title: "Social Science Digitalization",
      sub: "第三作者已录用 · 天津市十百千千人学者调研（王苗团队）",
      facts: [["ROLE", "3rd Author"], ["STATUS", "Accepted"], ["SCOPE", "GIS & Policy"]],
      zh: "师从天津大学建筑学院风景园林系王苗团队，运用 GIS 与数据清洗分析方法研究“双减”政策背景下中小学周边开放空间活化潜力。成果：Research on the Activate Potential of Open Spaces Around Primary and Secondary Schools Under the Background of the “Double Reduction” Policy.（王苗，李嘉仪，周天昊，许涛*）",
      en: "Quantitative GIS and data-cleaning analysis investigating open-space activation potential around primary and secondary schools under China's Double Reduction policy. Authors: WANG Miao, LI Jiayi, ZHOU Tianhao, XU Tao*.",
      tags: ["GIS", "DATA CLEANING", "QUANTITATIVE", "3RD AUTHOR"],
      links: []
    },
    devin: {
      kicker: "05 / ENGINEERING · OPEN SOURCE · 2026.09–2026.11",
      title: "devin-usage-monitor",
      sub: "AI Agent 本地观测与成本分析系统 · Native macOS & VS Code Ext",
      facts: [["TYPE", "Open Source"], ["MODELS", "~140 Models"], ["TARGET", "macOS / VS Code"]],
      zh: "面向本地 AI Agent 的零服务端可观测与成本分析工具：只读挂载 SQLite（WAL）并以 row_id 水位增量轮询（约 0.3 s 全量聚合）与请求去重；交付 macOS 原生菜单栏/窗口应用（WKWebView/DMG）及跨平台 VS Code/Cursor 扩展（stdio JSON 通信与 worker 故障恢复），支持约 140 模型多级计价、TTFT/P50/P90 延迟、缓存命中率分析、预算告警与 7 语种界面。",
      en: "Zero-server observability suite reading local SQLite (WAL) via incremental row_id watermark polling (~0.3s full aggregation) with request deduplication. Ships a native macOS app (WKWebView/DMG) and a VS Code/Cursor VSIX extension over stdio JSON with worker recovery, ~140-model pricing, latency/cache analytics, budget alerts, and 7 locales.",
      tags: ["PYTHON", "TYPESCRIPT", "SQLITE WAL", "WKWEBVIEW", "VSIX"],
      links: [{ label: "GITHUB ↗", href: "https://github.com/TH-Chou/devin-usage-monitor" }]
    },
    atlas: {
      kicker: "06 / ENGINEERING · VISUALIZATION · 2026.12",
      title: "city-flow-atlas",
      sub: "纽约大规模时空流向交互图谱 · 6.57M Trips / Web Worker",
      facts: [["DATA", "6.57M Trips"], ["SPAN", "61 Days · 1,464h"], ["DEPLOY", "GitHub Pages"]],
      zh: "基于 695 万条 NYC TLC Parquet 数据构建清洗与聚合流水线（61 天 / 657 万趟有效行程）；以 Web Worker 离主线程执行跨时段/分区索引聚合与按需懒加载，实现绑定流向图、OD 矩阵、1,464 小时刷选联动与节假日对照分析，并编写生产级 Worker 自动化校验脚本（总量、多维筛选与双 gzip 校验）部署至 GitHub Pages。",
      en: "PyArrow/Pandas pipeline compressing 6.95M raw NYC TLC Parquet rows into 6.57M valid trips (61 days, 1,464 hours). Interactive TypeScript, D3.js, and Vite atlas driven by an off-main-thread Web Worker with lazy loading, bundled flows, linked OD matrix, holiday controls, and automated production verification.",
      tags: ["TYPESCRIPT", "D3.JS", "WEB WORKER", "VITE", "PYARROW"],
      links: [
        { label: "GITHUB ↗", href: "https://github.com/TH-Chou/city-flow-atlas" },
        { label: "DEMO ↗", href: "https://th-chou.github.io/city-flow-atlas/" }
      ]
    },
    oj: {
      kicker: "07 / ENGINEERING · TJU PRACTICE · 2025–2026",
      title: "code_online_judging_system",
      sub: "复杂微服务系统与在线评测系统 · Software Engineering Practice",
      facts: [["TYPE", "SE Practice"], ["ARCH", "Microservices"], ["HOST", "Gitee"]],
      zh: "天津大学软件工程实践项目，完成复杂微服务系统与在线评测系统，参与需求分析、模块实现、接口联调、测试与协作仓库维护。",
      en: "Tianjin University software engineering practice spanning complex microservice architecture, online judging workflows, module implementation, API integration, testing, and collaborative repository maintenance.",
      tags: ["MICROSERVICES", "ONLINE JUDGE", "TESTING", "GIT"],
      links: [{ label: "GITEE ↗", href: "https://gitee.com/xenogene/code_online_judging_system" }]
    }
  };

  const ORDER = ["infocom", "nsdi", "ccs", "social", "devin", "atlas", "oj"];
  const selectable = [...document.querySelectorAll("[data-dossier]")];
  const card = document.getElementById("dossier-card");
  const elKicker = document.getElementById("dossier-kicker");
  const elTitle = document.getElementById("dossier-title");
  const elSub = document.getElementById("dossier-sub");
  const elFacts = document.getElementById("dossier-facts");
  const elZh = document.getElementById("dossier-zh");
  const elEn = document.getElementById("dossier-en");
  const elTags = document.getElementById("dossier-tags");
  const elActions = document.getElementById("dossier-actions");
  const elCounter = document.getElementById("dossier-counter");

  let activeId = "infocom";
  let swapTimer = null;

  function renderDossier(id, immediate = false) {
    const data = DOSSIERS[id];
    if (!data || !card) return;
    activeId = id;

    selectable.forEach((el) => {
      const selected = el.dataset.dossier === id;
      el.classList.toggle("is-selected", selected);
      el.setAttribute("aria-pressed", String(selected));
    });

    const apply = () => {
      const idx = ORDER.indexOf(id);
      if (elCounter && idx >= 0) {
        elCounter.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(ORDER.length).padStart(2, "0")}`;
      }
      elKicker.textContent = data.kicker;
      elTitle.textContent = data.title;
      elSub.textContent = data.sub;
      if (elFacts) {
        elFacts.innerHTML = "";
        (data.facts || []).forEach(([k, v]) => {
          const cell = document.createElement("div");
          cell.className = "df-cell";
          const ks = document.createElement("span");
          ks.className = "df-k";
          ks.textContent = k;
          const vs = document.createElement("span");
          vs.className = "df-v";
          vs.textContent = v;
          cell.append(ks, vs);
          elFacts.appendChild(cell);
        });
      }
      elZh.textContent = data.zh;
      elEn.textContent = data.en;

      elTags.innerHTML = "";
      data.tags.forEach((tag) => {
        const span = document.createElement("span");
        span.className = "chip chip-soft";
        const inner = document.createElement("span");
        inner.textContent = tag;
        span.appendChild(inner);
        elTags.appendChild(span);
      });

      elActions.innerHTML = "";
      data.links.forEach((lnk) => {
        const a = document.createElement("a");
        a.className = "dossier-btn";
        a.href = lnk.href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        const inner = document.createElement("span");
        inner.textContent = lnk.label;
        a.appendChild(inner);
        elActions.appendChild(a);
      });
    };

    if (immediate) {
      apply();
      return;
    }

    if (swapTimer) window.clearTimeout(swapTimer);
    card.classList.add("is-swapping");
    swapTimer = window.setTimeout(() => {
      apply();
      card.classList.remove("is-swapping");
    }, 115);
  }

  selectable.forEach((el) => {
    const id = el.dataset.dossier;
    el.addEventListener("mouseenter", () => {
      if (id !== activeId) renderDossier(id);
    });
    el.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      renderDossier(id);
    });
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        renderDossier(id);
      }
    });
  });

  window.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const idx = parseInt(event.key, 10);
    if (idx >= 1 && idx <= ORDER.length) {
      renderDossier(ORDER[idx - 1]);
    }
  });

  // Theme toggle (strict monochrome light / dark)
  const themeBtn = document.getElementById("theme-toggle");
  const syncThemeBtn = () => {
    if (!themeBtn) return;
    const isDark = document.documentElement.dataset.theme === "dark";
    themeBtn.setAttribute("aria-pressed", String(isDark));
    themeBtn.setAttribute("aria-label", isDark ? "切换浅色模式" : "切换深色模式");
  };
  syncThemeBtn();
  if (themeBtn) {
    let animTimer = null;
    themeBtn.addEventListener("click", () => {
      const nextDark = document.documentElement.dataset.theme !== "dark";
      document.documentElement.classList.add("theme-animating");
      if (nextDark) {
        document.documentElement.dataset.theme = "dark";
      } else {
        delete document.documentElement.dataset.theme;
      }
      try {
        localStorage.setItem("th-theme", nextDark ? "dark" : "light");
      } catch (_) {}
      syncThemeBtn();
      if (animTimer) window.clearTimeout(animTimer);
      animTimer = window.setTimeout(() => {
        document.documentElement.classList.remove("theme-animating");
      }, 360);
    });
  }

  renderDossier("infocom", true);
})();
