*{margin:0;padding:0;box-sizing:border-box}
:root{--bg:#f4fbfa;--card:#fff;--ink:#0f2f3a;--muted:#587780;--line:#d3e9e7;--sky:#d8f4ef;--accent:#ff6b4a;--sea:#0a8f8a;--display:"Bricolage Grotesque",system-ui,sans-serif}
html,body{height:100%}
body{font-family:Figtree,system-ui,sans-serif;background:linear-gradient(var(--sky),var(--bg) 380px);color:var(--ink);overflow:hidden}
.hidden{display:none!important}
button{font:inherit;cursor:pointer}
button:focus-visible,a:focus-visible{outline:3px solid var(--sea);outline-offset:2px}

.app{height:100vh;height:100dvh;display:flex;flex-direction:column}
.topbar,.chat>*,.composer-wrap{width:min(820px,100%);margin-inline:auto}
.topbar{display:flex;justify-content:space-between;align-items:center;padding:12px 20px}
.brand{display:flex;align-items:center;gap:10px}
.brand-logo{width:32px;height:32px;fill:var(--accent)}
.brand-logo circle{fill:#fff}
.brand-name{font:800 1.25rem var(--display)}
.brand-sub{font-size:.75rem;color:var(--muted)}
.ghost-btn,.msg-actions button,.retry-btn{background:var(--card);border:1px solid var(--line);color:var(--ink);border-radius:999px;padding:7px 16px;font-size:.85rem;font-weight:600}

.chat{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;padding:8px 20px}
.welcome{text-align:center;padding-top:5vh}
.welcome h1{font:800 2.4rem/1.1 var(--display);letter-spacing:-.02em;margin-bottom:10px}
.welcome p{max-width:46ch;margin:0 auto 22px;color:var(--muted);line-height:1.55}

/* chhote destination cards */
.prompt-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;max-width:640px;margin:0 auto}
.prompt-grid button{display:flex;flex-direction:column;text-align:left;padding:6px 6px 10px;background:var(--card);border:1px solid var(--line);border-radius:16px;color:var(--ink)}
.prompt-grid button:hover{border-color:var(--sea)}
.prompt-grid img{display:block;width:100%;height:110px;object-fit:cover;border-radius:11px;margin-bottom:8px}
.pg-title{font:700 1rem var(--display);padding:0 4px}
.pg-text{font-size:.72rem;color:var(--muted);padding:0 4px}

.messages{display:flex;flex-direction:column;gap:14px}
.msg{display:flex}
.msg.user{justify-content:flex-end}
.avatar{display:none}
.bubble{max-width:100%;min-width:0;line-height:1.65;overflow-wrap:anywhere;padding:11px 16px;border-radius:18px}
.msg.agent .bubble{background:var(--card);border:1px solid var(--line);padding:20px 22px}
.msg.user .bubble{max-width:80%;background:var(--sea);color:#fff;white-space:pre-wrap;border-bottom-right-radius:6px}
.msg-actions{display:flex;gap:8px;margin-top:14px;padding-top:12px;border-top:1px solid var(--line)}
.retry-btn{margin-top:10px}
.error-box,.msg.error-msg .bubble{background:#fdecea;border:1px solid #f5b7ae;color:#8c1d10}
.error-box{padding:9px 14px;border-radius:12px;margin-bottom:8px}

.typing-line{display:flex;align-items:center;gap:5px}
.typing-line span{width:7px;height:7px;border-radius:50%;background:var(--sea);animation:bounce 1.2s infinite}
.typing-line span:nth-child(2){animation-delay:.15s}
.typing-line span:nth-child(3){animation-delay:.3s}
.typing-line em{font-style:normal;color:var(--muted);font-size:.85rem;margin-left:8px}
.steps{list-style:none;margin-top:10px;font-size:.88rem}
.steps:empty{display:none}
.step{display:flex;align-items:center;gap:9px;color:var(--muted);padding:3px 0}
.step-icon{width:11px;height:11px;border-radius:50%;border:2px solid var(--line);border-top-color:var(--sea)}
.step.running .step-icon{animation:spin .85s linear infinite}
.step.done{color:var(--sea)}
.step.done .step-icon{background:var(--sea);border-color:var(--sea)}

.md p{margin-bottom:12px}
.md>:last-child{margin-bottom:0}
.md h1,.md h2,.md h3,.md h4{font-family:var(--display);line-height:1.25;margin:20px 0 10px}
.md h2{font-size:1.3rem}
.md h3{font-size:1.08rem;color:var(--sea)}
.md ul,.md ol{margin:8px 0 14px 22px}
.md li{margin-bottom:6px}
.md a{color:var(--sea)}
.md table{display:block;overflow-x:auto;border-collapse:collapse;margin:14px 0}
.md th,.md td{border-bottom:1px solid var(--line);padding:8px 12px;text-align:left;white-space:nowrap}
.md th{background:var(--sky)}

/* patla text bar */
.composer-wrap{padding:8px 20px calc(10px + env(safe-area-inset-bottom,0px))}
.composer{display:flex;align-items:flex-end;gap:8px;max-width:680px;margin:0 auto;background:var(--card);border:1.5px solid var(--line);border-radius:26px;padding:5px 5px 5px 18px;box-shadow:0 8px 24px rgba(10,143,138,.14)}
.composer:focus-within{border-color:var(--sea)}
textarea{flex:1;border:0;outline:0;resize:none;background:none;color:var(--ink);font:inherit;font-size:.93rem;line-height:22px;padding:7px 0;height:36px;min-height:36px;max-height:140px}
#sendBtn{width:36px;height:36px;flex-shrink:0;border:0;border-radius:50%;background:var(--accent);color:#fff;display:grid;place-items:center}
#sendBtn:disabled{opacity:.6;cursor:not-allowed}
#sendBtn svg{display:block;width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2.5}
.composer-hint{text-align:center;color:var(--muted);font-size:.72rem;margin-top:7px}
.loader{width:16px;height:16px;border:3px solid #fff6;border-top-color:#fff;border-radius:50%;animation:spin .85s linear infinite}

.pdf-sheet{position:absolute;top:0;left:0;z-index:-1;width:720px;padding:28px;background:#fff;color:#1f2937;line-height:1.7}
.pdf-sheet ul,.pdf-sheet ol{margin-left:24px}
.pdf-sheet table{width:100%;border-collapse:collapse}
.pdf-sheet th,.pdf-sheet td{border:1px solid #e5e7eb;padding:8px;text-align:left}
.trip-map{height:320px;margin-top:14px;border-radius:14px;overflow:hidden;isolation:isolate}
.map-note{font-size:.75rem;color:var(--muted);margin-top:6px}
.day-pin{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:700;border:2px solid #fff;box-shadow:0 3px 10px #0004}

@keyframes spin{to{transform:rotate(360deg)}}
@keyframes bounce{0%,80%,100%{transform:scale(.6)}40%{transform:scale(1)}}
@media(max-width:640px){
  .prompt-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .prompt-grid img{height:84px}
  .welcome{padding-top:1vh}
  .welcome h1{font-size:1.9rem}
  .composer-hint{display:none}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
