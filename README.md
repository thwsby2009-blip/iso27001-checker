# ISO 27001 Checker

一個可部署到 Streamlit Community Cloud 的 ISO/IEC 27001:2022 檢查工具。

## 功能

- 組織資料與檢查範圍紀錄
- ISO 27001 條文與 Annex A 核心控制項檢查
- 狀態、證據、責任人、完成日與改善說明
- 整體成熟度、差距摘要與領域成熟度
- 本機自動儲存
- HTML 報告匯出

## 使用方式

### Streamlit Cloud

1. 到 Streamlit Community Cloud 建立新 app。
2. 選擇這個 GitHub repository。
3. Main file path 填入：

```text
streamlit_app.py
```

### 本機執行

```bash
pip install -r requirements.txt
streamlit run streamlit_app.py
```

原本的純前端版本仍保留在 `index.html`。若只想開啟靜態版本，可以使用：

```bash
python -m http.server 4173 --bind 127.0.0.1
```

然後開啟 `http://127.0.0.1:4173/`。
