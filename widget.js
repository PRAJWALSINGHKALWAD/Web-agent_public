var En=Object.defineProperty;var mt=z=>{throw TypeError(z)};var In=(z,C,U)=>C in z?En(z,C,{enumerable:!0,configurable:!0,writable:!0,value:U}):z[C]=U;var $=(z,C,U)=>In(z,typeof C!="symbol"?C+"":C,U),Pn=(z,C,U)=>C.has(z)||mt("Cannot "+U);var bt=(z,C,U)=>C.has(z)?mt("Cannot add the same private member more than once"):C instanceof WeakSet?C.add(z):C.set(z,U);var xt=(z,C,U)=>(Pn(z,C,"access private method"),U);(function(){"use strict";var Re,kt,ae,_e;const z=`
  :host {
    --primary-color: #2563eb;
    --header-bg: #0f172a;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  }
  
  .chat-launcher {
    position: fixed;
    bottom: 24px;
    right: 24px;
    width: 58px;
    height: 58px;
    border-radius: 50%;
    background: var(--primary-color);
    color: #ffffff;
    box-shadow: 0 4px 18px rgba(0, 0, 0, 0.22);
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease;
    z-index: 999999;
  }
  .chat-launcher:hover {
    transform: scale(1.08);
    box-shadow: 0 6px 22px rgba(0, 0, 0, 0.28);
  }
  .chat-launcher svg {
    width: 26px;
    height: 26px;
    fill: currentColor;
  }
  .chat-launcher img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
  }
  .header-brand-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .header-avatar {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: var(--primary-color);
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    flex-shrink: 0;
  }
  .header-avatar svg {
    width: 16px;
    height: 16px;
  }
  .header-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .chat-window {
    position: fixed;
    bottom: 96px;
    right: 24px;
    width: 380px;
    max-width: calc(100vw - 32px);
    height: 580px;
    max-height: calc(100vh - 120px);
    background: #ffffff;
    border-radius: 16px;
    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.18);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    z-index: 999999;
    opacity: 0;
    pointer-events: none;
    transform: translateY(16px) scale(0.96);
    transition: opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1), transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .chat-window.open {
    opacity: 1;
    pointer-events: auto;
    transform: translateY(0) scale(1);
  }
  .chat-window.inline-mode {
    position: relative;
    bottom: auto;
    right: auto;
    left: auto;
    width: 100%;
    height: 100%;
    min-height: 520px;
    max-height: 100%;
    border-radius: 12px;
    box-shadow: none;
    border: 1px solid #e2e8f0;
    opacity: 1;
    pointer-events: auto;
    transform: none;
  }
  .chat-window.inline-mode .close-chat-btn {
    display: none;
  }

  .chat-header {
    background: var(--header-bg);
    color: #ffffff;
    padding: 14px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 2px solid var(--primary-color);
  }
  .chat-header-info h3 {
    font-size: 15px;
    font-weight: 600;
  }
  .chat-header-info span {
    font-size: 11px;
    color: #94a3b8;
  }
  .chat-header-actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .new-chat-btn, .close-chat-btn {
    background: rgba(255, 255, 255, 0.12);
    color: #e2e8f0;
    border: none;
    padding: 6px 10px;
    border-radius: 6px;
    cursor: pointer;
    font-size: 11px;
    display: flex;
    align-items: center;
    gap: 4px;
    transition: background 0.2s, color 0.2s;
  }
  .close-chat-btn {
    padding: 6px 8px;
  }
  .new-chat-btn:hover, .close-chat-btn:hover {
    background: rgba(255, 255, 255, 0.22);
    color: #ffffff;
  }

  .messages-container {
    flex: 1 1 auto;
    min-height: 0;
    padding: 16px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
    background: #f8fafc;
  }

  .message {
    max-width: 85%;
    padding: 10px 14px;
    border-radius: 12px;
    font-size: 14px;
    line-height: 1.5;
    word-break: break-word;
  }
  .message.user {
    align-self: flex-end;
    background: var(--primary-color);
    color: #ffffff;
    border-bottom-right-radius: 4px;
    white-space: pre-wrap;
  }
  .message.assistant {
    align-self: flex-start;
    background: #ffffff;
    color: #0f172a;
    border: 1px solid #e2e8f0;
    border-bottom-left-radius: 4px;
  }
  .message.assistant p {
    margin: 0 0 8px 0;
  }
  .message.assistant p:last-child {
    margin-bottom: 0;
  }
  .message.assistant ul, .message.assistant ol {
    margin: 6px 0 8px 0;
    padding-left: 20px;
  }
  .message.assistant li {
    margin-bottom: 4px;
    line-height: 1.45;
  }
  .message.assistant strong {
    font-weight: 600;
    color: #0f172a;
  }
  .message.assistant em {
    font-style: italic;
  }
  .message.assistant h3, .message.assistant h4 {
    font-size: 14px;
    font-weight: 700;
    margin: 10px 0 4px 0;
    color: #0f172a;
  }
  .message.assistant h3:first-child, .message.assistant h4:first-child {
    margin-top: 0;
  }
  .message.assistant a {
    color: var(--primary-color);
    text-decoration: underline;
    font-weight: 500;
  }
  .message.assistant a:hover {
    opacity: 0.85;
  }
  .message.assistant code {
    background: #f1f5f9;
    color: #0f172a;
    padding: 2px 6px;
    border-radius: 4px;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 12px;
    border: 1px solid #e2e8f0;
  }
  .message.assistant pre.code-block {
    background: #0f172a;
    color: #38bdf8;
    padding: 10px 12px;
    border-radius: 8px;
    overflow-x: auto;
    margin: 8px 0;
    font-size: 12px;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  }
  .sources-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px;
    margin-top: 8px;
    padding-top: 6px;
    border-top: 1px dashed #e2e8f0;
    font-size: 11px;
    color: #64748b;
  }
  .source-chip {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    background: #f1f5f9;
    color: #334155;
    border: 1px solid #cbd5e1;
    border-radius: 999px;
    padding: 2px 8px;
    font-size: 10px;
    font-weight: 600;
    text-decoration: none;
    max-width: 190px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  a.source-chip:hover {
    background: #eff6ff;
    color: #1d4ed8;
    border-color: #93c5fd;
  }
  .feedback-row {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: 8px;
    padding-top: 6px;
    border-top: 1px solid #f1f5f9;
  }
  .feedback-btn {
    background: transparent;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    padding: 2px 7px;
    font-size: 11px;
    color: #64748b;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 3px;
    transition: all 0.15s ease;
  }
  .feedback-btn:hover {
    background: #f8fafc;
    color: #0f172a;
  }
  .feedback-btn.active-up {
    background: #ecfdf5;
    border-color: #6ee7b7;
    color: #059669;
  }
  .feedback-btn.active-down {
    background: #fef2f2;
    border-color: #fca5a5;
    color: #dc2626;
  }
  .human-handoff-btn {
    display: none;
    align-items: center;
    gap: 4px;
    background: rgba(255,255,255,0.12);
    color: #ffffff;
    border: 1px solid rgba(255,255,255,0.22);
    border-radius: 6px;
    padding: 4px 8px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.15s;
  }
  .human-handoff-btn:hover {
    background: rgba(255,255,255,0.22);
  }
  .widget-footer {
    background: #f8fafc;
    border-top: 1px solid #f1f5f9;
    padding: 6px 12px;
    font-size: 10px;
    color: #64748b;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .widget-footer a {
    color: #475569;
    text-decoration: underline;
  }
  .message.assistant pre.code-block code {
    background: transparent;
    padding: 0;
    border: none;
    color: inherit;
  }
  .message.error {
    background: #fef2f2;
    color: #b91c1c;
    border-color: #fecaca;
  }
  .streaming-cursor {
    display: inline-block;
    width: 4px;
    height: 14px;
    background: var(--primary-color);
    margin-left: 2px;
    vertical-align: -2px;
    animation: blink 0.8s infinite;
  }
  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0; }
  }

  .starter-prompts {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 6px;
  }
  .starter-prompt-btn {
    background: #ffffff;
    border: 1px solid var(--primary-color);
    color: var(--primary-color);
    font-size: 12px;
    font-weight: 500;
    padding: 6px 12px;
    border-radius: 999px;
    cursor: pointer;
    transition: all 0.2s;
    text-align: left;
  }
  .starter-prompt-btn:hover {
    background: var(--primary-color);
    color: #ffffff;
  }

  .input-bar {
    margin-top: auto;
    flex-shrink: 0;
    padding: 12px;
    background: #ffffff;
    border-top: 1px solid #e2e8f0;
    display: flex;
    gap: 8px;
  }
  .input-bar input {
    flex: 1;
    padding: 10px 12px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 14px;
    outline: none;
  }
  .input-bar input:focus {
    border-color: var(--primary-color);
  }
  .input-bar button {
    padding: 0 16px;
    background: var(--primary-color);
    color: #ffffff;
    border: none;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: filter 0.2s;
  }
  .input-bar button:hover {
    filter: brightness(1.1);
  }
  .input-bar button:disabled {
    background: #94a3b8;
    cursor: not-allowed;
    filter: none;
  }

  @media (max-width: 480px) {
    .chat-launcher {
      bottom: 16px !important;
      width: 52px;
      height: 52px;
    }
    .chat-window:not(.inline-mode) {
      left: 8px !important;
      right: 8px !important;
      bottom: 78px !important;
      width: auto !important;
      max-width: none !important;
      height: calc(100dvh - 94px) !important;
      max-height: 600px !important;
      border-radius: 14px;
    }
  }
`;function U(t){const e="0123456789abcdefghijklmnopqrstuvwxyz",n=(t||"web").toLowerCase().replace(/^pk_(live|test)_/,"").replace(/[^a-z0-9-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,20)||"web",s=Math.floor(Date.now()/1e3),r=new Uint8Array(8);if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function")crypto.getRandomValues(r);else if(typeof crypto<"u"&&typeof crypto.randomUUID=="function")return`sess_${n}_${s}_${crypto.randomUUID().replace(/-/g,"").slice(0,8)}`;let i="";for(let a=0;a<r.length;a++)i+=e[r[a]%36];return`sess_${n}_${s}_${i}`}function Qe(t){try{return localStorage.getItem(t)}catch{return null}}function Ge(t,e){try{localStorage.setItem(t,e)}catch{}}function ye(t){try{localStorage.removeItem(t)}catch{}}function wt(t){try{return sessionStorage.getItem(t)}catch{return null}}function yt(t,e){try{sessionStorage.setItem(t,e)}catch{}}function St(t){let e="";const n=`web_agent_session_${t}`,s=`web_agent_history_${t}`,r=`web_agent_open_${t}`;function i(){const u=Qe(n);if(u){try{const d=JSON.parse(u);if(d!=null&&d.id&&typeof d.savedAt=="number"&&Date.now()-d.savedAt<6048e5)return d.id}catch{}ye(n)}const c=e||U(t);return e=c,Ge(n,JSON.stringify({id:c,savedAt:Date.now()})),c}function a(){try{const u=Qe(s);if(!u)return[];const c=JSON.parse(u);return c&&typeof c.savedAt=="number"&&Array.isArray(c.items)?Date.now()-c.savedAt<6048e5?c.items:(ye(s),[]):Array.isArray(c)?c:[]}catch{return[]}}function p(u){Ge(s,JSON.stringify({savedAt:Date.now(),items:u.slice(-40)}))}function o(){return ye(n),ye(s),e="",i()}function h(){return wt(r)==="true"}function l(u){yt(r,String(u))}return{getSessionId:i,loadHistory:a,saveHistory:p,resetSession:o,getOpenState:h,setOpenState:l}}function Ce(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var ne=Ce();function Ve(t){ne=t}var re={exec:()=>null};function le(t){let e=[];return n=>{let s=Math.max(0,Math.min(3,n-1)),r=e[s];return r||(r=t(s),e[s]=r),r}}function m(t,e=""){let n=typeof t=="string"?t:t.source,s={replace:(r,i)=>{let a=typeof i=="string"?i:i.source;return a=a.replace(_.caret,"$1"),n=n.replace(r,a),s},getRegex:()=>new RegExp(n,e)};return s}var vt=((t="")=>{try{return!!new RegExp("(?<=1)(?<!1)"+t)}catch{return!1}})(),_={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] +\S/,listReplaceTask:/^\[[ xX]\] +/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:t=>new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:le(t=>new RegExp(`^ {0,${t}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:le(t=>new RegExp(`^ {0,${t}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:le(t=>new RegExp(`^ {0,${t}}(?:\`\`\`|~~~)`)),headingBeginRegex:le(t=>new RegExp(`^ {0,${t}}#`)),htmlBeginRegex:le(t=>new RegExp(`^ {0,${t}}(?:</?(?:${de})(?: +|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,"i")),blockquoteBeginRegex:le(t=>new RegExp(`^ {0,${t}}>`))},$t=/^(?:[ \t]*(?:\n|$))+/,Tt=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,At=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,ue=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,Rt=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,Ee=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,Xe=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,Je=m(Xe).replace(/bull/g,Ee).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),_t=m(Xe).replace(/bull/g,Ee).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),Ie=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,zt=/^[^\n]+/,Pe=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/,Ct=m(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",Pe).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),Et=m(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,Ee).getRegex(),de="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",Le=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,It=m("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",Le).replace("tag",de).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),Ke=t=>m(Ie).replace("hr",ue).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",t).replace("html"," {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",de).getRegex(),Pt=Ke(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/),Lt=Ke(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/),Bt=m(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",Lt).getRegex(),Be={blockquote:Bt,code:Tt,def:Ct,fences:At,heading:Rt,hr:ue,html:It,lheading:Je,list:Et,newline:$t,paragraph:Pt,table:re,text:zt},Ye=m("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",ue).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html"," {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",de).getRegex(),Mt={...Be,lheading:_t,table:Ye,paragraph:m(Ie).replace("hr",ue).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",Ye).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]").replace("html"," {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",de).getRegex()},Ht={...Be,html:m(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",Le).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:re,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:m(Ie).replace("hr",ue).replace("heading",` *#{1,6} *[^
]`).replace("lheading",Je).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},Dt=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,Nt=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,et=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,Ot=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Q=/[\p{P}\p{S}]/u,ce=/[\s\p{P}\p{S}]/u,ge=/[^\s\p{P}\p{S}]/u,qt=m(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,ce).getRegex(),Zt=/[\p{Pi}\p{Ps}"']/u,tt=/(?!~)[\p{P}\p{S}]/u,Ut=/(?!~)[\s\p{P}\p{S}]/u,Wt=/(?:[^\s\p{P}\p{S}]|~)/u,jt=m(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",vt?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),nt=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,Ft=m(nt,"u").replace(/punct/g,Q).getRegex(),Qt=m(nt,"u").replace(/punct/g,tt).getRegex(),Gt=/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,Vt=m(Gt,"u").replace(/openQuote/g,Zt).replace(/punct/g,Q).getRegex(),rt="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",Xt=m(rt,"gu").replace(/notPunctSpace/g,ge).replace(/punctSpace/g,ce).replace(/punct/g,Q).getRegex(),Jt=m(rt,"gu").replace(/notPunctSpace/g,Wt).replace(/punctSpace/g,Ut).replace(/punct/g,tt).getRegex(),Kt="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)",Yt=m(Kt,"gu").replace(/notPunctSpace/g,ge).replace(/punctSpace/g,ce).replace(/punct/g,Q).getRegex(),en=m("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,ge).replace(/punctSpace/g,ce).replace(/punct/g,Q).getRegex(),tn="^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)",nn=m(tn,"gu").replace(/notPunctSpace/g,ge).replace(/punctSpace/g,ce).replace(/punct/g,Q).getRegex(),rn=m(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,Q).getRegex(),sn="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",an=m(sn,"gu").replace(/notPunctSpace/g,ge).replace(/punctSpace/g,ce).replace(/punct/g,Q).getRegex(),on=m(/\\(punct)/,"gu").replace(/punct/g,Q).getRegex(),ln=m(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,"gu").replace(/punct/g,Q).getRegex(),cn=m(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),pn=m(Le).replace("(?:-->|$)","-->").getRegex(),hn=m("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",pn).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),st=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,Se=m(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets",st).getRegex(),un=m(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label",Se).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]+|(?=\))/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),dn=m(/^!?\[(label)\]\[(ref)\]/).replace("label",Se).replace("ref",Pe).getRegex(),gn=m(/^!?\[(ref)\](?:\[\])?/).replace("ref",Pe).getRegex(),it=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,fn=m(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets",st).getRegex(),mn=m("reflink|nolink(?!\\()","g").replace("reflink",m(/^!?\[(label)\]\[(ref)\]/).replace("label",fn).replace("ref",it).getRegex()).replace("nolink",m(/^!?\[(ref)\](?:\[\])?/).replace("ref",it).getRegex()).getRegex(),at=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,bn=/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,xn=m(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,bn).getRegex(),Me={_backpedal:re,anyPunctuation:on,anyPunctuationOutsideCode:ln,autolink:cn,blockSkip:jt,br:et,code:Nt,del:re,delLDelim:re,delRDelim:re,emStrongLDelim:Ft,emStrongRDelimAst:Xt,emStrongRDelimUnd:en,escape:Dt,link:un,nolink:gn,punctuation:qt,reflink:dn,reflinkSearch:mn,tag:hn,text:Ot,url:re},kn={...Me,emStrongLDelim:Vt,emStrongRDelimAst:Yt,emStrongRDelimUnd:nn,link:m(/^!?\[(label)\]\((.*?)\)/).replace("label",Se).getRegex(),reflink:m(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",Se).getRegex()},He={...Me,emStrongRDelimAst:Jt,emStrongLDelim:Qt,delLDelim:rn,delRDelim:an,url:m(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol",xn).replace("protocol",at).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:m(/^(?:[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocol",at).replace(/emailProtocol/g,/(?:mailto|xmpp):/).getRegex()},wn={...He,br:m(et).replace("{2,}","*").getRegex(),text:m(He.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},ve={normal:Be,gfm:Mt,pedantic:Ht},fe={normal:Me,gfm:He,breaks:wn,pedantic:kn},yn={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},ot=t=>yn[t];function N(t,e){if(e){if(_.escapeTest.test(t))return t.replace(_.escapeReplace,ot)}else if(_.escapeTestNoEncode.test(t))return t.replace(_.escapeReplaceNoEncode,ot);return t}function Sn(t){return _.numericCharacterReference.test(t)?t.replace(_.numericCharacterReferenceOrAmpersand,(e,n,s)=>{if(n===void 0&&s===void 0)return"&amp;";let r=n===void 0?Number.parseInt(s,16):Number.parseInt(n,10);return r===0||r>1114111||r>=55296&&r<=57343?"�":r===38?"&amp;":String.fromCodePoint(r)}):t}function lt(t){try{t=encodeURI(t).replace(_.percentDecode,"%")}catch{return null}return t}function ct(t,e){var i;let n=t.replace(_.findPipe,(a,p,o)=>{let h=!1,l=p;for(;--l>=0&&o[l]==="\\";)h=!h;return h?"|":" |"}),s=n.split(_.splitPipe),r=0;if(s[0].trim()||s.shift(),s.length>0&&!((i=s.at(-1))!=null&&i.trim())&&s.pop(),e)if(s.length>e)s.splice(e);else for(;s.length<e;)s.push("");for(;r<s.length;r++)s[r]=s[r].trim().replace(_.slashPipe,"|");return s}function J(t,e,n){let s=t.length;if(s===0)return"";let r=0;for(;r<s&&t.charAt(s-r-1)===e;)r++;return t.slice(0,s-r)}function pt(t){let e=t.split(`
`),n=e.length-1;for(;n>=0&&_.blankLine.test(e[n]);)n--;return e.length-n<=2?t:e.slice(0,n+1).join(`
`)}function $e(t){return t.trim().toLowerCase().toUpperCase().toLowerCase()}function ht(t,e){if(t.indexOf(e[0])===-1&&t.indexOf(e[1])===-1)return-1;let n=0;for(let s=0;s<t.length;s++)if(t[s]==="\\")s++;else if(t[s]===e[0])n++;else if(t[s]===e[1]&&(n--,n<0))return s;return n>0?-2:-1}function De(t,e=0){let n=e,s="";for(let r of t)if(r==="	"){let i=4-n%4;s+=" ".repeat(i),n+=i}else s+=r,n++;return s}function ut(t,e,n,s,r){let i=e.href,a=e.title||null,p=t[1].replace(r.other.outputLinkReplace,"$1"),o=t[0].charAt(0)==="!",h=s.state.inLink,l=s.state.linkEmitted,u=s.state.inRawBlock;s.state.inLink=!0,s.state.linkEmitted=!1;let c=s.inlineTokens(p),d=s.state.linkEmitted;if(s.state.linkEmitted=l,s.state.inLink=h,!o){if(d){s.state.inRawBlock=u;return}s.state.linkEmitted=!0}return{type:o?"image":"link",raw:n,href:i,title:a,text:p,tokens:c}}function vn(t,e,n){let s=t.match(n.other.indentCodeCompensation);if(s===null)return e;let r=s[1];return e.split(`
`).map(i=>{let a=i.match(n.other.beginningSpace);if(a===null)return i;let[p]=a;return i.slice(Math.min(p.length,r.length))}).join(`
`)}function dt(t,e,n,s){if(!e.includes("<"))return!1;for(let r=0;r<e.length;r++){if(e[r]==="\\"){r++;continue}if(e[r]==="`"){let p=s.inline.code.exec(e.slice(r));if(p){r+=p[0].length-1;continue}}if(e[r]!=="<")continue;let i=t.slice(n+r),a=s.inline.tag.exec(i)||s.inline.autolink.exec(i);if(a){if(a[0].length>e.length-r)return!0;r+=a[0].length-1}}return!1}var Te=class{constructor(t){$(this,"options");$(this,"rules");$(this,"lexer");this.options=t||ne}space(t){let e=this.rules.block.newline.exec(t);if(e&&e[0].length>0)return{type:"space",raw:e[0]}}code(t){let e=this.rules.block.code.exec(t);if(e){let n=this.options.pedantic?e[0]:pt(e[0]),s=n.replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:n,codeBlockStyle:"indented",text:s}}}fences(t){let e=this.rules.block.fences.exec(t);if(e){let n=e[0],s=vn(n,e[3]||"",this.rules);return{type:"code",raw:n,lang:e[2]?e[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):e[2],text:s}}}heading(t){let e=this.rules.block.heading.exec(t);if(e){let n=e[2].trim();if(this.rules.other.endingHash.test(n)){let s=J(n,"#");(this.options.pedantic||!s||this.rules.other.endingSpaceTabChar.test(s))&&(n=s.trim())}return{type:"heading",raw:J(e[0],`
`),depth:e[1].length,text:n,tokens:this.lexer.inline(n)}}}hr(t){let e=this.rules.block.hr.exec(t);if(e)return{type:"hr",raw:J(e[0],`
`)}}blockquote(t){let e=this.rules.block.blockquote.exec(t);if(e){let n=J(e[0],`
`).split(`
`),s="",r="",i=[];for(;n.length>0;){let a=!1,p=[],o;for(o=0;o<n.length;o++)if(this.rules.other.blockquoteStart.test(n[o]))p.push(n[o]),a=!0;else if(!a)p.push(n[o]);else break;n=n.slice(o);let h=p.join(`
`),l=h.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");s=s?`${s}
${h}`:h,r=r?`${r}
${l}`:l;let u=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(l,i,!0),this.lexer.state.top=u,n.length===0)break;let c=i.at(-1);if((c==null?void 0:c.type)==="code"||(c==null?void 0:c.type)==="heading"||(c==null?void 0:c.type)==="hr"||(c==null?void 0:c.type)==="html")break;if((c==null?void 0:c.type)==="blockquote"){let d=c,g=n.join(`
`),k=d.raw+`
`+g.replace(this.rules.other.blockquoteSetextReplace2,""),f=this.blockquote(k);i[i.length-1]=f;let E=k.substring(f.raw.length).replace(/^\n/,""),T=E?E.split(`
`).length:0,D=T?n.slice(0,-T):n;D.length>0&&(s=`${s}
${D.join(`
`)}`),r=r.substring(0,r.length-d.text.length)+f.text;break}else if((c==null?void 0:c.type)==="list"){let d=c,g=d.raw+`
`+n.join(`
`),k=this.list(g);i[i.length-1]=k,s=s.substring(0,s.length-c.raw.length)+k.raw,r=r.substring(0,r.length-d.raw.length)+k.raw,n=g.substring(i.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:s,tokens:i,text:r}}}list(t){let e=this.rules.block.list.exec(t);if(e){let n=t,s=()=>n.length-t.length,r=e[1].trim(),i=r.length>1,a={type:"list",raw:"",ordered:i,start:i?+r.slice(0,-1):"",loose:!1,items:[]};r=i?`\\d{1,9}\\${r.slice(-1)}`:`\\${r}`,this.options.pedantic&&(r=i?r:"[*+-]");let p=this.rules.other.listItemRegex(r),o=!1;for(;t;){let l=!1,u="";if(!(e=p.exec(t))||this.rules.block.hr.test(t))break;let c=s();t=t.substring(e[0].length);let d=e[2].split(`
`,1)[0],g=e[1].length,k=this.options.pedantic?De(d,g):d.replace(this.rules.other.leadingSpaceTab,X=>De(X,g)),f=t.split(`
`,1)[0],E=!k.trim(),T=0;if(this.options.pedantic?(T=2,u=k.trimStart()):E?T=g+1:(T=k.search(this.rules.other.nonSpaceChar),T=T>4?1:T,u=k.slice(T),T+=g),E&&this.rules.other.blankLine.test(f)&&(t=t.substring(f.length+1),l=!0),!l){let X=this.rules.other.nextBulletRegex(T),K=this.rules.other.hrRegex(T),oe=this.rules.other.fencesBeginRegex(T),I=this.rules.other.headingBeginRegex(T),P=this.rules.other.htmlBeginRegex(T),L=this.rules.other.blockquoteBeginRegex(T);for(;t;){let Y=t.split(`
`,1)[0],G;if(f=Y,this.options.pedantic?(f=f.replace(this.rules.other.listReplaceNesting,"  "),G=f):G=f.replace(this.rules.other.leadingSpaceTab,B=>De(B)),oe.test(f)||I.test(f)||P.test(f)||L.test(f)||X.test(f)||K.test(f))break;if(G.search(this.rules.other.nonSpaceChar)>=T||!f.trim())u+=`
`+G.slice(T);else{if(E||k.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||oe.test(k)||I.test(k)||K.test(k))break;u+=`
`+f}E=!f.trim(),t=t.substring(Y.length+1),k=G.slice(T)}}let D=n.slice(c,s());a.loose||(o?a.loose=!0:this.rules.other.doubleBlankLine.test(D)&&(o=!0)),a.items.push({type:"list_item",raw:D,task:!!this.options.gfm&&this.rules.other.listIsTask.test(u),loose:!1,text:u,tokens:[]})}let h=a.items.at(-1);if(h)h.raw=h.raw.trimEnd(),h.text=h.text.trimEnd();else return;a.raw=n.slice(0,s()).trimEnd();for(let l of a.items)if(this.lexer.state.top=!1,l.tokens=this.lexer.blockTokens(l.text,[]),!a.loose){let u=l.tokens.filter(d=>d.type==="space"),c=u.length>0&&u.some(d=>this.rules.other.anyLine.test(d.raw));a.loose=c}for(let l of a.items){let u=l.tokens[0];if(l.task&&((u==null?void 0:u.type)==="text"||(u==null?void 0:u.type)==="paragraph")){l.text=l.text.replace(this.rules.other.listReplaceTask,""),u.raw=u.raw.replace(this.rules.other.listReplaceTask,""),u.text=u.text.replace(this.rules.other.listReplaceTask,"");for(let d=this.lexer.inlineQueue.length-1;d>=0;d--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[d].src)){this.lexer.inlineQueue[d].src=this.lexer.inlineQueue[d].src.replace(this.rules.other.listReplaceTask,"");break}let c=this.rules.other.listTaskCheckbox.exec(l.raw);if(c){let d={type:"checkbox",raw:c[0]+" ",checked:c[0]!=="[ ]"};l.checked=d.checked,a.loose?l.tokens[0]&&["paragraph","text"].includes(l.tokens[0].type)&&"tokens"in l.tokens[0]&&l.tokens[0].tokens?(l.tokens[0].raw=d.raw+l.tokens[0].raw,l.tokens[0].text=d.raw+l.tokens[0].text,l.tokens[0].tokens.unshift(d)):l.tokens.unshift({type:"paragraph",raw:d.raw,text:d.raw,tokens:[d]}):l.tokens.unshift(d)}}else l.task&&(l.task=!1)}if(a.loose)for(let l of a.items){l.loose=!0;for(let u of l.tokens)u.type==="text"&&(u.type="paragraph")}return a}}html(t){let e=this.rules.block.html.exec(t);if(e){let n=pt(e[0]);return{type:"html",block:!0,raw:n,pre:e[1]==="pre"||e[1]==="script"||e[1]==="style",text:n}}}def(t){let e=this.rules.block.def.exec(t);if(e){if(!this.rules.other.startAngleBracket.test(e[2])&&ht(e[2],"()")!==-1)return;let n=$e(e[1]).replace(this.rules.other.multipleSpaceGlobal," "),s=e[2]?e[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",r=e[3]?e[3].substring(1,e[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):e[3];return{type:"def",tag:n,raw:J(e[0],`
`),href:s,title:r}}}table(t){var a;let e=this.rules.block.table.exec(t);if(!e||!this.rules.other.tableDelimiter.test(e[2]))return;let n=ct(e[1]),s=e[2].replace(this.rules.other.tableAlignChars,"").split("|"),r=(a=e[3])!=null&&a.trim()?e[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],i={type:"table",raw:J(e[0],`
`),header:[],align:[],rows:[]};if(n.length===s.length){for(let p of s)this.rules.other.tableAlignRight.test(p)?i.align.push("right"):this.rules.other.tableAlignCenter.test(p)?i.align.push("center"):this.rules.other.tableAlignLeft.test(p)?i.align.push("left"):i.align.push(null);for(let p=0;p<n.length;p++)i.header.push({text:n[p],tokens:this.lexer.inline(n[p]),header:!0,align:i.align[p]});for(let p of r)i.rows.push(ct(p,i.header.length).map((o,h)=>({text:o,tokens:this.lexer.inline(o),header:!1,align:i.align[h]})));return i}}lheading(t){let e=this.rules.block.lheading.exec(t);if(e){let n=e[1].trim();return{type:"heading",raw:J(e[0],`
`),depth:e[2].charAt(0)==="="?1:2,text:n,tokens:this.lexer.inline(n)}}}paragraph(t){let e=this.rules.block.paragraph.exec(t);if(e){let n=e[1].charAt(e[1].length-1)===`
`?e[1].slice(0,-1):e[1];return{type:"paragraph",raw:e[0],text:n,tokens:this.lexer.inline(n)}}}text(t){let e=this.rules.block.text.exec(t);if(e)return{type:"text",raw:e[0],text:e[0],tokens:this.lexer.inline(e[0])}}escape(t){let e=this.rules.inline.escape.exec(t);if(e)return{type:"escape",raw:e[0],text:e[1]}}tag(t){let e=this.rules.inline.tag.exec(t);if(e)return!this.lexer.state.inLink&&this.rules.other.startATag.test(e[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(e[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(e[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(e[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:e[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:e[0]}}link(t){if(this.lexer.state.linkParenPossible===!1)return;let e=this.rules.inline.link.exec(t);if(e){let n=e[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&dt(t,e[1],n,this.rules))return;let s=e[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(s)){if(!this.rules.other.endAngleBracket.test(s))return;let a=J(s.slice(0,-1),"\\");if((s.length-a.length)%2===0)return}else{let a=ht(e[2],"()");if(a===-2)return;if(a>-1){let p=(e[0].indexOf("!")===0?5:4)+e[1].length+a;e[2]=e[2].substring(0,a),e[0]=e[0].substring(0,p).trim(),e[3]=""}}let r=e[2],i="";if(this.options.pedantic){let a=this.rules.other.pedanticHrefTitle.exec(r);a&&(r=a[1],i=a[3])}else i=e[3]?e[3].slice(1,-1):"";return r=r.trim(),this.rules.other.startAngleBracket.test(r)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(s)?r=r.slice(1):r=r.slice(1,-1)),ut(e,{href:r&&r.replace(this.rules.inline.anyPunctuation,"$1"),title:i&&i.replace(this.rules.inline.anyPunctuation,"$1")},e[0],this.lexer,this.rules)}}reflink(t,e){let n;if((n=this.rules.inline.reflink.exec(t))||(n=this.rules.inline.nolink.exec(t))){let s=n[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&dt(t,n[1],s,this.rules))return;let r=(n[2]||n[1]).replace(this.rules.other.multipleSpaceGlobal," "),i=e[$e(r)];if(!i){let a=n[0].charAt(0);return{type:"text",raw:a,text:a}}return ut(n,i,n[0],this.lexer,this.rules)}}emStrong(t,e,n=""){let s=this.rules.inline.emStrongLDelim.exec(t);if(!(!s||!s[1]&&!s[2]&&!s[3]&&!s[4]||s[4]&&n.match(this.rules.other.unicodeAlphaNumeric))&&(!(s[1]||s[3])||!n||this.rules.inline.punctuation.exec(n))){let r=[...s[0]].length-1,i,a,p=r,o=0,h=s[0][0],l=n===h,u=h==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(u.lastIndex=0,e=e.slice(-1*t.length+r);(s=u.exec(e))!==null;){if(i=s[1]||s[2]||s[3]||s[4]||s[5]||s[6],!i)continue;if(a=[...i].length,s[3]||s[4]){p+=a;continue}else if(s[5]||s[6]){if(r%3&&!((r+a)%3)){o+=a;continue}if(l)break}if(p-=a,p>0)continue;a=Math.min(a,a+p+o);let c=[...s[0]][0].length,d=t.slice(0,r+s.index+c+a);if(Math.min(r,a)%2){let k=d.slice(1,-1);return{type:"em",raw:d,text:k,tokens:this.lexer.inlineTokens(k)}}let g=d.slice(2,-2);return{type:"strong",raw:d,text:g,tokens:this.lexer.inlineTokens(g)}}}}codespan(t){let e=this.rules.inline.code.exec(t);if(e){let n=e[2].replace(this.rules.other.newLineCharGlobal," "),s=this.rules.other.nonSpaceChar.test(n),r=this.rules.other.startingSpaceChar.test(n)&&this.rules.other.endingSpaceChar.test(n);return s&&r&&(n=n.substring(1,n.length-1)),{type:"codespan",raw:e[0],text:n}}}br(t){let e=this.rules.inline.br.exec(t);if(e)return{type:"br",raw:e[0]}}del(t,e,n=""){let s=this.rules.inline.delLDelim.exec(t);if(s&&(!s[1]||!n||this.rules.inline.punctuation.exec(n))){let r=[...s[0]].length-1,i,a,p=r,o=this.rules.inline.delRDelim;for(o.lastIndex=0,e=e.slice(-1*t.length+r);(s=o.exec(e))!==null;){if(i=s[1]||s[2]||s[3]||s[4]||s[5]||s[6],!i||(a=[...i].length,a!==r))continue;if(s[3]||s[4]){p+=a;continue}if(p-=a,p>0)continue;a=Math.min(a,a+p);let h=[...s[0]][0].length,l=t.slice(0,r+s.index+h+a),u=l.slice(r,-r);return{type:"del",raw:l,text:u,tokens:this.lexer.inlineTokens(u)}}}}autolink(t){let e=this.rules.inline.autolink.exec(t);if(e){let n,s;return e[2]==="@"?(n=e[1],s="mailto:"+n):(n=e[1],s=n),{type:"link",raw:e[0],text:n,href:s,autolink:!0,tokens:[{type:"text",raw:n,text:n}]}}}url(t){var n;let e;if(e=this.rules.inline.url.exec(t)){let s,r;if(e[2]==="@")s=e[0],r="mailto:"+s;else{let i;do i=e[0],e[0]=((n=this.rules.inline._backpedal.exec(e[0]))==null?void 0:n[0])??"";while(i!==e[0]);s=e[0],e[1]==="www."?r="http://"+e[0]:r=e[0]}return{type:"link",raw:e[0],text:s,href:r,autolink:!0,tokens:[{type:"text",raw:s,text:s}]}}}inlineText(t){let e=this.rules.inline.text.exec(t);if(e){let n=this.lexer.state.inRawBlock;return{type:"text",raw:e[0],text:n?e[0]:Sn(e[0]),escaped:n}}}},W=(ae=class{constructor(e){bt(this,Re);$(this,"tokens");$(this,"options");$(this,"state");$(this,"inlineQueue");$(this,"tokenizer");this.tokens=[],this.tokens.links=Object.create(null),this.options=e||ne,this.options.tokenizer=this.options.tokenizer||new Te,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0};let n={other:_,block:ve.normal,inline:fe.normal};this.options.pedantic?(n.block=ve.pedantic,n.inline=fe.pedantic):this.options.gfm&&(n.block=ve.gfm,this.options.breaks?n.inline=fe.breaks:n.inline=fe.gfm),this.tokenizer.rules=n}static get rules(){return{block:ve,inline:fe}}static lex(e,n){return new ae(n).lex(e)}static lexInline(e,n){return new ae(n).inlineTokens(e)}lex(e){e=e.replace(_.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let n=0;n<this.inlineQueue.length;n++){let s=this.inlineQueue[n];this.inlineTokens(s.src,s.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,n=[],s=!1){var i,a,p;this.tokenizer.lexer=this,this.options.pedantic&&(e=e.replace(_.tabCharGlobal,"    ").replace(_.spaceLine,""));let r=1/0;for(;e;){if(e.length<r)r=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}let o;if((a=(i=this.options.extensions)==null?void 0:i.block)!=null&&a.some(l=>(o=l.call({lexer:this},e,n))?(e=e.substring(o.raw.length),n.push(o),!0):!1))continue;if(o=this.tokenizer.space(e)){e=e.substring(o.raw.length);let l=n.at(-1);o.raw.length===1&&l!==void 0?l.raw+=`
`:n.push(o);continue}if(o=this.tokenizer.code(e)){e=e.substring(o.raw.length);let l=n.at(-1);(l==null?void 0:l.type)==="paragraph"||(l==null?void 0:l.type)==="text"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.text,this.inlineQueue.at(-1).src=l.text):n.push(o);continue}if(o=this.tokenizer.fences(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.heading(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.hr(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.blockquote(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.list(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.html(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.def(e)){e=e.substring(o.raw.length);let l=n.at(-1);(l==null?void 0:l.type)==="paragraph"||(l==null?void 0:l.type)==="text"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.raw,this.inlineQueue.at(-1).src=l.text):this.tokens.links[o.tag]||(this.tokens.links[o.tag]={href:o.href,title:o.title},n.push(o));continue}if(o=this.tokenizer.table(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.lheading(e)){e=e.substring(o.raw.length),n.push(o);continue}let h=e;if((p=this.options.extensions)!=null&&p.startBlock){let l=1/0,u=e.slice(1),c;this.options.extensions.startBlock.forEach(d=>{c=d.call({lexer:this},u),typeof c=="number"&&c>=0&&(l=Math.min(l,c))}),l<1/0&&l>=0&&(h=e.substring(0,l+1))}if(this.state.top&&(o=this.tokenizer.paragraph(h))){let l=n.at(-1);s&&(l==null?void 0:l.type)==="paragraph"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=l.text):n.push(o),s=h.length!==e.length,e=e.substring(o.raw.length);continue}if(o=this.tokenizer.text(e)){e=e.substring(o.raw.length);let l=n.at(-1);(l==null?void 0:l.type)==="text"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=l.text):n.push(o);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,n}inline(e,n=[]){return this.inlineQueue.push({src:e,tokens:n}),n}linkInText(e){if(!e.includes("["))return!1;let n=this.tokenizer.rules.inline.link;for(let s of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(n.test(s[0])&&e.charAt(s.index-1)!=="!")return!0;for(let s of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let r=s[0],i=r.lastIndexOf("[");if(!(r.charAt(0)==="!"||!Object.hasOwn(this.tokens.links,$e(r.slice(i+1,-1))))&&!(i>1&&this.linkInText(r.slice(1,i-1))))return!0}return!1}inlineTokens(e,n=[]){this.tokenizer.lexer=this;let s=this.state.linkParenPossible;this.state.linkParenPossible=s&&e.includes(")");try{return xt(this,Re,kt).call(this,e,n)}finally{this.state.linkParenPossible=s}}infiniteLoopError(e){let n="Infinite loop on byte: "+e;if(this.options.silent)console.error(n);else throw new Error(n)}},Re=new WeakSet,kt=function(e,n){var p,o,h,l,u;let s=e;if(this.tokens.links&&e.includes("[")){let c=this.tokenizer.rules.inline.reflinkSearch,d=g=>{let k=g.lastIndexOf("[");if(!Object.hasOwn(this.tokens.links,$e(g.slice(k+1,-1))))return g;if(k>1&&g.charAt(0)!=="!"){let f=g.slice(1,k-1);if(this.linkInText(f))return"["+f.replace(c,d)+"]["+"a".repeat(g.length-k-2)+"]"}return"["+"a".repeat(g.length-2)+"]"};s=s.replace(c,d)}s=s.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(c,d,g)=>g?"+".repeat(c.length):d?d+c.slice(d.length,-d.length).replace(/`/g,"+")+d:c),s=s.replace(this.tokenizer.rules.inline.blockSkip,(c,d,g)=>{let k=g?g.length:0;return c.slice(0,k)+"["+"a".repeat(c.length-k-2)+"]"}),s=((o=(p=this.options.hooks)==null?void 0:p.emStrongMask)==null?void 0:o.call({lexer:this},s))??s;let r=!1,i="",a=1/0;for(;e;){if(e.length<a)a=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}r||(i=""),r=!1;let c;if((l=(h=this.options.extensions)==null?void 0:h.inline)!=null&&l.some(g=>(c=g.call({lexer:this},e,n))?(e=e.substring(c.raw.length),n.push(c),!0):!1))continue;if(c=this.tokenizer.escape(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.tag(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.link(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(c.raw.length);let g=n.at(-1);c.type==="text"&&(g==null?void 0:g.type)==="text"?(g.raw+=c.raw,g.text+=c.text):n.push(c);continue}if(c=this.tokenizer.emStrong(e,s,i)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.codespan(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.br(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.del(e,s,i)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.autolink(e)){e=e.substring(c.raw.length),n.push(c);continue}if(!this.state.inLink&&(c=this.tokenizer.url(e))){e=e.substring(c.raw.length),n.push(c);continue}let d=e;if((u=this.options.extensions)!=null&&u.startInline){let g=1/0,k=e.slice(1),f;this.options.extensions.startInline.forEach(E=>{f=E.call({lexer:this},k),typeof f=="number"&&f>=0&&(g=Math.min(g,f))}),g<1/0&&g>=0&&(d=e.substring(0,g+1))}if(c=this.tokenizer.inlineText(d)){e=e.substring(c.raw.length),c.raw.slice(-1)!=="_"&&(i=c.raw.slice(-1)),r=!0;let g=n.at(-1);(g==null?void 0:g.type)==="text"?(g.raw+=c.raw,g.text+=c.text):n.push(c);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return n},ae),Ae=class{constructor(t){$(this,"options");$(this,"parser");this.options=t||ne}space(t){return""}code({text:t,lang:e,escaped:n}){var i;let s=(i=(e||"").match(_.notSpaceStart))==null?void 0:i[0],r=t?t.replace(_.endingNewline,"")+`
`:"";return s?'<pre><code class="language-'+N(s)+'">'+(n?r:N(r,!0))+`</code></pre>
`:"<pre><code>"+(n?r:N(r,!0))+`</code></pre>
`}blockquote({tokens:t}){return`<blockquote>
${this.parser.parse(t)}</blockquote>
`}html({text:t}){return t}def(t){return""}heading({tokens:t,depth:e}){return`<h${e}>${this.parser.parseInline(t)}</h${e}>
`}hr(t){return`<hr>
`}list(t){let e=t.ordered,n=t.start,s="";for(let a=0;a<t.items.length;a++){let p=t.items[a];s+=this.listitem(p)}let r=e?"ol":"ul",i=e&&n!==1?' start="'+n+'"':"";return"<"+r+i+`>
`+s+"</"+r+`>
`}listitem(t){return`<li>${this.parser.parse(t.tokens)}</li>
`}checkbox({checked:t}){return"<input "+(t?'checked="" ':"")+'disabled="" type="checkbox"> '}paragraph({tokens:t}){return`<p>${this.parser.parseInline(t)}</p>
`}table(t){let e="",n="";for(let r=0;r<t.header.length;r++)n+=this.tablecell(t.header[r]);e+=this.tablerow({text:n});let s="";for(let r=0;r<t.rows.length;r++){let i=t.rows[r];n="";for(let a=0;a<i.length;a++)n+=this.tablecell(i[a]);s+=this.tablerow({text:n})}return s&&(s=`<tbody>${s}</tbody>`),`<table>
<thead>
`+e+`</thead>
`+s+`</table>
`}tablerow({text:t}){return`<tr>
${t}</tr>
`}tablecell(t){let e=this.parser.parseInline(t.tokens),n=t.header?"th":"td";return(t.align?`<${n} align="${t.align}">`:`<${n}>`)+e+`</${n}>
`}strong({tokens:t}){return`<strong>${this.parser.parseInline(t)}</strong>`}em({tokens:t}){return`<em>${this.parser.parseInline(t)}</em>`}codespan({text:t}){return`<code>${N(t,!0)}</code>`}br(t){return"<br>"}del({tokens:t}){return`<del>${this.parser.parseInline(t)}</del>`}link({href:t,title:e,text:n,tokens:s,autolink:r}){let i=r?N(n,!0):this.parser.parseInline(s),a=lt(t);if(a===null)return i;t=N(a,r);let p='<a href="'+t+'"';return e&&(p+=' title="'+N(e)+'"'),p+=">"+i+"</a>",p}image({href:t,title:e,text:n,tokens:s}){s&&(n=this.parser.parseInline(s,this.parser.textRenderer));let r=lt(t);if(r===null)return N(n);t=r;let i=`<img src="${N(t)}" alt="${N(n)}"`;return e&&(i+=` title="${N(e)}"`),i+=">",i}text(t){return"tokens"in t&&t.tokens?this.parser.parseInline(t.tokens):"escaped"in t&&t.escaped?t.text:N(t.text)}},Ne=class{strong({text:t}){return t}em({text:t}){return t}codespan({text:t}){return t}del({text:t}){return t}html({text:t}){return t}text({text:t}){return t}link({text:t}){return""+t}image({text:t}){return""+t}br(){return""}checkbox({raw:t}){return t}},j=class Fe{constructor(e){$(this,"options");$(this,"renderer");$(this,"textRenderer");this.options=e||ne,this.options.renderer=this.options.renderer||new Ae,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Ne}static parse(e,n){return new Fe(n).parse(e)}static parseInline(e,n){return new Fe(n).parseInline(e)}parse(e){var s,r;this.renderer.parser=this;let n="";for(let i=0;i<e.length;i++){let a=e[i];if((r=(s=this.options.extensions)==null?void 0:s.renderers)!=null&&r[a.type]){let o=a,h=this.options.extensions.renderers[o.type].call({parser:this},o);if(h!==!1||!["space","hr","heading","code","table","blockquote","list","checkbox","html","def","paragraph","text"].includes(o.type)){n+=h||"";continue}}let p=a;switch(p.type){case"space":{n+=this.renderer.space(p);break}case"hr":{n+=this.renderer.hr(p);break}case"heading":{n+=this.renderer.heading(p);break}case"code":{n+=this.renderer.code(p);break}case"table":{n+=this.renderer.table(p);break}case"blockquote":{n+=this.renderer.blockquote(p);break}case"list":{n+=this.renderer.list(p);break}case"checkbox":{n+=this.renderer.checkbox(p);break}case"html":{n+=this.renderer.html(p);break}case"def":{n+=this.renderer.def(p);break}case"paragraph":{n+=this.renderer.paragraph(p);break}case"text":{n+=this.renderer.text(p);break}default:{let o='Token with "'+p.type+'" type was not found.';if(this.options.silent)return console.error(o),"";throw new Error(o)}}}return n}parseInline(e,n=this.renderer){var r,i;this.renderer.parser=this;let s="";for(let a=0;a<e.length;a++){let p=e[a];if((i=(r=this.options.extensions)==null?void 0:r.renderers)!=null&&i[p.type]){let h=this.options.extensions.renderers[p.type].call({parser:this},p);if(h!==!1||!["escape","html","link","image","checkbox","strong","em","codespan","br","del","text"].includes(p.type)){s+=h||"";continue}}let o=p;switch(o.type){case"escape":{s+=n.text(o);break}case"html":{s+=n.html(o);break}case"link":{s+=n.link(o);break}case"image":{s+=n.image(o);break}case"checkbox":{s+=n.checkbox(o);break}case"strong":{s+=n.strong(o);break}case"em":{s+=n.em(o);break}case"codespan":{s+=n.codespan(o);break}case"br":{s+=n.br(o);break}case"del":{s+=n.del(o);break}case"text":{s+=n.text(o);break}default:{let h='Token with "'+o.type+'" type was not found.';if(this.options.silent)return console.error(h),"";throw new Error(h)}}}return s}},me=(_e=class{constructor(t){$(this,"options");$(this,"block");this.options=t||ne}preprocess(t){return t}postprocess(t){return t}processAllTokens(t){return t}emStrongMask(t){return t}provideLexer(t=this.block){return t?W.lex:W.lexInline}provideParser(t=this.block){return t?j.parse:j.parseInline}},$(_e,"passThroughHooks",new Set(["preprocess","postprocess","processAllTokens","emStrongMask"])),$(_e,"passThroughHooksRespectAsync",new Set(["preprocess","postprocess","processAllTokens"])),_e);function se(t,e){if(Array.isArray(e))for(let n=0;n<e.length;n++)t.push(e[n]);else t.push(e)}var $n=class{constructor(...t){$(this,"defaults",Ce());$(this,"options",this.setOptions);$(this,"parse",this.parseMarkdown(!0));$(this,"parseInline",this.parseMarkdown(!1));$(this,"Parser",j);$(this,"Renderer",Ae);$(this,"TextRenderer",Ne);$(this,"Lexer",W);$(this,"Tokenizer",Te);$(this,"Hooks",me);this.use(...t)}walkTokens(t,e){var s,r;let n=[];for(let i of t)switch(se(n,e.call(this,i)),i.type){case"table":{let a=i;for(let p of a.header)se(n,this.walkTokens(p.tokens,e));for(let p of a.rows)for(let o of p)se(n,this.walkTokens(o.tokens,e));break}case"list":{let a=i;se(n,this.walkTokens(a.items,e));break}default:{let a=i;(r=(s=this.defaults.extensions)==null?void 0:s.childTokens)!=null&&r[a.type]?this.defaults.extensions.childTokens[a.type].forEach(p=>{let o=a[p].flat(1/0);se(n,this.walkTokens(o,e))}):a.tokens&&se(n,this.walkTokens(a.tokens,e))}}return n}use(...t){let e=this.defaults.extensions||{renderers:{},childTokens:{}};return t.forEach(n=>{let s={...n};if(s.async=this.defaults.async||s.async||!1,n.extensions&&(n.extensions.forEach(r=>{if(!r.name)throw new Error("extension name required");if("renderer"in r){let i=e.renderers[r.name];i?e.renderers[r.name]=function(...a){let p=r.renderer.apply(this,a);return p===!1&&(p=i.apply(this,a)),p}:e.renderers[r.name]=r.renderer}if("tokenizer"in r){if(!r.level||r.level!=="block"&&r.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let i=e[r.level];i?i.unshift(r.tokenizer):e[r.level]=[r.tokenizer],r.start&&(r.level==="block"?e.startBlock?e.startBlock.push(r.start):e.startBlock=[r.start]:r.level==="inline"&&(e.startInline?e.startInline.push(r.start):e.startInline=[r.start]))}"childTokens"in r&&r.childTokens&&(e.childTokens[r.name]=r.childTokens)}),s.extensions=e),n.renderer){let r=this.defaults.renderer||new Ae(this.defaults);for(let i in n.renderer){if(!(i in r))throw new Error(`renderer '${i}' does not exist`);if(["options","parser"].includes(i))continue;let a=i,p=n.renderer[a],o=r[a];r[a]=(...h)=>{let l=p.apply(r,h);return l===!1&&(l=o.apply(r,h)),l||""}}s.renderer=r}if(n.tokenizer){let r=this.defaults.tokenizer||new Te(this.defaults);for(let i in n.tokenizer){if(!(i in r))throw new Error(`tokenizer '${i}' does not exist`);if(["options","rules","lexer"].includes(i))continue;let a=i,p=n.tokenizer[a],o=r[a];r[a]=(...h)=>{let l=p.apply(r,h);return l===!1&&(l=o.apply(r,h)),l}}s.tokenizer=r}if(n.hooks){let r=this.defaults.hooks||new me;for(let i in n.hooks){if(!(i in r))throw new Error(`hook '${i}' does not exist`);if(["options","block"].includes(i))continue;let a=i,p=n.hooks[a],o=r[a];me.passThroughHooks.has(i)?r[a]=h=>{if(this.defaults.async&&me.passThroughHooksRespectAsync.has(i))return(async()=>{let u=await p.call(r,h);return o.call(r,u)})();let l=p.call(r,h);return o.call(r,l)}:r[a]=(...h)=>{if(this.defaults.async)return(async()=>{let u=await p.apply(r,h);return u===!1&&(u=await o.apply(r,h)),u})();let l=p.apply(r,h);return l===!1&&(l=o.apply(r,h)),l}}s.hooks=r}if(n.walkTokens){let r=this.defaults.walkTokens,i=n.walkTokens;s.walkTokens=function(a){let p=[];return p.push(i.call(this,a)),r&&se(p,r.call(this,a)),p}}this.defaults={...this.defaults,...s}}),this}setOptions(t){return this.defaults={...this.defaults,...t},this}lexer(t,e){return W.lex(t,e??this.defaults)}parser(t,e){return j.parse(t,e??this.defaults)}parseMarkdown(t){return(e,n)=>{let s={...n},r={...this.defaults,...s},i=this.onError(!!r.silent,!!r.async);if(this.defaults.async===!0&&s.async===!1)return i(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof e>"u"||e===null)return i(new Error("marked(): input parameter is undefined or null"));if(typeof e!="string")return i(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(e)+", string expected"));if(r.hooks&&(r.hooks.options=r,r.hooks.block=t),r.async)return(async()=>{let a=r.hooks?await r.hooks.preprocess(e):e,p=await(r.hooks?await r.hooks.provideLexer(t):t?W.lex:W.lexInline)(a,r),o=r.hooks?await r.hooks.processAllTokens(p):p;r.walkTokens&&await Promise.all(this.walkTokens(o,r.walkTokens));let h=await(r.hooks?await r.hooks.provideParser(t):t?j.parse:j.parseInline)(o,r);return r.hooks?await r.hooks.postprocess(h):h})().catch(i);try{r.hooks&&(e=r.hooks.preprocess(e));let a=(r.hooks?r.hooks.provideLexer(t):t?W.lex:W.lexInline)(e,r);r.hooks&&(a=r.hooks.processAllTokens(a)),r.walkTokens&&this.walkTokens(a,r.walkTokens);let p=(r.hooks?r.hooks.provideParser(t):t?j.parse:j.parseInline)(a,r);return r.hooks&&(p=r.hooks.postprocess(p)),p}catch(a){return i(a)}}}onError(t,e){return n=>{if(n.message+=`
Please report this to https://github.com/markedjs/marked.`,t){let s="<p>An error occurred:</p><pre>"+N(n.message+"",!0)+"</pre>";return e?Promise.resolve(s):s}if(e)return Promise.reject(n);throw n}}},ie=new $n;function S(t,e){return ie.parse(t,e)}S.options=S.setOptions=function(t){return ie.setOptions(t),S.defaults=ie.defaults,Ve(S.defaults),S},S.getDefaults=Ce,S.defaults=ne;function Tn(...t){return ie.use(...t),S.defaults=ie.defaults,Ve(S.defaults),S}S.use=Tn,S.walkTokens=function(t,e){return ie.walkTokens(t,e)},S.parseInline=ie.parseInline,S.Parser=j,S.parser=j.parse,S.Renderer=Ae,S.TextRenderer=Ne,S.Lexer=W,S.lexer=W.lex,S.Tokenizer=Te,S.Hooks=me,S.parse=S,S.options,S.setOptions,S.walkTokens,S.parseInline,j.parse,W.lex;const Oe=new S.Renderer;Oe.html=t=>(typeof t=="string"?t:(t==null?void 0:t.raw)||(t==null?void 0:t.text)||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Oe.link=t=>{const e=t.href||"#",n=t.text||"",s=t.title?` title="${String(t.title).replace(/"/g,"&quot;")}"`:"";return`<a href="${e.startsWith("http://")||e.startsWith("https://")||e.startsWith("mailto:")||e.startsWith("tel:")?e.replace(/"/g,"%22"):"#"}" target="_blank" rel="noopener noreferrer"${s}>${n}</a>`},S.use({renderer:Oe,breaks:!0,gfm:!0});function be(t){if(!t)return"";try{return S.parse(t)}catch{return t}}const xe='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>',An=`
  <button class="chat-launcher" id="launcher-btn" aria-label="Open chat assistant">
    ${xe}
  </button>

  <div class="chat-window" id="chat-win">
    <div class="chat-header">
      <div class="header-brand-row">
        <div class="header-avatar" id="header-avatar">
          ${xe}
        </div>
        <div class="chat-header-info">
          <h3 id="tenant-name">AI Assistant</h3>
          <span id="agent-status">Online • Ready to assist</span>
        </div>
      </div>
      <div class="chat-header-actions">
        <button class="human-handoff-btn" id="human-handoff-btn" type="button" title="Request a human team member">
          Human
        </button>
        <button class="new-chat-btn" id="new-chat-btn" title="Start a fresh conversation">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/></svg>
          New Chat
        </button>
        <button class="close-chat-btn" id="close-chat-btn" title="Minimize chat">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
    </div>
    <div class="messages-container" id="messages-list">
      <div class="message assistant" id="welcome-msg">Hello! How can I help you today?</div>
      <div class="starter-prompts" id="starter-prompts-container"></div>
    </div>
    <form class="input-bar" id="chat-form">
      <input type="text" id="user-input" placeholder="Type a message or request..." autocomplete="off" />
      <button type="submit" id="send-btn">Send</button>
    </form>
    <div class="widget-footer" id="widget-footer">
      <span id="tos-footer-slot"></span>
      <span id="powered-by-slot">Powered by <strong>Vikram</strong></span>
    </div>
  </div>
`;function Rn(t){const{shadow:e,styleEl:n,apiUrl:s,tenantKey:r,getSessionId:i,codeDisplay:a,codeTarget:p,hasCodePrompts:o}=t,h=e.getElementById("launcher-btn"),l=e.getElementById("chat-win"),u=e.getElementById("messages-list"),c=e.getElementById("chat-form"),d=e.getElementById("user-input"),g=e.getElementById("send-btn"),k=e.getElementById("tenant-name"),f=e.getElementById("welcome-msg"),E=e.getElementById("new-chat-btn"),T=e.getElementById("close-chat-btn"),D=e.getElementById("header-avatar"),X=e.getElementById("human-handoff-btn"),K=e.getElementById("widget-footer"),oe=e.getElementById("tos-footer-slot"),I=e.getElementById("powered-by-slot");let P=e.getElementById("starter-prompts-container");function L(b,v){if(P){if(P.innerHTML="",!b||b.length===0||v){P.style.display="none";return}P.style.display="flex";for(const y of b){const A=document.createElement("button");A.type="button",A.className="starter-prompt-btn",A.textContent=y,A.addEventListener("click",()=>{d.value=y,P.style.display="none",c.dispatchEvent(new Event("submit",{cancelable:!0}))}),P.appendChild(A)}}}function Y(b,v,y){if(b.querySelector(".feedback-row"))return;const A=document.createElement("div");A.className="feedback-row";const R=(ee,we)=>{const V=document.createElement("button");return V.type="button",V.className="feedback-btn",V.textContent=we,V.title=ee==="up"?"Helpful response":"Needs improvement",V.addEventListener("click",()=>{F.classList.remove("active-up"),w.classList.remove("active-down"),V.classList.add(ee==="up"?"active-up":"active-down"),fetch(`${s}/api/widget/feedback`,{method:"POST",headers:{"Content-Type":"application/json","X-Tenant-Key":r},body:JSON.stringify({sessionId:i(),messageIndex:v,rating:ee,messageSnippet:y.slice(0,200)})}).catch(()=>{})}),V},F=R("up","👍"),w=R("down","👎");A.appendChild(F),A.appendChild(w),b.appendChild(A)}function G(b,v){if(!v||v.length===0||b.querySelector(".sources-row"))return;const y=document.createElement("div");y.className="sources-row";const A=document.createElement("span");A.textContent="Sources:",y.appendChild(A);for(const R of v.slice(0,3)){const F=R.sourceUrl&&(R.sourceUrl.startsWith("http://")||R.sourceUrl.startsWith("https://"))?R.sourceUrl:null;if(F){const w=document.createElement("a");w.className="source-chip",w.href=F,w.target="_blank",w.rel="noopener noreferrer",w.textContent=R.title,w.title=R.title,y.appendChild(w)}else{const w=document.createElement("span");w.className="source-chip",w.textContent=R.title,w.title=R.title,y.appendChild(w)}}b.appendChild(y)}function B(b,v,y,A){const R=document.createElement("div");return R.className=`message ${b}`,b==="assistant"?(R.innerHTML=be(v),G(R,A),typeof y=="number"&&Y(R,y,v)):R.textContent=v,u.appendChild(R),u.scrollTop=u.scrollHeight,R}function ke(b,v){const y=typeof v=="string"?v.trim():"",A=y.startsWith("https://")||y.startsWith("http://")||/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(y);if(b==="custom"&&A){const R=F=>{F.innerHTML="";const w=document.createElement("img");w.src=y,w.alt="Assistant Icon",w.onerror=()=>{F.innerHTML=xe},F.appendChild(w)};R(h),R(D)}else h.innerHTML=xe,D.innerHTML=xe}function qe(b,v){var y;b.primaryColor&&(n.textContent=((y=n.textContent)==null?void 0:y.replace(/--primary-color: [^;]+;/,`--primary-color: ${b.primaryColor};`))||"",h.style.background=b.primaryColor,g.style.background=b.primaryColor),b.displayMode==="inline"||a==="inline"?(l.classList.add("inline-mode"),h.style.display="none"):b.displayMode==="floating"&&!p&&a!=="inline"&&(l.classList.remove("inline-mode"),h.style.display="flex"),b.position==="bottom-left"&&!l.classList.contains("inline-mode")?(h.style.left="24px",h.style.right="auto",l.style.left="24px",l.style.right="auto"):b.position==="bottom-right"&&!l.classList.contains("inline-mode")&&(h.style.right="24px",h.style.left="auto",l.style.right="24px",l.style.left="auto"),b.botName&&(k.textContent=b.botName),b.welcomeMessage&&(f.innerHTML=be(b.welcomeMessage)),b.placeholderText&&(d.placeholder=b.placeholderText),b.starterPrompts&&Array.isArray(b.starterPrompts)&&!o&&(v==null||v(b.starterPrompts)),(b.launcherIcon||b.launcherIconUrl)&&ke(b.launcherIcon,b.launcherIconUrl)}function Ze(b){u.innerHTML="";const v=document.createElement("div");v.className="message assistant",v.innerHTML=f.innerHTML||"Started a fresh conversation. How can I assist you?",u.appendChild(v);const y=document.createElement("div");y.className="starter-prompts",y.id="starter-prompts-container",u.appendChild(y),P=y,L(b,!1)}function ze(b,v){b.length>0?(u.innerHTML="",b.forEach((y,A)=>{B(y.role,y.content,y.role==="assistant"?A:void 0,y.sources)}),P&&(P.style.display="none")):L(v,!1)}return{elements:{launcher:h,chatWin:l,messagesList:u,chatForm:c,userInput:d,sendBtn:g,tenantNameEl:k,welcomeMsgEl:f,newChatBtn:E,closeChatBtn:T,humanHandoffBtn:X,widgetFooter:K,tosFooterSlot:oe,poweredBySlot:I,hideStarterPrompts:()=>{P&&(P.style.display="none")}},renderStarterPrompts:L,attachFeedbackControls:Y,attachSources:G,appendMessage:B,applyTheme:qe,resetMessagesView:Ze,restoreHistoryView:ze}}(function(){var V;const t=document.currentScript||document.querySelector("script[data-tenant-key], script[data-tenant]"),e=window,n=(t==null?void 0:t.getAttribute("data-tenant-key"))||(t==null?void 0:t.getAttribute("data-tenant"))||e.__WEB_AGENT_TENANT_KEY__||"";if(!n){console.error("[WebAgent] Missing data-tenant-key or data-tenant attribute on widget script tag.");return}let s="http://localhost:3001";try{const x=t==null?void 0:t.src;if(x){const M=new URL(x);s=M.port==="5173"?`${M.protocol}//${M.hostname}:3001`:M.origin}else window.location.hostname!=="localhost"&&!window.location.hostname.endsWith(".localhost")&&(s=window.location.origin)}catch{}const r=(t==null?void 0:t.getAttribute("data-api-url"))||e.__WEB_AGENT_API_URL__||s,i=(t==null?void 0:t.getAttribute("data-user-id"))||null,a=(t==null?void 0:t.getAttribute("data-primary-color"))||null,p=(t==null?void 0:t.getAttribute("data-position"))||null,o=(t==null?void 0:t.getAttribute("data-bot-title"))||null,h=(t==null?void 0:t.getAttribute("data-greeting"))||null,l=(t==null?void 0:t.getAttribute("data-placeholder"))||null,u=(t==null?void 0:t.getAttribute("data-display"))||null,c=(t==null?void 0:t.getAttribute("data-target"))||null,d=((V=t==null?void 0:t.getAttribute("data-prompts"))==null?void 0:V.split(",").map(x=>x.trim()).filter(Boolean))||null,g=(t==null?void 0:t.getAttribute("data-launcher-icon"))||null,k=(t==null?void 0:t.getAttribute("data-icon-url"))||null,f=St(n);let E=f.getSessionId();if(document.getElementById("web-agent-root"))return;const T=(c?document.querySelector(c):null)||document.body,D=document.createElement("div");D.id="web-agent-root",(u==="inline"||c)&&(D.style.width="100%",D.style.height="100%"),T.appendChild(D);const X=D.attachShadow({mode:"open"}),K=document.createElement("style");K.textContent=z,X.appendChild(K);const oe=document.createElement("div");oe.innerHTML=An,X.appendChild(oe);const I=Rn({shadow:X,styleEl:K,apiUrl:r,tenantKey:n,getSessionId:()=>E,codeDisplay:u,codeTarget:c,hasCodePrompts:!!d}),{launcher:P,chatWin:L,messagesList:Y,chatForm:G,userInput:B,sendBtn:ke,tenantNameEl:qe,welcomeMsgEl:Ze,newChatBtn:ze,closeChatBtn:b,humanHandoffBtn:v,widgetFooter:y,tosFooterSlot:A,poweredBySlot:R,hideStarterPrompts:F}=I.elements;let w=f.loadHistory(),ee=d||[];const we=x=>{I.applyTheme(x,M=>{ee=M,I.renderStarterPrompts(ee,w.length>0)})};(u==="inline"||c)&&(L.classList.add("inline-mode"),P.style.display="none"),I.restoreHistoryView(w,ee),f.getOpenState()&&!L.classList.contains("inline-mode")&&L.classList.add("open"),we({primaryColor:a||void 0,position:p||void 0,botName:o||void 0,welcomeMessage:h||void 0,placeholderText:l||void 0,displayMode:u||void 0,starterPrompts:d||void 0,launcherIcon:g||void 0,launcherIconUrl:k||void 0}),e.WebAgent={open:()=>{L.classList.add("open"),f.setOpenState(!0),B.focus()},close:()=>{L.classList.remove("open"),f.setOpenState(!1)},toggle:()=>{L.classList.toggle("open");const x=L.classList.contains("open");f.setOpenState(x),x&&B.focus()},setTheme:x=>we(x),resetSession:()=>ze.click(),getSessionId:()=>E},P.addEventListener("click",()=>{L.classList.toggle("open");const x=L.classList.contains("open");f.setOpenState(x),x&&B.focus()}),b.addEventListener("click",()=>{L.classList.remove("open"),f.setOpenState(!1)}),ze.addEventListener("click",()=>{E=f.resetSession(),w=[],I.resetMessagesView(ee),B.focus()}),v.addEventListener("click",async()=>{v.disabled=!0;try{const M=await(await fetch(`${r}/api/widget/handoff`,{method:"POST",headers:{"Content-Type":"application/json","X-Tenant-Key":n},body:JSON.stringify({sessionId:E,reason:"Visitor clicked Talk to Human button"})})).json().catch(()=>({})),H=M.handoffContact?`Our team has been notified for human follow-up. You can also reach us directly at: **${M.handoffContact}**.`:"Our human team has been notified and will review this conversation shortly. Feel free to leave your name, email, or phone number below.",O=w.length;w.push({role:"assistant",content:H}),f.saveHistory(w),I.appendMessage("assistant",H,O)}catch{I.appendMessage("assistant","Could not reach support handoff service right now. Please leave your contact details in chat.")}finally{v.disabled=!1}}),fetch(`${r}/api/widget/config/${encodeURIComponent(n)}`).then(async x=>{if(!x.ok)throw new Error(`Widget config HTTP ${x.status}`);return x.json()}).then(x=>{if(!x||!x.name)return;o||(qe.textContent=x.name),x.enableHumanHandoff&&(v.style.display="inline-flex");const M=!!x.hideBranding;M&&(R.style.display="none");const H=typeof x.tosText=="string"?x.tosText.trim():"",O=typeof x.tosUrl=="string"&&(x.tosUrl.startsWith("http://")||x.tosUrl.startsWith("https://"))?x.tosUrl.trim():"";if(A.innerHTML="",O&&H){const Z=document.createElement("a");Z.href=O,Z.target="_blank",Z.rel="noopener noreferrer",Z.textContent=H,A.appendChild(Z)}else if(O){const Z=document.createElement("a");Z.href=O,Z.target="_blank",Z.rel="noopener noreferrer",Z.textContent="Terms & Privacy",A.appendChild(Z)}else H&&(A.textContent=H);if(M&&!H&&!O&&(y.style.display="none"),x.status==="suspended"){B.disabled=!0,ke.disabled=!0,B.placeholder="Assistant temporarily paused",Ze.textContent="This AI assistant is temporarily paused. Please contact our support team.";return}const q=x.theme||{};we({primaryColor:a||q.primaryColor,position:p||q.position,botName:o||q.botName||x.name,welcomeMessage:h||q.welcomeMessage||`Hello! Welcome to ${x.name}. How can I assist you today?`,placeholderText:l||q.placeholderText,displayMode:u||q.displayMode,starterPrompts:d||q.starterPrompts,launcherIcon:g||q.launcherIcon,launcherIconUrl:k||q.launcherIconUrl})}).catch(x=>{console.warn("[WebAgent] Could not load remote config:",(x==null?void 0:x.message)||x)}),G.addEventListener("submit",async x=>{x.preventDefault();const M=B.value.trim();if(!M)return;F(),B.value="",B.disabled=!0,ke.disabled=!0,w.push({role:"user",content:M}),f.saveHistory(w),I.appendMessage("user",M);const H=I.appendMessage("assistant","Thinking...");try{const O=await fetch(`${r}/api/chat`,{method:"POST",headers:{"Content-Type":"application/json","X-Tenant-Key":n,"X-Session-ID":E,...i?{"X-User-ID":i}:{}},body:JSON.stringify({messages:w.map(te=>({role:te.role,content:te.content}))})});if(!O.ok){const te=await O.json().catch(()=>({}));throw new Error(te.error||`Server returned error status ${O.status}`)}if(!O.body)throw new Error("No streaming body returned");const q=`
__WEBAGENT_META__:`,Z=O.body.getReader(),_n=new TextDecoder;let pe="";for(H.innerHTML='<span class="streaming-cursor"></span>';;){const{done:te,value:he}=await Z.read();if(te)break;pe+=_n.decode(he,{stream:!0});const Cn=pe.split(q)[0];H.innerHTML=be(Cn)+'<span class="streaming-cursor"></span>',Y.scrollTop=Y.scrollHeight}const Ue=pe.indexOf(q);let gt=pe,We=[];if(Ue!==-1){gt=pe.slice(0,Ue);const te=pe.slice(Ue+q.length).trim();try{const he=JSON.parse(te);Array.isArray(he==null?void 0:he.sources)&&(We=he.sources)}catch{}}const ft=gt.trim(),je=ft||"I apologize, but we are experiencing a temporary internal issue while processing this action. Please try again in a few moments or contact our customer support.";H.innerHTML=be(je);const zn=w.length;w.push({role:"assistant",content:je,sources:We}),f.saveHistory(w),ft&&(I.attachSources(H,We),I.attachFeedbackControls(H,zn,je))}catch{w.pop(),f.saveHistory(w),H.classList.remove("error"),H.innerHTML=be("I apologize, but we are experiencing a temporary internal issue. Please try again in a moment or contact our customer support.")}finally{B.disabled=!1,ke.disabled=!1,B.focus()}})})()})();
