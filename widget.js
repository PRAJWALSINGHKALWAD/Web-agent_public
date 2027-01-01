var Pn=Object.defineProperty;var xt=I=>{throw TypeError(I)};var Ln=(I,P,Z)=>P in I?Pn(I,P,{enumerable:!0,configurable:!0,writable:!0,value:Z}):I[P]=Z;var v=(I,P,Z)=>Ln(I,typeof P!="symbol"?P+"":P,Z),Bn=(I,P,Z)=>P.has(I)||xt("Cannot "+Z);var kt=(I,P,Z)=>P.has(I)?xt("Cannot add the same private member more than once"):P instanceof WeakSet?P.add(I):P.set(I,Z);var wt=(I,P,Z)=>(Bn(I,P,"access private method"),Z);(function(){"use strict";var Ce,yt,ae,Ee;const I=`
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
`;function Z(t){const e="0123456789abcdefghijklmnopqrstuvwxyz",n=(t||"web").toLowerCase().replace(/^pk_(live|test)_/,"").replace(/[^a-z0-9-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,20)||"web",s=Math.floor(Date.now()/1e3),r=new Uint8Array(8);if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function")crypto.getRandomValues(r);else if(typeof crypto<"u"&&typeof crypto.randomUUID=="function")return`sess_${n}_${s}_${crypto.randomUUID().replace(/-/g,"").slice(0,8)}`;let i="";for(let a=0;a<r.length;a++)i+=e[r[a]%36];return`sess_${n}_${s}_${i}`}function Ge(t){try{return localStorage.getItem(t)}catch{return null}}function Ve(t,e){try{localStorage.setItem(t,e)}catch{}}function Se(t){try{localStorage.removeItem(t)}catch{}}function St(t){try{return sessionStorage.getItem(t)}catch{return null}}function vt(t,e){try{sessionStorage.setItem(t,e)}catch{}}function $t(t){let e="";const n=`web_agent_session_${t}`,s=`web_agent_history_${t}`,r=`web_agent_open_${t}`;function i(){const u=Ge(n);if(u){try{const d=JSON.parse(u);if(d!=null&&d.id&&typeof d.savedAt=="number"&&Date.now()-d.savedAt<6048e5)return d.id}catch{}Se(n)}const c=e||Z(t);return e=c,Ve(n,JSON.stringify({id:c,savedAt:Date.now()})),c}function a(){try{const u=Ge(s);if(!u)return[];const c=JSON.parse(u);return c&&typeof c.savedAt=="number"&&Array.isArray(c.items)?Date.now()-c.savedAt<6048e5?c.items:(Se(s),[]):Array.isArray(c)?c:[]}catch{return[]}}function p(u){Ve(s,JSON.stringify({savedAt:Date.now(),items:u.slice(-40)}))}function o(){return Se(n),Se(s),e="",i()}function h(){return St(r)==="true"}function l(u){vt(r,String(u))}return{getSessionId:i,loadHistory:a,saveHistory:p,resetSession:o,getOpenState:h,setOpenState:l}}function Ie(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var ne=Ie();function Xe(t){ne=t}var re={exec:()=>null};function le(t){let e=[];return n=>{let s=Math.max(0,Math.min(3,n-1)),r=e[s];return r||(r=t(s),e[s]=r),r}}function m(t,e=""){let n=typeof t=="string"?t:t.source,s={replace:(r,i)=>{let a=typeof i=="string"?i:i.source;return a=a.replace(C.caret,"$1"),n=n.replace(r,a),s},getRegex:()=>new RegExp(n,e)};return s}var Tt=((t="")=>{try{return!!new RegExp("(?<=1)(?<!1)"+t)}catch{return!1}})(),C={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] +\S/,listReplaceTask:/^\[[ xX]\] +/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:t=>new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:le(t=>new RegExp(`^ {0,${t}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:le(t=>new RegExp(`^ {0,${t}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:le(t=>new RegExp(`^ {0,${t}}(?:\`\`\`|~~~)`)),headingBeginRegex:le(t=>new RegExp(`^ {0,${t}}#`)),htmlBeginRegex:le(t=>new RegExp(`^ {0,${t}}(?:</?(?:${fe})(?: +|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,"i")),blockquoteBeginRegex:le(t=>new RegExp(`^ {0,${t}}>`))},At=/^(?:[ \t]*(?:\n|$))+/,Rt=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,_t=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,ge=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,zt=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,Pe=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,Je=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,Ke=m(Je).replace(/bull/g,Pe).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),Ct=m(Je).replace(/bull/g,Pe).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),Le=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,Et=/^[^\n]+/,Be=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/,It=m(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",Be).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),Pt=m(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,Pe).getRegex(),fe="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",Me=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,Lt=m("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",Me).replace("tag",fe).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),Ye=t=>m(Le).replace("hr",ge).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",t).replace("html"," {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",fe).getRegex(),Bt=Ye(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/),Mt=Ye(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/),Ht=m(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",Mt).getRegex(),He={blockquote:Ht,code:Rt,def:It,fences:_t,heading:zt,hr:ge,html:Lt,lheading:Ke,list:Pt,newline:At,paragraph:Bt,table:re,text:Et},et=m("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",ge).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html"," {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",fe).getRegex(),Dt={...He,lheading:Ct,table:et,paragraph:m(Le).replace("hr",ge).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",et).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]").replace("html"," {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",fe).getRegex()},Nt={...He,html:m(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",Me).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:re,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:m(Le).replace("hr",ge).replace("heading",` *#{1,6} *[^
]`).replace("lheading",Ke).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},Ot=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,qt=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,tt=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,Zt=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,V=/[\p{P}\p{S}]/u,ce=/[\s\p{P}\p{S}]/u,me=/[^\s\p{P}\p{S}]/u,Ut=m(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,ce).getRegex(),jt=/[\p{Pi}\p{Ps}"']/u,nt=/(?!~)[\p{P}\p{S}]/u,Wt=/(?!~)[\s\p{P}\p{S}]/u,Ft=/(?:[^\s\p{P}\p{S}]|~)/u,Qt=m(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",Tt?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),rt=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,Gt=m(rt,"u").replace(/punct/g,V).getRegex(),Vt=m(rt,"u").replace(/punct/g,nt).getRegex(),Xt=/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,Jt=m(Xt,"u").replace(/openQuote/g,jt).replace(/punct/g,V).getRegex(),st="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",Kt=m(st,"gu").replace(/notPunctSpace/g,me).replace(/punctSpace/g,ce).replace(/punct/g,V).getRegex(),Yt=m(st,"gu").replace(/notPunctSpace/g,Ft).replace(/punctSpace/g,Wt).replace(/punct/g,nt).getRegex(),en="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)",tn=m(en,"gu").replace(/notPunctSpace/g,me).replace(/punctSpace/g,ce).replace(/punct/g,V).getRegex(),nn=m("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,me).replace(/punctSpace/g,ce).replace(/punct/g,V).getRegex(),rn="^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)",sn=m(rn,"gu").replace(/notPunctSpace/g,me).replace(/punctSpace/g,ce).replace(/punct/g,V).getRegex(),an=m(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,V).getRegex(),on="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",ln=m(on,"gu").replace(/notPunctSpace/g,me).replace(/punctSpace/g,ce).replace(/punct/g,V).getRegex(),cn=m(/\\(punct)/,"gu").replace(/punct/g,V).getRegex(),pn=m(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,"gu").replace(/punct/g,V).getRegex(),hn=m(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),un=m(Me).replace("(?:-->|$)","-->").getRegex(),dn=m("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",un).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),it=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,ve=m(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets",it).getRegex(),gn=m(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label",ve).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]+|(?=\))/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),fn=m(/^!?\[(label)\]\[(ref)\]/).replace("label",ve).replace("ref",Be).getRegex(),mn=m(/^!?\[(ref)\](?:\[\])?/).replace("ref",Be).getRegex(),at=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,bn=m(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets",it).getRegex(),xn=m("reflink|nolink(?!\\()","g").replace("reflink",m(/^!?\[(label)\]\[(ref)\]/).replace("label",bn).replace("ref",at).getRegex()).replace("nolink",m(/^!?\[(ref)\](?:\[\])?/).replace("ref",at).getRegex()).getRegex(),ot=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,kn=/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,wn=m(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,kn).getRegex(),De={_backpedal:re,anyPunctuation:cn,anyPunctuationOutsideCode:pn,autolink:hn,blockSkip:Qt,br:tt,code:qt,del:re,delLDelim:re,delRDelim:re,emStrongLDelim:Gt,emStrongRDelimAst:Kt,emStrongRDelimUnd:nn,escape:Ot,link:gn,nolink:mn,punctuation:Ut,reflink:fn,reflinkSearch:xn,tag:dn,text:Zt,url:re},yn={...De,emStrongLDelim:Jt,emStrongRDelimAst:tn,emStrongRDelimUnd:sn,link:m(/^!?\[(label)\]\((.*?)\)/).replace("label",ve).getRegex(),reflink:m(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",ve).getRegex()},Ne={...De,emStrongRDelimAst:Yt,emStrongLDelim:Vt,delLDelim:an,delRDelim:ln,url:m(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol",wn).replace("protocol",ot).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:m(/^(?:[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocol",ot).replace(/emailProtocol/g,/(?:mailto|xmpp):/).getRegex()},Sn={...Ne,br:m(tt).replace("{2,}","*").getRegex(),text:m(Ne.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},$e={normal:He,gfm:Dt,pedantic:Nt},be={normal:De,gfm:Ne,breaks:Sn,pedantic:yn},vn={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},lt=t=>vn[t];function H(t,e){if(e){if(C.escapeTest.test(t))return t.replace(C.escapeReplace,lt)}else if(C.escapeTestNoEncode.test(t))return t.replace(C.escapeReplaceNoEncode,lt);return t}function $n(t){return C.numericCharacterReference.test(t)?t.replace(C.numericCharacterReferenceOrAmpersand,(e,n,s)=>{if(n===void 0&&s===void 0)return"&amp;";let r=n===void 0?Number.parseInt(s,16):Number.parseInt(n,10);return r===0||r>1114111||r>=55296&&r<=57343?"�":r===38?"&amp;":String.fromCodePoint(r)}):t}function ct(t){try{t=encodeURI(t).replace(C.percentDecode,"%")}catch{return null}return t}function pt(t,e){var i;let n=t.replace(C.findPipe,(a,p,o)=>{let h=!1,l=p;for(;--l>=0&&o[l]==="\\";)h=!h;return h?"|":" |"}),s=n.split(C.splitPipe),r=0;if(s[0].trim()||s.shift(),s.length>0&&!((i=s.at(-1))!=null&&i.trim())&&s.pop(),e)if(s.length>e)s.splice(e);else for(;s.length<e;)s.push("");for(;r<s.length;r++)s[r]=s[r].trim().replace(C.slashPipe,"|");return s}function J(t,e,n){let s=t.length;if(s===0)return"";let r=0;for(;r<s&&t.charAt(s-r-1)===e;)r++;return t.slice(0,s-r)}function ht(t){let e=t.split(`
`),n=e.length-1;for(;n>=0&&C.blankLine.test(e[n]);)n--;return e.length-n<=2?t:e.slice(0,n+1).join(`
`)}function Te(t){return t.trim().toLowerCase().toUpperCase().toLowerCase()}function ut(t,e){if(t.indexOf(e[0])===-1&&t.indexOf(e[1])===-1)return-1;let n=0;for(let s=0;s<t.length;s++)if(t[s]==="\\")s++;else if(t[s]===e[0])n++;else if(t[s]===e[1]&&(n--,n<0))return s;return n>0?-2:-1}function Oe(t,e=0){let n=e,s="";for(let r of t)if(r==="	"){let i=4-n%4;s+=" ".repeat(i),n+=i}else s+=r,n++;return s}function dt(t,e,n,s,r){let i=e.href,a=e.title||null,p=t[1].replace(r.other.outputLinkReplace,"$1"),o=t[0].charAt(0)==="!",h=s.state.inLink,l=s.state.linkEmitted,u=s.state.inRawBlock;s.state.inLink=!0,s.state.linkEmitted=!1;let c=s.inlineTokens(p),d=s.state.linkEmitted;if(s.state.linkEmitted=l,s.state.inLink=h,!o){if(d){s.state.inRawBlock=u;return}s.state.linkEmitted=!0}return{type:o?"image":"link",raw:n,href:i,title:a,text:p,tokens:c}}function Tn(t,e,n){let s=t.match(n.other.indentCodeCompensation);if(s===null)return e;let r=s[1];return e.split(`
`).map(i=>{let a=i.match(n.other.beginningSpace);if(a===null)return i;let[p]=a;return i.slice(Math.min(p.length,r.length))}).join(`
`)}function gt(t,e,n,s){if(!e.includes("<"))return!1;for(let r=0;r<e.length;r++){if(e[r]==="\\"){r++;continue}if(e[r]==="`"){let p=s.inline.code.exec(e.slice(r));if(p){r+=p[0].length-1;continue}}if(e[r]!=="<")continue;let i=t.slice(n+r),a=s.inline.tag.exec(i)||s.inline.autolink.exec(i);if(a){if(a[0].length>e.length-r)return!0;r+=a[0].length-1}}return!1}var Ae=class{constructor(t){v(this,"options");v(this,"rules");v(this,"lexer");this.options=t||ne}space(t){let e=this.rules.block.newline.exec(t);if(e&&e[0].length>0)return{type:"space",raw:e[0]}}code(t){let e=this.rules.block.code.exec(t);if(e){let n=this.options.pedantic?e[0]:ht(e[0]),s=n.replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:n,codeBlockStyle:"indented",text:s}}}fences(t){let e=this.rules.block.fences.exec(t);if(e){let n=e[0],s=Tn(n,e[3]||"",this.rules);return{type:"code",raw:n,lang:e[2]?e[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):e[2],text:s}}}heading(t){let e=this.rules.block.heading.exec(t);if(e){let n=e[2].trim();if(this.rules.other.endingHash.test(n)){let s=J(n,"#");(this.options.pedantic||!s||this.rules.other.endingSpaceTabChar.test(s))&&(n=s.trim())}return{type:"heading",raw:J(e[0],`
`),depth:e[1].length,text:n,tokens:this.lexer.inline(n)}}}hr(t){let e=this.rules.block.hr.exec(t);if(e)return{type:"hr",raw:J(e[0],`
`)}}blockquote(t){let e=this.rules.block.blockquote.exec(t);if(e){let n=J(e[0],`
`).split(`
`),s="",r="",i=[];for(;n.length>0;){let a=!1,p=[],o;for(o=0;o<n.length;o++)if(this.rules.other.blockquoteStart.test(n[o]))p.push(n[o]),a=!0;else if(!a)p.push(n[o]);else break;n=n.slice(o);let h=p.join(`
`),l=h.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");s=s?`${s}
${h}`:h,r=r?`${r}
${l}`:l;let u=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(l,i,!0),this.lexer.state.top=u,n.length===0)break;let c=i.at(-1);if((c==null?void 0:c.type)==="code"||(c==null?void 0:c.type)==="heading"||(c==null?void 0:c.type)==="hr"||(c==null?void 0:c.type)==="html")break;if((c==null?void 0:c.type)==="blockquote"){let d=c,g=n.join(`
`),k=d.raw+`
`+g.replace(this.rules.other.blockquoteSetextReplace2,""),w=this.blockquote(k);i[i.length-1]=w;let A=k.substring(w.raw.length).replace(/^\n/,""),S=A?A.split(`
`).length:0,X=S?n.slice(0,-S):n;X.length>0&&(s=`${s}
${X.join(`
`)}`),r=r.substring(0,r.length-d.text.length)+w.text;break}else if((c==null?void 0:c.type)==="list"){let d=c,g=d.raw+`
`+n.join(`
`),k=this.list(g);i[i.length-1]=k,s=s.substring(0,s.length-c.raw.length)+k.raw,r=r.substring(0,r.length-d.raw.length)+k.raw,n=g.substring(i.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:s,tokens:i,text:r}}}list(t){let e=this.rules.block.list.exec(t);if(e){let n=t,s=()=>n.length-t.length,r=e[1].trim(),i=r.length>1,a={type:"list",raw:"",ordered:i,start:i?+r.slice(0,-1):"",loose:!1,items:[]};r=i?`\\d{1,9}\\${r.slice(-1)}`:`\\${r}`,this.options.pedantic&&(r=i?r:"[*+-]");let p=this.rules.other.listItemRegex(r),o=!1;for(;t;){let l=!1,u="";if(!(e=p.exec(t))||this.rules.block.hr.test(t))break;let c=s();t=t.substring(e[0].length);let d=e[2].split(`
`,1)[0],g=e[1].length,k=this.options.pedantic?Oe(d,g):d.replace(this.rules.other.leadingSpaceTab,W=>Oe(W,g)),w=t.split(`
`,1)[0],A=!k.trim(),S=0;if(this.options.pedantic?(S=2,u=k.trimStart()):A?S=g+1:(S=k.search(this.rules.other.nonSpaceChar),S=S>4?1:S,u=k.slice(S),S+=g),A&&this.rules.other.blankLine.test(w)&&(t=t.substring(w.length+1),l=!0),!l){let W=this.rules.other.nextBulletRegex(S),K=this.rules.other.hrRegex(S),Y=this.rules.other.fencesBeginRegex(S),oe=this.rules.other.headingBeginRegex(S),R=this.rules.other.htmlBeginRegex(S),ee=this.rules.other.blockquoteBeginRegex(S);for(;t;){let B=t.split(`
`,1)[0],F;if(w=B,this.options.pedantic?(w=w.replace(this.rules.other.listReplaceNesting,"  "),F=w):F=w.replace(this.rules.other.leadingSpaceTab,pe=>Oe(pe)),Y.test(w)||oe.test(w)||R.test(w)||ee.test(w)||W.test(w)||K.test(w))break;if(F.search(this.rules.other.nonSpaceChar)>=S||!w.trim())u+=`
`+F.slice(S);else{if(A||k.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||Y.test(k)||oe.test(k)||K.test(k))break;u+=`
`+w}A=!w.trim(),t=t.substring(B.length+1),k=F.slice(S)}}let X=n.slice(c,s());a.loose||(o?a.loose=!0:this.rules.other.doubleBlankLine.test(X)&&(o=!0)),a.items.push({type:"list_item",raw:X,task:!!this.options.gfm&&this.rules.other.listIsTask.test(u),loose:!1,text:u,tokens:[]})}let h=a.items.at(-1);if(h)h.raw=h.raw.trimEnd(),h.text=h.text.trimEnd();else return;a.raw=n.slice(0,s()).trimEnd();for(let l of a.items)if(this.lexer.state.top=!1,l.tokens=this.lexer.blockTokens(l.text,[]),!a.loose){let u=l.tokens.filter(d=>d.type==="space"),c=u.length>0&&u.some(d=>this.rules.other.anyLine.test(d.raw));a.loose=c}for(let l of a.items){let u=l.tokens[0];if(l.task&&((u==null?void 0:u.type)==="text"||(u==null?void 0:u.type)==="paragraph")){l.text=l.text.replace(this.rules.other.listReplaceTask,""),u.raw=u.raw.replace(this.rules.other.listReplaceTask,""),u.text=u.text.replace(this.rules.other.listReplaceTask,"");for(let d=this.lexer.inlineQueue.length-1;d>=0;d--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[d].src)){this.lexer.inlineQueue[d].src=this.lexer.inlineQueue[d].src.replace(this.rules.other.listReplaceTask,"");break}let c=this.rules.other.listTaskCheckbox.exec(l.raw);if(c){let d={type:"checkbox",raw:c[0]+" ",checked:c[0]!=="[ ]"};l.checked=d.checked,a.loose?l.tokens[0]&&["paragraph","text"].includes(l.tokens[0].type)&&"tokens"in l.tokens[0]&&l.tokens[0].tokens?(l.tokens[0].raw=d.raw+l.tokens[0].raw,l.tokens[0].text=d.raw+l.tokens[0].text,l.tokens[0].tokens.unshift(d)):l.tokens.unshift({type:"paragraph",raw:d.raw,text:d.raw,tokens:[d]}):l.tokens.unshift(d)}}else l.task&&(l.task=!1)}if(a.loose)for(let l of a.items){l.loose=!0;for(let u of l.tokens)u.type==="text"&&(u.type="paragraph")}return a}}html(t){let e=this.rules.block.html.exec(t);if(e){let n=ht(e[0]);return{type:"html",block:!0,raw:n,pre:e[1]==="pre"||e[1]==="script"||e[1]==="style",text:n}}}def(t){let e=this.rules.block.def.exec(t);if(e){if(!this.rules.other.startAngleBracket.test(e[2])&&ut(e[2],"()")!==-1)return;let n=Te(e[1]).replace(this.rules.other.multipleSpaceGlobal," "),s=e[2]?e[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",r=e[3]?e[3].substring(1,e[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):e[3];return{type:"def",tag:n,raw:J(e[0],`
`),href:s,title:r}}}table(t){var a;let e=this.rules.block.table.exec(t);if(!e||!this.rules.other.tableDelimiter.test(e[2]))return;let n=pt(e[1]),s=e[2].replace(this.rules.other.tableAlignChars,"").split("|"),r=(a=e[3])!=null&&a.trim()?e[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],i={type:"table",raw:J(e[0],`
`),header:[],align:[],rows:[]};if(n.length===s.length){for(let p of s)this.rules.other.tableAlignRight.test(p)?i.align.push("right"):this.rules.other.tableAlignCenter.test(p)?i.align.push("center"):this.rules.other.tableAlignLeft.test(p)?i.align.push("left"):i.align.push(null);for(let p=0;p<n.length;p++)i.header.push({text:n[p],tokens:this.lexer.inline(n[p]),header:!0,align:i.align[p]});for(let p of r)i.rows.push(pt(p,i.header.length).map((o,h)=>({text:o,tokens:this.lexer.inline(o),header:!1,align:i.align[h]})));return i}}lheading(t){let e=this.rules.block.lheading.exec(t);if(e){let n=e[1].trim();return{type:"heading",raw:J(e[0],`
`),depth:e[2].charAt(0)==="="?1:2,text:n,tokens:this.lexer.inline(n)}}}paragraph(t){let e=this.rules.block.paragraph.exec(t);if(e){let n=e[1].charAt(e[1].length-1)===`
`?e[1].slice(0,-1):e[1];return{type:"paragraph",raw:e[0],text:n,tokens:this.lexer.inline(n)}}}text(t){let e=this.rules.block.text.exec(t);if(e)return{type:"text",raw:e[0],text:e[0],tokens:this.lexer.inline(e[0])}}escape(t){let e=this.rules.inline.escape.exec(t);if(e)return{type:"escape",raw:e[0],text:e[1]}}tag(t){let e=this.rules.inline.tag.exec(t);if(e)return!this.lexer.state.inLink&&this.rules.other.startATag.test(e[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(e[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(e[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(e[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:e[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:e[0]}}link(t){if(this.lexer.state.linkParenPossible===!1)return;let e=this.rules.inline.link.exec(t);if(e){let n=e[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&gt(t,e[1],n,this.rules))return;let s=e[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(s)){if(!this.rules.other.endAngleBracket.test(s))return;let a=J(s.slice(0,-1),"\\");if((s.length-a.length)%2===0)return}else{let a=ut(e[2],"()");if(a===-2)return;if(a>-1){let p=(e[0].indexOf("!")===0?5:4)+e[1].length+a;e[2]=e[2].substring(0,a),e[0]=e[0].substring(0,p).trim(),e[3]=""}}let r=e[2],i="";if(this.options.pedantic){let a=this.rules.other.pedanticHrefTitle.exec(r);a&&(r=a[1],i=a[3])}else i=e[3]?e[3].slice(1,-1):"";return r=r.trim(),this.rules.other.startAngleBracket.test(r)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(s)?r=r.slice(1):r=r.slice(1,-1)),dt(e,{href:r&&r.replace(this.rules.inline.anyPunctuation,"$1"),title:i&&i.replace(this.rules.inline.anyPunctuation,"$1")},e[0],this.lexer,this.rules)}}reflink(t,e){let n;if((n=this.rules.inline.reflink.exec(t))||(n=this.rules.inline.nolink.exec(t))){let s=n[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&gt(t,n[1],s,this.rules))return;let r=(n[2]||n[1]).replace(this.rules.other.multipleSpaceGlobal," "),i=e[Te(r)];if(!i){let a=n[0].charAt(0);return{type:"text",raw:a,text:a}}return dt(n,i,n[0],this.lexer,this.rules)}}emStrong(t,e,n=""){let s=this.rules.inline.emStrongLDelim.exec(t);if(!(!s||!s[1]&&!s[2]&&!s[3]&&!s[4]||s[4]&&n.match(this.rules.other.unicodeAlphaNumeric))&&(!(s[1]||s[3])||!n||this.rules.inline.punctuation.exec(n))){let r=[...s[0]].length-1,i,a,p=r,o=0,h=s[0][0],l=n===h,u=h==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(u.lastIndex=0,e=e.slice(-1*t.length+r);(s=u.exec(e))!==null;){if(i=s[1]||s[2]||s[3]||s[4]||s[5]||s[6],!i)continue;if(a=[...i].length,s[3]||s[4]){p+=a;continue}else if(s[5]||s[6]){if(r%3&&!((r+a)%3)){o+=a;continue}if(l)break}if(p-=a,p>0)continue;a=Math.min(a,a+p+o);let c=[...s[0]][0].length,d=t.slice(0,r+s.index+c+a);if(Math.min(r,a)%2){let k=d.slice(1,-1);return{type:"em",raw:d,text:k,tokens:this.lexer.inlineTokens(k)}}let g=d.slice(2,-2);return{type:"strong",raw:d,text:g,tokens:this.lexer.inlineTokens(g)}}}}codespan(t){let e=this.rules.inline.code.exec(t);if(e){let n=e[2].replace(this.rules.other.newLineCharGlobal," "),s=this.rules.other.nonSpaceChar.test(n),r=this.rules.other.startingSpaceChar.test(n)&&this.rules.other.endingSpaceChar.test(n);return s&&r&&(n=n.substring(1,n.length-1)),{type:"codespan",raw:e[0],text:n}}}br(t){let e=this.rules.inline.br.exec(t);if(e)return{type:"br",raw:e[0]}}del(t,e,n=""){let s=this.rules.inline.delLDelim.exec(t);if(s&&(!s[1]||!n||this.rules.inline.punctuation.exec(n))){let r=[...s[0]].length-1,i,a,p=r,o=this.rules.inline.delRDelim;for(o.lastIndex=0,e=e.slice(-1*t.length+r);(s=o.exec(e))!==null;){if(i=s[1]||s[2]||s[3]||s[4]||s[5]||s[6],!i||(a=[...i].length,a!==r))continue;if(s[3]||s[4]){p+=a;continue}if(p-=a,p>0)continue;a=Math.min(a,a+p);let h=[...s[0]][0].length,l=t.slice(0,r+s.index+h+a),u=l.slice(r,-r);return{type:"del",raw:l,text:u,tokens:this.lexer.inlineTokens(u)}}}}autolink(t){let e=this.rules.inline.autolink.exec(t);if(e){let n,s;return e[2]==="@"?(n=e[1],s="mailto:"+n):(n=e[1],s=n),{type:"link",raw:e[0],text:n,href:s,autolink:!0,tokens:[{type:"text",raw:n,text:n}]}}}url(t){var n;let e;if(e=this.rules.inline.url.exec(t)){let s,r;if(e[2]==="@")s=e[0],r="mailto:"+s;else{let i;do i=e[0],e[0]=((n=this.rules.inline._backpedal.exec(e[0]))==null?void 0:n[0])??"";while(i!==e[0]);s=e[0],e[1]==="www."?r="http://"+e[0]:r=e[0]}return{type:"link",raw:e[0],text:s,href:r,autolink:!0,tokens:[{type:"text",raw:s,text:s}]}}}inlineText(t){let e=this.rules.inline.text.exec(t);if(e){let n=this.lexer.state.inRawBlock;return{type:"text",raw:e[0],text:n?e[0]:$n(e[0]),escaped:n}}}},U=(ae=class{constructor(e){kt(this,Ce);v(this,"tokens");v(this,"options");v(this,"state");v(this,"inlineQueue");v(this,"tokenizer");this.tokens=[],this.tokens.links=Object.create(null),this.options=e||ne,this.options.tokenizer=this.options.tokenizer||new Ae,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0};let n={other:C,block:$e.normal,inline:be.normal};this.options.pedantic?(n.block=$e.pedantic,n.inline=be.pedantic):this.options.gfm&&(n.block=$e.gfm,this.options.breaks?n.inline=be.breaks:n.inline=be.gfm),this.tokenizer.rules=n}static get rules(){return{block:$e,inline:be}}static lex(e,n){return new ae(n).lex(e)}static lexInline(e,n){return new ae(n).inlineTokens(e)}lex(e){e=e.replace(C.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let n=0;n<this.inlineQueue.length;n++){let s=this.inlineQueue[n];this.inlineTokens(s.src,s.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,n=[],s=!1){var i,a,p;this.tokenizer.lexer=this,this.options.pedantic&&(e=e.replace(C.tabCharGlobal,"    ").replace(C.spaceLine,""));let r=1/0;for(;e;){if(e.length<r)r=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}let o;if((a=(i=this.options.extensions)==null?void 0:i.block)!=null&&a.some(l=>(o=l.call({lexer:this},e,n))?(e=e.substring(o.raw.length),n.push(o),!0):!1))continue;if(o=this.tokenizer.space(e)){e=e.substring(o.raw.length);let l=n.at(-1);o.raw.length===1&&l!==void 0?l.raw+=`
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
`+o.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=l.text):n.push(o);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,n}inline(e,n=[]){return this.inlineQueue.push({src:e,tokens:n}),n}linkInText(e){if(!e.includes("["))return!1;let n=this.tokenizer.rules.inline.link;for(let s of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(n.test(s[0])&&e.charAt(s.index-1)!=="!")return!0;for(let s of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let r=s[0],i=r.lastIndexOf("[");if(!(r.charAt(0)==="!"||!Object.hasOwn(this.tokens.links,Te(r.slice(i+1,-1))))&&!(i>1&&this.linkInText(r.slice(1,i-1))))return!0}return!1}inlineTokens(e,n=[]){this.tokenizer.lexer=this;let s=this.state.linkParenPossible;this.state.linkParenPossible=s&&e.includes(")");try{return wt(this,Ce,yt).call(this,e,n)}finally{this.state.linkParenPossible=s}}infiniteLoopError(e){let n="Infinite loop on byte: "+e;if(this.options.silent)console.error(n);else throw new Error(n)}},Ce=new WeakSet,yt=function(e,n){var p,o,h,l,u;let s=e;if(this.tokens.links&&e.includes("[")){let c=this.tokenizer.rules.inline.reflinkSearch,d=g=>{let k=g.lastIndexOf("[");if(!Object.hasOwn(this.tokens.links,Te(g.slice(k+1,-1))))return g;if(k>1&&g.charAt(0)!=="!"){let w=g.slice(1,k-1);if(this.linkInText(w))return"["+w.replace(c,d)+"]["+"a".repeat(g.length-k-2)+"]"}return"["+"a".repeat(g.length-2)+"]"};s=s.replace(c,d)}s=s.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(c,d,g)=>g?"+".repeat(c.length):d?d+c.slice(d.length,-d.length).replace(/`/g,"+")+d:c),s=s.replace(this.tokenizer.rules.inline.blockSkip,(c,d,g)=>{let k=g?g.length:0;return c.slice(0,k)+"["+"a".repeat(c.length-k-2)+"]"}),s=((o=(p=this.options.hooks)==null?void 0:p.emStrongMask)==null?void 0:o.call({lexer:this},s))??s;let r=!1,i="",a=1/0;for(;e;){if(e.length<a)a=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}r||(i=""),r=!1;let c;if((l=(h=this.options.extensions)==null?void 0:h.inline)!=null&&l.some(g=>(c=g.call({lexer:this},e,n))?(e=e.substring(c.raw.length),n.push(c),!0):!1))continue;if(c=this.tokenizer.escape(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.tag(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.link(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(c.raw.length);let g=n.at(-1);c.type==="text"&&(g==null?void 0:g.type)==="text"?(g.raw+=c.raw,g.text+=c.text):n.push(c);continue}if(c=this.tokenizer.emStrong(e,s,i)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.codespan(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.br(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.del(e,s,i)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.autolink(e)){e=e.substring(c.raw.length),n.push(c);continue}if(!this.state.inLink&&(c=this.tokenizer.url(e))){e=e.substring(c.raw.length),n.push(c);continue}let d=e;if((u=this.options.extensions)!=null&&u.startInline){let g=1/0,k=e.slice(1),w;this.options.extensions.startInline.forEach(A=>{w=A.call({lexer:this},k),typeof w=="number"&&w>=0&&(g=Math.min(g,w))}),g<1/0&&g>=0&&(d=e.substring(0,g+1))}if(c=this.tokenizer.inlineText(d)){e=e.substring(c.raw.length),c.raw.slice(-1)!=="_"&&(i=c.raw.slice(-1)),r=!0;let g=n.at(-1);(g==null?void 0:g.type)==="text"?(g.raw+=c.raw,g.text+=c.text):n.push(c);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return n},ae),Re=class{constructor(t){v(this,"options");v(this,"parser");this.options=t||ne}space(t){return""}code({text:t,lang:e,escaped:n}){var i;let s=(i=(e||"").match(C.notSpaceStart))==null?void 0:i[0],r=t?t.replace(C.endingNewline,"")+`
`:"";return s?'<pre><code class="language-'+H(s)+'">'+(n?r:H(r,!0))+`</code></pre>
`:"<pre><code>"+(n?r:H(r,!0))+`</code></pre>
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
`}strong({tokens:t}){return`<strong>${this.parser.parseInline(t)}</strong>`}em({tokens:t}){return`<em>${this.parser.parseInline(t)}</em>`}codespan({text:t}){return`<code>${H(t,!0)}</code>`}br(t){return"<br>"}del({tokens:t}){return`<del>${this.parser.parseInline(t)}</del>`}link({href:t,title:e,text:n,tokens:s,autolink:r}){let i=r?H(n,!0):this.parser.parseInline(s),a=ct(t);if(a===null)return i;t=H(a,r);let p='<a href="'+t+'"';return e&&(p+=' title="'+H(e)+'"'),p+=">"+i+"</a>",p}image({href:t,title:e,text:n,tokens:s}){s&&(n=this.parser.parseInline(s,this.parser.textRenderer));let r=ct(t);if(r===null)return H(n);t=r;let i=`<img src="${H(t)}" alt="${H(n)}"`;return e&&(i+=` title="${H(e)}"`),i+=">",i}text(t){return"tokens"in t&&t.tokens?this.parser.parseInline(t.tokens):"escaped"in t&&t.escaped?t.text:H(t.text)}},qe=class{strong({text:t}){return t}em({text:t}){return t}codespan({text:t}){return t}del({text:t}){return t}html({text:t}){return t}text({text:t}){return t}link({text:t}){return""+t}image({text:t}){return""+t}br(){return""}checkbox({raw:t}){return t}},j=class Qe{constructor(e){v(this,"options");v(this,"renderer");v(this,"textRenderer");this.options=e||ne,this.options.renderer=this.options.renderer||new Re,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new qe}static parse(e,n){return new Qe(n).parse(e)}static parseInline(e,n){return new Qe(n).parseInline(e)}parse(e){var s,r;this.renderer.parser=this;let n="";for(let i=0;i<e.length;i++){let a=e[i];if((r=(s=this.options.extensions)==null?void 0:s.renderers)!=null&&r[a.type]){let o=a,h=this.options.extensions.renderers[o.type].call({parser:this},o);if(h!==!1||!["space","hr","heading","code","table","blockquote","list","checkbox","html","def","paragraph","text"].includes(o.type)){n+=h||"";continue}}let p=a;switch(p.type){case"space":{n+=this.renderer.space(p);break}case"hr":{n+=this.renderer.hr(p);break}case"heading":{n+=this.renderer.heading(p);break}case"code":{n+=this.renderer.code(p);break}case"table":{n+=this.renderer.table(p);break}case"blockquote":{n+=this.renderer.blockquote(p);break}case"list":{n+=this.renderer.list(p);break}case"checkbox":{n+=this.renderer.checkbox(p);break}case"html":{n+=this.renderer.html(p);break}case"def":{n+=this.renderer.def(p);break}case"paragraph":{n+=this.renderer.paragraph(p);break}case"text":{n+=this.renderer.text(p);break}default:{let o='Token with "'+p.type+'" type was not found.';if(this.options.silent)return console.error(o),"";throw new Error(o)}}}return n}parseInline(e,n=this.renderer){var r,i;this.renderer.parser=this;let s="";for(let a=0;a<e.length;a++){let p=e[a];if((i=(r=this.options.extensions)==null?void 0:r.renderers)!=null&&i[p.type]){let h=this.options.extensions.renderers[p.type].call({parser:this},p);if(h!==!1||!["escape","html","link","image","checkbox","strong","em","codespan","br","del","text"].includes(p.type)){s+=h||"";continue}}let o=p;switch(o.type){case"escape":{s+=n.text(o);break}case"html":{s+=n.html(o);break}case"link":{s+=n.link(o);break}case"image":{s+=n.image(o);break}case"checkbox":{s+=n.checkbox(o);break}case"strong":{s+=n.strong(o);break}case"em":{s+=n.em(o);break}case"codespan":{s+=n.codespan(o);break}case"br":{s+=n.br(o);break}case"del":{s+=n.del(o);break}case"text":{s+=n.text(o);break}default:{let h='Token with "'+o.type+'" type was not found.';if(this.options.silent)return console.error(h),"";throw new Error(h)}}}return s}},xe=(Ee=class{constructor(t){v(this,"options");v(this,"block");this.options=t||ne}preprocess(t){return t}postprocess(t){return t}processAllTokens(t){return t}emStrongMask(t){return t}provideLexer(t=this.block){return t?U.lex:U.lexInline}provideParser(t=this.block){return t?j.parse:j.parseInline}},v(Ee,"passThroughHooks",new Set(["preprocess","postprocess","processAllTokens","emStrongMask"])),v(Ee,"passThroughHooksRespectAsync",new Set(["preprocess","postprocess","processAllTokens"])),Ee);function se(t,e){if(Array.isArray(e))for(let n=0;n<e.length;n++)t.push(e[n]);else t.push(e)}var An=class{constructor(...t){v(this,"defaults",Ie());v(this,"options",this.setOptions);v(this,"parse",this.parseMarkdown(!0));v(this,"parseInline",this.parseMarkdown(!1));v(this,"Parser",j);v(this,"Renderer",Re);v(this,"TextRenderer",qe);v(this,"Lexer",U);v(this,"Tokenizer",Ae);v(this,"Hooks",xe);this.use(...t)}walkTokens(t,e){var s,r;let n=[];for(let i of t)switch(se(n,e.call(this,i)),i.type){case"table":{let a=i;for(let p of a.header)se(n,this.walkTokens(p.tokens,e));for(let p of a.rows)for(let o of p)se(n,this.walkTokens(o.tokens,e));break}case"list":{let a=i;se(n,this.walkTokens(a.items,e));break}default:{let a=i;(r=(s=this.defaults.extensions)==null?void 0:s.childTokens)!=null&&r[a.type]?this.defaults.extensions.childTokens[a.type].forEach(p=>{let o=a[p].flat(1/0);se(n,this.walkTokens(o,e))}):a.tokens&&se(n,this.walkTokens(a.tokens,e))}}return n}use(...t){let e=this.defaults.extensions||{renderers:{},childTokens:{}};return t.forEach(n=>{let s={...n};if(s.async=this.defaults.async||s.async||!1,n.extensions&&(n.extensions.forEach(r=>{if(!r.name)throw new Error("extension name required");if("renderer"in r){let i=e.renderers[r.name];i?e.renderers[r.name]=function(...a){let p=r.renderer.apply(this,a);return p===!1&&(p=i.apply(this,a)),p}:e.renderers[r.name]=r.renderer}if("tokenizer"in r){if(!r.level||r.level!=="block"&&r.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let i=e[r.level];i?i.unshift(r.tokenizer):e[r.level]=[r.tokenizer],r.start&&(r.level==="block"?e.startBlock?e.startBlock.push(r.start):e.startBlock=[r.start]:r.level==="inline"&&(e.startInline?e.startInline.push(r.start):e.startInline=[r.start]))}"childTokens"in r&&r.childTokens&&(e.childTokens[r.name]=r.childTokens)}),s.extensions=e),n.renderer){let r=this.defaults.renderer||new Re(this.defaults);for(let i in n.renderer){if(!(i in r))throw new Error(`renderer '${i}' does not exist`);if(["options","parser"].includes(i))continue;let a=i,p=n.renderer[a],o=r[a];r[a]=(...h)=>{let l=p.apply(r,h);return l===!1&&(l=o.apply(r,h)),l||""}}s.renderer=r}if(n.tokenizer){let r=this.defaults.tokenizer||new Ae(this.defaults);for(let i in n.tokenizer){if(!(i in r))throw new Error(`tokenizer '${i}' does not exist`);if(["options","rules","lexer"].includes(i))continue;let a=i,p=n.tokenizer[a],o=r[a];r[a]=(...h)=>{let l=p.apply(r,h);return l===!1&&(l=o.apply(r,h)),l}}s.tokenizer=r}if(n.hooks){let r=this.defaults.hooks||new xe;for(let i in n.hooks){if(!(i in r))throw new Error(`hook '${i}' does not exist`);if(["options","block"].includes(i))continue;let a=i,p=n.hooks[a],o=r[a];xe.passThroughHooks.has(i)?r[a]=h=>{if(this.defaults.async&&xe.passThroughHooksRespectAsync.has(i))return(async()=>{let u=await p.call(r,h);return o.call(r,u)})();let l=p.call(r,h);return o.call(r,l)}:r[a]=(...h)=>{if(this.defaults.async)return(async()=>{let u=await p.apply(r,h);return u===!1&&(u=await o.apply(r,h)),u})();let l=p.apply(r,h);return l===!1&&(l=o.apply(r,h)),l}}s.hooks=r}if(n.walkTokens){let r=this.defaults.walkTokens,i=n.walkTokens;s.walkTokens=function(a){let p=[];return p.push(i.call(this,a)),r&&se(p,r.call(this,a)),p}}this.defaults={...this.defaults,...s}}),this}setOptions(t){return this.defaults={...this.defaults,...t},this}lexer(t,e){return U.lex(t,e??this.defaults)}parser(t,e){return j.parse(t,e??this.defaults)}parseMarkdown(t){return(e,n)=>{let s={...n},r={...this.defaults,...s},i=this.onError(!!r.silent,!!r.async);if(this.defaults.async===!0&&s.async===!1)return i(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof e>"u"||e===null)return i(new Error("marked(): input parameter is undefined or null"));if(typeof e!="string")return i(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(e)+", string expected"));if(r.hooks&&(r.hooks.options=r,r.hooks.block=t),r.async)return(async()=>{let a=r.hooks?await r.hooks.preprocess(e):e,p=await(r.hooks?await r.hooks.provideLexer(t):t?U.lex:U.lexInline)(a,r),o=r.hooks?await r.hooks.processAllTokens(p):p;r.walkTokens&&await Promise.all(this.walkTokens(o,r.walkTokens));let h=await(r.hooks?await r.hooks.provideParser(t):t?j.parse:j.parseInline)(o,r);return r.hooks?await r.hooks.postprocess(h):h})().catch(i);try{r.hooks&&(e=r.hooks.preprocess(e));let a=(r.hooks?r.hooks.provideLexer(t):t?U.lex:U.lexInline)(e,r);r.hooks&&(a=r.hooks.processAllTokens(a)),r.walkTokens&&this.walkTokens(a,r.walkTokens);let p=(r.hooks?r.hooks.provideParser(t):t?j.parse:j.parseInline)(a,r);return r.hooks&&(p=r.hooks.postprocess(p)),p}catch(a){return i(a)}}}onError(t,e){return n=>{if(n.message+=`
Please report this to https://github.com/markedjs/marked.`,t){let s="<p>An error occurred:</p><pre>"+H(n.message+"",!0)+"</pre>";return e?Promise.resolve(s):s}if(e)return Promise.reject(n);throw n}}},ie=new An;function y(t,e){return ie.parse(t,e)}y.options=y.setOptions=function(t){return ie.setOptions(t),y.defaults=ie.defaults,Xe(y.defaults),y},y.getDefaults=Ie,y.defaults=ne;function Rn(...t){return ie.use(...t),y.defaults=ie.defaults,Xe(y.defaults),y}y.use=Rn,y.walkTokens=function(t,e){return ie.walkTokens(t,e)},y.parseInline=ie.parseInline,y.Parser=j,y.parser=j.parse,y.Renderer=Re,y.TextRenderer=qe,y.Lexer=U,y.lexer=U.lex,y.Tokenizer=Ae,y.Hooks=xe,y.parse=y,y.options,y.setOptions,y.walkTokens,y.parseInline,j.parse,U.lex;function _e(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const ze=new y.Renderer;ze.html=t=>{const e=typeof t=="string"?t:(t==null?void 0:t.raw)||(t==null?void 0:t.text)||"";return _e(e)},ze.link=t=>{const e=t.href||"#",n=t.text||"",s=t.title?` title="${_e(String(t.title))}"`:"";return`<a href="${e.startsWith("http://")||e.startsWith("https://")||e.startsWith("mailto:")||e.startsWith("tel:")?e.replace(/"/g,"%22"):"#"}" target="_blank" rel="noopener noreferrer"${s}>${n}</a>`},ze.image=t=>{const e=_e(String((t==null?void 0:t.text)||""));return e?`[Image: ${e}]`:""},y.use({renderer:ze,breaks:!0,gfm:!0});function ke(t){if(!t)return"";try{return y.parse(t)}catch{return _e(t).replace(/\n/g,"<br>")}}const we='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>',_n=`
  <button class="chat-launcher" id="launcher-btn" aria-label="Open chat assistant">
    ${we}
  </button>

  <div class="chat-window" id="chat-win">
    <div class="chat-header">
      <div class="header-brand-row">
        <div class="header-avatar" id="header-avatar">
          ${we}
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
`;function zn(t){const{shadow:e,styleEl:n,apiUrl:s,tenantKey:r,getSessionId:i,codeDisplay:a,codeTarget:p,hasCodePrompts:o}=t,h=e.getElementById("launcher-btn"),l=e.getElementById("chat-win"),u=e.getElementById("messages-list"),c=e.getElementById("chat-form"),d=e.getElementById("user-input"),g=e.getElementById("send-btn"),k=e.getElementById("tenant-name"),w=e.getElementById("welcome-msg"),A=e.getElementById("new-chat-btn"),S=e.getElementById("close-chat-btn"),X=e.getElementById("header-avatar"),W=e.getElementById("human-handoff-btn"),K=e.getElementById("widget-footer"),Y=e.getElementById("tos-footer-slot"),oe=e.getElementById("powered-by-slot");let R=e.getElementById("starter-prompts-container");function ee(f,T){if(R){if(R.innerHTML="",!f||f.length===0||T){R.style.display="none";return}R.style.display="flex";for(const x of f){const z=document.createElement("button");z.type="button",z.className="starter-prompt-btn",z.textContent=x,z.addEventListener("click",()=>{d.value=x,R.style.display="none",c.dispatchEvent(new Event("submit",{cancelable:!0}))}),R.appendChild(z)}}}function B(f,T,x){if(f.querySelector(".feedback-row"))return;const z=document.createElement("div");z.className="feedback-row";const $=(E,he)=>{const G=document.createElement("button");return G.type="button",G.className="feedback-btn",G.textContent=he,G.title=E==="up"?"Helpful response":"Needs improvement",G.addEventListener("click",()=>{Q.classList.remove("active-up"),_.classList.remove("active-down"),G.classList.add(E==="up"?"active-up":"active-down"),fetch(`${s}/api/widget/feedback`,{method:"POST",headers:{"Content-Type":"application/json","X-Tenant-Key":r},body:JSON.stringify({sessionId:i(),messageIndex:T,rating:E,messageSnippet:x.slice(0,200)})}).catch(()=>{})}),G},Q=$("up","👍"),_=$("down","👎");z.appendChild(Q),z.appendChild(_),f.appendChild(z)}function F(f,T){if(!T||T.length===0||f.querySelector(".sources-row"))return;const x=document.createElement("div");x.className="sources-row";const z=document.createElement("span");z.textContent="Sources:",x.appendChild(z);for(const $ of T.slice(0,3)){const Q=$.sourceUrl&&($.sourceUrl.startsWith("http://")||$.sourceUrl.startsWith("https://"))?$.sourceUrl:null;if(Q){const _=document.createElement("a");_.className="source-chip",_.href=Q,_.target="_blank",_.rel="noopener noreferrer",_.textContent=$.title,_.title=$.title,x.appendChild(_)}else{const _=document.createElement("span");_.className="source-chip",_.textContent=$.title,_.title=$.title,x.appendChild(_)}}f.appendChild(x)}function pe(f,T,x,z){const $=document.createElement("div");return $.className=`message ${f}`,f==="assistant"?($.innerHTML=ke(T),F($,z),typeof x=="number"&&B($,x,T)):$.textContent=T,u.appendChild($),u.scrollTop=u.scrollHeight,$}function D(f,T){const x=typeof T=="string"?T.trim():"",z=x.startsWith("https://")||x.startsWith("http://")||/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(x);if(f==="custom"&&z){const $=Q=>{Q.innerHTML="";const _=document.createElement("img");_.src=x,_.alt="Assistant Icon",_.onerror=()=>{Q.innerHTML=we},Q.appendChild(_)};$(h),$(X)}else h.innerHTML=we,X.innerHTML=we}function ye(f,T){var x;f.primaryColor&&(n.textContent=((x=n.textContent)==null?void 0:x.replace(/--primary-color: [^;]+;/,`--primary-color: ${f.primaryColor};`))||"",h.style.background=f.primaryColor,g.style.background=f.primaryColor),f.displayMode==="inline"||a==="inline"?(l.classList.add("inline-mode"),h.style.display="none"):f.displayMode==="floating"&&!p&&a!=="inline"&&(l.classList.remove("inline-mode"),h.style.display="flex"),f.position==="bottom-left"&&!l.classList.contains("inline-mode")?(h.style.left="24px",h.style.right="auto",l.style.left="24px",l.style.right="auto"):f.position==="bottom-right"&&!l.classList.contains("inline-mode")&&(h.style.right="24px",h.style.left="auto",l.style.right="24px",l.style.left="auto"),f.botName&&(k.textContent=f.botName),f.welcomeMessage&&(w.innerHTML=ke(f.welcomeMessage)),f.placeholderText&&(d.placeholder=f.placeholderText),f.starterPrompts&&Array.isArray(f.starterPrompts)&&!o&&(T==null||T(f.starterPrompts)),(f.launcherIcon||f.launcherIconUrl)&&D(f.launcherIcon,f.launcherIconUrl)}function Ze(f){u.innerHTML="";const T=document.createElement("div");T.className="message assistant",T.innerHTML=w.innerHTML||"Started a fresh conversation. How can I assist you?",u.appendChild(T);const x=document.createElement("div");x.className="starter-prompts",x.id="starter-prompts-container",u.appendChild(x),R=x,ee(f,!1)}function Ue(f,T){f.length>0?(u.innerHTML="",f.forEach((x,z)=>{pe(x.role,x.content,x.role==="assistant"?z:void 0,x.sources)}),R&&(R.style.display="none")):ee(T,!1)}return{elements:{launcher:h,chatWin:l,messagesList:u,chatForm:c,userInput:d,sendBtn:g,tenantNameEl:k,welcomeMsgEl:w,newChatBtn:A,closeChatBtn:S,humanHandoffBtn:W,widgetFooter:K,tosFooterSlot:Y,poweredBySlot:oe,hideStarterPrompts:()=>{R&&(R.style.display="none")}},renderStarterPrompts:ee,attachFeedbackControls:B,attachSources:F,appendMessage:pe,applyTheme:ye,resetMessagesView:Ze,restoreHistoryView:Ue}}(function(){var ft;const t=document.currentScript||document.querySelector("script[data-tenant-key], script[data-tenant]"),e=window,n=(t==null?void 0:t.getAttribute("data-tenant-key"))||(t==null?void 0:t.getAttribute("data-tenant"))||e.__WEB_AGENT_TENANT_KEY__||"";if(!n){console.error("[WebAgent] Missing data-tenant-key or data-tenant attribute on widget script tag.");return}const s=new Set(["cdn.jsdelivr.net","unpkg.com","cdnjs.cloudflare.com","raw.githubusercontent.com"]);let r="";try{const b=t==null?void 0:t.src;if(b){const L=new URL(b);s.has(L.hostname.toLowerCase())||(r=L.port==="5173"?`${L.protocol}//${L.hostname}:3001`:L.origin)}else(window.location.hostname==="localhost"||window.location.hostname.endsWith(".localhost"))&&(r="http://localhost:3001")}catch{}const i=((t==null?void 0:t.getAttribute("data-api-url"))||e.__WEB_AGENT_API_URL__||r).replace(/\/+$/,"");if(!i){console.error("[WebAgent] Missing data-api-url attribute on widget script tag.");return}const a=(t==null?void 0:t.getAttribute("data-user-id"))||null,p=(t==null?void 0:t.getAttribute("data-primary-color"))||null,o=(t==null?void 0:t.getAttribute("data-position"))||null,h=(t==null?void 0:t.getAttribute("data-bot-title"))||null,l=(t==null?void 0:t.getAttribute("data-greeting"))||null,u=(t==null?void 0:t.getAttribute("data-placeholder"))||null,c=(t==null?void 0:t.getAttribute("data-display"))||null,d=(t==null?void 0:t.getAttribute("data-target"))||null,g=((ft=t==null?void 0:t.getAttribute("data-prompts"))==null?void 0:ft.split(",").map(b=>b.trim()).filter(Boolean))||null,k=(t==null?void 0:t.getAttribute("data-launcher-icon"))||null,w=(t==null?void 0:t.getAttribute("data-icon-url"))||null,A=$t(n);let S=A.getSessionId();if(document.getElementById("web-agent-root"))return;const X=(d?document.querySelector(d):null)||document.body,W=document.createElement("div");W.id="web-agent-root",(c==="inline"||d)&&(W.style.width="100%",W.style.height="100%"),X.appendChild(W);const K=W.attachShadow({mode:"open"}),Y=document.createElement("style");Y.textContent=I,K.appendChild(Y);const oe=document.createElement("div");oe.innerHTML=_n,K.appendChild(oe);const R=zn({shadow:K,styleEl:Y,apiUrl:i,tenantKey:n,getSessionId:()=>S,codeDisplay:c,codeTarget:d,hasCodePrompts:!!g}),{launcher:ee,chatWin:B,messagesList:F,chatForm:pe,userInput:D,sendBtn:ye,tenantNameEl:Ze,welcomeMsgEl:Ue,newChatBtn:f,closeChatBtn:T,humanHandoffBtn:x,widgetFooter:z,tosFooterSlot:$,poweredBySlot:Q,hideStarterPrompts:_}=R.elements;let E=A.loadHistory(),he=g||[];const G=b=>{R.applyTheme(b,L=>{he=L,R.renderStarterPrompts(he,E.length>0)})};(c==="inline"||d)&&(B.classList.add("inline-mode"),ee.style.display="none"),R.restoreHistoryView(E,he),A.getOpenState()&&!B.classList.contains("inline-mode")&&B.classList.add("open"),G({primaryColor:p||void 0,position:o||void 0,botName:h||void 0,welcomeMessage:l||void 0,placeholderText:u||void 0,displayMode:c||void 0,starterPrompts:g||void 0,launcherIcon:k||void 0,launcherIconUrl:w||void 0}),e.WebAgent={open:()=>{B.classList.add("open"),A.setOpenState(!0),D.focus()},close:()=>{B.classList.remove("open"),A.setOpenState(!1)},toggle:()=>{B.classList.toggle("open");const b=B.classList.contains("open");A.setOpenState(b),b&&D.focus()},setTheme:b=>G(b),resetSession:()=>f.click(),getSessionId:()=>S},ee.addEventListener("click",()=>{B.classList.toggle("open");const b=B.classList.contains("open");A.setOpenState(b),b&&D.focus()}),T.addEventListener("click",()=>{B.classList.remove("open"),A.setOpenState(!1)}),f.addEventListener("click",()=>{S=A.resetSession(),E=[],R.resetMessagesView(he),D.focus()}),x.addEventListener("click",async()=>{x.disabled=!0;try{const L=await(await fetch(`${i}/api/widget/handoff`,{method:"POST",headers:{"Content-Type":"application/json","X-Tenant-Key":n},body:JSON.stringify({sessionId:S,reason:"Visitor clicked Talk to Human button"})})).json().catch(()=>({})),M=L.handoffContact?`Our team has been notified for human follow-up. You can also reach us directly at: **${L.handoffContact}**.`:"Our human team has been notified and will review this conversation shortly. Feel free to leave your name, email, or phone number below.",N=E.length;E.push({role:"assistant",content:M}),A.saveHistory(E),R.appendMessage("assistant",M,N)}catch{R.appendMessage("assistant","Could not reach support handoff service right now. Please leave your contact details in chat.")}finally{x.disabled=!1}}),fetch(`${i}/api/widget/config/${encodeURIComponent(n)}`).then(async b=>{if(!b.ok)throw new Error(`Widget config HTTP ${b.status}`);return b.json()}).then(b=>{if(!b||!b.name)return;h||(Ze.textContent=b.name),b.enableHumanHandoff&&(x.style.display="inline-flex");const L=!!b.hideBranding;L&&(Q.style.display="none");const M=typeof b.tosText=="string"?b.tosText.trim():"",N=typeof b.tosUrl=="string"&&(b.tosUrl.startsWith("http://")||b.tosUrl.startsWith("https://"))?b.tosUrl.trim():"";if($.innerHTML="",N&&M){const q=document.createElement("a");q.href=N,q.target="_blank",q.rel="noopener noreferrer",q.textContent=M,$.appendChild(q)}else if(N){const q=document.createElement("a");q.href=N,q.target="_blank",q.rel="noopener noreferrer",q.textContent="Terms & Privacy",$.appendChild(q)}else M&&($.textContent=M);if(L&&!M&&!N&&(z.style.display="none"),b.status==="suspended"){D.disabled=!0,ye.disabled=!0,D.placeholder="Assistant temporarily paused",Ue.textContent="This AI assistant is temporarily paused. Please contact our support team.";return}const O=b.theme||{};G({primaryColor:p||O.primaryColor,position:o||O.position,botName:h||O.botName||b.name,welcomeMessage:l||O.welcomeMessage||`Hello! Welcome to ${b.name}. How can I assist you today?`,placeholderText:u||O.placeholderText,displayMode:c||O.displayMode,starterPrompts:g||O.starterPrompts,launcherIcon:k||O.launcherIcon,launcherIconUrl:w||O.launcherIconUrl})}).catch(b=>{console.warn("[WebAgent] Could not load remote config:",(b==null?void 0:b.message)||b)}),pe.addEventListener("submit",async b=>{b.preventDefault();const L=D.value.trim();if(!L)return;_(),D.value="",D.disabled=!0,ye.disabled=!0,E.push({role:"user",content:L}),A.saveHistory(E),R.appendMessage("user",L);const M=R.appendMessage("assistant","Thinking...");try{const N=await fetch(`${i}/api/chat`,{method:"POST",headers:{"Content-Type":"application/json","X-Tenant-Key":n,"X-Session-ID":S,...a?{"X-User-ID":a}:{}},body:JSON.stringify({messages:E.map(te=>({role:te.role,content:te.content}))})});if(!N.ok){const te=await N.json().catch(()=>({}));throw new Error(te.error||`Server returned error status ${N.status}`)}if(!N.body)throw new Error("No streaming body returned");const O=`
__WEBAGENT_META__:`,q=N.body.getReader(),Cn=new TextDecoder;let ue="";for(M.innerHTML='<span class="streaming-cursor"></span>';;){const{done:te,value:de}=await q.read();if(te)break;ue+=Cn.decode(de,{stream:!0});const In=ue.split(O)[0];M.innerHTML=ke(In)+'<span class="streaming-cursor"></span>',F.scrollTop=F.scrollHeight}const je=ue.indexOf(O);let mt=ue,We=[];if(je!==-1){mt=ue.slice(0,je);const te=ue.slice(je+O.length).trim();try{const de=JSON.parse(te);Array.isArray(de==null?void 0:de.sources)&&(We=de.sources)}catch{}}const bt=mt.trim(),Fe=bt||"I apologize, but we are experiencing a temporary internal issue while processing this action. Please try again in a few moments or contact our customer support.";M.innerHTML=ke(Fe);const En=E.length;E.push({role:"assistant",content:Fe,sources:We}),A.saveHistory(E),bt&&(R.attachSources(M,We),R.attachFeedbackControls(M,En,Fe))}catch{E.pop(),A.saveHistory(E),M.classList.remove("error"),M.innerHTML=ke("I apologize, but we are experiencing a temporary internal issue. Please try again in a moment or contact our customer support.")}finally{D.disabled=!1,ye.disabled=!1,D.focus()}})})()})();
//# sourceMappingURL=widget.js.map
