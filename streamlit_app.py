from __future__ import annotations

from datetime import date, timedelta
from html import escape

import pandas as pd
import streamlit as st


CONTROLS = [
    {"id": "4.1", "domain": "條文 4 組織脈絡", "title": "了解組織及其脈絡", "question": "是否已識別會影響 ISMS 目標的內外部議題，並定期更新？", "risk": "高"},
    {"id": "4.2", "domain": "條文 4 組織脈絡", "title": "利害關係人要求", "question": "是否已整理客戶、法規、供應商、主管機關等資安相關要求？", "risk": "高"},
    {"id": "4.3", "domain": "條文 4 組織脈絡", "title": "ISMS 範圍", "question": "ISMS 範圍是否清楚定義邊界、地點、系統、流程與外包關係？", "risk": "高"},
    {"id": "5.1", "domain": "條文 5 領導", "title": "領導承諾", "question": "最高管理階層是否能證明對 ISMS 的承諾、資源投入與問責？", "risk": "高"},
    {"id": "5.2", "domain": "條文 5 領導", "title": "資訊安全政策", "question": "資訊安全政策是否核准、發布、溝通，且符合組織目標？", "risk": "中"},
    {"id": "6.1", "domain": "條文 6 規劃", "title": "風險與機會", "question": "是否建立資安風險評鑑與處理方法，並保留一致性紀錄？", "risk": "高"},
    {"id": "6.2", "domain": "條文 6 規劃", "title": "資訊安全目標", "question": "是否設定可衡量的資安目標、責任人、資源與時程？", "risk": "中"},
    {"id": "7.2", "domain": "條文 7 支援", "title": "能力與認知", "question": "資安相關人員是否具備必要能力，並完成訓練與認知宣導？", "risk": "中"},
    {"id": "7.5", "domain": "條文 7 支援", "title": "文件化資訊", "question": "ISMS 文件與紀錄是否有版本、審核、存取、保存與異動控制？", "risk": "中"},
    {"id": "8.1", "domain": "條文 8 運作", "title": "運作規劃與控制", "question": "風險處理計畫與控制措施是否已落實、追蹤並保留證據？", "risk": "高"},
    {"id": "9.1", "domain": "條文 9 績效評估", "title": "監督、量測與分析", "question": "是否定義 ISMS 指標並定期量測、分析與報告？", "risk": "中"},
    {"id": "9.2", "domain": "條文 9 績效評估", "title": "內部稽核", "question": "是否規劃並執行內部稽核，且追蹤缺失矯正？", "risk": "高"},
    {"id": "9.3", "domain": "條文 9 績效評估", "title": "管理審查", "question": "管理階層是否定期審查 ISMS 的適切性、充分性與有效性？", "risk": "高"},
    {"id": "10.1", "domain": "條文 10 改善", "title": "不符合與矯正措施", "question": "是否有不符合處理、根因分析、矯正措施與有效性確認流程？", "risk": "高"},
    {"id": "A.5.1", "domain": "Annex A.5 組織控制", "title": "資訊安全政策", "question": "政策是否依控制需求展開為可執行的標準、程序與責任？", "risk": "中"},
    {"id": "A.5.7", "domain": "Annex A.5 組織控制", "title": "威脅情報", "question": "是否蒐集、分析並應用威脅情報於風險管理與防護優先順序？", "risk": "中"},
    {"id": "A.5.9", "domain": "Annex A.5 組織控制", "title": "資訊與相關資產盤點", "question": "是否維護資訊資產清冊，包含擁有者、位置、分類與重要性？", "risk": "高"},
    {"id": "A.5.15", "domain": "Annex A.5 組織控制", "title": "存取控制", "question": "是否定義存取控制規則，並涵蓋核准、變更、撤銷與定期審查？", "risk": "高"},
    {"id": "A.5.19", "domain": "Annex A.5 組織控制", "title": "供應商關係安全", "question": "是否評估供應商資安風險，並在合約與監督活動中納入要求？", "risk": "高"},
    {"id": "A.5.23", "domain": "Annex A.5 組織控制", "title": "雲端服務安全", "question": "雲端服務的採購、設定、監控與退出是否有明確安全要求？", "risk": "高"},
    {"id": "A.5.24", "domain": "Annex A.5 組織控制", "title": "事件管理規劃", "question": "是否建立事件通報、分級、回應、溝通與復原流程？", "risk": "高"},
    {"id": "A.5.30", "domain": "Annex A.5 組織控制", "title": "ICT 營運持續", "question": "是否規劃並測試 ICT 服務中斷時的持續與復原能力？", "risk": "高"},
    {"id": "A.5.34", "domain": "Annex A.5 組織控制", "title": "隱私與個資保護", "question": "是否識別個資處理活動並符合適用法規與合約要求？", "risk": "高"},
    {"id": "A.6.1", "domain": "Annex A.6 人員控制", "title": "篩選", "question": "是否依職務風險執行任用前篩選並保留紀錄？", "risk": "中"},
    {"id": "A.6.3", "domain": "Annex A.6 人員控制", "title": "資安認知與訓練", "question": "員工與外部人員是否接受與其角色相關的資安訓練？", "risk": "中"},
    {"id": "A.6.5", "domain": "Annex A.6 人員控制", "title": "離職或異動責任", "question": "離職與職務異動時是否即時回收資產、撤銷權限並交接責任？", "risk": "高"},
    {"id": "A.7.1", "domain": "Annex A.7 實體控制", "title": "實體安全邊界", "question": "機房、辦公區與敏感區域是否有門禁、訪客與監控措施？", "risk": "中"},
    {"id": "A.7.4", "domain": "Annex A.7 實體控制", "title": "實體安全監控", "question": "是否監控敏感區域並妥善保存監控紀錄？", "risk": "中"},
    {"id": "A.7.8", "domain": "Annex A.7 實體控制", "title": "設備放置與保護", "question": "設備是否避免未授權接觸、環境危害與意外損害？", "risk": "中"},
    {"id": "A.8.1", "domain": "Annex A.8 技術控制", "title": "使用者端點設備", "question": "端點是否套用防護基準、加密、惡意程式防護與更新管理？", "risk": "高"},
    {"id": "A.8.2", "domain": "Annex A.8 技術控制", "title": "特權存取權限", "question": "特權帳號是否最小化、分離、核准、監控並定期審查？", "risk": "高"},
    {"id": "A.8.5", "domain": "Annex A.8 技術控制", "title": "安全驗證", "question": "是否依風險採用 MFA、密碼政策與安全登入機制？", "risk": "高"},
    {"id": "A.8.7", "domain": "Annex A.8 技術控制", "title": "惡意程式防護", "question": "是否部署、監控並更新惡意程式防護與偵測能力？", "risk": "高"},
    {"id": "A.8.8", "domain": "Annex A.8 技術控制", "title": "技術弱點管理", "question": "是否定期掃描、評估、修補並追蹤技術弱點？", "risk": "高"},
    {"id": "A.8.9", "domain": "Annex A.8 技術控制", "title": "組態管理", "question": "系統、網路與雲端組態是否有安全基準、變更與漂移偵測？", "risk": "高"},
    {"id": "A.8.12", "domain": "Annex A.8 技術控制", "title": "資料外洩防護", "question": "是否依資料分類與使用情境設計外洩偵測或防護措施？", "risk": "中"},
    {"id": "A.8.13", "domain": "Annex A.8 技術控制", "title": "資訊備份", "question": "是否定期備份重要資訊，並測試還原能力？", "risk": "高"},
    {"id": "A.8.15", "domain": "Annex A.8 技術控制", "title": "記錄", "question": "是否收集、保護、保存並審查安全相關日誌？", "risk": "高"},
    {"id": "A.8.16", "domain": "Annex A.8 技術控制", "title": "監控活動", "question": "是否監控網路、系統與應用異常，並設定告警與回應流程？", "risk": "高"},
    {"id": "A.8.24", "domain": "Annex A.8 技術控制", "title": "密碼技術使用", "question": "是否定義加密、金鑰管理、傳輸保護與資料保護要求？", "risk": "高"},
    {"id": "A.8.25", "domain": "Annex A.8 技術控制", "title": "安全開發生命週期", "question": "開發流程是否納入需求、設計、程式碼、測試與發布安全控制？", "risk": "高"},
    {"id": "A.8.28", "domain": "Annex A.8 技術控制", "title": "安全編碼", "question": "是否建立安全編碼規範，並透過審查或工具檢查落實？", "risk": "中"},
    {"id": "A.8.31", "domain": "Annex A.8 技術控制", "title": "開發、測試與正式環境分離", "question": "環境是否分離，且正式資料使用於測試時有保護或去識別化？", "risk": "高"},
    {"id": "A.8.32", "domain": "Annex A.8 技術控制", "title": "變更管理", "question": "系統與服務變更是否經評估、核准、測試、回復規劃與紀錄？", "risk": "高"},
]

STATUSES = ["未檢查", "符合", "部分符合", "不符合", "不適用"]
SCORE_MAP = {"符合": 1.0, "部分符合": 0.5, "不符合": 0.0}
RISK_ORDER = {"高": 0, "中": 1, "低": 2}


st.set_page_config(page_title="ISO 27001 檢查工具", page_icon="✅", layout="wide")

st.markdown(
    """
    <style>
    .block-container { padding-top: 1.6rem; }
    div[data-testid="stMetricValue"] { font-size: 2rem; }
    .risk-high { color: #b91c1c; font-weight: 700; }
    .risk-medium { color: #b45309; font-weight: 700; }
    .small-muted { color: #64748b; font-size: 0.9rem; }
    </style>
    """,
    unsafe_allow_html=True,
)


def ensure_state() -> None:
    if "answers" not in st.session_state:
        st.session_state.answers = {
            control["id"]: {
                "status": "未檢查",
                "evidence": "",
                "owner": "",
                "due": None,
                "notes": "",
            }
            for control in CONTROLS
        }


def reset_answers() -> None:
    st.session_state.answers = {
        control["id"]: {"status": "未檢查", "evidence": "", "owner": "", "due": None, "notes": ""}
        for control in CONTROLS
    }


def load_sample() -> None:
    due_date = date.today() + timedelta(days=30)
    for index, control in enumerate(CONTROLS):
        status = "不符合" if index % 7 == 0 else "部分符合" if index % 4 == 0 else "不適用" if index % 5 == 0 else "符合"
        st.session_state.answers[control["id"]] = {
            "status": status,
            "evidence": f"EV-{control['id']}" if status == "符合" else "",
            "owner": "" if status in {"符合", "不適用"} else "資安主管",
            "due": None if status in {"符合", "不適用"} else due_date,
            "notes": "已抽查證據。" if status == "符合" else "目前範圍不適用。" if status == "不適用" else "需補齊程序文件與執行紀錄。",
        }


def calculate_metrics(selected_controls: list[dict]) -> dict:
    applicable_scores = []
    gaps = []
    checked = 0
    for control in selected_controls:
        answer = st.session_state.answers[control["id"]]
        status = answer["status"]
        if status != "未檢查":
            checked += 1
        if status in SCORE_MAP:
            applicable_scores.append(SCORE_MAP[status])
        if status in {"部分符合", "不符合"}:
            gaps.append(control)

    percent = round(sum(applicable_scores) / len(applicable_scores) * 100) if applicable_scores else 0
    high_risk = sum(1 for control in gaps if control["risk"] == "高")
    return {"percent": percent, "checked": checked, "gaps": gaps, "high_risk": high_risk}


def make_report(org_name: str, scope: str, audit_date: date, metrics: dict) -> str:
    rows = []
    for control in metrics["gaps"]:
        answer = st.session_state.answers[control["id"]]
        rows.append(
            "<tr>"
            f"<td>{escape(control['id'])}</td>"
            f"<td>{escape(control['title'])}</td>"
            f"<td>{escape(control['risk'])}</td>"
            f"<td>{escape(answer['status'])}</td>"
            f"<td>{escape(answer['owner'] or '-')}</td>"
            f"<td>{escape(str(answer['due'] or '-'))}</td>"
            f"<td>{escape(answer['notes'] or '-')}</td>"
            "</tr>"
        )

    table = (
        "<table><thead><tr><th>編號</th><th>控制項</th><th>風險</th><th>狀態</th>"
        "<th>責任人</th><th>完成日</th><th>改善說明</th></tr></thead>"
        f"<tbody>{''.join(rows)}</tbody></table>"
        if rows
        else "<p>目前沒有待改善項目。</p>"
    )

    return f"""<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8">
  <title>ISO 27001 檢查報告</title>
  <style>
    body {{ font-family: "Segoe UI", "Noto Sans TC", Arial, sans-serif; line-height: 1.65; padding: 32px; color: #17202a; }}
    table {{ width: 100%; border-collapse: collapse; margin-top: 14px; }}
    th, td {{ border: 1px solid #dbe1ea; padding: 8px; text-align: left; vertical-align: top; }}
    th {{ background: #f1f5f9; }}
  </style>
</head>
<body>
  <h1>{escape(org_name or "未命名組織")} ISO 27001 檢查報告</h1>
  <p><strong>檢查日期：</strong>{escape(str(audit_date))}</p>
  <p><strong>檢查範圍：</strong>{escape(scope or "-")}</p>
  <h2>整體結論</h2>
  <p>本次檢查成熟度為 <strong>{metrics["percent"]}%</strong>，已檢查 {metrics["checked"]} 個項目，發現 {len(metrics["gaps"])} 個待改善項目，其中 {metrics["high_risk"]} 個屬高風險。</p>
  <h2>待改善項目</h2>
  {table}
</body>
</html>"""


def filtered_controls(domain: str, status_filter: str, keyword: str) -> list[dict]:
    keyword = keyword.strip().lower()
    result = []
    for control in CONTROLS:
        answer = st.session_state.answers[control["id"]]
        haystack = " ".join(
            [
                control["id"],
                control["domain"],
                control["title"],
                control["question"],
                control["risk"],
                answer["status"],
                answer["evidence"],
                answer["owner"],
                answer["notes"],
            ]
        ).lower()
        if domain != "全部" and control["domain"] != domain:
            continue
        if status_filter != "全部" and answer["status"] != status_filter:
            continue
        if keyword and keyword not in haystack:
            continue
        result.append(control)
    return result


ensure_state()

st.title("ISO 27001 檢查工具")
st.caption("ISO/IEC 27001:2022 條文與 Annex A 核心控制項檢查")

with st.sidebar:
    st.header("組織資料")
    org_name = st.text_input("組織名稱", placeholder="例如：Acme Taiwan")
    scope = st.text_area("檢查範圍", placeholder="例如：台北辦公室、雲端 SaaS 平台、客服與維運流程", height=110)
    audit_date = st.date_input("稽核日期", value=date.today())

    st.header("篩選")
    domains = ["全部"] + sorted({control["domain"] for control in CONTROLS})
    domain_filter = st.selectbox("控制領域", domains)
    status_filter = st.selectbox("狀態", ["全部"] + STATUSES)
    keyword = st.text_input("搜尋", placeholder="控制項、關鍵字、備註")

    col_a, col_b = st.columns(2)
    with col_a:
        st.button("載入範例", use_container_width=True, on_click=load_sample)
    with col_b:
        st.button("清空", use_container_width=True, on_click=reset_answers)

all_metrics = calculate_metrics(CONTROLS)
score_label = "接近稽核就緒" if all_metrics["percent"] >= 85 else "已有基礎，需補強" if all_metrics["percent"] >= 60 else "仍有明顯缺口" if all_metrics["percent"] > 0 else "尚未開始"

metric_cols = st.columns(4)
metric_cols[0].metric("整體成熟度", f"{all_metrics['percent']}%", score_label)
metric_cols[1].metric("已檢查", all_metrics["checked"])
metric_cols[2].metric("待改善", len(all_metrics["gaps"]))
metric_cols[3].metric("高風險", all_metrics["high_risk"])
st.progress(all_metrics["percent"] / 100)

controls_to_show = filtered_controls(domain_filter, status_filter, keyword)
tab_controls, tab_summary, tab_report = st.tabs(["控制項檢查", "差距摘要", "報告匯出"])

with tab_controls:
    st.subheader(f"控制項檢查（{len(controls_to_show)} 項）")
    if not controls_to_show:
        st.info("沒有符合篩選條件的控制項。")

    for control in controls_to_show:
        answer = st.session_state.answers[control["id"]]
        risk_class = "risk-high" if control["risk"] == "高" else "risk-medium"
        with st.expander(f"{control['id']} {control['title']}｜{control['domain']}", expanded=answer["status"] != "符合"):
            st.markdown(f"<span class='{risk_class}'>{control['risk']}風險</span>", unsafe_allow_html=True)
            st.write(control["question"])
            row_1 = st.columns([1, 2, 1, 1])
            answer["status"] = row_1[0].selectbox("狀態", STATUSES, index=STATUSES.index(answer["status"]), key=f"status_{control['id']}")
            answer["evidence"] = row_1[1].text_input("證據", value=answer["evidence"], placeholder="文件、系統截圖、紀錄編號", key=f"evidence_{control['id']}")
            answer["owner"] = row_1[2].text_input("責任人", value=answer["owner"], placeholder="資安主管", key=f"owner_{control['id']}")
            answer["due"] = row_1[3].date_input("目標完成日", value=answer["due"], key=f"due_{control['id']}")
            answer["notes"] = st.text_area("改善說明", value=answer["notes"], placeholder="記錄缺口、風險、改善動作或不適用理由", key=f"notes_{control['id']}")

with tab_summary:
    st.subheader("優先改善項目")
    gaps = sorted(all_metrics["gaps"], key=lambda item: (RISK_ORDER[item["risk"]], item["id"]))
    if not gaps:
        st.success("目前沒有待改善項目。")
    else:
        gap_rows = []
        for control in gaps:
            answer = st.session_state.answers[control["id"]]
            gap_rows.append(
                {
                    "編號": control["id"],
                    "控制項": control["title"],
                    "領域": control["domain"],
                    "風險": control["risk"],
                    "狀態": answer["status"],
                    "責任人": answer["owner"],
                    "完成日": answer["due"],
                    "改善說明": answer["notes"],
                }
            )
        st.dataframe(pd.DataFrame(gap_rows), use_container_width=True, hide_index=True)

    st.subheader("領域成熟度")
    domain_rows = []
    for domain in sorted({control["domain"] for control in CONTROLS}):
        domain_controls = [control for control in CONTROLS if control["domain"] == domain]
        metrics = calculate_metrics(domain_controls)
        domain_rows.append({"領域": domain, "成熟度": f"{metrics['percent']}%", "待改善": len(metrics["gaps"])})
    st.dataframe(pd.DataFrame(domain_rows), use_container_width=True, hide_index=True)

with tab_report:
    st.subheader("報告匯出")
    report_html = make_report(org_name, scope, audit_date, all_metrics)
    st.download_button(
        "下載 HTML 報告",
        data=report_html.encode("utf-8"),
        file_name=f"{org_name or 'iso27001'}_ISO27001_report.html",
        mime="text/html",
        use_container_width=True,
    )
    st.components.v1.html(report_html, height=520, scrolling=True)
