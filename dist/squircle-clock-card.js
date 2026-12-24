/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let o=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const n=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new o(s,t,i)},r=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:a,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:h,getOwnPropertySymbols:d,getPrototypeOf:u}=Object,m=globalThis,p=m.trustedTypes,g=p?p.emptyScript:"",_=m.reactiveElementPolyfillSupport,f=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?g:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!a(t,e),$={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:v};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let b=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:o}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const n=s?.call(this);o?.call(this,e),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(f("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(f("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(f("properties"))){const t=this.properties,e=[...h(t),...d(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),o=t.litNonce;void 0!==o&&s.setAttribute("nonce",o),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=s;const n=o.fromAttribute(e,t.type);this[s]=n??this._$Ej?.get(s)??n,this._$Em=null}}requestUpdate(t,e,i,s=!1,o){if(void 0!==t){const n=this.constructor;if(!1===s&&(o=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??v)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:o},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==o||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[f("elementProperties")]=new Map,b[f("finalized")]=new Map,_?.({ReactiveElement:b}),(m.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const x=globalThis,w=t=>t,k=x.trustedTypes,A=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,M="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,T="?"+S,E=`<${T}>`,C=document,F=()=>C.createComment(""),P=t=>null===t||"object"!=typeof t&&"function"!=typeof t,z=Array.isArray,D="[ \t\n\f\r]",R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,L=/-->/g,H=/>/g,N=RegExp(`>|${D}(?:([^\\s"'>=/]+)(${D}*=${D}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),O=/'/g,U=/"/g,B=/^(?:script|style|textarea|title)$/i,q=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),I=q(1),K=q(2),j=Symbol.for("lit-noChange"),G=Symbol.for("lit-nothing"),V=new WeakMap,W=C.createTreeWalker(C,129);function Z(t,e){if(!z(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(e):e}const J=(t,e)=>{const i=t.length-1,s=[];let o,n=2===e?"<svg>":3===e?"<math>":"",r=R;for(let e=0;e<i;e++){const i=t[e];let a,l,c=-1,h=0;for(;h<i.length&&(r.lastIndex=h,l=r.exec(i),null!==l);)h=r.lastIndex,r===R?"!--"===l[1]?r=L:void 0!==l[1]?r=H:void 0!==l[2]?(B.test(l[2])&&(o=RegExp("</"+l[2],"g")),r=N):void 0!==l[3]&&(r=N):r===N?">"===l[0]?(r=o??R,c=-1):void 0===l[1]?c=-2:(c=r.lastIndex-l[2].length,a=l[1],r=void 0===l[3]?N:'"'===l[3]?U:O):r===U||r===O?r=N:r===L||r===H?r=R:(r=N,o=void 0);const d=r===N&&t[e+1].startsWith("/>")?" ":"";n+=r===R?i+E:c>=0?(s.push(a),i.slice(0,c)+M+i.slice(c)+S+d):i+S+(-2===c?e:d)}return[Z(t,n+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class Q{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let o=0,n=0;const r=t.length-1,a=this.parts,[l,c]=J(t,e);if(this.el=Q.createElement(l,i),W.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=W.nextNode())&&a.length<r;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(M)){const e=c[n++],i=s.getAttribute(t).split(S),r=/([.?@])?(.*)/.exec(e);a.push({type:1,index:o,name:r[2],strings:i,ctor:"."===r[1]?it:"?"===r[1]?st:"@"===r[1]?ot:et}),s.removeAttribute(t)}else t.startsWith(S)&&(a.push({type:6,index:o}),s.removeAttribute(t));if(B.test(s.tagName)){const t=s.textContent.split(S),e=t.length-1;if(e>0){s.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],F()),W.nextNode(),a.push({type:2,index:++o});s.append(t[e],F())}}}else if(8===s.nodeType)if(s.data===T)a.push({type:2,index:o});else{let t=-1;for(;-1!==(t=s.data.indexOf(S,t+1));)a.push({type:7,index:o}),t+=S.length-1}o++}}static createElement(t,e){const i=C.createElement("template");return i.innerHTML=t,i}}function X(t,e,i=t,s){if(e===j)return e;let o=void 0!==s?i._$Co?.[s]:i._$Cl;const n=P(e)?void 0:e._$litDirective$;return o?.constructor!==n&&(o?._$AO?.(!1),void 0===n?o=void 0:(o=new n(t),o._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=o:i._$Cl=o),void 0!==o&&(e=X(t,o._$AS(t,e.values),o,s)),e}class Y{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??C).importNode(e,!0);W.currentNode=s;let o=W.nextNode(),n=0,r=0,a=i[0];for(;void 0!==a;){if(n===a.index){let e;2===a.type?e=new tt(o,o.nextSibling,this,t):1===a.type?e=new a.ctor(o,a.name,a.strings,this,t):6===a.type&&(e=new nt(o,this,t)),this._$AV.push(e),a=i[++r]}n!==a?.index&&(o=W.nextNode(),n++)}return W.currentNode=C,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class tt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=G,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=X(this,t,e),P(t)?t===G||null==t||""===t?(this._$AH!==G&&this._$AR(),this._$AH=G):t!==this._$AH&&t!==j&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>z(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==G&&P(this._$AH)?this._$AA.nextSibling.data=t:this.T(C.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Q.createElement(Z(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Y(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=V.get(t.strings);return void 0===e&&V.set(t.strings,e=new Q(t)),e}k(t){z(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const o of t)s===e.length?e.push(i=new tt(this.O(F()),this.O(F()),this,this.options)):i=e[s],i._$AI(o),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=w(t).nextSibling;w(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class et{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,o){this.type=1,this._$AH=G,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=G}_$AI(t,e=this,i,s){const o=this.strings;let n=!1;if(void 0===o)t=X(this,t,e,0),n=!P(t)||t!==this._$AH&&t!==j,n&&(this._$AH=t);else{const s=t;let r,a;for(t=o[0],r=0;r<o.length-1;r++)a=X(this,s[i+r],e,r),a===j&&(a=this._$AH[r]),n||=!P(a)||a!==this._$AH[r],a===G?t=G:t!==G&&(t+=(a??"")+o[r+1]),this._$AH[r]=a}n&&!s&&this.j(t)}j(t){t===G?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===G?void 0:t}}class st extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==G)}}class ot extends et{constructor(t,e,i,s,o){super(t,e,i,s,o),this.type=5}_$AI(t,e=this){if((t=X(this,t,e,0)??G)===j)return;const i=this._$AH,s=t===G&&i!==G||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==G&&(i===G||s);s&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){X(this,t)}}const rt=x.litHtmlPolyfillSupport;rt?.(Q,tt),(x.litHtmlVersions??=[]).push("3.3.2");const at=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class lt extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let o=s._$litPart$;if(void 0===o){const t=i?.renderBefore??null;s._$litPart$=o=new tt(e.insertBefore(F(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}}lt._$litElement$=!0,lt.finalized=!0,at.litElementHydrateSupport?.({LitElement:lt});const ct=at.litElementPolyfillSupport;ct?.({LitElement:lt}),(at.litElementVersions??=[]).push("4.2.2");const ht=n`
  :host([lite]) *,
  :host([lite]) *::before,
  :host([lite]) *::after {
    animation: none !important;
    transition: none !important;
    filter: none !important;
    -webkit-backdrop-filter: none !important;
    backdrop-filter: none !important;
    text-shadow: none !important;
    will-change: auto !important;
  }
  :host([lite]) .bg-layer::after {
    display: none;
  }
`;const dt=/^[a-z_]+\.[a-z0-9_]+$/;function ut(t,e=new Set){return"string"==typeof t?dt.test(t)&&e.add(t):Array.isArray(t)?t.forEach(t=>ut(t,e)):t&&"object"==typeof t&&Object.values(t).forEach(t=>ut(t,e)),e}const mt="http://www.w3.org/2000/svg",pt=36e5,gt=["#38bdf8","#fb923c","#a78bfa","#34d399","#f472b6","#facc15"];console.info("%c SQUIRCLE-CLOCK-CARD %c 0.4.0 ","color: white; background: #795548; font-weight: 700;","color: #795548; background: white; font-weight: 700;");const _t={day:{surface:"#213544",primaryGlow:"#2c6c82",secondaryGlow:"#2b5968"},dawn:{surface:"#2d2d42",primaryGlow:"#995838",secondaryGlow:"#3b4f78"},dusk:{surface:"#2b2940",primaryGlow:"#8f4b52",secondaryGlow:"#36446e"},night:{surface:"#17212e",primaryGlow:"#283d63",secondaryGlow:"#1f364d"},neutral:{surface:"#1f2e3b",primaryGlow:"#2c5670",secondaryGlow:"#264459"}},ft=[{name:"display_mode",label:"Anzeigemodus",selector:{select:{mode:"dropdown",options:[{value:"digital",label:"Digital (Hybrid)"},{value:"analog",label:"Analog (Klassisch)"}]}}},{name:"lite",label:"Lite-Modus (einfarbig, ohne Animationen – für schwache Wandtablets)",selector:{boolean:{}}},{name:"font_style",label:"Schriftart",selector:{select:{mode:"dropdown",options:[{value:"standard",label:"Standard (Apple)"},{value:"thin",label:"Modern & Dünn (iOS)"},{value:"retro",label:"Retro Bahnhof (DIN-Style)"}]}}},{name:"surface_style",label:"Oberfläche",selector:{select:{mode:"dropdown",options:[{value:"slick",label:"Slick Ambient (wie Klima & Energie)"},{value:"theme",label:"Home Assistant Theme"}]}}},{name:"time_format",label:"Zeitformat (Digital)",selector:{select:{mode:"dropdown",options:[{value:"24h",label:"24 Stunden"},{value:"12h",label:"12 Stunden (AM/PM)"}]}}},{name:"show_seconds",label:"Sekunden anzeigen",selector:{boolean:{}}},{name:"show_date",label:"Datum anzeigen",selector:{boolean:{}}},{name:"show_ticks",label:"Skala / Ticks am Rand anzeigen",selector:{boolean:{}}},{name:"smooth_seconds",label:"Fließender Sekundenzeiger (nur Analog, etwas mehr CPU)",selector:{boolean:{}}},{name:"timezone",label:"Zeitzone (optional, z. B. Europe/Vienna)",selector:{text:{}}},{name:"timezone_entity",label:"Zeitzonen-Entität (optional)",selector:{entity:{}}},{name:"sun_entity",label:"Sonnen-Entität für Tag/Nacht-Ton (optional)",selector:{entity:{domain:"sun"}}}];class yt extends lt{constructor(){super(...arguments),this._width=0,this._height=0,this._borderRadius=16,this._entityIds=new Set,this._normalizedTimers=[],this._hasLastHourTimer=!1,this._lastAmbientPhase="neutral",this._hourHand=null,this._minuteHand=null,this._secondHandGroup=null,this._timeDisplay=null,this._ampmDisplay=null,this._dateDisplay=null,this._timerBgLayer=null,this._timerFgLayer=null,this._ticks=[],this._timeFormatterKey="",this._dateFormatterKey="",this._lastMinKey="",this._lastDayKey="",this._lastSecond=-1,this._lastHourAngle=-999,this._lastMinAngle=-999,this._lastSecAngle=-999,this._lastTimerKey="",this._onVisibilityChange=()=>{document.hidden?this._stopClock():(this._tickNow(!0),this._scheduleNextTick(!1))}}static get properties(){return{hass:{attribute:!1},config:{state:!0},_width:{state:!0},_height:{state:!0}}}static getConfigElement(){return document.createElement("slick-squircle-clock-editor")}static getStubConfig(){return{type:"custom:slick-squircle-clock-card",display_mode:"digital",font_style:"standard",surface_style:"slick",show_seconds:!0,show_date:!0,show_ticks:!0}}getCardSize(){return 2}getLayoutOptions(){return{grid_rows:2,grid_columns:2,grid_min_rows:1,grid_min_columns:1}}setConfig(t){if(!t)throw new Error("Invalid configuration");const e={display_mode:"digital",font_style:"standard",surface_style:"slick",time_format:"24h",show_seconds:!0,show_date:!0,show_ticks:!0,smooth_seconds:!1,sun_entity:"sun.sun",...t};if(e.display_mode&&!["analog","digital"].includes(e.display_mode))throw new Error(`Invalid display_mode: ${e.display_mode}`);if(e.font_style&&!["standard","thin","retro"].includes(e.font_style))throw new Error(`Invalid font_style: ${e.font_style}`);if(e.surface_style&&!["slick","theme"].includes(e.surface_style))throw new Error(`Invalid surface_style: ${e.surface_style}`);if(e.time_format&&!["24h","12h"].includes(e.time_format))throw new Error(`Invalid time_format: ${e.time_format}`);this.config=e,function(t,e){t.toggleAttribute("lite",!0===e.lite)}(this,this.config),this._normalizedTimers=(e.timers||[]).map((t,e)=>{var i;if("string"==typeof t){const i=t.trim();return i?{entity:i,color:gt[e%gt.length]}:void 0}if(t&&"object"==typeof t&&"string"==typeof t.entity){const s=t.entity.trim();if(!s)return;return{entity:s,name:t.name,color:(null===(i=t.color)||void 0===i?void 0:i.trim())||gt[e%gt.length]}}}).filter(t=>Boolean(t)),this._entityIds=ut(this.config),"theme"!==this.config.surface_style&&this.config.sun_entity&&this._entityIds.add(this.config.sun_entity),this._resetTickCache(),this._scheduleNextTick(!0)}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibilityChange),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const t=Math.round(e.contentRect.width),i=Math.round(e.contentRect.height);t<=0||i<=0||(Math.abs(t-this._width)>=2||Math.abs(i-this._height)>=2)&&(this._width=t,this._height=i,this._measureBorderRadius(t,i))}}),this._resizeObserver.observe(this),document.hidden||this._scheduleNextTick(!0)}disconnectedCallback(){var t;this._stopClock(),document.removeEventListener("visibilitychange",this._onVisibilityChange),null===(t=this._resizeObserver)||void 0===t||t.disconnect(),this._resizeObserver=void 0,super.disconnectedCallback()}shouldUpdate(t){if(!function(t,e,i){if(1!==t.size||!t.has("hass"))return!0;const s=t.get("hass");if(!s||!e)return!0;if(s.localize!==e.localize||s.themes!==e.themes)return!0;for(const t of i)if(s.states[t]!==e.states[t])return!0;return!1}(t,this.hass,this._entityIds))return!1;if(1===t.size&&t.has("hass")){const e=t.get("hass");if(e&&this.hass&&e.localize===this.hass.localize&&e.themes===this.hass.themes){const t=this._resolveTimezone(),i=this._computeAmbientPhase(),s=t!==this._lastTimezoneValue,o=i!==this._lastAmbientPhase,n=this._normalizedTimers.some(t=>{var i;return e.states[t.entity]!==(null===(i=this.hass)||void 0===i?void 0:i.states[t.entity])});if(n&&this._timerBgLayer&&this._timerFgLayer&&(this._updateTimers(new Date,t,!0),this._scheduleNextTick(!1)),!s&&!o&&(!n||this._timerBgLayer&&this._timerFgLayer))return!1}}return!0}updated(t){if(super.updated(t),0===this._width||0===this._height){const t=this.getBoundingClientRect();t.width>0&&t.height>0&&(this._width=Math.round(t.width),this._height=Math.round(t.height),this._measureBorderRadius(this._width,this._height))}this._lastTimezoneValue=this._resolveTimezone(),this._lastAmbientPhase=this._computeAmbientPhase(),this._cacheDomRefs(),this._resetTickCache(),this._tickNow(!0),t.has("config")&&!document.hidden&&this._scheduleNextTick(!1)}_measureBorderRadius(t,e){const i=Math.min(t,e),s=this.renderRoot.querySelector("ha-card"),o=window.getComputedStyle(s||this).borderTopLeftRadius||"";let n=parseFloat(o);o.includes("%")&&Number.isFinite(n)&&(n=i*n/100),this._borderRadius=Number.isFinite(n)&&n>0?Math.min(n,i/2):Math.min(20,.14*i)}_cacheDomRefs(){var t,e;const i=this.renderRoot;if(this._hourHand=i.querySelector("#hour-hand"),this._minuteHand=i.querySelector("#minute-hand"),this._secondHandGroup=i.querySelector("#second-hand-group"),this._timeDisplay=i.querySelector("#time-display"),this._ampmDisplay=i.querySelector("#ampm-display"),this._dateDisplay=i.querySelector("#date-display"),this._timerBgLayer=i.querySelector("#timer-bg-layer"),this._timerFgLayer=i.querySelector("#timer-fg-layer"),this._ticks=[],"digital"===(null===(t=this.config)||void 0===t?void 0:t.display_mode)&&!1!==(null===(e=this.config)||void 0===e?void 0:e.show_ticks))for(let t=0;t<60;t++)this._ticks.push(i.querySelector(`#tick-${t}`))}_resetTickCache(){this._lastMinKey="",this._lastDayKey="",this._lastSecond=-1,this._lastHourAngle=-999,this._lastMinAngle=-999,this._lastSecAngle=-999,this._lastTimerKey=""}_resolveTimezone(){var t,e,i,s;let o=(null===(e=null===(t=this.config)||void 0===t?void 0:t.timezone)||void 0===e?void 0:e.trim())||void 0;if((null===(i=this.config)||void 0===i?void 0:i.timezone_entity)&&this.hass){const t=this.hass.states[this.config.timezone_entity],e=null===(s=null==t?void 0:t.state)||void 0===s?void 0:s.trim();e&&"unknown"!==e&&"unavailable"!==e&&(o=e)}return o}_formatTimezoneBadge(t){if(!t)return"";const e=t.split("/");return(e[e.length-1]||t).replace(/_/g," ")}_resolveLocale(){var t,e;return(null===(t=this.hass)||void 0===t?void 0:t.language)||(null===(e=this.hass)||void 0===e?void 0:e.selectedLanguage)||navigator.language||"de-DE"}_computeAmbientPhase(){var t,e,i,s;if("theme"===(null===(t=this.config)||void 0===t?void 0:t.surface_style))return"neutral";const o=null===(e=this.config)||void 0===e?void 0:e.sun_entity;if(!o||!(null===(s=null===(i=this.hass)||void 0===i?void 0:i.states)||void 0===s?void 0:s[o]))return"neutral";const n=this.hass.states[o].attributes,r="number"==typeof(null==n?void 0:n.elevation)?n.elevation:void 0;return void 0===r?"neutral":function(t,e){return t<-8?"night":t<6?e?"dawn":"dusk":"day"}(r,Boolean(null==n?void 0:n.rising))}_getTimeParts(t,e){const i=e||"__local__";if(this._timeFormatterKey!==i||!this._timeFormatter){this._timeFormatterKey=i;try{this._timeFormatter=new Intl.DateTimeFormat("en-US",{...e?{timeZone:e}:{},year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{this._timeFormatter=new Intl.DateTimeFormat("en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}}const s=this._timeFormatter.formatToParts(t);let o="",n="",r="",a=t.getHours(),l=t.getMinutes(),c=t.getSeconds();for(const t of s)switch(t.type){case"year":o=t.value;break;case"month":n=t.value;break;case"day":r=t.value;break;case"hour":a=Number(t.value)%24;break;case"minute":l=Number(t.value);break;case"second":c=Number(t.value)}return{hours24:a,minutes:l,seconds:c,ms:t.getMilliseconds(),dayKey:`${o}-${n}-${r}`}}_formatDateText(t,e,i){const s=this._resolveLocale(),o=`${s}|${e||"__local__"}|${i?"c":"f"}`;if(this._dateFormatterKey!==o||!this._dateFormatter){this._dateFormatterKey=o;const t=i?{weekday:"short",day:"numeric"}:{weekday:"short",day:"numeric",month:"short"};try{this._dateFormatter=new Intl.DateTimeFormat(s,{...t,...e?{timeZone:e}:{}})}catch{this._dateFormatter=new Intl.DateTimeFormat(s,t)}}return this._dateFormatter.format(t)}_stopClock(){void 0!==this._tickTimeout&&(window.clearTimeout(this._tickTimeout),this._tickTimeout=void 0)}_scheduleNextTick(t){var e,i,s;if(this._stopClock(),!this.isConnected||document.hidden)return;t&&this._tickNow(!1);const o=Date.now(),n=!1!==(null===(e=this.config)||void 0===e?void 0:e.show_seconds);let r;r="analog"===(null===(i=this.config)||void 0===i?void 0:i.display_mode)&&n&&Boolean(null===(s=this.config)||void 0===s?void 0:s.smooth_seconds)?100-o%100:n?1e3-o%1e3+15:this._hasLastHourTimer?2e3-o%2e3+20:6e4-o%6e4+40,this._tickTimeout=window.setTimeout(()=>{this._tickNow(!1),this._scheduleNextTick(!1)},Math.max(25,r))}_tickNow(t){if(!this.config)return;const e=new Date,i=this._resolveTimezone(),s=this._getTimeParts(e,i);"analog"===this.config.display_mode?this._updateAnalog(s,e,i,t):this._updateDigital(s,e,i,t),this._updateTimers(e,i,t)}_parseDurationMs(t,e,i){const s=t.trim();if(!s)return;if(s.includes(":")){const t=s.split(":").map(t=>Number(t));if(t.some(t=>!Number.isFinite(t)||t<0))return;return 3===t.length?1e3*(3600*t[0]+60*t[1]+t[2]):2===t.length?1e3*(60*t[0]+t[1]):void 0}const o=Number(s);if(!Number.isFinite(o)||o<=0)return;const n=(e||"").trim().toLowerCase();return"ms"===n||"millisecond"===n||"milliseconds"===n?o:"s"===n||"sec"===n||"secs"===n||"second"===n||"seconds"===n?1e3*o:"min"===n||"mins"===n||"m"===n||"minute"===n||"minutes"===n?6e4*o:"h"===n||"hr"===n||"hrs"===n||"hour"===n||"hours"===n?36e5*o:"duration"===i?1e3*o:void 0}_resolveTimerTargetMs(t,e){var i,s,o;const n=null===(s=null===(i=this.hass)||void 0===i?void 0:i.states)||void 0===s?void 0:s[t];if(!n)return;const r=String(null!==(o=n.state)&&void 0!==o?o:"").trim(),a=r.toLowerCase();if(!r||["unavailable","unknown","none","off","idle","paused"].includes(a))return;const l=n.attributes||{};if(t.startsWith("timer.")){if("active"!==a)return;if("string"==typeof l.finishes_at){const t=Date.parse(l.finishes_at);if(Number.isFinite(t)&&t>e)return t}if("string"==typeof l.remaining){const t=this._parseDurationMs(l.remaining),i=Date.parse(n.last_changed||n.last_updated||"")||e;if(t&&i+t>e)return i+t}return}if("string"==typeof l.finishes_at){const t=Date.parse(l.finishes_at);if(Number.isFinite(t)&&t>e)return t}const c=String(l.device_class||"").toLowerCase();if("timestamp"===c||/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(r)){const t=Date.parse(r);return Number.isFinite(t)&&t>e?t:void 0}const h=this._parseDurationMs(r,l.unit_of_measurement,c);if(void 0!==h&&h>0){const t=Date.parse(n.last_updated||n.last_changed||""),i=(Number.isFinite(t)?t:e)+h;if(i>e)return i}}_collectActiveTimers(t,e){if(!this._normalizedTimers.length||!this.hass)return[];const i=t.getTime(),s=this._getTimeParts(t,e),o=6*(s.minutes+(s.seconds+s.ms/1e3)/60),n=[];for(const t of this._normalizedTimers){const s=this._resolveTimerTargetMs(t.entity,i);if(void 0===s)continue;const r=s-i;if(r<=0)continue;if(r<=pt){const e=Math.min(360,r/pt*360),i=(o+e)%360;n.push({entity:t.entity,name:t.name,color:t.color,targetMs:s,remainingMs:r,inLastHour:!0,startAngle:o,endAngle:i,sweepDeg:e})}else{const i=this._getTimeParts(new Date(s),e),o=30*(i.hours24%12+i.minutes/60);n.push({entity:t.entity,name:t.name,color:t.color,targetMs:s,remainingMs:r,inLastHour:!1,startAngle:o,endAngle:o,sweepDeg:0})}}return n}_buildSquircleSectorPath(t,e,i,s,o,n){const r=i/2,a=s/2,l=Math.max(.5,Math.min(360,e)),c=Math.max(4,Math.ceil(l/2.5)),h=[`M ${r.toFixed(2)} ${a.toFixed(2)}`];for(let e=0;e<=c;e++){const r=t+l*e/c,a=this._getPointOnRoundedRect(r,i,s,o,n);h.push(`L ${a.x.toFixed(2)} ${a.y.toFixed(2)}`)}return h.push("Z"),h.join(" ")}_buildSquircleBandPath(t,e,i,s,o,n,r){const a=Math.max(.5,Math.min(360,e)),l=Math.max(4,Math.ceil(a/2.5)),c=[];for(let e=0;e<=l;e++){const r=t+a*e/l,h=this._getPointOnRoundedRect(r,i,s,o,n);c.push(`${0===e?"M":"L"} ${h.x.toFixed(2)} ${h.y.toFixed(2)}`)}for(let e=l;e>=0;e--){const n=t+a*e/l,h=this._getPointOnRoundedRect(n,i,s,o,r);c.push(`L ${h.x.toFixed(2)} ${h.y.toFixed(2)}`)}return c.push("Z"),c.join(" ")}_updateTimers(t,e,i){if(!this._timerBgLayer||!this._timerFgLayer)return void(this._hasLastHourTimer=!1);const s=this._collectActiveTimers(t,e);this._hasLastHourTimer=s.some(t=>t.inLastHour);const o=this._width||220,n=this._height||220,r=Math.min(o,n),a=this._borderRadius||Math.min(20,.14*r),l=`${o}x${n}:${s.map(t=>`${t.entity}|${t.color}|${t.inLastHour?1:0}|${t.startAngle.toFixed(1)}|${t.endAngle.toFixed(1)}|${t.sweepDeg.toFixed(1)}`).join(";")}`;if(!i&&l===this._lastTimerKey)return;if(this._lastTimerKey=l,this._timerBgLayer.replaceChildren(),this._timerFgLayer.replaceChildren(),!s.length)return;const c="analog"===this.config.display_mode,h=Math.max(5,Math.round(.032*r)),d=c?Math.max(9,Math.round(.068*r)):Math.max(7,Math.round(.048*r)),u=Math.max(2,h-1.5),m=h+d+Math.max(2,Math.round(.012*r)),p=Math.max(3,Math.min(5,.018*r)),g=m+Math.max(2,Math.round(.01*r)),_=Math.max(4,Math.min(7,Math.round(.025*r))),f=s.filter(t=>t.inLastHour).sort((t,e)=>e.remainingMs-t.remainingMs),y=f.length>1?.12:.18;f.forEach((t,e)=>{const i=document.createElementNS(mt,"path");i.setAttribute("d",this._buildSquircleSectorPath(t.startAngle,t.sweepDeg,o,n,a,g)),i.setAttribute("fill",t.color),i.setAttribute("fill-opacity",String(y)),this._timerBgLayer.appendChild(i);const s=g+e*(_+2),l=s+_;if(l<.44*r){const e=document.createElementNS(mt,"path");e.setAttribute("d",this._buildSquircleBandPath(t.startAngle,t.sweepDeg,o,n,a,s,l)),e.setAttribute("fill",t.color),e.setAttribute("fill-opacity","0.88"),this._timerBgLayer.appendChild(e)}});for(const t of s){const e=this._getPointOnRoundedRect(t.endAngle,o,n,a,u),i=this._getPointOnRoundedRect(t.endAngle,o,n,a,m),s=document.createElementNS(mt,"line");s.setAttribute("class","timer-marker"),s.setAttribute("x1",i.x.toFixed(2)),s.setAttribute("y1",i.y.toFixed(2)),s.setAttribute("x2",e.x.toFixed(2)),s.setAttribute("y2",e.y.toFixed(2)),s.setAttribute("stroke",t.color),s.setAttribute("stroke-width",p.toFixed(1)),s.setAttribute("stroke-linecap","round"),this.config.lite||(s.style.filter=`drop-shadow(0 0 3px ${t.color})`),this._timerFgLayer.appendChild(s)}}_updateAnalog(t,e,i,s){const o=(this._width||220)/2,n=(this._height||220)/2,r=!1!==this.config.show_seconds,a=r&&Boolean(this.config.smooth_seconds)?t.seconds+t.ms/1e3:t.seconds,l=t.minutes+a/60,c=t.hours24%12+l/60,h=Math.round(6*a*10)/10,d=Math.round(6*l*10)/10,u=Math.round(30*c*10)/10;this._secondHandGroup&&r&&(s||h!==this._lastSecAngle)&&(this._secondHandGroup.setAttribute("transform",`rotate(${h} ${o} ${n})`),this._lastSecAngle=h),this._minuteHand&&(s||d!==this._lastMinAngle)&&(this._minuteHand.setAttribute("transform",`rotate(${d} ${o} ${n})`),this._lastMinAngle=d),this._hourHand&&(s||u!==this._lastHourAngle)&&(this._hourHand.setAttribute("transform",`rotate(${u} ${o} ${n})`),this._lastHourAngle=u),this._dateDisplay&&(s||this._lastDayKey!==t.dayKey)&&(this._dateDisplay.textContent=this._formatDateText(e,i,!0),this._lastDayKey=t.dayKey)}_updateDigital(t,e,i,s){var o,n,r,a,l,c;const h=`${t.hours24}:${t.minutes}`;if(this._timeDisplay&&(s||this._lastMinKey!==h)){const e="12h"===this.config.time_format,i=e?t.hours24%12||12:t.hours24,s=e?String(i):String(i).padStart(2,"0"),o=String(t.minutes).padStart(2,"0");this._timeDisplay.textContent=`${s}:${o}`,this._ampmDisplay&&e&&(this._ampmDisplay.textContent=t.hours24>=12?"PM":"AM"),this._lastMinKey=h}if(this._dateDisplay&&(s||this._lastDayKey!==t.dayKey)){const s=Math.min(this._width||220,this._height||220);this._dateDisplay.textContent=this._formatDateText(e,i,s<165),this._lastDayKey=t.dayKey}if(!1!==this.config.show_seconds&&60===this._ticks.length&&(s||this._lastSecond!==t.seconds)){const e=this._lastSecond;e>=0&&(null===(o=this._ticks[e])||void 0===o||o.classList.remove("active-tick"),null===(n=this._ticks[(e+59)%60])||void 0===n||n.classList.remove("trail-1"),null===(r=this._ticks[(e+58)%60])||void 0===r||r.classList.remove("trail-2"));const i=t.seconds%60;null===(a=this._ticks[i])||void 0===a||a.classList.add("active-tick"),null===(l=this._ticks[(i+59)%60])||void 0===l||l.classList.add("trail-1"),null===(c=this._ticks[(i+58)%60])||void 0===c||c.classList.add("trail-2"),this._lastSecond=i}}_getPointOnRoundedRect(t,e,i,s,o){const n=(t-90)*(Math.PI/180),r=Math.cos(n),a=Math.sin(n),l=Math.abs(r),c=Math.abs(a),h=Math.max(.5,(e-2*o)/2),d=Math.max(.5,(i-2*o)/2),u=Math.min(Math.max(0,s-o),h,d),m=l>1e-9?h/l:1/0,p=c>1e-9?d/c:1/0,g=Math.min(m,p);let _=r*g,f=a*g;const y=Math.max(0,h-u),v=Math.max(0,d-u);if(Math.abs(_)>y&&Math.abs(f)>v){const t=Math.abs(_)-y,e=Math.abs(f)-v,i=Math.hypot(t,e);i>1e-9&&(_=(y+t/i*u)*Math.sign(_),f=(v+e/i*u)*Math.sign(f))}return{x:e/2+_,y:i/2+f}}_renderTicks(t,e,i,s,o){if(!1===this.config.show_ticks)return K``;const n="retro"===this.config.font_style,r="thin"===this.config.font_style,a=Math.max(5,Math.round(.032*s)),l=o?Math.max(9,Math.round(.068*s)):Math.max(7,Math.round(.048*s)),c=o?Math.max(5,Math.round(.036*s)):Math.max(4,Math.round(.028*s)),h=[];for(let s=0;s<60;s++){const d=s%5==0,u=6*s,m=this._getPointOnRoundedRect(u,t,e,i,a),p=this._getPointOnRoundedRect(u,t,e,i,a+(d?l:c));let g=d?o?2.6:2.1:1.3;n&&(g=d?4:1.8),r&&(g=d?1.8:1.1);const _=d?"tick hour-tick":"tick minute-tick";h.push(K`
        <line
          id="${o?`atick-${s}`:`tick-${s}`}"
          class="${_}"
          x1="${p.x.toFixed(2)}"
          y1="${p.y.toFixed(2)}"
          x2="${m.x.toFixed(2)}"
          y2="${m.y.toFixed(2)}"
          stroke-width="${g}"
        />
      `)}return h}_renderAnalogDial(t,e,i,s){const o=t/2,n=e/2,r="retro"===this.config.font_style,a="thin"===this.config.font_style,l=s>=115,c=!1!==this.config.show_seconds,h=!1!==this.config.show_date&&s>=150,d=Math.max(24,.195*s),u=this._getPointOnRoundedRect(0,t,e,i,d),m=this._getPointOnRoundedRect(90,t,e,i,d),p=this._getPointOnRoundedRect(180,t,e,i,d),g=this._getPointOnRoundedRect(270,t,e,i,d),_=Math.max(11,Math.min(22,.092*s)),f=.255*s,y=.365*s,v=.405*s,$=.085*s,b=Math.max(3,Math.min(6.5,s*(r?.032:a?.018:.026))),x=Math.max(2.2,Math.min(4.8,s*(r?.023:a?.014:.019))),w=Math.max(3,Math.min(5,.02*s));return I`
      <svg class="clock-svg" viewBox="0 0 ${t} ${e}" aria-hidden="true">
        <g id="timer-bg-layer" class="timer-bg-layer"></g>
        ${this._renderTicks(t,e,i,s,!0)}
        <g id="timer-fg-layer" class="timer-fg-layer"></g>

        ${l?K`
          <text class="analog-num" style="font-size: ${_}px" x="${u.x.toFixed(1)}" y="${u.y.toFixed(1)}">12</text>
          <text class="analog-num" style="font-size: ${_}px" x="${m.x.toFixed(1)}" y="${m.y.toFixed(1)}">3</text>
          ${h?"":K`
            <text class="analog-num" style="font-size: ${_}px" x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}">6</text>
          `}
          <text class="analog-num" style="font-size: ${_}px" x="${g.x.toFixed(1)}" y="${g.y.toFixed(1)}">9</text>
        `:""}

        <line
          id="hour-hand"
          class="hand hour-hand"
          x1="${o}"
          y1="${n}"
          x2="${o}"
          y2="${(n-f).toFixed(2)}"
          stroke-width="${b.toFixed(1)}"
        />
        <line
          id="minute-hand"
          class="hand minute-hand"
          x1="${o}"
          y1="${n}"
          x2="${o}"
          y2="${(n-y).toFixed(2)}"
          stroke-width="${x.toFixed(1)}"
        />

        ${c?K`
          <g id="second-hand-group" class="second-hand-group">
            <line
              class="second-hand"
              x1="${o}"
              y1="${(n+$).toFixed(2)}"
              x2="${o}"
              y2="${(n-v).toFixed(2)}"
              stroke-width="${r?"2.2":"1.8"}"
            />
            ${r?K`
              <circle class="second-lollipop" cx="${o}" cy="${(n-.78*v).toFixed(2)}" r="${Math.max(3,.022*s).toFixed(1)}" />
            `:""}
          </g>
        `:""}

        <circle class="center-cap-outer" cx="${o}" cy="${n}" r="${(w+1.2).toFixed(1)}" />
        <circle class="center-cap-inner" cx="${o}" cy="${n}" r="${(.55*w).toFixed(1)}" />
      </svg>

      ${h?I`
        <div class="analog-date-pill" id="date-display" style="font-size: ${Math.max(9.5,Math.min(13,.056*s))}px"></div>
      `:""}
    `}_renderDigitalDial(t,e,i,s){const o=!1!==this.config.show_date&&s>=84,n="12h"===this.config.time_format,r=this._resolveTimezone(),a=this._formatTimezoneBadge(r),l=t>1.45*e?Math.min(.44*e,.24*t):s*(n?.235:.26),c=Math.max(10,Math.min(16,.072*s)),h=!1!==this.config.show_ticks||this._normalizedTimers.length>0;return I`
      ${h?I`
        <svg class="clock-svg" viewBox="0 0 ${t} ${e}" aria-hidden="true">
          <g id="timer-bg-layer" class="timer-bg-layer"></g>
          ${this._renderTicks(t,e,i,s,!1)}
          <g id="timer-fg-layer" class="timer-fg-layer"></g>
        </svg>
      `:""}

      <div class="digital-container">
        ${a&&s>=120?I`
          <div class="tz-pill">${a}</div>
        `:""}

        <div class="time-row">
          <span class="time-big" id="time-display" style="font-size: ${Math.max(18,l).toFixed(1)}px">--:--</span>
          ${n?I`
            <span class="ampm" id="ampm-display" style="font-size: ${Math.max(10,.28*l).toFixed(1)}px"></span>
          `:""}
        </div>

        ${o?I`
          <div class="date-rule"></div>
          <div class="date-small" id="date-display" style="font-size: ${c.toFixed(1)}px"></div>
        `:""}
      </div>
    `}render(){if(!this.config)return I``;const t=this._width||220,e=this._height||220,i=Math.min(t,e),s=this._borderRadius||Math.min(20,.14*i),o="analog"===this.config.display_mode,n="theme"!==this.config.surface_style,r=this.config.font_style||"standard",a=this._computeAmbientPhase(),l=_t[a];return I`
      <ha-card class="clock-card ${n?"surface-slick":"surface-theme"} font-${r}">
        ${n?I`
          ${this.config.lite?I`
            <div class="bg-layer" style="background-color: ${function(t,e,i){const s=parseInt(t.slice(1),16),o=parseInt(e.slice(1),16),n=t=>{const e=s>>t&255,n=o>>t&255;return Math.round(e+(n-e)*i)};return`rgb(${n(16)}, ${n(8)}, ${n(0)})`}(l.surface,l.primaryGlow,.3)};"></div>
          `:I`
            <div class="bg-layer" style="background-color: ${l.surface};">
              <div class="glow glow-primary" style="background-color: ${l.primaryGlow};"></div>
              <div class="glow glow-secondary" style="background-color: ${l.secondaryGlow};"></div>
            </div>
          `}
        `:""}

        <div class="content-layer">
          ${o?this._renderAnalogDial(t,e,s,i):this._renderDigitalDial(t,e,s,i)}
        </div>
      </ha-card>
    `}static get styles(){return[n`
      :host {
        display: block;
        width: 100%;
        height: 100%;
        isolation: isolate;
      }

      ha-card.clock-card {
        width: 100%;
        height: 100%;
        position: relative;
        overflow: hidden;
        box-sizing: border-box;
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: var(--ha-card-box-shadow, none);
        border: none;
        container-type: inline-size;
      }

      ha-card.surface-slick {
        background: transparent;
        color: #ffffff;
        --clock-fg: rgba(255, 255, 255, 0.96);
        --clock-muted: rgba(255, 255, 255, 0.72);
        --clock-tick-hour: rgba(255, 255, 255, 0.56);
        --clock-tick-min: rgba(255, 255, 255, 0.2);
        --clock-accent: #ff9f2e;
        --clock-accent-soft: rgba(255, 159, 46, 0.58);
        --clock-accent-faint: rgba(255, 159, 46, 0.28);
        --clock-pill-bg: rgba(0, 0, 0, 0.24);
      }

      ha-card.surface-theme {
        background: var(--ha-card-background, var(--card-background-color, white));
        color: var(--primary-text-color);
        --clock-fg: var(--primary-text-color);
        --clock-muted: var(--secondary-text-color);
        --clock-tick-hour: var(--primary-text-color);
        --clock-tick-min: var(--secondary-text-color);
        --clock-accent: #ff9500;
        --clock-accent-soft: rgba(255, 149, 0, 0.55);
        --clock-accent-faint: rgba(255, 149, 0, 0.25);
        --clock-pill-bg: rgba(127, 127, 127, 0.14);
      }

      /* Surface & layered radial glow masks (aligned with SimpleClimate & EnergyFlow) */
      .bg-layer {
        position: absolute;
        inset: 0;
        z-index: 0;
        transition: background-color 1s ease;
      }
      .bg-layer::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.2));
      }
      .glow {
        position: absolute;
        inset: 0;
        transition: background-color 1s ease, opacity 1s ease;
      }
      .glow-primary {
        opacity: 0.7;
        -webkit-mask-image: radial-gradient(75% 70% at 18% 8%, #000 10%, transparent 100%);
        mask-image: radial-gradient(75% 70% at 18% 8%, #000 10%, transparent 100%);
      }
      .glow-secondary {
        opacity: 0.5;
        -webkit-mask-image: radial-gradient(70% 65% at 88% 92%, #000 10%, transparent 100%);
        mask-image: radial-gradient(70% 65% at 88% 92%, #000 10%, transparent 100%);
      }

      .content-layer {
        position: relative;
        z-index: 1;
        width: 100%;
        height: 100%;
      }

      .clock-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
      }

      /* Perimeter Ticks */
      .tick {
        stroke-linecap: round;
      }
      .hour-tick {
        stroke: var(--clock-tick-hour);
      }
      .minute-tick {
        stroke: var(--clock-tick-min);
        stroke-opacity: 0.72;
      }
      ha-card.surface-theme .minute-tick {
        stroke-opacity: 0.35;
      }

      /* Digital active second tick + subtle 2-step trail */
      .tick.active-tick {
        stroke: var(--clock-accent);
        stroke-opacity: 1;
        stroke-width: 3.4px;
      }
      .tick.trail-1 {
        stroke: var(--clock-accent-soft);
        stroke-opacity: 1;
        stroke-width: 2.2px;
      }
      .tick.trail-2 {
        stroke: var(--clock-accent-faint);
        stroke-opacity: 1;
      }

      /* Font styles */
      .font-standard {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        --time-weight: 500;
        --analog-num-weight: 600;
        --time-tracking: -0.02em;
      }
      .font-thin {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        --time-weight: 200;
        --analog-num-weight: 300;
        --time-tracking: -0.03em;
      }
      .font-retro {
        font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
        --time-weight: 700;
        --analog-num-weight: 700;
        --time-tracking: 0.01em;
      }

      /* Analog Elements */
      text.analog-num {
        fill: var(--clock-fg);
        opacity: 0.88;
        font-weight: var(--analog-num-weight);
        text-anchor: middle;
        dominant-baseline: central;
        user-select: none;
      }
      .hand {
        stroke: var(--clock-fg);
        stroke-linecap: round;
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.32));
      }
      .minute-hand {
        opacity: 0.94;
      }
      .second-hand {
        stroke: var(--clock-accent);
        stroke-linecap: round;
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
      }
      .second-lollipop {
        fill: var(--clock-accent);
      }
      .center-cap-outer {
        fill: var(--clock-accent);
      }
      .center-cap-inner {
        fill: var(--clock-fg);
      }

      .analog-date-pill {
        position: absolute;
        left: 50%;
        bottom: 16%;
        transform: translateX(-50%);
        padding: 2px 8px;
        border-radius: 999px;
        background: var(--clock-pill-bg);
        color: var(--clock-muted);
        font-weight: 500;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        white-space: nowrap;
        pointer-events: none;
        user-select: none;
        font-variant-numeric: tabular-nums;
      }

      /* Digital Layout */
      .digital-container {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 16%;
        box-sizing: border-box;
        text-align: center;
        color: var(--clock-fg);
        pointer-events: none;
        user-select: none;
      }

      .tz-pill {
        margin-bottom: clamp(3px, 1.8cqi, 7px);
        padding: 2px 8px;
        border-radius: 999px;
        background: var(--clock-pill-bg);
        color: var(--clock-muted);
        font-size: clamp(0.54rem, 3.2cqi, 0.72rem);
        font-weight: 500;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        white-space: nowrap;
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .time-row {
        display: inline-flex;
        align-items: baseline;
        justify-content: center;
        gap: 4px;
      }

      .time-big {
        font-weight: var(--time-weight);
        line-height: 1;
        letter-spacing: var(--time-tracking);
        font-variant-numeric: tabular-nums;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
        white-space: nowrap;
      }

      ha-card.surface-theme .time-big {
        text-shadow: none;
      }

      .ampm {
        font-weight: 500;
        color: var(--clock-muted);
        letter-spacing: 0.04em;
        white-space: nowrap;
      }

      .date-rule {
        width: clamp(28px, 24cqi, 56px);
        height: 1px;
        margin: clamp(5px, 2.2cqi, 9px) 0 clamp(4px, 1.8cqi, 7px);
        background: linear-gradient(
          to right,
          rgba(255, 255, 255, 0.02),
          rgba(255, 255, 255, 0.28) 30%,
          rgba(255, 255, 255, 0.28) 70%,
          rgba(255, 255, 255, 0.02)
        );
      }

      ha-card.surface-theme .date-rule {
        background: linear-gradient(
          to right,
          transparent,
          var(--divider-color, rgba(127, 127, 127, 0.35)) 30%,
          var(--divider-color, rgba(127, 127, 127, 0.35)) 70%,
          transparent
        );
      }

      .date-small {
        color: var(--clock-muted);
        font-weight: 500;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
    `,ht]}}const vt=[{name:"entity",label:"Entität",selector:{entity:{domain:["sensor","timer"]}}}];class $t extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_emitConfig(t){this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}_valueChanged(t){if(!this._config||!this.hass)return;const e={...this._config,...t.detail.value};this._emitConfig(e)}_getTimerList(){var t;return((null===(t=this._config)||void 0===t?void 0:t.timers)||[]).map((t,e)=>"string"==typeof t?{entity:t,color:gt[e%gt.length]}:{entity:t.entity||"",name:t.name,color:t.color||gt[e%gt.length]})}_updateTimer(t,e){const i=this._getTimerList();i[t]={...i[t],...e},this._emitConfig({...this._config,timers:i})}_addTimer(){const t=this._getTimerList();t.push({entity:"",color:gt[t.length%gt.length]}),this._emitConfig({...this._config,timers:t})}_removeTimer(t){const e=this._getTimerList();e.splice(t,1);const i={...this._config};e.length?i.timers=e:delete i.timers,this._emitConfig(i)}render(){if(!this.hass||!this._config)return I``;const t=this._getTimerList();return I`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${ft}
        .computeLabel=${t=>t.label||t.name}
        @value-changed=${this._valueChanged}
      ></ha-form>

      <div class="timers-section">
        <div class="timers-header">
          <div class="timers-title">Timer-Geräte</div>
          <button type="button" class="add-btn" @click=${this._addTimer}>+ Timer hinzufügen</button>
        </div>
        <div class="timers-hint">
          Unterstützt Timestamp-Sensoren (z. B. Alexa), Restzeit-Sensoren (z. B. Backrohr/Kochfeld) und HA-Timer.
        </div>
        ${t.map((t,e)=>I`
            <div class="timer-row">
              <input
                type="color"
                class="color-input"
                .value=${t.color||gt[e%gt.length]}
                title="Farbe"
                @change=${t=>this._updateTimer(e,{color:t.target.value})}
              />
              <ha-form
                class="entity-selector"
                .hass=${this.hass}
                .data=${{entity:t.entity}}
                .schema=${vt}
                .computeLabel=${t=>t.label||t.name}
                @value-changed=${t=>{var i;return this._updateTimer(e,{entity:(null===(i=t.detail.value)||void 0===i?void 0:i.entity)||""})}}
              ></ha-form>
              <button
                type="button"
                class="remove-btn"
                title="Entfernen"
                @click=${()=>this._removeTimer(e)}
              >✕</button>
            </div>
          `)}
      </div>
    `}static get styles(){return n`
      .timers-section {
        margin-top: 16px;
        padding-top: 14px;
        border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      }
      .timers-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 4px;
      }
      .timers-title {
        font-size: 14px;
        font-weight: 500;
        color: var(--primary-text-color);
      }
      .timers-hint {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-bottom: 10px;
      }
      .timer-row {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 8px;
      }
      .color-input {
        width: 34px;
        height: 34px;
        padding: 2px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
        border-radius: 6px;
        background: transparent;
        cursor: pointer;
        flex: 0 0 auto;
      }
      .entity-selector {
        flex: 1 1 auto;
        min-width: 0;
      }
      .add-btn,
      .remove-btn {
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
        border-radius: 6px;
        background: transparent;
        color: var(--primary-text-color);
        cursor: pointer;
        font-size: 12px;
        padding: 6px 10px;
      }
      .remove-btn {
        padding: 6px 8px;
        flex: 0 0 auto;
      }
      .add-btn:hover,
      .remove-btn:hover {
        background: rgba(127, 127, 127, 0.12);
      }
    `}}customElements.get("slick-squircle-clock-card")||customElements.define("slick-squircle-clock-card",yt),customElements.get("slick-squircle-clock-editor")||customElements.define("slick-squircle-clock-editor",$t),window.customCards=window.customCards||[],window.customCards.push({type:"slick-squircle-clock-card",name:"Slick Squircle Clock",preview:!0,description:"A customizable clock card with analog and digital modes."});export{yt as SquircleClockCard};
//# sourceMappingURL=squircle-clock-card.js.map
