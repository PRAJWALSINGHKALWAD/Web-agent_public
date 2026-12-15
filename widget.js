var En=Object.defineProperty;var mt=z=>{throw TypeError(z)};var Ln=(z,A,I)=>A in z?En(z,A,{enumerable:!0,configurable:!0,writable:!0,value:I}):z[A]=I;var v=(z,A,I)=>Ln(z,typeof A!="symbol"?A+"":A,I),In=(z,A,I)=>A.has(z)||mt("Cannot "+I);var wt=(z,A,I)=>A.has(z)?mt("Cannot add the same private member more than once"):A instanceof WeakSet?A.add(z):A.set(z,I);var yt=(z,A,I)=>(In(z,A,"access private method"),I);(function(){"use strict";var ye,$t,ee,$e;function z(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var A=z();function I(t){A=t}var V={exec:()=>null};function ne(t){let e=[];return n=>{let s=Math.max(0,Math.min(3,n-1)),r=e[s];return r||(r=t(s),e[s]=r),r}}function x(t,e=""){let n=typeof t=="string"?t:t.source,s={replace:(r,i)=>{let a=typeof i=="string"?i:i.source;return a=a.replace(P.caret,"$1"),n=n.replace(r,a),s},getRegex:()=>new RegExp(n,e)};return s}var St=((t="")=>{try{return!!new RegExp("(?<=1)(?<!1)"+t)}catch{return!1}})(),P={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] +\S/,listReplaceTask:/^\[[ xX]\] +/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:t=>new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:ne(t=>new RegExp(`^ {0,${t}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:ne(t=>new RegExp(`^ {0,${t}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:ne(t=>new RegExp(`^ {0,${t}}(?:\`\`\`|~~~)`)),headingBeginRegex:ne(t=>new RegExp(`^ {0,${t}}#`)),htmlBeginRegex:ne(t=>new RegExp(`^ {0,${t}}(?:</?(?:${oe})(?: +|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,"i")),blockquoteBeginRegex:ne(t=>new RegExp(`^ {0,${t}}>`))},vt=/^(?:[ \t]*(?:\n|$))+/,At=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,Tt=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,ae=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,_t=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,Ce=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,Qe=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,Fe=x(Qe).replace(/bull/g,Ce).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),Rt=x(Qe).replace(/bull/g,Ce).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),Pe=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,zt=/^[^\n]+/,Ee=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/,Ct=x(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",Ee).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),Pt=x(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,Ce).getRegex(),oe="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",Le=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,Et=x("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",Le).replace("tag",oe).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),Ge=t=>x(Pe).replace("hr",ae).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",t).replace("html"," {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",oe).getRegex(),Lt=Ge(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/),It=Ge(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/),Bt=x(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",It).getRegex(),Ie={blockquote:Bt,code:At,def:Ct,fences:Tt,heading:_t,hr:ae,html:Et,lheading:Fe,list:Pt,newline:vt,paragraph:Lt,table:V,text:zt},Xe=x("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",ae).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html"," {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",oe).getRegex(),Mt={...Ie,lheading:Rt,table:Xe,paragraph:x(Pe).replace("hr",ae).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",Xe).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]").replace("html"," {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",oe).getRegex()},Ht={...Ie,html:x(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",Le).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:V,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:x(Pe).replace("hr",ae).replace("heading",` *#{1,6} *[^
]`).replace("lheading",Fe).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},Nt=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,Dt=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Je=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,qt=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Z=/[\p{P}\p{S}]/u,re=/[\s\p{P}\p{S}]/u,le=/[^\s\p{P}\p{S}]/u,Ot=x(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,re).getRegex(),Zt=/[\p{Pi}\p{Ps}"']/u,Ve=/(?!~)[\p{P}\p{S}]/u,Ut=/(?!~)[\s\p{P}\p{S}]/u,jt=/(?:[^\s\p{P}\p{S}]|~)/u,Wt=x(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",St?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),Ke=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,Qt=x(Ke,"u").replace(/punct/g,Z).getRegex(),Ft=x(Ke,"u").replace(/punct/g,Ve).getRegex(),Gt=/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,Xt=x(Gt,"u").replace(/openQuote/g,Zt).replace(/punct/g,Z).getRegex(),Ye="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",Jt=x(Ye,"gu").replace(/notPunctSpace/g,le).replace(/punctSpace/g,re).replace(/punct/g,Z).getRegex(),Vt=x(Ye,"gu").replace(/notPunctSpace/g,jt).replace(/punctSpace/g,Ut).replace(/punct/g,Ve).getRegex(),Kt="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)",Yt=x(Kt,"gu").replace(/notPunctSpace/g,le).replace(/punctSpace/g,re).replace(/punct/g,Z).getRegex(),en=x("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,le).replace(/punctSpace/g,re).replace(/punct/g,Z).getRegex(),tn="^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)",nn=x(tn,"gu").replace(/notPunctSpace/g,le).replace(/punctSpace/g,re).replace(/punct/g,Z).getRegex(),rn=x(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,Z).getRegex(),sn="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",an=x(sn,"gu").replace(/notPunctSpace/g,le).replace(/punctSpace/g,re).replace(/punct/g,Z).getRegex(),on=x(/\\(punct)/,"gu").replace(/punct/g,Z).getRegex(),ln=x(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,"gu").replace(/punct/g,Z).getRegex(),cn=x(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),pn=x(Le).replace("(?:-->|$)","-->").getRegex(),hn=x("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",pn).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),et=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,be=x(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets",et).getRegex(),un=x(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label",be).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]+|(?=\))/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),dn=x(/^!?\[(label)\]\[(ref)\]/).replace("label",be).replace("ref",Ee).getRegex(),fn=x(/^!?\[(ref)\](?:\[\])?/).replace("ref",Ee).getRegex(),tt=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,gn=x(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets",et).getRegex(),bn=x("reflink|nolink(?!\\()","g").replace("reflink",x(/^!?\[(label)\]\[(ref)\]/).replace("label",gn).replace("ref",tt).getRegex()).replace("nolink",x(/^!?\[(ref)\](?:\[\])?/).replace("ref",tt).getRegex()).getRegex(),nt=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,kn=/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,xn=x(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,kn).getRegex(),Be={_backpedal:V,anyPunctuation:on,anyPunctuationOutsideCode:ln,autolink:cn,blockSkip:Wt,br:Je,code:Dt,del:V,delLDelim:V,delRDelim:V,emStrongLDelim:Qt,emStrongRDelimAst:Jt,emStrongRDelimUnd:en,escape:Nt,link:un,nolink:fn,punctuation:Ot,reflink:dn,reflinkSearch:bn,tag:hn,text:qt,url:V},mn={...Be,emStrongLDelim:Xt,emStrongRDelimAst:Yt,emStrongRDelimUnd:nn,link:x(/^!?\[(label)\]\((.*?)\)/).replace("label",be).getRegex(),reflink:x(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",be).getRegex()},Me={...Be,emStrongRDelimAst:Vt,emStrongLDelim:Ft,delLDelim:rn,delRDelim:an,url:x(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol",xn).replace("protocol",nt).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:x(/^(?:[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocol",nt).replace(/emailProtocol/g,/(?:mailto|xmpp):/).getRegex()},wn={...Me,br:x(Je).replace("{2,}","*").getRegex(),text:x(Me.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},ke={normal:Ie,gfm:Mt,pedantic:Ht},ce={normal:Be,gfm:Me,breaks:wn,pedantic:mn},yn={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},rt=t=>yn[t];function B(t,e){if(e){if(P.escapeTest.test(t))return t.replace(P.escapeReplace,rt)}else if(P.escapeTestNoEncode.test(t))return t.replace(P.escapeReplaceNoEncode,rt);return t}function $n(t){return P.numericCharacterReference.test(t)?t.replace(P.numericCharacterReferenceOrAmpersand,(e,n,s)=>{if(n===void 0&&s===void 0)return"&amp;";let r=n===void 0?Number.parseInt(s,16):Number.parseInt(n,10);return r===0||r>1114111||r>=55296&&r<=57343?"�":r===38?"&amp;":String.fromCodePoint(r)}):t}function st(t){try{t=encodeURI(t).replace(P.percentDecode,"%")}catch{return null}return t}function it(t,e){var i;let n=t.replace(P.findPipe,(a,p,o)=>{let u=!1,l=p;for(;--l>=0&&o[l]==="\\";)u=!u;return u?"|":" |"}),s=n.split(P.splitPipe),r=0;if(s[0].trim()||s.shift(),s.length>0&&!((i=s.at(-1))!=null&&i.trim())&&s.pop(),e)if(s.length>e)s.splice(e);else for(;s.length<e;)s.push("");for(;r<s.length;r++)s[r]=s[r].trim().replace(P.slashPipe,"|");return s}function G(t,e,n){let s=t.length;if(s===0)return"";let r=0;for(;r<s&&t.charAt(s-r-1)===e;)r++;return t.slice(0,s-r)}function at(t){let e=t.split(`
`),n=e.length-1;for(;n>=0&&P.blankLine.test(e[n]);)n--;return e.length-n<=2?t:e.slice(0,n+1).join(`
`)}function xe(t){return t.trim().toLowerCase().toUpperCase().toLowerCase()}function ot(t,e){if(t.indexOf(e[0])===-1&&t.indexOf(e[1])===-1)return-1;let n=0;for(let s=0;s<t.length;s++)if(t[s]==="\\")s++;else if(t[s]===e[0])n++;else if(t[s]===e[1]&&(n--,n<0))return s;return n>0?-2:-1}function He(t,e=0){let n=e,s="";for(let r of t)if(r==="	"){let i=4-n%4;s+=" ".repeat(i),n+=i}else s+=r,n++;return s}function lt(t,e,n,s,r){let i=e.href,a=e.title||null,p=t[1].replace(r.other.outputLinkReplace,"$1"),o=t[0].charAt(0)==="!",u=s.state.inLink,l=s.state.linkEmitted,g=s.state.inRawBlock;s.state.inLink=!0,s.state.linkEmitted=!1;let h=s.inlineTokens(p),f=s.state.linkEmitted;if(s.state.linkEmitted=l,s.state.inLink=u,!o){if(f){s.state.inRawBlock=g;return}s.state.linkEmitted=!0}return{type:o?"image":"link",raw:n,href:i,title:a,text:p,tokens:h}}function Sn(t,e,n){let s=t.match(n.other.indentCodeCompensation);if(s===null)return e;let r=s[1];return e.split(`
`).map(i=>{let a=i.match(n.other.beginningSpace);if(a===null)return i;let[p]=a;return i.slice(Math.min(p.length,r.length))}).join(`
`)}function ct(t,e,n,s){if(!e.includes("<"))return!1;for(let r=0;r<e.length;r++){if(e[r]==="\\"){r++;continue}if(e[r]==="`"){let p=s.inline.code.exec(e.slice(r));if(p){r+=p[0].length-1;continue}}if(e[r]!=="<")continue;let i=t.slice(n+r),a=s.inline.tag.exec(i)||s.inline.autolink.exec(i);if(a){if(a[0].length>e.length-r)return!0;r+=a[0].length-1}}return!1}var me=class{constructor(t){v(this,"options");v(this,"rules");v(this,"lexer");this.options=t||A}space(t){let e=this.rules.block.newline.exec(t);if(e&&e[0].length>0)return{type:"space",raw:e[0]}}code(t){let e=this.rules.block.code.exec(t);if(e){let n=this.options.pedantic?e[0]:at(e[0]),s=n.replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:n,codeBlockStyle:"indented",text:s}}}fences(t){let e=this.rules.block.fences.exec(t);if(e){let n=e[0],s=Sn(n,e[3]||"",this.rules);return{type:"code",raw:n,lang:e[2]?e[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):e[2],text:s}}}heading(t){let e=this.rules.block.heading.exec(t);if(e){let n=e[2].trim();if(this.rules.other.endingHash.test(n)){let s=G(n,"#");(this.options.pedantic||!s||this.rules.other.endingSpaceTabChar.test(s))&&(n=s.trim())}return{type:"heading",raw:G(e[0],`
`),depth:e[1].length,text:n,tokens:this.lexer.inline(n)}}}hr(t){let e=this.rules.block.hr.exec(t);if(e)return{type:"hr",raw:G(e[0],`
`)}}blockquote(t){let e=this.rules.block.blockquote.exec(t);if(e){let n=G(e[0],`
`).split(`
`),s="",r="",i=[];for(;n.length>0;){let a=!1,p=[],o;for(o=0;o<n.length;o++)if(this.rules.other.blockquoteStart.test(n[o]))p.push(n[o]),a=!0;else if(!a)p.push(n[o]);else break;n=n.slice(o);let u=p.join(`
`),l=u.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");s=s?`${s}
${u}`:u,r=r?`${r}
${l}`:l;let g=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(l,i,!0),this.lexer.state.top=g,n.length===0)break;let h=i.at(-1);if((h==null?void 0:h.type)==="code"||(h==null?void 0:h.type)==="heading"||(h==null?void 0:h.type)==="hr"||(h==null?void 0:h.type)==="html")break;if((h==null?void 0:h.type)==="blockquote"){let f=h,k=n.join(`
`),y=f.raw+`
`+k.replace(this.rules.other.blockquoteSetextReplace2,""),$=this.blockquote(y);i[i.length-1]=$;let H=y.substring($.raw.length).replace(/^\n/,""),T=H?H.split(`
`).length:0,U=T?n.slice(0,-T):n;U.length>0&&(s=`${s}
${U.join(`
`)}`),r=r.substring(0,r.length-f.text.length)+$.text;break}else if((h==null?void 0:h.type)==="list"){let f=h,k=f.raw+`
`+n.join(`
`),y=this.list(k);i[i.length-1]=y,s=s.substring(0,s.length-h.raw.length)+y.raw,r=r.substring(0,r.length-f.raw.length)+y.raw,n=k.substring(i.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:s,tokens:i,text:r}}}list(t){let e=this.rules.block.list.exec(t);if(e){let n=t,s=()=>n.length-t.length,r=e[1].trim(),i=r.length>1,a={type:"list",raw:"",ordered:i,start:i?+r.slice(0,-1):"",loose:!1,items:[]};r=i?`\\d{1,9}\\${r.slice(-1)}`:`\\${r}`,this.options.pedantic&&(r=i?r:"[*+-]");let p=this.rules.other.listItemRegex(r),o=!1;for(;t;){let l=!1,g="";if(!(e=p.exec(t))||this.rules.block.hr.test(t))break;let h=s();t=t.substring(e[0].length);let f=e[2].split(`
`,1)[0],k=e[1].length,y=this.options.pedantic?He(f,k):f.replace(this.rules.other.leadingSpaceTab,he=>He(he,k)),$=t.split(`
`,1)[0],H=!y.trim(),T=0;if(this.options.pedantic?(T=2,g=y.trimStart()):H?T=k+1:(T=y.search(this.rules.other.nonSpaceChar),T=T>4?1:T,g=y.slice(T),T+=k),H&&this.rules.other.blankLine.test($)&&(t=t.substring($.length+1),l=!0),!l){let he=this.rules.other.nextBulletRegex(T),X=this.rules.other.hrRegex(T),ue=this.rules.other.fencesBeginRegex(T),Se=this.rules.other.headingBeginRegex(T),se=this.rules.other.htmlBeginRegex(T),te=this.rules.other.blockquoteBeginRegex(T);for(;t;){let ve=t.split(`
`,1)[0],q;if($=ve,this.options.pedantic?($=$.replace(this.rules.other.listReplaceNesting,"  "),q=$):q=$.replace(this.rules.other.leadingSpaceTab,C=>He(C)),ue.test($)||Se.test($)||se.test($)||te.test($)||he.test($)||X.test($))break;if(q.search(this.rules.other.nonSpaceChar)>=T||!$.trim())g+=`
`+q.slice(T);else{if(H||y.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||ue.test(y)||Se.test(y)||X.test(y))break;g+=`
`+$}H=!$.trim(),t=t.substring(ve.length+1),y=q.slice(T)}}let U=n.slice(h,s());a.loose||(o?a.loose=!0:this.rules.other.doubleBlankLine.test(U)&&(o=!0)),a.items.push({type:"list_item",raw:U,task:!!this.options.gfm&&this.rules.other.listIsTask.test(g),loose:!1,text:g,tokens:[]})}let u=a.items.at(-1);if(u)u.raw=u.raw.trimEnd(),u.text=u.text.trimEnd();else return;a.raw=n.slice(0,s()).trimEnd();for(let l of a.items)if(this.lexer.state.top=!1,l.tokens=this.lexer.blockTokens(l.text,[]),!a.loose){let g=l.tokens.filter(f=>f.type==="space"),h=g.length>0&&g.some(f=>this.rules.other.anyLine.test(f.raw));a.loose=h}for(let l of a.items){let g=l.tokens[0];if(l.task&&((g==null?void 0:g.type)==="text"||(g==null?void 0:g.type)==="paragraph")){l.text=l.text.replace(this.rules.other.listReplaceTask,""),g.raw=g.raw.replace(this.rules.other.listReplaceTask,""),g.text=g.text.replace(this.rules.other.listReplaceTask,"");for(let f=this.lexer.inlineQueue.length-1;f>=0;f--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[f].src)){this.lexer.inlineQueue[f].src=this.lexer.inlineQueue[f].src.replace(this.rules.other.listReplaceTask,"");break}let h=this.rules.other.listTaskCheckbox.exec(l.raw);if(h){let f={type:"checkbox",raw:h[0]+" ",checked:h[0]!=="[ ]"};l.checked=f.checked,a.loose?l.tokens[0]&&["paragraph","text"].includes(l.tokens[0].type)&&"tokens"in l.tokens[0]&&l.tokens[0].tokens?(l.tokens[0].raw=f.raw+l.tokens[0].raw,l.tokens[0].text=f.raw+l.tokens[0].text,l.tokens[0].tokens.unshift(f)):l.tokens.unshift({type:"paragraph",raw:f.raw,text:f.raw,tokens:[f]}):l.tokens.unshift(f)}}else l.task&&(l.task=!1)}if(a.loose)for(let l of a.items){l.loose=!0;for(let g of l.tokens)g.type==="text"&&(g.type="paragraph")}return a}}html(t){let e=this.rules.block.html.exec(t);if(e){let n=at(e[0]);return{type:"html",block:!0,raw:n,pre:e[1]==="pre"||e[1]==="script"||e[1]==="style",text:n}}}def(t){let e=this.rules.block.def.exec(t);if(e){if(!this.rules.other.startAngleBracket.test(e[2])&&ot(e[2],"()")!==-1)return;let n=xe(e[1]).replace(this.rules.other.multipleSpaceGlobal," "),s=e[2]?e[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",r=e[3]?e[3].substring(1,e[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):e[3];return{type:"def",tag:n,raw:G(e[0],`
`),href:s,title:r}}}table(t){var a;let e=this.rules.block.table.exec(t);if(!e||!this.rules.other.tableDelimiter.test(e[2]))return;let n=it(e[1]),s=e[2].replace(this.rules.other.tableAlignChars,"").split("|"),r=(a=e[3])!=null&&a.trim()?e[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],i={type:"table",raw:G(e[0],`
`),header:[],align:[],rows:[]};if(n.length===s.length){for(let p of s)this.rules.other.tableAlignRight.test(p)?i.align.push("right"):this.rules.other.tableAlignCenter.test(p)?i.align.push("center"):this.rules.other.tableAlignLeft.test(p)?i.align.push("left"):i.align.push(null);for(let p=0;p<n.length;p++)i.header.push({text:n[p],tokens:this.lexer.inline(n[p]),header:!0,align:i.align[p]});for(let p of r)i.rows.push(it(p,i.header.length).map((o,u)=>({text:o,tokens:this.lexer.inline(o),header:!1,align:i.align[u]})));return i}}lheading(t){let e=this.rules.block.lheading.exec(t);if(e){let n=e[1].trim();return{type:"heading",raw:G(e[0],`
`),depth:e[2].charAt(0)==="="?1:2,text:n,tokens:this.lexer.inline(n)}}}paragraph(t){let e=this.rules.block.paragraph.exec(t);if(e){let n=e[1].charAt(e[1].length-1)===`
`?e[1].slice(0,-1):e[1];return{type:"paragraph",raw:e[0],text:n,tokens:this.lexer.inline(n)}}}text(t){let e=this.rules.block.text.exec(t);if(e)return{type:"text",raw:e[0],text:e[0],tokens:this.lexer.inline(e[0])}}escape(t){let e=this.rules.inline.escape.exec(t);if(e)return{type:"escape",raw:e[0],text:e[1]}}tag(t){let e=this.rules.inline.tag.exec(t);if(e)return!this.lexer.state.inLink&&this.rules.other.startATag.test(e[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(e[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(e[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(e[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:e[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:e[0]}}link(t){if(this.lexer.state.linkParenPossible===!1)return;let e=this.rules.inline.link.exec(t);if(e){let n=e[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&ct(t,e[1],n,this.rules))return;let s=e[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(s)){if(!this.rules.other.endAngleBracket.test(s))return;let a=G(s.slice(0,-1),"\\");if((s.length-a.length)%2===0)return}else{let a=ot(e[2],"()");if(a===-2)return;if(a>-1){let p=(e[0].indexOf("!")===0?5:4)+e[1].length+a;e[2]=e[2].substring(0,a),e[0]=e[0].substring(0,p).trim(),e[3]=""}}let r=e[2],i="";if(this.options.pedantic){let a=this.rules.other.pedanticHrefTitle.exec(r);a&&(r=a[1],i=a[3])}else i=e[3]?e[3].slice(1,-1):"";return r=r.trim(),this.rules.other.startAngleBracket.test(r)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(s)?r=r.slice(1):r=r.slice(1,-1)),lt(e,{href:r&&r.replace(this.rules.inline.anyPunctuation,"$1"),title:i&&i.replace(this.rules.inline.anyPunctuation,"$1")},e[0],this.lexer,this.rules)}}reflink(t,e){let n;if((n=this.rules.inline.reflink.exec(t))||(n=this.rules.inline.nolink.exec(t))){let s=n[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&ct(t,n[1],s,this.rules))return;let r=(n[2]||n[1]).replace(this.rules.other.multipleSpaceGlobal," "),i=e[xe(r)];if(!i){let a=n[0].charAt(0);return{type:"text",raw:a,text:a}}return lt(n,i,n[0],this.lexer,this.rules)}}emStrong(t,e,n=""){let s=this.rules.inline.emStrongLDelim.exec(t);if(!(!s||!s[1]&&!s[2]&&!s[3]&&!s[4]||s[4]&&n.match(this.rules.other.unicodeAlphaNumeric))&&(!(s[1]||s[3])||!n||this.rules.inline.punctuation.exec(n))){let r=[...s[0]].length-1,i,a,p=r,o=0,u=s[0][0],l=n===u,g=u==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(g.lastIndex=0,e=e.slice(-1*t.length+r);(s=g.exec(e))!==null;){if(i=s[1]||s[2]||s[3]||s[4]||s[5]||s[6],!i)continue;if(a=[...i].length,s[3]||s[4]){p+=a;continue}else if(s[5]||s[6]){if(r%3&&!((r+a)%3)){o+=a;continue}if(l)break}if(p-=a,p>0)continue;a=Math.min(a,a+p+o);let h=[...s[0]][0].length,f=t.slice(0,r+s.index+h+a);if(Math.min(r,a)%2){let y=f.slice(1,-1);return{type:"em",raw:f,text:y,tokens:this.lexer.inlineTokens(y)}}let k=f.slice(2,-2);return{type:"strong",raw:f,text:k,tokens:this.lexer.inlineTokens(k)}}}}codespan(t){let e=this.rules.inline.code.exec(t);if(e){let n=e[2].replace(this.rules.other.newLineCharGlobal," "),s=this.rules.other.nonSpaceChar.test(n),r=this.rules.other.startingSpaceChar.test(n)&&this.rules.other.endingSpaceChar.test(n);return s&&r&&(n=n.substring(1,n.length-1)),{type:"codespan",raw:e[0],text:n}}}br(t){let e=this.rules.inline.br.exec(t);if(e)return{type:"br",raw:e[0]}}del(t,e,n=""){let s=this.rules.inline.delLDelim.exec(t);if(s&&(!s[1]||!n||this.rules.inline.punctuation.exec(n))){let r=[...s[0]].length-1,i,a,p=r,o=this.rules.inline.delRDelim;for(o.lastIndex=0,e=e.slice(-1*t.length+r);(s=o.exec(e))!==null;){if(i=s[1]||s[2]||s[3]||s[4]||s[5]||s[6],!i||(a=[...i].length,a!==r))continue;if(s[3]||s[4]){p+=a;continue}if(p-=a,p>0)continue;a=Math.min(a,a+p);let u=[...s[0]][0].length,l=t.slice(0,r+s.index+u+a),g=l.slice(r,-r);return{type:"del",raw:l,text:g,tokens:this.lexer.inlineTokens(g)}}}}autolink(t){let e=this.rules.inline.autolink.exec(t);if(e){let n,s;return e[2]==="@"?(n=e[1],s="mailto:"+n):(n=e[1],s=n),{type:"link",raw:e[0],text:n,href:s,autolink:!0,tokens:[{type:"text",raw:n,text:n}]}}}url(t){var n;let e;if(e=this.rules.inline.url.exec(t)){let s,r;if(e[2]==="@")s=e[0],r="mailto:"+s;else{let i;do i=e[0],e[0]=((n=this.rules.inline._backpedal.exec(e[0]))==null?void 0:n[0])??"";while(i!==e[0]);s=e[0],e[1]==="www."?r="http://"+e[0]:r=e[0]}return{type:"link",raw:e[0],text:s,href:r,autolink:!0,tokens:[{type:"text",raw:s,text:s}]}}}inlineText(t){let e=this.rules.inline.text.exec(t);if(e){let n=this.lexer.state.inRawBlock;return{type:"text",raw:e[0],text:n?e[0]:$n(e[0]),escaped:n}}}},N=(ee=class{constructor(e){wt(this,ye);v(this,"tokens");v(this,"options");v(this,"state");v(this,"inlineQueue");v(this,"tokenizer");this.tokens=[],this.tokens.links=Object.create(null),this.options=e||A,this.options.tokenizer=this.options.tokenizer||new me,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0};let n={other:P,block:ke.normal,inline:ce.normal};this.options.pedantic?(n.block=ke.pedantic,n.inline=ce.pedantic):this.options.gfm&&(n.block=ke.gfm,this.options.breaks?n.inline=ce.breaks:n.inline=ce.gfm),this.tokenizer.rules=n}static get rules(){return{block:ke,inline:ce}}static lex(e,n){return new ee(n).lex(e)}static lexInline(e,n){return new ee(n).inlineTokens(e)}lex(e){e=e.replace(P.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let n=0;n<this.inlineQueue.length;n++){let s=this.inlineQueue[n];this.inlineTokens(s.src,s.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,n=[],s=!1){var i,a,p;this.tokenizer.lexer=this,this.options.pedantic&&(e=e.replace(P.tabCharGlobal,"    ").replace(P.spaceLine,""));let r=1/0;for(;e;){if(e.length<r)r=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}let o;if((a=(i=this.options.extensions)==null?void 0:i.block)!=null&&a.some(l=>(o=l.call({lexer:this},e,n))?(e=e.substring(o.raw.length),n.push(o),!0):!1))continue;if(o=this.tokenizer.space(e)){e=e.substring(o.raw.length);let l=n.at(-1);o.raw.length===1&&l!==void 0?l.raw+=`
`:n.push(o);continue}if(o=this.tokenizer.code(e)){e=e.substring(o.raw.length);let l=n.at(-1);(l==null?void 0:l.type)==="paragraph"||(l==null?void 0:l.type)==="text"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.text,this.inlineQueue.at(-1).src=l.text):n.push(o);continue}if(o=this.tokenizer.fences(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.heading(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.hr(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.blockquote(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.list(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.html(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.def(e)){e=e.substring(o.raw.length);let l=n.at(-1);(l==null?void 0:l.type)==="paragraph"||(l==null?void 0:l.type)==="text"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.raw,this.inlineQueue.at(-1).src=l.text):this.tokens.links[o.tag]||(this.tokens.links[o.tag]={href:o.href,title:o.title},n.push(o));continue}if(o=this.tokenizer.table(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.lheading(e)){e=e.substring(o.raw.length),n.push(o);continue}let u=e;if((p=this.options.extensions)!=null&&p.startBlock){let l=1/0,g=e.slice(1),h;this.options.extensions.startBlock.forEach(f=>{h=f.call({lexer:this},g),typeof h=="number"&&h>=0&&(l=Math.min(l,h))}),l<1/0&&l>=0&&(u=e.substring(0,l+1))}if(this.state.top&&(o=this.tokenizer.paragraph(u))){let l=n.at(-1);s&&(l==null?void 0:l.type)==="paragraph"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=l.text):n.push(o),s=u.length!==e.length,e=e.substring(o.raw.length);continue}if(o=this.tokenizer.text(e)){e=e.substring(o.raw.length);let l=n.at(-1);(l==null?void 0:l.type)==="text"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=l.text):n.push(o);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,n}inline(e,n=[]){return this.inlineQueue.push({src:e,tokens:n}),n}linkInText(e){if(!e.includes("["))return!1;let n=this.tokenizer.rules.inline.link;for(let s of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(n.test(s[0])&&e.charAt(s.index-1)!=="!")return!0;for(let s of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let r=s[0],i=r.lastIndexOf("[");if(!(r.charAt(0)==="!"||!Object.hasOwn(this.tokens.links,xe(r.slice(i+1,-1))))&&!(i>1&&this.linkInText(r.slice(1,i-1))))return!0}return!1}inlineTokens(e,n=[]){this.tokenizer.lexer=this;let s=this.state.linkParenPossible;this.state.linkParenPossible=s&&e.includes(")");try{return yt(this,ye,$t).call(this,e,n)}finally{this.state.linkParenPossible=s}}infiniteLoopError(e){let n="Infinite loop on byte: "+e;if(this.options.silent)console.error(n);else throw new Error(n)}},ye=new WeakSet,$t=function(e,n){var p,o,u,l,g;let s=e;if(this.tokens.links&&e.includes("[")){let h=this.tokenizer.rules.inline.reflinkSearch,f=k=>{let y=k.lastIndexOf("[");if(!Object.hasOwn(this.tokens.links,xe(k.slice(y+1,-1))))return k;if(y>1&&k.charAt(0)!=="!"){let $=k.slice(1,y-1);if(this.linkInText($))return"["+$.replace(h,f)+"]["+"a".repeat(k.length-y-2)+"]"}return"["+"a".repeat(k.length-2)+"]"};s=s.replace(h,f)}s=s.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(h,f,k)=>k?"+".repeat(h.length):f?f+h.slice(f.length,-f.length).replace(/`/g,"+")+f:h),s=s.replace(this.tokenizer.rules.inline.blockSkip,(h,f,k)=>{let y=k?k.length:0;return h.slice(0,y)+"["+"a".repeat(h.length-y-2)+"]"}),s=((o=(p=this.options.hooks)==null?void 0:p.emStrongMask)==null?void 0:o.call({lexer:this},s))??s;let r=!1,i="",a=1/0;for(;e;){if(e.length<a)a=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}r||(i=""),r=!1;let h;if((l=(u=this.options.extensions)==null?void 0:u.inline)!=null&&l.some(k=>(h=k.call({lexer:this},e,n))?(e=e.substring(h.raw.length),n.push(h),!0):!1))continue;if(h=this.tokenizer.escape(e)){e=e.substring(h.raw.length),n.push(h);continue}if(h=this.tokenizer.tag(e)){e=e.substring(h.raw.length),n.push(h);continue}if(h=this.tokenizer.link(e)){e=e.substring(h.raw.length),n.push(h);continue}if(h=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(h.raw.length);let k=n.at(-1);h.type==="text"&&(k==null?void 0:k.type)==="text"?(k.raw+=h.raw,k.text+=h.text):n.push(h);continue}if(h=this.tokenizer.emStrong(e,s,i)){e=e.substring(h.raw.length),n.push(h);continue}if(h=this.tokenizer.codespan(e)){e=e.substring(h.raw.length),n.push(h);continue}if(h=this.tokenizer.br(e)){e=e.substring(h.raw.length),n.push(h);continue}if(h=this.tokenizer.del(e,s,i)){e=e.substring(h.raw.length),n.push(h);continue}if(h=this.tokenizer.autolink(e)){e=e.substring(h.raw.length),n.push(h);continue}if(!this.state.inLink&&(h=this.tokenizer.url(e))){e=e.substring(h.raw.length),n.push(h);continue}let f=e;if((g=this.options.extensions)!=null&&g.startInline){let k=1/0,y=e.slice(1),$;this.options.extensions.startInline.forEach(H=>{$=H.call({lexer:this},y),typeof $=="number"&&$>=0&&(k=Math.min(k,$))}),k<1/0&&k>=0&&(f=e.substring(0,k+1))}if(h=this.tokenizer.inlineText(f)){e=e.substring(h.raw.length),h.raw.slice(-1)!=="_"&&(i=h.raw.slice(-1)),r=!0;let k=n.at(-1);(k==null?void 0:k.type)==="text"?(k.raw+=h.raw,k.text+=h.text):n.push(h);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return n},ee),we=class{constructor(t){v(this,"options");v(this,"parser");this.options=t||A}space(t){return""}code({text:t,lang:e,escaped:n}){var i;let s=(i=(e||"").match(P.notSpaceStart))==null?void 0:i[0],r=t?t.replace(P.endingNewline,"")+`
`:"";return s?'<pre><code class="language-'+B(s)+'">'+(n?r:B(r,!0))+`</code></pre>
`:"<pre><code>"+(n?r:B(r,!0))+`</code></pre>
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
`}strong({tokens:t}){return`<strong>${this.parser.parseInline(t)}</strong>`}em({tokens:t}){return`<em>${this.parser.parseInline(t)}</em>`}codespan({text:t}){return`<code>${B(t,!0)}</code>`}br(t){return"<br>"}del({tokens:t}){return`<del>${this.parser.parseInline(t)}</del>`}link({href:t,title:e,text:n,tokens:s,autolink:r}){let i=r?B(n,!0):this.parser.parseInline(s),a=st(t);if(a===null)return i;t=B(a,r);let p='<a href="'+t+'"';return e&&(p+=' title="'+B(e)+'"'),p+=">"+i+"</a>",p}image({href:t,title:e,text:n,tokens:s}){s&&(n=this.parser.parseInline(s,this.parser.textRenderer));let r=st(t);if(r===null)return B(n);t=r;let i=`<img src="${B(t)}" alt="${B(n)}"`;return e&&(i+=` title="${B(e)}"`),i+=">",i}text(t){return"tokens"in t&&t.tokens?this.parser.parseInline(t.tokens):"escaped"in t&&t.escaped?t.text:B(t.text)}},Ne=class{strong({text:t}){return t}em({text:t}){return t}codespan({text:t}){return t}del({text:t}){return t}html({text:t}){return t}text({text:t}){return t}link({text:t}){return""+t}image({text:t}){return""+t}br(){return""}checkbox({raw:t}){return t}},D=class We{constructor(e){v(this,"options");v(this,"renderer");v(this,"textRenderer");this.options=e||A,this.options.renderer=this.options.renderer||new we,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Ne}static parse(e,n){return new We(n).parse(e)}static parseInline(e,n){return new We(n).parseInline(e)}parse(e){var s,r;this.renderer.parser=this;let n="";for(let i=0;i<e.length;i++){let a=e[i];if((r=(s=this.options.extensions)==null?void 0:s.renderers)!=null&&r[a.type]){let o=a,u=this.options.extensions.renderers[o.type].call({parser:this},o);if(u!==!1||!["space","hr","heading","code","table","blockquote","list","checkbox","html","def","paragraph","text"].includes(o.type)){n+=u||"";continue}}let p=a;switch(p.type){case"space":{n+=this.renderer.space(p);break}case"hr":{n+=this.renderer.hr(p);break}case"heading":{n+=this.renderer.heading(p);break}case"code":{n+=this.renderer.code(p);break}case"table":{n+=this.renderer.table(p);break}case"blockquote":{n+=this.renderer.blockquote(p);break}case"list":{n+=this.renderer.list(p);break}case"checkbox":{n+=this.renderer.checkbox(p);break}case"html":{n+=this.renderer.html(p);break}case"def":{n+=this.renderer.def(p);break}case"paragraph":{n+=this.renderer.paragraph(p);break}case"text":{n+=this.renderer.text(p);break}default:{let o='Token with "'+p.type+'" type was not found.';if(this.options.silent)return console.error(o),"";throw new Error(o)}}}return n}parseInline(e,n=this.renderer){var r,i;this.renderer.parser=this;let s="";for(let a=0;a<e.length;a++){let p=e[a];if((i=(r=this.options.extensions)==null?void 0:r.renderers)!=null&&i[p.type]){let u=this.options.extensions.renderers[p.type].call({parser:this},p);if(u!==!1||!["escape","html","link","image","checkbox","strong","em","codespan","br","del","text"].includes(p.type)){s+=u||"";continue}}let o=p;switch(o.type){case"escape":{s+=n.text(o);break}case"html":{s+=n.html(o);break}case"link":{s+=n.link(o);break}case"image":{s+=n.image(o);break}case"checkbox":{s+=n.checkbox(o);break}case"strong":{s+=n.strong(o);break}case"em":{s+=n.em(o);break}case"codespan":{s+=n.codespan(o);break}case"br":{s+=n.br(o);break}case"del":{s+=n.del(o);break}case"text":{s+=n.text(o);break}default:{let u='Token with "'+o.type+'" type was not found.';if(this.options.silent)return console.error(u),"";throw new Error(u)}}}return s}},pe=($e=class{constructor(t){v(this,"options");v(this,"block");this.options=t||A}preprocess(t){return t}postprocess(t){return t}processAllTokens(t){return t}emStrongMask(t){return t}provideLexer(t=this.block){return t?N.lex:N.lexInline}provideParser(t=this.block){return t?D.parse:D.parseInline}},v($e,"passThroughHooks",new Set(["preprocess","postprocess","processAllTokens","emStrongMask"])),v($e,"passThroughHooksRespectAsync",new Set(["preprocess","postprocess","processAllTokens"])),$e);function K(t,e){if(Array.isArray(e))for(let n=0;n<e.length;n++)t.push(e[n]);else t.push(e)}var vn=class{constructor(...t){v(this,"defaults",z());v(this,"options",this.setOptions);v(this,"parse",this.parseMarkdown(!0));v(this,"parseInline",this.parseMarkdown(!1));v(this,"Parser",D);v(this,"Renderer",we);v(this,"TextRenderer",Ne);v(this,"Lexer",N);v(this,"Tokenizer",me);v(this,"Hooks",pe);this.use(...t)}walkTokens(t,e){var s,r;let n=[];for(let i of t)switch(K(n,e.call(this,i)),i.type){case"table":{let a=i;for(let p of a.header)K(n,this.walkTokens(p.tokens,e));for(let p of a.rows)for(let o of p)K(n,this.walkTokens(o.tokens,e));break}case"list":{let a=i;K(n,this.walkTokens(a.items,e));break}default:{let a=i;(r=(s=this.defaults.extensions)==null?void 0:s.childTokens)!=null&&r[a.type]?this.defaults.extensions.childTokens[a.type].forEach(p=>{let o=a[p].flat(1/0);K(n,this.walkTokens(o,e))}):a.tokens&&K(n,this.walkTokens(a.tokens,e))}}return n}use(...t){let e=this.defaults.extensions||{renderers:{},childTokens:{}};return t.forEach(n=>{let s={...n};if(s.async=this.defaults.async||s.async||!1,n.extensions&&(n.extensions.forEach(r=>{if(!r.name)throw new Error("extension name required");if("renderer"in r){let i=e.renderers[r.name];i?e.renderers[r.name]=function(...a){let p=r.renderer.apply(this,a);return p===!1&&(p=i.apply(this,a)),p}:e.renderers[r.name]=r.renderer}if("tokenizer"in r){if(!r.level||r.level!=="block"&&r.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let i=e[r.level];i?i.unshift(r.tokenizer):e[r.level]=[r.tokenizer],r.start&&(r.level==="block"?e.startBlock?e.startBlock.push(r.start):e.startBlock=[r.start]:r.level==="inline"&&(e.startInline?e.startInline.push(r.start):e.startInline=[r.start]))}"childTokens"in r&&r.childTokens&&(e.childTokens[r.name]=r.childTokens)}),s.extensions=e),n.renderer){let r=this.defaults.renderer||new we(this.defaults);for(let i in n.renderer){if(!(i in r))throw new Error(`renderer '${i}' does not exist`);if(["options","parser"].includes(i))continue;let a=i,p=n.renderer[a],o=r[a];r[a]=(...u)=>{let l=p.apply(r,u);return l===!1&&(l=o.apply(r,u)),l||""}}s.renderer=r}if(n.tokenizer){let r=this.defaults.tokenizer||new me(this.defaults);for(let i in n.tokenizer){if(!(i in r))throw new Error(`tokenizer '${i}' does not exist`);if(["options","rules","lexer"].includes(i))continue;let a=i,p=n.tokenizer[a],o=r[a];r[a]=(...u)=>{let l=p.apply(r,u);return l===!1&&(l=o.apply(r,u)),l}}s.tokenizer=r}if(n.hooks){let r=this.defaults.hooks||new pe;for(let i in n.hooks){if(!(i in r))throw new Error(`hook '${i}' does not exist`);if(["options","block"].includes(i))continue;let a=i,p=n.hooks[a],o=r[a];pe.passThroughHooks.has(i)?r[a]=u=>{if(this.defaults.async&&pe.passThroughHooksRespectAsync.has(i))return(async()=>{let g=await p.call(r,u);return o.call(r,g)})();let l=p.call(r,u);return o.call(r,l)}:r[a]=(...u)=>{if(this.defaults.async)return(async()=>{let g=await p.apply(r,u);return g===!1&&(g=await o.apply(r,u)),g})();let l=p.apply(r,u);return l===!1&&(l=o.apply(r,u)),l}}s.hooks=r}if(n.walkTokens){let r=this.defaults.walkTokens,i=n.walkTokens;s.walkTokens=function(a){let p=[];return p.push(i.call(this,a)),r&&K(p,r.call(this,a)),p}}this.defaults={...this.defaults,...s}}),this}setOptions(t){return this.defaults={...this.defaults,...t},this}lexer(t,e){return N.lex(t,e??this.defaults)}parser(t,e){return D.parse(t,e??this.defaults)}parseMarkdown(t){return(e,n)=>{let s={...n},r={...this.defaults,...s},i=this.onError(!!r.silent,!!r.async);if(this.defaults.async===!0&&s.async===!1)return i(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof e>"u"||e===null)return i(new Error("marked(): input parameter is undefined or null"));if(typeof e!="string")return i(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(e)+", string expected"));if(r.hooks&&(r.hooks.options=r,r.hooks.block=t),r.async)return(async()=>{let a=r.hooks?await r.hooks.preprocess(e):e,p=await(r.hooks?await r.hooks.provideLexer(t):t?N.lex:N.lexInline)(a,r),o=r.hooks?await r.hooks.processAllTokens(p):p;r.walkTokens&&await Promise.all(this.walkTokens(o,r.walkTokens));let u=await(r.hooks?await r.hooks.provideParser(t):t?D.parse:D.parseInline)(o,r);return r.hooks?await r.hooks.postprocess(u):u})().catch(i);try{r.hooks&&(e=r.hooks.preprocess(e));let a=(r.hooks?r.hooks.provideLexer(t):t?N.lex:N.lexInline)(e,r);r.hooks&&(a=r.hooks.processAllTokens(a)),r.walkTokens&&this.walkTokens(a,r.walkTokens);let p=(r.hooks?r.hooks.provideParser(t):t?D.parse:D.parseInline)(a,r);return r.hooks&&(p=r.hooks.postprocess(p)),p}catch(a){return i(a)}}}onError(t,e){return n=>{if(n.message+=`
Please report this to https://github.com/markedjs/marked.`,t){let s="<p>An error occurred:</p><pre>"+B(n.message+"",!0)+"</pre>";return e?Promise.resolve(s):s}if(e)return Promise.reject(n);throw n}}},Y=new vn;function S(t,e){return Y.parse(t,e)}S.options=S.setOptions=function(t){return Y.setOptions(t),S.defaults=Y.defaults,I(S.defaults),S},S.getDefaults=z,S.defaults=A;function An(...t){return Y.use(...t),S.defaults=Y.defaults,I(S.defaults),S}S.use=An,S.walkTokens=function(t,e){return Y.walkTokens(t,e)},S.parseInline=Y.parseInline,S.Parser=D,S.parser=D.parse,S.Renderer=we,S.TextRenderer=Ne,S.Lexer=N,S.lexer=N.lex,S.Tokenizer=me,S.Hooks=pe,S.parse=S,S.options,S.setOptions,S.walkTokens,S.parseInline,D.parse,N.lex,(function(){var kt;const t=document.currentScript||document.querySelector("script[data-tenant-key], script[data-tenant]"),e=window,n=(t==null?void 0:t.getAttribute("data-tenant-key"))||(t==null?void 0:t.getAttribute("data-tenant"))||e.__WEB_AGENT_TENANT_KEY__||"";if(!n){console.error("[WebAgent] Missing data-tenant-key or data-tenant attribute on widget script tag.");return}let s="http://localhost:3001";try{const c=t==null?void 0:t.src;if(c){const d=new URL(c);s=d.port==="5173"?`${d.protocol}//${d.hostname}:3001`:d.origin}else window.location.hostname!=="localhost"&&!window.location.hostname.endsWith(".localhost")&&(s=window.location.origin)}catch{}const r=(t==null?void 0:t.getAttribute("data-api-url"))||e.__WEB_AGENT_API_URL__||s,i=(t==null?void 0:t.getAttribute("data-user-id"))||null,a=(t==null?void 0:t.getAttribute("data-primary-color"))||null,p=(t==null?void 0:t.getAttribute("data-position"))||null,o=(t==null?void 0:t.getAttribute("data-bot-title"))||null,u=(t==null?void 0:t.getAttribute("data-greeting"))||null,l=(t==null?void 0:t.getAttribute("data-placeholder"))||null,g=(t==null?void 0:t.getAttribute("data-display"))||null,h=(t==null?void 0:t.getAttribute("data-target"))||null,f=((kt=t==null?void 0:t.getAttribute("data-prompts"))==null?void 0:kt.split(",").map(c=>c.trim()).filter(Boolean))||null;function k(c){const d="0123456789abcdefghijklmnopqrstuvwxyz",b=(c||"web").toLowerCase().replace(/^pk_(live|test)_/,"").replace(/[^a-z0-9-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,20)||"web",m=Math.floor(Date.now()/1e3),w=new Uint8Array(8);if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function")crypto.getRandomValues(w);else if(typeof crypto<"u"&&typeof crypto.randomUUID=="function")return`sess_${b}_${m}_${crypto.randomUUID().replace(/-/g,"").slice(0,8)}`;let _="";for(let R=0;R<w.length;R++)_+=d[w[R]%36];return`sess_${b}_${m}_${_}`}const y=10080*60*1e3;let $="";function H(c){try{return localStorage.getItem(c)}catch{return null}}function T(c,d){try{localStorage.setItem(c,d)}catch{}}function U(c){try{localStorage.removeItem(c)}catch{}}function he(c){try{return sessionStorage.getItem(c)}catch{return null}}function X(c,d){try{sessionStorage.setItem(c,d)}catch{}}function ue(){const c=`web_agent_session_${n}`,d=H(c);if(d){try{const m=JSON.parse(d);if(m!=null&&m.id&&typeof m.savedAt=="number"&&Date.now()-m.savedAt<y)return m.id}catch{}U(c)}const b=$||k(n);return $=b,T(c,JSON.stringify({id:b,savedAt:Date.now()})),b}function Se(){const c=`web_agent_history_${n}`;try{const d=H(c);if(!d)return[];const b=JSON.parse(d);return b&&typeof b.savedAt=="number"&&Array.isArray(b.items)?Date.now()-b.savedAt<y?b.items:(U(c),[]):Array.isArray(b)?b:[]}catch{return[]}}function se(c){T(`web_agent_history_${n}`,JSON.stringify({savedAt:Date.now(),items:c.slice(-40)}))}let te=ue();if(document.getElementById("web-agent-root"))return;const ve=(h?document.querySelector(h):null)||document.body,q=document.createElement("div");q.id="web-agent-root",(g==="inline"||h)&&(q.style.width="100%",q.style.height="100%"),ve.appendChild(q);const C=q.attachShadow({mode:"open"}),Ae=document.createElement("style");Ae.textContent=`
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

    .chat-window {
      position: fixed;
      bottom: 96px;
      right: 24px;
      width: 380px;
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
  `,C.appendChild(Ae);const pt=document.createElement("div");pt.innerHTML=`
    <button class="chat-launcher" id="launcher-btn" aria-label="Open chat assistant">
      <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>
    </button>

    <div class="chat-window" id="chat-win">
      <div class="chat-header">
        <div class="chat-header-info">
          <h3 id="tenant-name">AI Assistant</h3>
          <span id="agent-status">Online • Ready to assist</span>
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
        <span id="powered-by-slot">Powered by <strong>WebAgent</strong></span>
      </div>
    </div>
  `,C.appendChild(pt);const Q=C.getElementById("launcher-btn"),E=C.getElementById("chat-win"),F=C.getElementById("messages-list"),ht=C.getElementById("chat-form"),M=C.getElementById("user-input"),Te=C.getElementById("send-btn"),ut=C.getElementById("tenant-name"),De=C.getElementById("welcome-msg"),dt=C.getElementById("new-chat-btn"),Tn=C.getElementById("close-chat-btn"),_e=C.getElementById("human-handoff-btn"),_n=C.getElementById("widget-footer"),Re=C.getElementById("tos-footer-slot"),Rn=C.getElementById("powered-by-slot");let O=C.getElementById("starter-prompts-container"),L=[],ze=f||[];function qe(c){if(O){if(O.innerHTML="",!c||c.length===0||L.length>0){O.style.display="none";return}O.style.display="flex";for(const d of c){const b=document.createElement("button");b.type="button",b.className="starter-prompt-btn",b.textContent=d,b.addEventListener("click",()=>{M.value=d,O.style.display="none",ht.dispatchEvent(new Event("submit",{cancelable:!0}))}),O.appendChild(b)}}}(g==="inline"||h)&&(E.classList.add("inline-mode"),Q.style.display="none");const ft=new S.Renderer;ft.link=c=>{const d=c.href||"#",b=c.text||"",m=c.title?` title="${c.title}"`:"";return`<a href="${d.startsWith("http://")||d.startsWith("https://")||d.startsWith("mailto:")||d.startsWith("tel:")?d:"#"}" target="_blank" rel="noopener noreferrer"${m}>${b}</a>`},S.use({renderer:ft,breaks:!0,gfm:!0});function de(c){if(!c)return"";try{return S.parse(c)}catch{return c}}function gt(c,d,b){if(c.querySelector(".feedback-row"))return;const m=document.createElement("div");m.className="feedback-row";const w=(j,ge)=>{const W=document.createElement("button");return W.type="button",W.className="feedback-btn",W.textContent=ge,W.title=j==="up"?"Helpful response":"Needs improvement",W.addEventListener("click",()=>{_.classList.remove("active-up"),R.classList.remove("active-down"),W.classList.add(j==="up"?"active-up":"active-down"),fetch(`${r}/api/widget/feedback`,{method:"POST",headers:{"Content-Type":"application/json","X-Tenant-Key":n},body:JSON.stringify({sessionId:te,messageIndex:d,rating:j,messageSnippet:b.slice(0,200)})}).catch(()=>{})}),W},_=w("up","👍"),R=w("down","👎");m.appendChild(_),m.appendChild(R),c.appendChild(m)}function bt(c,d){if(!d||d.length===0||c.querySelector(".sources-row"))return;const b=document.createElement("div");b.className="sources-row";const m=document.createElement("span");m.textContent="Sources:",b.appendChild(m);for(const w of d.slice(0,3)){const _=w.sourceUrl&&(w.sourceUrl.startsWith("http://")||w.sourceUrl.startsWith("https://"))?w.sourceUrl:null;if(_){const R=document.createElement("a");R.className="source-chip",R.href=_,R.target="_blank",R.rel="noopener noreferrer",R.textContent=w.title,R.title=w.title,b.appendChild(R)}else{const R=document.createElement("span");R.className="source-chip",R.textContent=w.title,R.title=w.title,b.appendChild(R)}}c.appendChild(b)}function fe(c,d,b,m){const w=document.createElement("div");return w.className=`message ${c}`,c==="assistant"?(w.innerHTML=de(d),bt(w,m),typeof b=="number"&&gt(w,b,d)):w.textContent=d,F.appendChild(w),F.scrollTop=F.scrollHeight,w}const Oe=Se();Oe&&Oe.length>0?(L=Oe,F.innerHTML="",L.forEach((c,d)=>{fe(c.role,c.content,c.role==="assistant"?d:void 0,c.sources)}),O&&(O.style.display="none")):qe(ze),he(`web_agent_open_${n}`)==="true"&&!E.classList.contains("inline-mode")&&E.classList.add("open");function Ze(c){var d;c.primaryColor&&(Ae.textContent=((d=Ae.textContent)==null?void 0:d.replace(/--primary-color: [^;]+;/,`--primary-color: ${c.primaryColor};`))||"",Q.style.background=c.primaryColor,Te.style.background=c.primaryColor),c.displayMode==="inline"||g==="inline"?(E.classList.add("inline-mode"),Q.style.display="none"):c.displayMode==="floating"&&!h&&g!=="inline"&&(E.classList.remove("inline-mode"),Q.style.display="flex"),c.position==="bottom-left"&&!E.classList.contains("inline-mode")?(Q.style.left="24px",Q.style.right="auto",E.style.left="24px",E.style.right="auto"):c.position==="bottom-right"&&!E.classList.contains("inline-mode")&&(Q.style.right="24px",Q.style.left="auto",E.style.right="24px",E.style.left="auto"),c.botName&&(ut.textContent=c.botName),c.welcomeMessage&&(De.innerHTML=de(c.welcomeMessage)),c.placeholderText&&(M.placeholder=c.placeholderText),c.starterPrompts&&Array.isArray(c.starterPrompts)&&!f&&(ze=c.starterPrompts,qe(ze))}Ze({primaryColor:a||void 0,position:p||void 0,botName:o||void 0,welcomeMessage:u||void 0,placeholderText:l||void 0,displayMode:g||void 0,starterPrompts:f||void 0}),window.WebAgent={open:()=>{E.classList.add("open"),X(`web_agent_open_${n}`,"true"),M.focus()},close:()=>{E.classList.remove("open"),X(`web_agent_open_${n}`,"false")},toggle:()=>{E.classList.toggle("open");const c=E.classList.contains("open");X(`web_agent_open_${n}`,String(c)),c&&M.focus()},setTheme:c=>Ze(c),resetSession:()=>dt.click(),getSessionId:()=>te},Q.addEventListener("click",()=>{E.classList.toggle("open");const c=E.classList.contains("open");X(`web_agent_open_${n}`,String(c)),c&&M.focus()}),Tn.addEventListener("click",()=>{E.classList.remove("open"),X(`web_agent_open_${n}`,"false")}),dt.addEventListener("click",()=>{U(`web_agent_session_${n}`),U(`web_agent_history_${n}`),$="",te=ue(),L=[],F.innerHTML="";const c=document.createElement("div");c.className="message assistant",c.innerHTML=De.innerHTML||"Started a fresh conversation. How can I assist you?",F.appendChild(c);const d=document.createElement("div");d.className="starter-prompts",d.id="starter-prompts-container",F.appendChild(d),O=d,qe(ze),M.focus()}),_e.addEventListener("click",async()=>{_e.disabled=!0;try{const d=await(await fetch(`${r}/api/widget/handoff`,{method:"POST",headers:{"Content-Type":"application/json","X-Tenant-Key":n},body:JSON.stringify({sessionId:te,reason:"Visitor clicked Talk to Human button"})})).json().catch(()=>({})),b=d.handoffContact?`Our team has been notified for human follow-up. You can also reach us directly at: **${d.handoffContact}**.`:"Our human team has been notified and will review this conversation shortly. Feel free to leave your name, email, or phone number below.",m=L.length;L.push({role:"assistant",content:b}),se(L),fe("assistant",b,m)}catch{fe("assistant","Could not reach support handoff service right now. Please leave your contact details in chat.")}finally{_e.disabled=!1}}),fetch(`${r}/api/widget/config/${encodeURIComponent(n)}`).then(async c=>{if(!c.ok)throw new Error(`Widget config HTTP ${c.status}`);return c.json()}).then(c=>{if(!c||!c.name)return;o||(ut.textContent=c.name),c.enableHumanHandoff&&(_e.style.display="inline-flex");const d=!!c.hideBranding;d&&(Rn.style.display="none");const b=typeof c.tosText=="string"?c.tosText.trim():"",m=typeof c.tosUrl=="string"&&(c.tosUrl.startsWith("http://")||c.tosUrl.startsWith("https://"))?c.tosUrl.trim():"";if(Re.innerHTML="",m&&b){const _=document.createElement("a");_.href=m,_.target="_blank",_.rel="noopener noreferrer",_.textContent=b,Re.appendChild(_)}else if(m){const _=document.createElement("a");_.href=m,_.target="_blank",_.rel="noopener noreferrer",_.textContent="Terms & Privacy",Re.appendChild(_)}else b&&(Re.textContent=b);if(d&&!b&&!m&&(_n.style.display="none"),c.status==="suspended"){M.disabled=!0,Te.disabled=!0,M.placeholder="Assistant temporarily paused",De.textContent="This AI assistant is temporarily paused. Please contact our support team.";return}const w=c.theme||{};Ze({primaryColor:a||w.primaryColor,position:p||w.position,botName:o||w.botName||c.name,welcomeMessage:u||w.welcomeMessage||`Hello! Welcome to ${c.name}. How can I assist you today?`,placeholderText:l||w.placeholderText,displayMode:g||w.displayMode,starterPrompts:f||w.starterPrompts})}).catch(c=>{console.warn("[WebAgent] Could not load remote config:",(c==null?void 0:c.message)||c)}),ht.addEventListener("submit",async c=>{c.preventDefault();const d=M.value.trim();if(!d)return;O&&(O.style.display="none"),M.value="",M.disabled=!0,Te.disabled=!0,L.push({role:"user",content:d}),se(L),fe("user",d);const b=fe("assistant","Thinking...");try{const m=await fetch(`${r}/api/chat`,{method:"POST",headers:{"Content-Type":"application/json","X-Tenant-Key":n,"X-Session-ID":te,...i?{"X-User-ID":i}:{}},body:JSON.stringify({messages:L.map(J=>({role:J.role,content:J.content}))})});if(!m.ok){const J=await m.json().catch(()=>({}));throw new Error(J.error||`Server returned error status ${m.status}`)}if(!m.body)throw new Error("No streaming body returned");const w=`
__WEBAGENT_META__:`,_=m.body.getReader(),R=new TextDecoder;let j="";for(b.innerHTML='<span class="streaming-cursor"></span>';;){const{done:J,value:ie}=await _.read();if(J)break;const Cn=R.decode(ie,{stream:!0});j+=Cn;const Pn=j.split(w)[0];b.innerHTML=de(Pn)+'<span class="streaming-cursor"></span>',F.scrollTop=F.scrollHeight}const ge=j.indexOf(w);let W=j,Ue=[];if(ge!==-1){W=j.slice(0,ge);const J=j.slice(ge+w.length).trim();try{const ie=JSON.parse(J);Array.isArray(ie==null?void 0:ie.sources)&&(Ue=ie.sources)}catch{}}const xt=W.trim(),je=xt||"I apologize, but we are experiencing a temporary internal issue while processing this action. Please try again in a few moments or contact our customer support.";b.innerHTML=de(je);const zn=L.length;L.push({role:"assistant",content:je,sources:Ue}),se(L),xt&&(bt(b,Ue),gt(b,zn,je))}catch{L.pop(),se(L),b.classList.remove("error"),b.innerHTML=de("I apologize, but we are experiencing a temporary internal issue. Please try again in a moment or contact our customer support.")}finally{M.disabled=!1,Te.disabled=!1,M.focus()}})})()})();
