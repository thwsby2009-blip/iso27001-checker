const controls = [
  { id: "4.1", domain: "條文 4 組織脈絡", title: "了解組織及其脈絡", question: "是否已識別會影響 ISMS 目標的內外部議題，並定期更新？", risk: "高" },
  { id: "4.2", domain: "條文 4 組織脈絡", title: "利害關係人要求", question: "是否已整理客戶、法規、供應商、主管機關等資安相關要求？", risk: "高" },
  { id: "4.3", domain: "條文 4 組織脈絡", title: "ISMS 範圍", question: "ISMS 範圍是否清楚定義邊界、地點、系統、流程與外包關係？", risk: "高" },
  { id: "5.1", domain: "條文 5 領導", title: "領導承諾", question: "最高管理階層是否能證明對 ISMS 的承諾、資源投入與問責？", risk: "高" },
  { id: "5.2", domain: "條文 5 領導", title: "資訊安全政策", question: "資訊安全政策是否核准、發布、溝通，且符合組織目標？", risk: "中" },
  { id: "6.1", domain: "條文 6 規劃", title: "風險與機會", question: "是否建立資安風險評鑑與處理方法，並保留一致性紀錄？", risk: "高" },
  { id: "6.2", domain: "條文 6 規劃", title: "資訊安全目標", question: "是否設定可衡量的資安目標、責任人、資源與時程？", risk: "中" },
  { id: "7.2", domain: "條文 7 支援", title: "能力與認知", question: "資安相關人員是否具備必要能力，並完成訓練與認知宣導？", risk: "中" },
  { id: "7.5", domain: "條文 7 支援", title: "文件化資訊", question: "ISMS 文件與紀錄是否有版本、審核、存取、保存與異動控制？", risk: "中" },
  { id: "8.1", domain: "條文 8 運作", title: "運作規劃與控制", question: "風險處理計畫與控制措施是否已落實、追蹤並保留證據？", risk: "高" },
  { id: "9.1", domain: "條文 9 績效評估", title: "監督、量測與分析", question: "是否定義 ISMS 指標並定期量測、分析與報告？", risk: "中" },
  { id: "9.2", domain: "條文 9 績效評估", title: "內部稽核", question: "是否規劃並執行內部稽核，且追蹤缺失矯正？", risk: "高" },
  { id: "9.3", domain: "條文 9 績效評估", title: "管理審查", question: "管理階層是否定期審查 ISMS 的適切性、充分性與有效性？", risk: "高" },
  { id: "10.1", domain: "條文 10 改善", title: "不符合與矯正措施", question: "是否有不符合處理、根因分析、矯正措施與有效性確認流程？", risk: "高" },
  { id: "A.5.1", domain: "Annex A.5 組織控制", title: "資訊安全政策", question: "政策是否依控制需求展開為可執行的標準、程序與責任？", risk: "中" },
  { id: "A.5.7", domain: "Annex A.5 組織控制", title: "威脅情報", question: "是否蒐集、分析並應用威脅情報於風險管理與防護優先順序？", risk: "中" },
  { id: "A.5.9", domain: "Annex A.5 組織控制", title: "資訊與相關資產盤點", question: "是否維護資訊資產清冊，包含擁有者、位置、分類與重要性？", risk: "高" },
  { id: "A.5.15", domain: "Annex A.5 組織控制", title: "存取控制", question: "是否定義存取控制規則，並涵蓋核准、變更、撤銷與定期審查？", risk: "高" },
  { id: "A.5.19", domain: "Annex A.5 組織控制", title: "供應商關係安全", question: "是否評估供應商資安風險，並在合約與監督活動中納入要求？", risk: "高" },
  { id: "A.5.23", domain: "Annex A.5 組織控制", title: "雲端服務安全", question: "雲端服務的採購、設定、監控與退出是否有明確安全要求？", risk: "高" },
  { id: "A.5.24", domain: "Annex A.5 組織控制", title: "事件管理規劃", question: "是否建立事件通報、分級、回應、溝通與復原流程？", risk: "高" },
  { id: "A.5.30", domain: "Annex A.5 組織控制", title: "ICT 營運持續", question: "是否規劃並測試 ICT 服務中斷時的持續與復原能力？", risk: "高" },
  { id: "A.5.34", domain: "Annex A.5 組織控制", title: "隱私與個資保護", question: "是否識別個資處理活動並符合適用法規與合約要求？", risk: "高" },
  { id: "A.6.1", domain: "Annex A.6 人員控制", title: "篩選", question: "是否依職務風險執行任用前篩選並保留紀錄？", risk: "中" },
  { id: "A.6.3", domain: "Annex A.6 人員控制", title: "資安認知與訓練", question: "員工與外部人員是否接受與其角色相關的資安訓練？", risk: "中" },
  { id: "A.6.5", domain: "Annex A.6 人員控制", title: "離職或異動責任", question: "離職與職務異動時是否即時回收資產、撤銷權限並交接責任？", risk: "高" },
  { id: "A.7.1", domain: "Annex A.7 實體控制", title: "實體安全邊界", question: "機房、辦公區與敏感區域是否有門禁、訪客與監控措施？", risk: "中" },
  { id: "A.7.4", domain: "Annex A.7 實體控制", title: "實體安全監控", question: "是否監控敏感區域並妥善保存監控紀錄？", risk: "中" },
  { id: "A.7.8", domain: "Annex A.7 實體控制", title: "設備放置與保護", question: "設備是否避免未授權接觸、環境危害與意外損害？", risk: "中" },
  { id: "A.8.1", domain: "Annex A.8 技術控制", title: "使用者端點設備", question: "端點是否套用防護基準、加密、惡意程式防護與更新管理？", risk: "高" },
  { id: "A.8.2", domain: "Annex A.8 技術控制", title: "特權存取權限", question: "特權帳號是否最小化、分離、核准、監控並定期審查？", risk: "高" },
  { id: "A.8.5", domain: "Annex A.8 技術控制", title: "安全驗證", question: "是否依風險採用 MFA、密碼政策與安全登入機制？", risk: "高" },
  { id: "A.8.7", domain: "Annex A.8 技術控制", title: "惡意程式防護", question: "是否部署、監控並更新惡意程式防護與偵測能力？", risk: "高" },
  { id: "A.8.8", domain: "Annex A.8 技術控制", title: "技術弱點管理", question: "是否定期掃描、評估、修補並追蹤技術弱點？", risk: "高" },
  { id: "A.8.9", domain: "Annex A.8 技術控制", title: "組態管理", question: "系統、網路與雲端組態是否有安全基準、變更與漂移偵測？", risk: "高" },
  { id: "A.8.12", domain: "Annex A.8 技術控制", title: "資料外洩防護", question: "是否依資料分類與使用情境設計外洩偵測或防護措施？", risk: "中" },
  { id: "A.8.13", domain: "Annex A.8 技術控制", title: "資訊備份", question: "是否定期備份重要資訊，並測試還原能力？", risk: "高" },
  { id: "A.8.15", domain: "Annex A.8 技術控制", title: "記錄", question: "是否收集、保護、保存並審查安全相關日誌？", risk: "高" },
  { id: "A.8.16", domain: "Annex A.8 技術控制", title: "監控活動", question: "是否監控網路、系統與應用異常，並設定告警與回應流程？", risk: "高" },
  { id: "A.8.24", domain: "Annex A.8 技術控制", title: "密碼技術使用", question: "是否定義加密、金鑰管理、傳輸保護與資料保護要求？", risk: "高" },
  { id: "A.8.25", domain: "Annex A.8 技術控制", title: "安全開發生命週期", question: "開發流程是否納入需求、設計、程式碼、測試與發布安全控制？", risk: "高" },
  { id: "A.8.28", domain: "Annex A.8 技術控制", title: "安全編碼", question: "是否建立安全編碼規範，並透過審查或工具檢查落實？", risk: "中" },
  { id: "A.8.31", domain: "Annex A.8 技術控制", title: "開發、測試與正式環境分離", question: "環境是否分離，且正式資料使用於測試時有保護或去識別化？", risk: "高" },
  { id: "A.8.32", domain: "Annex A.8 技術控制", title: "變更管理", question: "系統與服務變更是否經評估、核准、測試、回復規劃與紀錄？", risk: "高" }
];

const storageKey = "iso27001-checker-v1";
const state = {
  meta: { orgName: "", scope: "", auditDate: new Date().toISOString().slice(0, 10) },
  answers: {}
};

const els = {
  orgName: document.querySelector("#orgName"),
  scope: document.querySelector("#scope"),
  auditDate: document.querySelector("#auditDate"),
  domainFilter: document.querySelector("#domainFilter"),
  statusFilter: document.querySelector("#statusFilter"),
  searchInput: document.querySelector("#searchInput"),
  controlsList: document.querySelector("#controlsList"),
  priorityList: document.querySelector("#priorityList"),
  domainScores: document.querySelector("#domainScores"),
  reportOutput: document.querySelector("#reportOutput"),
  scoreValue: document.querySelector("#scoreValue"),
  scoreLabel: document.querySelector("#scoreLabel"),
  scoreBar: document.querySelector("#scoreBar"),
  checkedCount: document.querySelector("#checkedCount"),
  gapCount: document.querySelector("#gapCount"),
  highRiskCount: document.querySelector("#highRiskCount")
};

function defaultAnswer() {
  return { status: "未檢查", evidence: "", owner: "", due: "", notes: "" };
}

function loadState() {
  const raw = localStorage.getItem(storageKey);
  if (raw) {
    try {
      const saved = JSON.parse(raw);
      state.meta = { ...state.meta, ...saved.meta };
      state.answers = saved.answers || {};
    } catch {
      localStorage.removeItem(storageKey);
    }
  }
  controls.forEach(control => {
    state.answers[control.id] = { ...defaultAnswer(), ...(state.answers[control.id] || {}) };
  });
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function populateFilters() {
  [...new Set(controls.map(control => control.domain))].forEach(domain => {
    const option = document.createElement("option");
    option.value = domain;
    option.textContent = domain;
    els.domainFilter.append(option);
  });
}

function bindMeta() {
  els.orgName.value = state.meta.orgName;
  els.scope.value = state.meta.scope;
  els.auditDate.value = state.meta.auditDate;
  [els.orgName, els.scope, els.auditDate].forEach(input => {
    input.addEventListener("input", () => {
      state.meta[input.id] = input.value;
      saveState();
      renderAll();
    });
  });
}

function riskClass(risk) {
  if (risk === "高") return "risk-high";
  if (risk === "中") return "risk-medium";
  return "risk-low";
}

function statusScore(status) {
  return { "符合": 1, "部分符合": 0.5, "不符合": 0, "不適用": null, "未檢查": null }[status];
}

function getFilteredControls() {
  const domain = els.domainFilter.value;
  const status = els.statusFilter.value;
  const search = els.searchInput.value.trim().toLowerCase();
  return controls.filter(control => {
    const answer = state.answers[control.id];
    const haystack = `${control.id} ${control.domain} ${control.title} ${control.question} ${answer.evidence} ${answer.owner} ${answer.notes}`.toLowerCase();
    return (domain === "all" || control.domain === domain) &&
      (status === "all" || answer.status === status) &&
      (!search || haystack.includes(search));
  });
}

function renderControls() {
  const template = document.querySelector("#controlTemplate");
  els.controlsList.innerHTML = "";
  const filtered = getFilteredControls();
  if (!filtered.length) {
    els.controlsList.innerHTML = `<p class="empty">沒有符合篩選條件的控制項。</p>`;
    return;
  }

  filtered.forEach(control => {
    const answer = state.answers[control.id];
    const node = template.content.firstElementChild.cloneNode(true);
    node.querySelector(".control-domain").textContent = `${control.domain} · ${control.id}`;
    node.querySelector("h3").textContent = control.title;
    node.querySelector(".control-question").textContent = control.question;
    const pill = node.querySelector(".risk-pill");
    pill.textContent = `${control.risk}風險`;
    pill.classList.add(riskClass(control.risk));

    const fields = {
      ".status-select": "status",
      ".evidence-input": "evidence",
      ".owner-input": "owner",
      ".due-input": "due",
      ".notes-input": "notes"
    };
    Object.entries(fields).forEach(([selector, key]) => {
      const input = node.querySelector(selector);
      input.value = answer[key];
      input.addEventListener("input", () => {
        state.answers[control.id][key] = input.value;
        saveState();
        renderMetrics();
        renderSummary();
        renderReport();
      });
    });
    els.controlsList.append(node);
  });
}

function calculateMetrics(list = controls) {
  const applicable = list.filter(control => statusScore(state.answers[control.id].status) !== null);
  const checked = list.filter(control => state.answers[control.id].status !== "未檢查").length;
  const totalScore = applicable.reduce((sum, control) => sum + statusScore(state.answers[control.id].status), 0);
  const percent = applicable.length ? Math.round((totalScore / applicable.length) * 100) : 0;
  const gaps = list.filter(control => ["部分符合", "不符合"].includes(state.answers[control.id].status));
  const highRisk = gaps.filter(control => control.risk === "高").length;
  return { percent, checked, gaps, highRisk };
}

function renderMetrics() {
  const metrics = calculateMetrics();
  els.scoreValue.textContent = `${metrics.percent}%`;
  els.scoreBar.style.width = `${metrics.percent}%`;
  els.checkedCount.textContent = metrics.checked;
  els.gapCount.textContent = metrics.gaps.length;
  els.highRiskCount.textContent = metrics.highRisk;
  els.scoreLabel.textContent = metrics.percent >= 85 ? "接近稽核就緒" : metrics.percent >= 60 ? "已有基礎，需補強" : metrics.percent > 0 ? "仍有明顯缺口" : "尚未開始";
}

function renderSummary() {
  const gaps = calculateMetrics().gaps
    .sort((a, b) => (b.risk === "高") - (a.risk === "高") || a.id.localeCompare(b.id));

  els.priorityList.innerHTML = gaps.length ? "" : `<p class="empty">目前沒有待改善項目。</p>`;
  gaps.slice(0, 10).forEach(control => {
    const answer = state.answers[control.id];
    const item = document.createElement("article");
    item.className = "priority-item";
    item.innerHTML = `
      <h3>${control.id} ${control.title}</h3>
      <p>${control.domain} · ${control.risk}風險 · ${answer.status}</p>
      <p>${answer.notes || "尚未填寫改善說明"}</p>
    `;
    els.priorityList.append(item);
  });

  els.domainScores.innerHTML = "";
  [...new Set(controls.map(control => control.domain))].forEach(domain => {
    const domainControls = controls.filter(control => control.domain === domain);
    const metrics = calculateMetrics(domainControls);
    const row = document.createElement("article");
    row.className = "domain-row";
    row.innerHTML = `
      <strong><span>${domain}</span><span>${metrics.percent}%</span></strong>
      <div class="mini-bar" aria-hidden="true"><span style="width: ${metrics.percent}%"></span></div>
      <p>${metrics.gaps.length} 個待改善項目</p>
    `;
    els.domainScores.append(row);
  });
}

function escapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function renderReport() {
  const metrics = calculateMetrics();
  const gaps = metrics.gaps;
  const rows = gaps.map(control => {
    const answer = state.answers[control.id];
    return `
      <tr>
        <td>${escapeHtml(control.id)}</td>
        <td>${escapeHtml(control.title)}</td>
        <td>${escapeHtml(control.risk)}</td>
        <td>${escapeHtml(answer.status)}</td>
        <td>${escapeHtml(answer.owner || "-")}</td>
        <td>${escapeHtml(answer.due || "-")}</td>
        <td>${escapeHtml(answer.notes || "-")}</td>
      </tr>
    `;
  }).join("");

  els.reportOutput.innerHTML = `
    <h1>${escapeHtml(state.meta.orgName || "未命名組織")} ISO 27001 檢查報告</h1>
    <p><strong>檢查日期：</strong>${escapeHtml(state.meta.auditDate || "-")}</p>
    <p><strong>檢查範圍：</strong>${escapeHtml(state.meta.scope || "-")}</p>
    <h2>整體結論</h2>
    <p>本次檢查成熟度為 <strong>${metrics.percent}%</strong>，已檢查 ${metrics.checked} 個項目，發現 ${gaps.length} 個待改善項目，其中 ${metrics.highRisk} 個屬高風險。</p>
    <h2>待改善項目</h2>
    ${gaps.length ? `
      <table>
        <thead>
          <tr><th>編號</th><th>控制項</th><th>風險</th><th>狀態</th><th>責任人</th><th>完成日</th><th>改善說明</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    ` : "<p>目前沒有待改善項目。</p>"}
  `;
}

function renderAll() {
  renderControls();
  renderMetrics();
  renderSummary();
  renderReport();
}

function exportReport() {
  const html = `<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><title>ISO 27001 檢查報告</title><style>body{font-family:Segoe UI,Noto Sans TC,Arial,sans-serif;line-height:1.65;padding:32px;color:#17202a}table{width:100%;border-collapse:collapse}th,td{border:1px solid #dbe1ea;padding:8px;text-align:left;vertical-align:top}th{background:#f1f5f9}</style></head><body>${els.reportOutput.innerHTML}</body></html>`;
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const name = (state.meta.orgName || "iso27001").replace(/[^\w\u4e00-\u9fa5-]+/g, "_");
  link.href = url;
  link.download = `${name}_ISO27001_report.html`;
  link.click();
  URL.revokeObjectURL(url);
}

function loadSample() {
  state.meta = {
    orgName: "範例公司",
    scope: "雲端 SaaS 平台、台北辦公室、研發與維運流程",
    auditDate: new Date().toISOString().slice(0, 10)
  };
  controls.forEach((control, index) => {
    const status = index % 7 === 0 ? "不符合" : index % 4 === 0 ? "部分符合" : index % 5 === 0 ? "不適用" : "符合";
    state.answers[control.id] = {
      status,
      evidence: status === "符合" ? `EV-${control.id}` : "",
      owner: status === "符合" || status === "不適用" ? "" : "資安主管",
      due: status === "符合" || status === "不適用" ? "" : new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString().slice(0, 10),
      notes: status === "符合" ? "已抽查證據。" : status === "不適用" ? "目前範圍不適用。" : "需補齊程序文件與執行紀錄。"
    };
  });
  saveState();
  syncInputs();
  renderAll();
}

function syncInputs() {
  els.orgName.value = state.meta.orgName;
  els.scope.value = state.meta.scope;
  els.auditDate.value = state.meta.auditDate;
}

function resetAll() {
  if (!confirm("確定要清空所有檢查資料嗎？")) return;
  localStorage.removeItem(storageKey);
  state.meta = { orgName: "", scope: "", auditDate: new Date().toISOString().slice(0, 10) };
  state.answers = {};
  controls.forEach(control => state.answers[control.id] = defaultAnswer());
  syncInputs();
  renderAll();
}

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab, .view").forEach(el => el.classList.remove("active"));
    tab.classList.add("active");
    document.querySelector(`#${tab.dataset.view}View`).classList.add("active");
  });
});

[els.domainFilter, els.statusFilter, els.searchInput].forEach(input => {
  input.addEventListener("input", renderControls);
});

document.querySelector("#exportBtn").addEventListener("click", exportReport);
document.querySelector("#sampleBtn").addEventListener("click", loadSample);
document.querySelector("#resetBtn").addEventListener("click", resetAll);

loadState();
populateFilters();
bindMeta();
renderAll();
