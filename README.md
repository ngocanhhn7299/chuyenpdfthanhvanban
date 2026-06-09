/* ===== Tokens ===== */
/* Đổi MÀU CHỦ ĐẠO chỉ tại khối này. Giữ nguyên tên biến nên phần CSS còn lại không cần sửa. */
:root {
  --blue-50: #fef2f2;
  --blue-100: #fee2e2;
  --blue-200: #fecaca;
  --blue-300: #fca5a5;
  --blue-500: #ef4444;
  --blue-600: #dc2626;
  --blue-700: #b91c1c;
  --blue-800: #991b1b;
  --cyan-500: #fb7185;

  --ink: #0f172a;
  --ink-soft: #475569;
  --muted: #64748b;
  --line: #f3d8d8;
  --card: rgba(255, 255, 255, 0.80);
  --card-solid: #ffffff;
  --grad: linear-gradient(135deg, #dc2626 0%, #b91c1c 55%, #fb7185 100%);
  --grad-soft: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);
  --solve: linear-gradient(135deg, #f59e0b, #f97316);
  --concise: linear-gradient(135deg, #7c3aed, #6366f1);
  --shadow: 0 10px 30px rgba(220, 38, 38, 0.12);
  --shadow-lg: 0 20px 50px rgba(15, 23, 42, 0.16);
  --radius: 18px;
}

* { box-sizing: border-box; }
html, body, #root { height: 100%; }
body {
  margin: 0;
  font-family: 'Be Vietnam Pro', system-ui, sans-serif;
  color: var(--ink);
  background:
    radial-gradient(1200px 600px at 8% -8%, #fee2e2 0%, transparent 55%),
    radial-gradient(1000px 600px at 110% 0%, #ffe4e6 0%, transparent 50%),
    linear-gradient(180deg, #fff7f7 0%, #fef2f2 100%);
  background-attachment: fixed;
}

h1, h2, h3 { font-family: 'Sora', sans-serif; }

code { font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace; font-size: .85em; }

a { color: var(--blue-700); text-decoration: none; }
a:hover { text-decoration: underline; }

.spin { animation: spin 1s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

/* ===== Layout ===== */
.app {
  max-width: 1280px;
  margin: 0 auto;
  padding: 22px clamp(14px, 3vw, 28px) 40px;
  min-height: 100%;
}

.topbar {
  display: flex; align-items: center; justify-content: space-between;
  gap: 16px; margin-bottom: 22px;
}
.brand { display: flex; align-items: center; gap: 14px; }
.logo {
  width: 46px; height: 46px; border-radius: 14px;
  display: grid; place-items: center; color: #fff;
  background: var(--grad); box-shadow: var(--shadow);
}
.brand h1 { font-size: 1.4rem; margin: 0; font-weight: 800; letter-spacing: -.02em; }
.brand h1 span { color: var(--blue-600); }
.brand p { margin: 2px 0 0; font-size: .82rem; color: var(--muted); }

.layout {
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 20px;
  align-items: start;
}
@media (max-width: 920px) {
  .layout { grid-template-columns: 1fr; }
  .brand p { display: none; }
}

.panel {
  background: var(--card);
  backdrop-filter: blur(14px);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 20px;
  box-shadow: var(--shadow);
}
.panel.grow { min-height: 420px; }
.panel-head {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 16px;
}
.panel-head h2 {
  display: flex; align-items: center; gap: 8px;
  font-size: 1.02rem; margin: 0; color: var(--ink);
}

/* ===== Buttons ===== */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  border: none; cursor: pointer; font-weight: 600; font-family: inherit;
  padding: 11px 18px; border-radius: 12px; font-size: .92rem;
  transition: transform .15s ease, box-shadow .2s ease, background .2s ease, opacity .2s;
  color: #fff;
}
.btn.sm { padding: 7px 12px; font-size: .82rem; border-radius: 10px; }
.btn.block { width: 100%; margin-top: 14px; }
.btn:disabled { opacity: .5; cursor: not-allowed; }
.btn:not(:disabled):hover { transform: translateY(-2px); }

.btn.primary { background: var(--grad); box-shadow: 0 8px 20px rgba(220, 38, 38, .35); }
.btn.solve { background: var(--solve); box-shadow: 0 8px 20px rgba(239, 68, 68, .3); }
.btn.ghost {
  background: #fff; color: var(--blue-700);
  border: 1px solid var(--line); box-shadow: none;
}
.btn.ghost:hover { background: var(--blue-50); }

.icon-btn {
  display: inline-grid; place-items: center;
  width: 36px; height: 36px; border-radius: 10px;
  border: 1px solid var(--line); background: #fff; cursor: pointer;
  color: var(--ink-soft); transition: background .2s, color .2s;
}
.icon-btn:hover { background: var(--blue-50); color: var(--blue-700); }

.link { background: none; border: none; color: var(--blue-700); cursor: pointer; font: inherit; padding: 0; }
.link:hover { text-decoration: underline; }

.badge { font-size: .72rem; padding: 4px 10px; border-radius: 999px; font-weight: 600; }
.badge.warn { background: #fef3c7; color: #b45309; }

/* ===== Dropzone ===== */
.dropzone {
  border: 2px dashed var(--blue-200);
  border-radius: 16px; padding: 34px 18px; text-align: center;
  background: var(--grad-soft); cursor: pointer;
  transition: all .25s ease;
}
.dropzone:hover, .dropzone.drag {
  border-color: var(--blue-500); transform: translateY(-2px);
  box-shadow: var(--shadow);
}
.dz-icon { color: var(--blue-600); margin-bottom: 8px; }
.dz-title { font-weight: 700; color: var(--ink); margin-bottom: 6px; }
.dz-sub { font-size: .78rem; color: var(--muted); display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 4px; }

.file-card { border: 1px solid var(--line); border-radius: 14px; background: #fff; padding: 12px; }
.file-card-main { display: flex; align-items: center; gap: 12px; }
.file-thumb {
  width: 56px; height: 56px; border-radius: 10px; object-fit: cover;
  border: 1px solid var(--line); flex: none;
}
.file-thumb.pdf { display: grid; place-items: center; background: var(--blue-50); color: var(--blue-600); }
.file-meta { flex: 1; min-width: 0; }
.file-name { font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.file-sub { font-size: .78rem; color: var(--muted); }

.model-tag { margin-top: 12px; font-size: .76rem; color: var(--muted); }
.model-tag code { background: var(--blue-50); padding: 2px 6px; border-radius: 6px; color: var(--blue-700); }

/* ===== Status ===== */
.inline-status {
  display: flex; align-items: center; gap: 8px;
  margin-top: 12px; padding: 10px 14px; border-radius: 11px;
  font-size: .85rem; font-weight: 500;
}
.inline-status.ok, .inline-status.success { background: #dcfce7; color: #15803d; }
.inline-status.err, .inline-status.error { background: #fee2e2; color: #b91c1c; }
.inline-status.warn, .inline-status.warning { background: #fef3c7; color: #b45309; }
.inline-status.info { background: var(--blue-50); color: var(--blue-700); }

/* ===== Empty ===== */
.empty {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  text-align: center; padding: 60px 20px; color: var(--muted); gap: 8px;
}
.empty svg { color: var(--blue-300, #93c5fd); }
.empty p { margin: 6px 0 0; font-weight: 600; color: var(--ink-soft); }
.empty span { font-size: .82rem; }

/* ===== Result ===== */
.result { border: 1px solid var(--line); border-radius: 14px; overflow: hidden; background: #fff; }
.result-bar {
  display: flex; align-items: center; justify-content: space-between;
  padding: 10px 12px; border-bottom: 1px solid var(--line); background: #fbfdff;
}
.seg { display: inline-flex; background: var(--blue-50); padding: 4px; border-radius: 10px; gap: 4px; }
.seg.sm { padding: 3px; }
.seg-btn {
  display: inline-flex; align-items: center; gap: 6px;
  border: none; background: transparent; cursor: pointer;
  padding: 7px 13px; border-radius: 8px; font: inherit; font-size: .84rem;
  font-weight: 600; color: var(--ink-soft);
}
.seg.sm .seg-btn { padding: 5px 10px; font-size: .78rem; }
.seg-btn.active { background: #fff; color: var(--blue-700); box-shadow: 0 1px 4px rgba(0,0,0,.08); }

.result-body { padding: 18px; max-height: 460px; overflow: auto; }
.raw {
  margin: 0; white-space: pre-wrap; word-break: break-word;
  font-family: ui-monospace, Menlo, monospace; font-size: .82rem;
  line-height: 1.6; color: #1e293b;
}

/* ===== Prose (preview) ===== */
.prose { font-size: .94rem; line-height: 1.75; color: #1e293b; }
.prose h1, .prose h2, .prose h3 { line-height: 1.3; margin: 1em 0 .5em; }
.prose h2 { font-size: 1.15rem; color: var(--blue-700); }
.prose h3 { font-size: 1.02rem; }
.prose p { margin: .55em 0; }
.prose ul, .prose ol { padding-left: 1.3em; margin: .5em 0; }
.prose code { background: var(--blue-50); padding: 2px 5px; border-radius: 5px; color: var(--blue-800); }
.prose table { border-collapse: collapse; width: 100%; margin: 1em 0; font-size: .88rem; }
.prose th, .prose td { border: 1px solid var(--line); padding: 8px 11px; text-align: center; }
.prose th { background: var(--grad); color: #fff; }
.prose tr:nth-child(even) td { background: #f8fafc; }
.prose hr { border: none; border-top: 1px solid var(--line); margin: 1.2em 0; }
.prose blockquote { border-left: 3px solid var(--blue-300, #93c5fd); margin: .8em 0; padding: .2em 1em; color: var(--ink-soft); background: var(--blue-50); border-radius: 0 8px 8px 0; }

/* ===== Solver ===== */
.solver { margin-top: 22px; border-top: 1px dashed var(--line); padding-top: 20px; }
.solver-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; margin-bottom: 14px; }
.solver-head h3 { display: flex; align-items: center; gap: 8px; margin: 0 0 2px; font-size: 1.02rem; }
.hint { font-size: .8rem; color: var(--muted); margin: 0; }

.solver-toolbar {
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;
  background: var(--blue-50); border: 1px solid var(--line);
  border-radius: 12px; padding: 10px 14px; margin-bottom: 14px;
}
.solver-toolbar .left { display: flex; align-items: center; gap: 8px; font-size: .85rem; }
.solver-toolbar .right { display: flex; align-items: center; gap: 10px; }
.solver-toolbar .dot { color: var(--muted); }
.solver-toolbar .count { color: var(--muted); margin-left: 6px; }

.q-list { display: flex; flex-direction: column; gap: 12px; }
.q-item {
  border: 1px solid var(--line); border-radius: 14px; background: #fff;
  overflow: hidden; transition: border-color .2s, box-shadow .2s;
}
.q-item.sel { border-color: var(--blue-500); box-shadow: 0 0 0 3px rgba(37,99,235,.12); }
.q-row {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 10px 14px; background: #fbfdff; border-bottom: 1px solid var(--line);
}
.q-check { display: flex; align-items: center; gap: 9px; cursor: pointer; font-weight: 600; }
.q-check input { width: 17px; height: 17px; accent-color: var(--blue-600); cursor: pointer; }
.q-index { font-size: .9rem; color: var(--blue-700); }
.q-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.q-actions .btn.ghost.sm { background: #fff; }
.q-actions .btn.ghost.sm:nth-child(2) { color: #6d28d9; }

.q-body { padding: 12px 16px; font-size: .9rem; }
.q-solution { padding: 14px 16px; border-top: 1px dashed var(--line); background: var(--grad-soft); }
.q-solution-bar { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 10px; }
.q-solution-title { display: inline-flex; align-items: center; gap: 6px; font-weight: 700; font-size: .85rem; color: var(--blue-700); }
.q-solution-bar .btn.ghost.sm { background: #fff; }
.solving { display: flex; align-items: center; gap: 8px; color: var(--blue-700); font-size: .88rem; font-weight: 600; }

/* ===== Modal ===== */
.modal-backdrop {
  position: fixed; inset: 0; background: rgba(15, 23, 42, .45);
  backdrop-filter: blur(3px); display: grid; place-items: center; z-index: 50; padding: 16px;
}
.modal-card {
  width: 100%; max-width: 520px; background: var(--card-solid);
  border-radius: 18px; box-shadow: var(--shadow-lg); overflow: hidden;
  animation: pop .2s ease;
}
@keyframes pop { from { transform: scale(.96); opacity: 0; } to { transform: scale(1); opacity: 1; } }
.modal-head {
  display: flex; align-items: center; justify-content: space-between;
  padding: 18px 20px; border-bottom: 1px solid var(--line);
}
.modal-head h3 { display: flex; align-items: center; gap: 9px; margin: 0; font-size: 1.05rem; }
.modal-body { padding: 20px; }
.modal-foot { display: flex; justify-content: flex-end; gap: 10px; padding: 16px 20px; border-top: 1px solid var(--line); background: #fbfdff; }

.field-label { display: block; font-size: .82rem; font-weight: 600; color: var(--ink-soft); margin-bottom: 6px; }
.input {
  width: 100%; padding: 11px 13px; border: 1px solid var(--line);
  border-radius: 11px; font: inherit; font-size: .9rem; background: #fff; color: var(--ink);
  transition: border-color .2s, box-shadow .2s;
}
.input:focus { outline: none; border-color: var(--blue-500); box-shadow: 0 0 0 3px rgba(37,99,235,.15); }
select.input { cursor: pointer; }
.key-row { display: flex; gap: 8px; }
.key-row .input { flex: 1; }
.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 16px; }
@media (max-width: 480px) { .grid-2 { grid-template-columns: 1fr; } }

.footer { text-align: center; margin-top: 26px; font-size: .76rem; color: var(--muted); }
