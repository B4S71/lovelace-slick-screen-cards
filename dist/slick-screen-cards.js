/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let n=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const o=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new n(s,t,i)},a=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new n("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:r,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:u}=Object,p=globalThis,g=p.trustedTypes,m=g?g.emptyScript:"",f=p.reactiveElementPolyfillSupport,b=(t,e)=>t,_={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!r(t,e),y={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:v};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=y){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:n}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);n?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??y}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),n=t.litNonce;void 0!==n&&s.setAttribute("nonce",n),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:_).toAttribute(e,i.type);this._$Em=t,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:_;this._$Em=s;const o=n.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,n){if(void 0!==t){const o=this.constructor;if(!1===s&&(n=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??v)(n,e)||i.useDefault&&i.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:n},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==n||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[b("elementProperties")]=new Map,x[b("finalized")]=new Map,f?.({ReactiveElement:x}),(p.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const w=globalThis,k=t=>t,$=w.trustedTypes,M=$?$.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+C,T=`<${E}>`,A=document,P=()=>A.createComment(""),z=t=>null===t||"object"!=typeof t&&"function"!=typeof t,I=Array.isArray,O="[ \t\n\f\r]",D=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,F=/-->/g,R=/>/g,L=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),N=/'/g,B=/"/g,H=/^(?:script|style|textarea|title)$/i,W=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),V=W(1),q=W(2),j=Symbol.for("lit-noChange"),G=Symbol.for("lit-nothing"),U=new WeakMap,K=A.createTreeWalker(A,129);function Y(t,e){if(!I(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==M?M.createHTML(e):e}const X=(t,e)=>{const i=t.length-1,s=[];let n,o=2===e?"<svg>":3===e?"<math>":"",a=D;for(let e=0;e<i;e++){const i=t[e];let r,l,c=-1,d=0;for(;d<i.length&&(a.lastIndex=d,l=a.exec(i),null!==l);)d=a.lastIndex,a===D?"!--"===l[1]?a=F:void 0!==l[1]?a=R:void 0!==l[2]?(H.test(l[2])&&(n=RegExp("</"+l[2],"g")),a=L):void 0!==l[3]&&(a=L):a===L?">"===l[0]?(a=n??D,c=-1):void 0===l[1]?c=-2:(c=a.lastIndex-l[2].length,r=l[1],a=void 0===l[3]?L:'"'===l[3]?B:N):a===B||a===N?a=L:a===F||a===R?a=D:(a=L,n=void 0);const h=a===L&&t[e+1].startsWith("/>")?" ":"";o+=a===D?i+T:c>=0?(s.push(r),i.slice(0,c)+S+i.slice(c)+C+h):i+C+(-2===c?e:h)}return[Y(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class Z{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,o=0;const a=t.length-1,r=this.parts,[l,c]=X(t,e);if(this.el=Z.createElement(l,i),K.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=K.nextNode())&&r.length<a;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(S)){const e=c[o++],i=s.getAttribute(t).split(C),a=/([.?@])?(.*)/.exec(e);r.push({type:1,index:n,name:a[2],strings:i,ctor:"."===a[1]?it:"?"===a[1]?st:"@"===a[1]?nt:et}),s.removeAttribute(t)}else t.startsWith(C)&&(r.push({type:6,index:n}),s.removeAttribute(t));if(H.test(s.tagName)){const t=s.textContent.split(C),e=t.length-1;if(e>0){s.textContent=$?$.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],P()),K.nextNode(),r.push({type:2,index:++n});s.append(t[e],P())}}}else if(8===s.nodeType)if(s.data===E)r.push({type:2,index:n});else{let t=-1;for(;-1!==(t=s.data.indexOf(C,t+1));)r.push({type:7,index:n}),t+=C.length-1}n++}}static createElement(t,e){const i=A.createElement("template");return i.innerHTML=t,i}}function Q(t,e,i=t,s){if(e===j)return e;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const o=z(e)?void 0:e._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),void 0===o?n=void 0:(n=new o(t),n._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(e=Q(t,n._$AS(t,e.values),n,s)),e}class J{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??A).importNode(e,!0);K.currentNode=s;let n=K.nextNode(),o=0,a=0,r=i[0];for(;void 0!==r;){if(o===r.index){let e;2===r.type?e=new tt(n,n.nextSibling,this,t):1===r.type?e=new r.ctor(n,r.name,r.strings,this,t):6===r.type&&(e=new ot(n,this,t)),this._$AV.push(e),r=i[++a]}o!==r?.index&&(n=K.nextNode(),o++)}return K.currentNode=A,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class tt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=G,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Q(this,t,e),z(t)?t===G||null==t||""===t?(this._$AH!==G&&this._$AR(),this._$AH=G):t!==this._$AH&&t!==j&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>I(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==G&&z(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Z.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new J(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=U.get(t.strings);return void 0===e&&U.set(t.strings,e=new Z(t)),e}k(t){I(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const n of t)s===e.length?e.push(i=new tt(this.O(P()),this.O(P()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=k(t).nextSibling;k(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class et{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=G,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=G}_$AI(t,e=this,i,s){const n=this.strings;let o=!1;if(void 0===n)t=Q(this,t,e,0),o=!z(t)||t!==this._$AH&&t!==j,o&&(this._$AH=t);else{const s=t;let a,r;for(t=n[0],a=0;a<n.length-1;a++)r=Q(this,s[i+a],e,a),r===j&&(r=this._$AH[a]),o||=!z(r)||r!==this._$AH[a],r===G?t=G:t!==G&&(t+=(r??"")+n[a+1]),this._$AH[a]=r}o&&!s&&this.j(t)}j(t){t===G?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===G?void 0:t}}class st extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==G)}}class nt extends et{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??G)===j)return;const i=this._$AH,s=t===G&&i!==G||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==G&&(i===G||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class ot{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}}const at=w.litHtmlPolyfillSupport;at?.(Z,tt),(w.litHtmlVersions??=[]).push("3.3.2");const rt=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class lt extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let n=s._$litPart$;if(void 0===n){const t=i?.renderBefore??null;s._$litPart$=n=new tt(e.insertBefore(P(),t),t,void 0,i??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}}lt._$litElement$=!0,lt.finalized=!0,rt.litElementHydrateSupport?.({LitElement:lt});const ct=rt.litElementPolyfillSupport;ct?.({LitElement:lt}),(rt.litElementVersions??=[]).push("4.2.2");const dt=/^[a-z_]+\.[a-z0-9_]+$/;function ht(t,e=new Set){return"string"==typeof t?dt.test(t)&&e.add(t):Array.isArray(t)?t.forEach(t=>ht(t,e)):t&&"object"==typeof t&&Object.values(t).forEach(t=>ht(t,e)),e}function ut(t,e,i){if(1!==t.size||!t.has("hass"))return!0;const s=t.get("hass");if(!s||!e)return!0;if(s.localize!==e.localize||s.themes!==e.themes)return!0;for(const t of i)if(s.states[t]!==e.states[t])return!0;return!1}const pt=3e5;console.info("%c WIND-COMPASS-CARD %c 0.3.0 ","color: white; background: #607d8b; font-weight: 700;","color: #607d8b; background: white; font-weight: 700;");const gt={calm:{base:"#1f3340",primaryGlow:"#2c6c82",primaryOpacity:.62,accentGlow:"#245263",accentOpacity:.35,dotColor:"#8fe3b0"},moderate:{base:"#1d364c",primaryGlow:"#2f7da3",primaryOpacity:.72,accentGlow:"#2c5d85",accentOpacity:.48,dotColor:"#7cb5ff"},strong:{base:"#1c324a",primaryGlow:"#3b82b8",primaryOpacity:.78,accentGlow:"#4d6ea8",accentOpacity:.58,dotColor:"#5be3d8"},warn:{base:"#3e3326",primaryGlow:"#c47b27",primaryOpacity:.76,accentGlow:"#91561c",accentOpacity:.58,dotColor:"#ffd56b"},alert:{base:"#4a2026",primaryGlow:"#cf3c32",primaryOpacity:.82,accentGlow:"#9e2822",accentOpacity:.68,dotColor:"#ff8a7a"}};function mt(t){return(t%360+360)%360}class ft extends lt{constructor(){super(...arguments),this._bucketSize=5,this._bucketCount=72,this._historyData=[],this._historyFetchedAt=0,this._historyFetchInFlight=!1,this._entityIds=new Set,this._lastValidValues=new Map,this._displayAvgDeg=null,this._width=0,this._height=0,this._onVisibilityChange=()=>{!document.hidden&&this.isConnected&&this.hass&&this.config&&this._maybeFetchHistory()}}static get properties(){return{hass:{attribute:!1},config:{state:!0},_historyData:{state:!0},_width:{state:!0},_height:{state:!0}}}static getConfigElement(){return document.createElement("slick-wind-compass-editor")}static getStubConfig(){return{type:"custom:slick-wind-compass-card",title:"Wind",direction_entity:"",speed_entity:"",max_speed:60,show_history:!0}}getCardSize(){return 3}getGridOptions(){return{rows:3,columns:6,min_rows:2,min_columns:3}}getLayoutOptions(){return{grid_rows:3,grid_columns:2,grid_min_rows:2,grid_min_columns:1}}setConfig(t){if(!t)throw new Error("Invalid configuration");const e={title:"Wind",bucket_size:5,warn_multiplier:.9,max_speed:30,simple_mode:!1,show_history:!0,...t};if(void 0!==e.bucket_size&&"number"!=typeof e.bucket_size)throw new Error("bucket_size must be a number");if(void 0!==e.max_speed&&"number"!=typeof e.max_speed)throw new Error("max_speed must be a number");if(void 0!==e.warn_multiplier&&"number"!=typeof e.warn_multiplier)throw new Error("warn_multiplier must be a number");const i=!this.config||this.config.direction_entity!==e.direction_entity||this.config.speed_entity!==e.speed_entity;this.config=e,this._entityIds=ht(this.config),this._recalcBuckets(i)}_recalcBuckets(t=!1){var e;let i=void 0!==(null===(e=this.config)||void 0===e?void 0:e.bucket_size)?Number(this.config.bucket_size):5;for((!Number.isFinite(i)||i<1)&&(i=5),i>90&&(i=90),i=Math.round(i);360%i!=0;)i++;(t||this._bucketSize!==i||this._historyData.length!==Math.floor(360/i))&&(this._bucketSize=i,this._bucketCount=Math.floor(360/this._bucketSize),this._historyData=Array.from({length:this._bucketCount},()=>({duration:0,totalSpeed:0})),this._historyFetchedAt=0)}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibilityChange),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const t=Math.round(e.contentRect.width),i=Math.round(e.contentRect.height);if(t<=0||i<=0)continue;const s=this._layoutMode(this._width,this._height),n=this._layoutMode(t,i);(0===this._width||s!==n||Math.abs(t-this._width)>=18)&&(this._width=t,this._height=i)}}),this._resizeObserver.observe(this)}disconnectedCallback(){var t;document.removeEventListener("visibilitychange",this._onVisibilityChange),null===(t=this._resizeObserver)||void 0===t||t.disconnect(),this._resizeObserver=void 0,super.disconnectedCallback()}shouldUpdate(t){return ut(t,this.hass,this._entityIds)}updated(t){super.updated(t),this.hass&&this.config&&!document.hidden&&this._maybeFetchHistory()}_layoutMode(t,e){return e>0&&(e<120||t<200)?"tiny":e>0&&e<185?"small":"large"}_readNumeric(t,e){var i,s,n;if(!t)return e;const o=null===(s=null===(i=this.hass)||void 0===i?void 0:i.states)||void 0===s?void 0:s[t];if(o){const e=parseFloat(String(o.state));if(Number.isFinite(e))return this._lastValidValues.set(t,e),e}return null!==(n=this._lastValidValues.get(t))&&void 0!==n?n:e}_updateUnwrappedAvgDeg(t){const e=mt(t);if(null===this._displayAvgDeg)return this._displayAvgDeg=e,e;const i=(e-mt(this._displayAvgDeg)+540)%360-180;let s=this._displayAvgDeg+i;return s<-90&&(s+=360),s>450&&(s-=360),this._displayAvgDeg=s,s}_entryTime(t){const e=t.last_changed||t.last_updated||t.lc||t.lu;return"number"==typeof e?e<1e12?1e3*e:e:new Date(e).getTime()}_maybeFetchHistory(){!1!==this.config.show_history&&this.config.direction_entity&&this.config.speed_entity&&(this._historyFetchInFlight||Date.now()-this._historyFetchedAt<pt||this._fetchHistory(this.config.direction_entity,this.config.speed_entity))}async _fetchHistory(t,e){if(!this.hass||"function"!=typeof this.hass.callApi)return;this._historyFetchInFlight=!0;const i=new Date,s=new Date(i.getTime()-864e5);try{const n=t===e?[t]:[t,e],o=await this.hass.callApi("GET",`history/period/${s.toISOString()}?filter_entity_id=${encodeURIComponent(n.join(","))}&end_time=${i.toISOString()}&minimal_response&no_attributes`);if(Array.isArray(o)&&o.length>0){const s=t=>o.find(e=>e.length>0&&e[0].entity_id===t)||[],n=s(t)||(1===o.length?o[0]:[]),a=t===e?n:s(e);n.length>0&&a.length>0&&this._processHistoryData(n,a,i.getTime())}this._historyFetchedAt=Date.now()}catch(t){console.error("WindCompass: History fetch failed",t),this._historyFetchedAt=Date.now()-24e4}finally{this._historyFetchInFlight=!1}}_processHistoryData(t,e,i){const s=t=>t.map(t=>{var e;return{time:this._entryTime(t),value:parseFloat(String(null!==(e=t.state)&&void 0!==e?e:t.s))}}).filter(t=>Number.isFinite(t.time)&&Number.isFinite(t.value)),n=s(t),o=s(e);if(!n.length||!o.length)return;const a=Array.from({length:this._bucketCount},()=>({duration:0,totalSpeed:0}));let r=0;for(let t=0;t<n.length;t++){const e=n[t],s=t+1<n.length?n[t+1].time:i,l=Math.max(0,(s-e.time)/6e4);if(l<=0)continue;for(;r+1<o.length&&o[r+1].time<=e.time;)r++;const c=Math.max(0,o[r].value),d=mt(e.value),h=Math.min(this._bucketCount-1,Math.floor(d/360*this._bucketCount));a[h].duration+=l,a[h].totalSpeed+=c*l}this._historyData=a}_openMoreInfo(t,e){var i,s;null==e||e.stopPropagation();const n=t||(null===(i=this.config)||void 0===i?void 0:i.speed_entity)||(null===(s=this.config)||void 0===s?void 0:s.direction_entity);n&&this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:n}}))}_handleKeyDown(t,e){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._openMoreInfo(e,t))}_resolveWindLevel(t,e,i,s,n){const o=Math.max(t,e);if(null!==s&&o>=s)return"alert";if(null!==s&&o>=s*n)return"warn";const a=i>0?t/i:0;return a>=.65||e>=.8*i?"strong":a>=.25||t>=12?"moderate":"calm"}_windStatusText(t,e,i){switch(t){case"alert":return i?"Limit erreicht":"Limit reached";case"warn":return i?"Warnung":"Warning";case"strong":return i?"Stark":"Strong";case"moderate":return i?"Mäßig":"Moderate";default:return e<3?i?"Windstill":"Calm":i?"Ruhig":"Light"}}_renderTapeItems(t,e,i){let s=0,n=0;if(!1!==this.config.show_history)for(const t of this._historyData)if(t.duration>0){t.duration>s&&(s=t.duration);const e=t.totalSpeed/t.duration;e>n&&(n=e)}s<=0&&(s=1),n<=0&&(n=1);const o=null!==t?t*e:null,a=i?{0:"N",90:"O",180:"S",270:"W"}:{0:"N",90:"E",180:"S",270:"W"},r=i?{45:"NO",135:"SO",225:"SW",315:"NW"}:{45:"NE",135:"SE",225:"SW",315:"NW"},l=[],c=this._bucketSize/360*100;for(let e=-270;e<=630;e+=this._bucketSize){const i=e/360*100,d=mt(e);if(!1!==this.config.show_history){const e=Math.floor(d/this._bucketSize),a=this._historyData[e];if(a&&a.duration>0){const e=a.totalSpeed/a.duration,r=Math.max(8,e/n*62),d=a.duration/s,h=null!==t&&e>=t,u=!h&&null!==o&&e>=o,p=h?"hist-alert":u?"hist-warn":"hist-normal",g=h||u?.95:.3+.65*d;l.push(V`
            <div
              class="hist-bar ${p}"
              style="left: calc(${i.toFixed(3)}% + 1px); width: max(2px, calc(${c.toFixed(3)}% - 2px)); height: ${r.toFixed(1)}%; opacity: ${g.toFixed(2)};"
            ></div>
          `)}}d%90==0?l.push(V`
          <span class="compass-label cardinal" style="left: ${i.toFixed(3)}%;">${a[d]}</span>
        `):d%45==0?l.push(V`
          <span class="compass-label intercardinal" style="left: ${i.toFixed(3)}%;">${r[d]}</span>
          <span class="compass-tick tick-med" style="left: ${i.toFixed(3)}%;"></span>
        `):d%15==0&&l.push(V`
          <span class="compass-tick tick-min" style="left: ${i.toFixed(3)}%;"></span>
        `)}return l}render(){var t,e,i,s,n,o,a,r,l,c;if(!this.config)return V``;const d=this.config.direction_entity,h=this.config.instant_direction_entity||d,u=this.config.speed_entity,p=this.config.gust_entity,g=this.config.raffstore_limit_entity,m=this.config.rollo_limit_entity,f=this.config.max_speed&&this.config.max_speed>0?this.config.max_speed:30,b=void 0!==this.config.warn_multiplier?Number(this.config.warn_multiplier):.9,_=null!==(t=this._readNumeric(d,0))&&void 0!==t?t:0,v=null!==(e=this._readNumeric(h,_))&&void 0!==e?e:_,y=this._readNumeric(u),x=null!=y?y:0,w=null!==(i=this._readNumeric(p,0))&&void 0!==i?i:0,k=null!==(s=this._readNumeric(g,0))&&void 0!==s?s:0,$=null!==(n=this._readNumeric(m,0))&&void 0!==n?n:0,M=(null===(l=null===(r=null===(a=null===(o=this.hass)||void 0===o?void 0:o.states)||void 0===a?void 0:a[u])||void 0===r?void 0:r.attributes)||void 0===l?void 0:l.unit_of_measurement)||"km/h",S=((null===(c=this.hass)||void 0===c?void 0:c.language)||navigator.language||"de").toLowerCase().startsWith("de"),C=this._updateUnwrappedAvgDeg(_),E=(mt(v)-mt(_)+540)%360-180,T=[k,$].filter(t=>t>0),A=T.length>0?Math.min(...T):null,P=this._resolveWindLevel(x,w,f,A,b),z=gt[P],I=this._windStatusText(P,x,S),O=Math.min(100,Math.max(0,x/f*100)),D=Math.min(100,Math.max(0,w/f*100)),F=k>0?Math.min(100,k/f*100):null,R=$>0?Math.min(100,$/f*100):null,L=this._layoutMode(this._width,this._height),N="tiny"===L,B="small"===L,H=Boolean(this.config.simple_mode),W=function(t,e){return(e?["N","NNO","NO","ONO","O","OSO","SO","SSO","S","SSW","SW","WSW","W","WNW","NW","NNW"]:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"])[Math.round(mt(t)/22.5)%16]}(_,S),q=Math.round(mt(_)),j=-C/360*100,G=50+E/360*100;return V`
      <ha-card
        class="wind-card ${L} ${H?"simple-mode":""} level-${P}"
        role="button"
        tabindex="0"
        aria-label="${this.config.title||"Wind"}"
        @click=${t=>this._openMoreInfo(u||d,t)}
        @keydown=${t=>this._handleKeyDown(t,u||d)}
      >
        <div class="bg-layer" style="background-color: ${z.base};">
          <div
            class="glow glow-primary"
            style="background-color: ${z.primaryGlow}; opacity: ${z.primaryOpacity};"
          ></div>
          <div
            class="glow glow-accent"
            style="background-color: ${z.accentGlow}; opacity: ${z.accentOpacity};"
          ></div>
        </div>

        <div class="container">
          ${N||H?"":V`
            <div class="header">
              <div class="title">${this.config.title||"Wind"}</div>
              <div class="header-right">
                <div
                  class="metric-pill"
                  title="${S?"Windrichtung":"Wind direction"}"
                  @click=${t=>this._openMoreInfo(d,t)}
                >
                  <ha-icon icon="mdi:compass-outline"></ha-icon>
                  <span>${W} · ${q}°</span>
                </div>
                <div class="wind-status">
                  <span class="dot" style="background: ${z.dotColor};"></span>
                  <span class="status-label">${I}</span>
                </div>
              </div>
            </div>
          `}

          ${H?V`
            <div class="simple-top">
              <div class="speed-reading">
                <span class="speed-val">${void 0!==y?Math.round(x):"--"}</span>
                <span class="speed-unit">${M}</span>
                ${w>0?V`
                  <span class="gust-badge">(${Math.round(w)})</span>
                `:""}
              </div>
              <div class="metric-pill">
                <span class="dot mini-dot" style="background: ${z.dotColor};"></span>
                <span>${W} · ${q}°</span>
              </div>
            </div>
          `:""}

          <!-- Linear Compass Tape Panel -->
          <div
            class="compass-panel"
            @click=${t=>this._openMoreInfo(d,t)}
          >
            <div class="compass-viewport">
              <div class="compass-center-line"></div>
              <div class="compass-marker" style="left: ${G.toFixed(2)}%;"></div>
              <div class="compass-tape" style="transform: translateX(${j.toFixed(3)}%);">
                ${this._renderTapeItems(A,b,S)}
              </div>
            </div>
          </div>

          ${H?"":V`
            <div class="speed-section" @click=${t=>this._openMoreInfo(u,t)}>
              <div class="speed-bar-track">
                ${w>x?V`
                  <div class="speed-bar-gust" style="width: ${D.toFixed(1)}%;"></div>
                `:""}
                <div class="speed-bar-fill fill-${P}" style="width: ${O.toFixed(1)}%;"></div>
                ${null!==F?V`
                  <div
                    class="limit-marker marker-raff ${Math.max(x,w)>=k?"breached":""}"
                    style="left: ${F.toFixed(1)}%;"
                    title="Raffstore: ${Math.round(k)} ${M}"
                  ></div>
                `:""}
                ${null!==R?V`
                  <div
                    class="limit-marker marker-rollo ${Math.max(x,w)>=$?"breached":""}"
                    style="left: ${R.toFixed(1)}%;"
                    title="Rollo: ${Math.round($)} ${M}"
                  ></div>
                `:""}
              </div>

              <div class="speed-footer">
                <div class="speed-meta">
                  ${w>0?V`
                    <div class="meta-chip" @click=${t=>this._openMoreInfo(p,t)}>
                      <span class="meta-key">${S?"Böen":"Gust"}</span>
                      <span class="meta-val">${Math.round(w)} ${M}</span>
                    </div>
                  `:""}
                  ${!N&&!B&&k>0?V`
                    <div
                      class="meta-chip ${Math.max(x,w)>=k?"chip-alert":""}"
                      @click=${t=>this._openMoreInfo(g,t)}
                    >
                      <span class="meta-key">Raff</span>
                      <span class="meta-val">${Math.round(k)}</span>
                    </div>
                  `:""}
                  ${!N&&!B&&$>0?V`
                    <div
                      class="meta-chip ${Math.max(x,w)>=$?"chip-alert":""}"
                      @click=${t=>this._openMoreInfo(m,t)}
                    >
                      <span class="meta-key">Rollo</span>
                      <span class="meta-val">${Math.round($)}</span>
                    </div>
                  `:""}
                </div>

                <div class="speed-reading">
                  <span class="speed-val">${void 0!==y?Math.round(x):"--"}</span>
                  <span class="speed-unit">${M}</span>
                </div>
              </div>
            </div>
          `}
        </div>
      </ha-card>
    `}static get styles(){return o`
      :host {
        display: block;
        width: 100%;
        height: 100%;
        isolation: isolate;
      }

      ha-card.wind-card {
        width: 100%;
        height: 100%;
        position: relative;
        overflow: hidden;
        box-sizing: border-box;
        background: transparent;
        color: #ffffff;
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: var(--ha-card-box-shadow, none);
        border: none;
        cursor: pointer;
        container-type: inline-size;
      }

      ha-card.wind-card:focus-visible {
        outline: 2px solid rgba(255, 255, 255, 0.8);
        outline-offset: 2px;
      }

      /* Surface & radial glow masks (aligned with SimpleClimate / EnergyFlow / Weather) */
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
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.22));
      }
      .glow {
        position: absolute;
        inset: 0;
        transition: background-color 1s ease, opacity 1s ease;
      }
      .glow-primary {
        -webkit-mask-image: radial-gradient(72% 64% at 18% 8%, #000 12%, transparent 100%);
        mask-image: radial-gradient(72% 64% at 18% 8%, #000 12%, transparent 100%);
      }
      .glow-accent {
        -webkit-mask-image: radial-gradient(68% 58% at 88% 94%, #000 10%, transparent 100%);
        mask-image: radial-gradient(68% 58% at 88% 94%, #000 10%, transparent 100%);
      }

      .container {
        position: relative;
        z-index: 1;
        height: 100%;
        padding: clamp(12px, 4cqi, 18px);
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: clamp(8px, 2.4cqi, 12px);
        min-height: 0;
        overflow: hidden;
      }

      /* Header */
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex: 0 0 auto;
        min-width: 0;
      }
      .title {
        font-size: clamp(0.78rem, 3.4cqi, 1.05rem);
        font-weight: 500;
        opacity: 0.92;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .header-right {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-left: auto;
        min-width: 0;
      }
      .metric-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 8px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.24);
        font-size: clamp(0.6rem, 2.2cqi, 0.74rem);
        font-weight: 400;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .metric-pill ha-icon {
        --mdc-icon-size: clamp(12px, 2.8cqi, 14px);
        width: clamp(12px, 2.8cqi, 14px);
        height: clamp(12px, 2.8cqi, 14px);
        opacity: 0.8;
      }
      .wind-status {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: clamp(0.66rem, 2.4cqi, 0.84rem);
        font-weight: 500;
        white-space: nowrap;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
      }
      .dot {
        flex: 0 0 auto;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.22);
      }
      .dot.mini-dot {
        width: 7px;
        height: 7px;
      }

      /* Compass Glass Panel */
      .compass-panel {
        flex: 1 1 auto;
        min-height: 54px;
        border-radius: 14px;
        background: rgba(0, 0, 0, 0.22);
        padding: 4px 0;
        box-sizing: border-box;
        overflow: hidden;
        position: relative;
      }
      .compass-viewport {
        position: relative;
        width: 100%;
        height: 100%;
        overflow: hidden;
        -webkit-mask-image: linear-gradient(to right, transparent, #000 11%, #000 89%, transparent);
        mask-image: linear-gradient(to right, transparent, #000 11%, #000 89%, transparent);
      }
      .compass-tape {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 50%;
        width: 100%;
        transition: transform 0.6s cubic-bezier(0.25, 0.1, 0.25, 1);
        will-change: transform;
      }

      .compass-center-line {
        position: absolute;
        left: 50%;
        bottom: 0;
        width: 1.5px;
        height: 14px;
        transform: translateX(-50%);
        background: rgba(255, 255, 255, 0.48);
        border-radius: 1px;
        z-index: 4;
        pointer-events: none;
      }

      .compass-marker {
        position: absolute;
        top: 0;
        width: 2px;
        height: 6px;
        background: #ff7b6b;
        border-radius: 1px;
        transform: translateX(-50%);
        z-index: 10;
        transition: left 0.55s cubic-bezier(0.25, 0.1, 0.25, 1);
        pointer-events: none;
      }
      .compass-marker::after {
        content: '';
        position: absolute;
        bottom: -5px;
        left: 50%;
        transform: translateX(-50%);
        width: 0;
        height: 0;
        border-left: 4.5px solid transparent;
        border-right: 4.5px solid transparent;
        border-top: 5.5px solid #ff7b6b;
      }

      .compass-label {
        position: absolute;
        transform: translateX(-50%);
        line-height: 1;
        user-select: none;
        pointer-events: none;
        z-index: 3;
      }
      .compass-label.cardinal {
        top: 16px;
        font-size: clamp(0.75rem, 3.6cqi, 1.05rem);
        font-weight: 500;
        color: rgba(255, 255, 255, 0.92);
        letter-spacing: 0.04em;
      }
      .compass-label.intercardinal {
        top: 18px;
        font-size: clamp(0.54rem, 2.2cqi, 0.68rem);
        font-weight: 400;
        color: rgba(255, 255, 255, 0.45);
        letter-spacing: 0.03em;
      }

      .compass-tick {
        position: absolute;
        top: 34px;
        width: 1px;
        border-radius: 0.5px;
        background: rgba(255, 255, 255, 0.32);
        z-index: 2;
        pointer-events: none;
      }
      .compass-tick.tick-med {
        height: 9px;
        opacity: 0.55;
      }
      .compass-tick.tick-min {
        height: 5px;
        opacity: 0.26;
      }

      /* 24h Histogram Bars */
      .hist-bar {
        position: absolute;
        bottom: 0;
        border-radius: 3px 3px 0 0;
        pointer-events: none;
        z-index: 1;
        transition: height 0.4s ease, opacity 0.3s ease;
      }
      .hist-bar.hist-normal {
        background: linear-gradient(to top, rgba(91, 227, 216, 0.55), #7cb5ff);
      }
      .hist-bar.hist-warn {
        background: linear-gradient(to top, rgba(255, 183, 101, 0.65), #ffd56b);
      }
      .hist-bar.hist-alert {
        background: linear-gradient(to top, rgba(255, 91, 79, 0.75), #ff8a7a);
      }

      /* Speed Bar + Reading Footer */
      .speed-section {
        display: flex;
        flex-direction: column;
        gap: clamp(6px, 1.8cqi, 10px);
        flex: 0 0 auto;
      }
      .speed-bar-track {
        position: relative;
        width: 100%;
        height: 6px;
        background: rgba(255, 255, 255, 0.16);
        border-radius: 3px;
        overflow: visible;
      }
      .speed-bar-gust {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        background: rgba(255, 255, 255, 0.28);
        border-radius: 3px;
        transition: width 0.5s ease;
      }
      .speed-bar-fill {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        border-radius: 3px;
        transition: width 0.5s ease;
      }
      .speed-bar-fill.fill-calm,
      .speed-bar-fill.fill-moderate,
      .speed-bar-fill.fill-strong {
        background: linear-gradient(90deg, #5be3d8 0%, #7cb5ff 100%);
      }
      .speed-bar-fill.fill-warn {
        background: linear-gradient(90deg, #ffb765 0%, #ffd56b 100%);
      }
      .speed-bar-fill.fill-alert {
        background: linear-gradient(90deg, #ff5b4f 0%, #ff8a7a 100%);
      }

      .limit-marker {
        position: absolute;
        top: -4px;
        bottom: -4px;
        width: 2px;
        border-radius: 1px;
        background: rgba(255, 255, 255, 0.85);
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
        transform: translateX(-50%);
        pointer-events: none;
        z-index: 5;
      }
      .limit-marker.marker-raff {
        background: #ffd56b;
      }
      .limit-marker.marker-rollo {
        background: #ff8a7a;
      }
      .limit-marker.breached {
        box-shadow: 0 0 6px rgba(255, 138, 122, 0.9);
      }

      .speed-footer {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 8px;
        min-width: 0;
      }
      .speed-meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .meta-chip {
        display: inline-flex;
        align-items: baseline;
        gap: 4px;
        padding: 3px 8px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.24);
        font-size: clamp(0.58rem, 2.1cqi, 0.72rem);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .meta-chip.chip-alert {
        background: rgba(255, 91, 79, 0.34);
        color: #ffd6d2;
      }
      .meta-key {
        text-transform: uppercase;
        letter-spacing: 0.03em;
        opacity: 0.68;
      }
      .meta-val {
        font-weight: 500;
        opacity: 0.95;
      }

      .speed-reading {
        display: inline-flex;
        align-items: baseline;
        gap: 4px;
        flex: 0 0 auto;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
        font-variant-numeric: tabular-nums;
      }
      .speed-val {
        font-size: clamp(1.7rem, 10cqi, 3rem);
        font-weight: 200;
        line-height: 0.96;
        letter-spacing: -0.03em;
      }
      .speed-unit {
        font-size: clamp(0.75rem, 3.2cqi, 1.05rem);
        font-weight: 300;
        opacity: 0.78;
      }
      .gust-badge {
        font-size: clamp(0.72rem, 3cqi, 0.95rem);
        font-weight: 300;
        opacity: 0.72;
        margin-left: 2px;
      }

      /* Simple Mode */
      .simple-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex: 0 0 auto;
      }
      ha-card.simple-mode .speed-val {
        font-size: clamp(1.6rem, 11cqi, 2.6rem);
      }

      /* Small & Tiny Modes */
      ha-card.small .container {
        padding: 10px 14px;
        gap: 6px;
      }
      ha-card.small .speed-val {
        font-size: clamp(1.5rem, 9cqi, 2.2rem);
      }
      ha-card.tiny .container {
        padding: 8px 10px;
        gap: 6px;
      }
      ha-card.tiny .compass-panel {
        min-height: 44px;
      }
      ha-card.tiny .speed-val {
        font-size: clamp(1.35rem, 11cqi, 1.9rem);
      }
    `}}customElements.get("slick-wind-compass-card")||customElements.define("slick-wind-compass-card",ft);class bt extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){if(!this._config||!this.hass)return;const e={...this._config,...t.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return V``;return V`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${[{name:"title",label:"Titel",selector:{text:{}}},{name:"direction_entity",label:"Windrichtung (Durchschnitt, °)",selector:{entity:{domain:"sensor"}}},{name:"instant_direction_entity",label:"Windrichtung (Aktuell, optional)",selector:{entity:{domain:"sensor"}}},{name:"speed_entity",label:"Windgeschwindigkeit",selector:{entity:{domain:"sensor"}}},{name:"gust_entity",label:"Windböen (optional)",selector:{entity:{domain:"sensor"}}},{name:"max_speed",label:"Skala Maximum",selector:{number:{mode:"box",min:1}}},{name:"raffstore_limit_entity",label:"Raffstore-Limit (optional)",selector:{entity:{domain:["sensor","input_number","number"]}}},{name:"rollo_limit_entity",label:"Rollo-Limit (optional)",selector:{entity:{domain:["sensor","input_number","number"]}}},{name:"warn_multiplier",label:"Warnschwelle (z. B. 0.9 = 90 %)",selector:{number:{mode:"box",min:.1,max:1,step:.05}}},{name:"bucket_size",label:"Historien-Raster (Grad, z. B. 5 oder 10)",selector:{number:{mode:"box",min:5,max:45,step:5}}},{name:"show_history",label:"24h-Windhistorie anzeigen",selector:{boolean:{}}},{name:"simple_mode",label:"Kompakt-Modus (Simple Mode)",selector:{boolean:{}}}]}
        .computeLabel=${t=>t.label||t.name}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}customElements.get("slick-wind-compass-editor")||customElements.define("slick-wind-compass-editor",bt),window.customCards=window.customCards||[],window.customCards.push({type:"slick-wind-compass-card",name:"Slick Wind Compass",preview:!0,description:"Slick linear wind direction compass with 24h history, gust bar, and blind limit alerts."});const _t=o`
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
`;function vt(t,e){t.toggleAttribute("lite",!0===e.lite)}function yt(t,e,i){const s=parseInt(t.slice(1),16),n=parseInt(e.slice(1),16),o=t=>{const e=s>>t&255,o=n>>t&255;return Math.round(e+(o-e)*i)};return`rgb(${o(16)}, ${o(8)}, ${o(0)})`}console.info("%c MINI-WEATHER-CARD %c 0.3.0 ","color: white; background: #2980b9; font-weight: 700;","color: #2980b9; background: white; font-weight: 700;");const xt={sunny:"mdi:weather-sunny","clear-night":"mdi:weather-night",partlycloudy:"mdi:weather-partly-cloudy",cloudy:"mdi:weather-cloudy",rainy:"mdi:weather-rainy",pouring:"mdi:weather-pouring",fog:"mdi:weather-fog",hail:"mdi:weather-hail",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant",exceptional:"mdi:alert-circle-outline"},wt={sunny:"Sonnig","clear-night":"Klar",partlycloudy:"Teilw. bewölkt",cloudy:"Bewölkt",rainy:"Regen",pouring:"Starkregen",fog:"Nebel",hail:"Hagel",snowy:"Schnee","snowy-rainy":"Schneeregen",lightning:"Gewitter","lightning-rainy":"Gewitter & Regen",windy:"Windig","windy-variant":"Stürmisch",exceptional:"Unwetter"},kt={sunny:"Sunny","clear-night":"Clear",partlycloudy:"Partly cloudy",cloudy:"Cloudy",rainy:"Rainy",pouring:"Pouring",fog:"Fog",hail:"Hail",snowy:"Snowy","snowy-rainy":"Sleet",lightning:"Lightning","lightning-rainy":"Thunderstorm",windy:"Windy","windy-variant":"Windy",exceptional:"Exceptional"},$t={clear:"#ffd56b",cloudy:"#b6c9d9",rain:"#7cb5ff",storm:"#b49cff",snow:"#7ce8ff",fog:"#cfd8dc"};class Mt extends lt{constructor(){super(...arguments),this._forecast=null,this._forecastKey="",this._activeMode="daily",this._cardHeight=0,this._cardWidth=0,this._forecastRequestToken=0,this._feedEntityReady=!1,this._entityIds=new Set,this._lastValidValues=new Map,this._lastTimeOfDay="day",this._onVisibilityChange=()=>{document.hidden?this._clearPollTimer():this.isConnected&&!this._forecastUnsub&&this.hass&&this.config&&this._setupForecastFeed()}}static get properties(){return{hass:{attribute:!1},config:{state:!0},_forecast:{state:!0},_activeMode:{state:!0},_cardWidth:{state:!0},_cardHeight:{state:!0}}}static getConfigElement(){return document.createElement("slick-minimal-weather-card-editor")}static getStubConfig(t){let e="";if(null==t?void 0:t.states){const i=Object.keys(t.states).filter(t=>t.startsWith("weather."));i.length>0&&(e=i[0])}return{type:"custom:slick-minimal-weather-card",entity:e,title:"Wetter",mode:"daily",show_forecast:!0,show_details:!0}}getCardSize(){return 3}getGridOptions(){return{rows:4,columns:12,min_rows:2,min_columns:3}}getLayoutOptions(){return{grid_rows:4,grid_columns:6,grid_min_rows:2,grid_min_columns:3}}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibilityChange),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const t=Math.round(e.contentRect.width),i=Math.round(e.contentRect.height);if(t<=0||i<=0)continue;const s=this._layoutMode(this._cardWidth,this._cardHeight),n=this._layoutMode(t,i);(0===this._cardWidth||s!==n||Math.abs(t-this._cardWidth)>=14||Math.abs(i-this._cardHeight)>=8)&&(this._cardWidth=t,this._cardHeight=i)}}),this._resizeObserver.observe(this),this.hass&&this.config&&this._setupForecastFeed()}disconnectedCallback(){var t;document.removeEventListener("visibilitychange",this._onVisibilityChange),null===(t=this._resizeObserver)||void 0===t||t.disconnect(),this._resizeObserver=void 0,this._teardownForecastFeed(),super.disconnectedCallback()}setConfig(t){if(!t)throw new Error("Invalid configuration");const e={title:"Wetter",mode:"daily",sun_entity:"sun.sun",show_forecast:!0,show_details:!0,...t};if(e.mode&&!["daily","hourly"].includes(e.mode))throw new Error(`Invalid mode: ${e.mode}. Expected 'daily' or 'hourly'.`);const i=!this.config||this.config.mode!==e.mode,s=!this.config||this.config.entity!==e.entity;this.config=e,vt(this,e),i&&(this._activeMode=e.mode||"daily"),this._entityIds=ht(this.config),this.config.sun_entity&&this._entityIds.add(this.config.sun_entity),(s||i)&&(this._forecast=null,this._forecastKey="",this.isConnected&&this.hass&&this._setupForecastFeed())}shouldUpdate(t){var e;if(!ut(t,this.hass,this._entityIds))return!1;if(1===t.size&&t.has("hass")){const i=t.get("hass");if(i&&this.hass&&i.localize===this.hass.localize&&i.themes===this.hass.themes){const t=(null===(e=this.config)||void 0===e?void 0:e.sun_entity)||"sun.sun";let s=!1;for(const e of this._entityIds)if(e!==t&&i.states[e]!==this.hass.states[e]){s=!0;break}if(!s){if(this._resolveTimeOfDay()===this._lastTimeOfDay)return!1}}}return!0}updated(t){super.updated(t),this._lastTimeOfDay=this._resolveTimeOfDay();if(this._isEntityReady()){if(!this._feedEntityReady&&this.isConnected)return void this._setupForecastFeed()}else this._feedEntityReady=!1;if((t.has("hass")&&!t.get("hass")||t.has("config")||t.has("_activeMode"))&&this.isConnected&&this.hass&&this.config){const t=`${this.config.entity||""}:${this._activeMode}`;this._forecastKey!==t&&this._setupForecastFeed()}}_isEntityReady(){var t,e,i;const s=null===(i=null===(t=this.hass)||void 0===t?void 0:t.states[(null===(e=this.config)||void 0===e?void 0:e.entity)||""])||void 0===i?void 0:i.state;return void 0!==s&&"unavailable"!==s}_clearPollTimer(){void 0!==this._forecastInterval&&(window.clearInterval(this._forecastInterval),this._forecastInterval=void 0)}_teardownForecastFeed(){if(this._clearPollTimer(),this._forecastUnsub){try{Promise.resolve(this._forecastUnsub()).catch(()=>{})}catch{}this._forecastUnsub=void 0}}async _setupForecastFeed(){var t,e,i;this._teardownForecastFeed();const s=null===(t=this.config)||void 0===t?void 0:t.entity,n=this._activeMode||"daily",o=`${s||""}:${n}`;if(this._forecastKey=o,this._feedEntityReady=this._isEntityReady(),!this.hass||!s||!1===(null===(e=this.config)||void 0===e?void 0:e.show_forecast))return void(this._forecast=[]);if(!this.hass.states[s])return void(this._forecast=[]);const a=++this._forecastRequestToken,r=null===(i=this.hass.connection)||void 0===i?void 0:i.subscribeMessage;if("function"==typeof r)try{const t=await r.call(this.hass.connection,t=>{if(a!==this._forecastRequestToken)return;const e=this._normalizeForecast(null==t?void 0:t.forecast);(e.length>0||null===this._forecast)&&(this._forecast=e)},{type:"weather/subscribe_forecast",forecast_type:n,entity_id:s});if(a!==this._forecastRequestToken)return void("function"==typeof t&&t());if("function"==typeof t)return void(this._forecastUnsub=t)}catch{}await this._fetchForecastOnce(s,n,a),a===this._forecastRequestToken&&this.isConnected&&!document.hidden&&(this._clearPollTimer(),this._forecastInterval=window.setInterval(()=>{var t;!document.hidden&&(null===(t=this.config)||void 0===t?void 0:t.entity)&&this._fetchForecastOnce(this.config.entity,this._activeMode,this._forecastRequestToken)},9e5))}async _fetchForecastOnce(t,e,i){var s;if(!this.hass)return;const n=this.hass.states[t],o="daily"===e?this._normalizeForecast(null===(s=null==n?void 0:n.attributes)||void 0===s?void 0:s.forecast):[];if("function"==typeof this.hass.callWS)try{const s=await this.hass.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:e},target:{entity_id:t},return_response:!0});if(i!==this._forecastRequestToken)return;const n=this._normalizeForecast(this._extractForecastResponse(s,t));if(n.length>0)return void(this._forecast=n)}catch{}if("function"==typeof this.hass.callApi)try{const s=await this.hass.callApi("POST","services/weather/get_forecasts?return_response",{entity_id:t,type:e});if(i!==this._forecastRequestToken)return;const n=this._normalizeForecast(this._extractForecastResponse(s,t));return void(this._forecast=n.length>0?n:o)}catch(t){console.error("MiniWeatherCard: Forecast fetch failed",t)}i===this._forecastRequestToken&&(this._forecast=o)}_toOptionalNumber(t){if("number"==typeof t&&Number.isFinite(t))return t;if("string"==typeof t&&""!==t.trim()){const e=Number(t);if(Number.isFinite(e))return e}}_normalizeForecast(t){if(!Array.isArray(t))return[];const e=[];for(const i of t){if(!i||"object"!=typeof i)continue;const t=i,s="string"==typeof t.datetime?t.datetime:null;if(!s)continue;const n={datetime:s,condition:"string"==typeof t.condition?t.condition:""},o=this._toOptionalNumber(t.temperature),a=this._toOptionalNumber(t.temp_max),r=this._toOptionalNumber(t.templow),l=this._toOptionalNumber(t.temp_min),c=this._toOptionalNumber(t.precipitation),d=this._toOptionalNumber(t.precipitation_probability),h=this._toOptionalNumber(t.wind_speed),u=this._toOptionalNumber(t.humidity);void 0!==o&&(n.temperature=o),void 0!==a&&(n.temp_max=a),void 0!==r&&(n.templow=r),void 0!==l&&(n.temp_min=l),void 0!==c&&(n.precipitation=c),void 0!==d&&(n.precipitation_probability=d),void 0!==h&&(n.wind_speed=h),void 0!==u&&(n.humidity=u),e.push(n)}return e}_extractForecastResponse(t,e){var i,s,n,o,a,r,l,c;if(null===(s=null===(i=null==t?void 0:t.response)||void 0===i?void 0:i[e])||void 0===s?void 0:s.forecast)return t.response[e].forecast;if(null===(o=null===(n=null==t?void 0:t.service_response)||void 0===n?void 0:n[e])||void 0===o?void 0:o.forecast)return t.service_response[e].forecast;if(null===(a=null==t?void 0:t[e])||void 0===a?void 0:a.forecast)return t[e].forecast;if(Array.isArray(t))for(const i of t){if(null===(l=null===(r=null==i?void 0:i.service_response)||void 0===r?void 0:r[e])||void 0===l?void 0:l.forecast)return i.service_response[e].forecast;if(null===(c=null==i?void 0:i[e])||void 0===c?void 0:c.forecast)return i[e].forecast}return[]}_layoutMode(t,e){return e>0&&(e<120||t<185)?"tiny":e>0&&e<200?"small":"large"}_getNumericSensorOrFallback(t,e,i){var s,n;if(t&&(null===(n=null===(s=this.hass)||void 0===s?void 0:s.states)||void 0===n?void 0:n[t])){const e=this._toOptionalNumber(this.hass.states[t].state);if(void 0!==e)return this._lastValidValues.set(i,e),e}const o=this._toOptionalNumber(e);return void 0!==o?(this._lastValidValues.set(i,o),o):this._lastValidValues.get(i)}_getCurrentTemperature(){var t,e,i,s,n;const o=(null===(t=this.config)||void 0===t?void 0:t.entity)?null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[this.config.entity]:void 0;return this._getNumericSensorOrFallback(null===(s=this.config)||void 0===s?void 0:s.temp_sensor,null===(n=null==o?void 0:o.attributes)||void 0===n?void 0:n.temperature,"temp")}_isFahrenheit(){var t,e,i,s,n,o,a,r,l,c,d,h;const u=(null===(t=this.config)||void 0===t?void 0:t.entity)?null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[this.config.entity]:void 0,p=null===(s=null==u?void 0:u.attributes)||void 0===s?void 0:s.temperature_unit,g=(null===(n=this.config)||void 0===n?void 0:n.temp_sensor)?null===(l=null===(r=null===(a=null===(o=this.hass)||void 0===o?void 0:o.states)||void 0===a?void 0:a[this.config.temp_sensor])||void 0===r?void 0:r.attributes)||void 0===l?void 0:l.unit_of_measurement:void 0,m=null===(h=null===(d=null===(c=this.hass)||void 0===c?void 0:c.config)||void 0===d?void 0:d.unit_system)||void 0===h?void 0:h.temperature;return String(g||p||m||"°C").toUpperCase().includes("F")}_toCelsius(t){if(void 0!==t)return this._isFahrenheit()?5*(t-32)/9:t}_resolveTimeOfDay(){var t,e,i;const s=(null===(t=this.config)||void 0===t?void 0:t.sun_entity)||"sun.sun",n=null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[s];return(null==n?void 0:n.attributes)&&"number"==typeof n.attributes.elevation?(o=n.attributes.elevation,a=Boolean(n.attributes.rising),o<-10?"night":o<2?a?"dawn":"dusk":o<18?a?"morning":"afternoon":"day"):"day";var o,a}_getIcon(t){return xt[t]||"mdi:weather-cloudy"}_localizeCondition(t){var e,i;if(!t)return"";if("function"==typeof(null===(e=this.hass)||void 0===e?void 0:e.localize)){const e=this.hass.localize(`component.weather.entity_component._.state.${t}`);if(e)return e}return(((null===(i=this.hass)||void 0===i?void 0:i.language)||navigator.language||"de").toLowerCase().startsWith("de")?wt:kt)[t]||t}_getForecastBounds(t){var e,i;let s=1/0,n=-1/0;for(const o of t){const t=null!==(e=o.temperature)&&void 0!==e?e:o.temp_max,a=null!==(i=o.templow)&&void 0!==i?i:o.temp_min;void 0!==a&&a<s&&(s=a),void 0!==t&&t>n&&(n=t),void 0===a&&void 0!==t&&t<s&&(s=t)}return Number.isFinite(s)||(s=0),Number.isFinite(n)||(n=s+1),n<=s&&(n=s+1),{min:s,max:n}}_getBarScaleStyles(t,e,i,s){const n=Math.max(s-i,.5),o=this._isFahrenheit()?5:-15,a=(this._isFahrenheit()?95:35)-o,r=Math.min(t,e),l=Math.max(t,e),c=Math.min(Math.max((r-i)/n*100,0),100),d=Math.min(Math.max((l-i)/n*100,c),100),h=Math.min(Math.max((r-o)/a*100,0),100),u=Math.min(Math.max((l-o)/a*100,h),100),p=Math.max(u-h,4),g=100/p*100,m=h/p*100;return{windowStyle:`left:${c.toFixed(2)}%;right:${(100-d).toFixed(2)}%`,scaleStyle:`width:${g.toFixed(1)}%;left:-${m.toFixed(1)}%`}}_isSameLocalDay(t,e){return t.getFullYear()===e.getFullYear()&&t.getMonth()===e.getMonth()&&t.getDate()===e.getDate()}_formatDayLabel(t,e){var i,s;if(Number.isNaN(t.getTime()))return"";const n=((null===(i=this.hass)||void 0===i?void 0:i.language)||navigator.language||"de").toLowerCase();return this._isSameLocalDay(t,e)?n.startsWith("de")?"Heute":"Today":t.toLocaleDateString((null===(s=this.hass)||void 0===s?void 0:s.language)||navigator.language||"de-DE",{weekday:"short"}).replace(/\.$/,"")}_openMoreInfo(t,e){var i;null==e||e.stopPropagation();const s=t||(null===(i=this.config)||void 0===i?void 0:i.entity);s&&this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:s}}))}_handleKeyDown(t,e){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._openMoreInfo(e,t))}_toggleMode(t){t.stopPropagation(),this._activeMode="daily"===this._activeMode?"hourly":"daily"}_computeMaxForecastRows(t){if(!1===this.config.show_forecast||"tiny"===t)return 0;if("number"==typeof this.config.forecast_rows&&this.config.forecast_rows>=0)return Math.floor(this.config.forecast_rows);if(this._cardHeight<=0)return 5;const e="small"===t?88:122,i=this._cardHeight-e;if(i<34)return 0;const s="small"===t?24:26;return Math.max(0,Math.min(8,Math.floor((i-12)/s)))}_renderRow(t,e,i,s,n,o,a){var r,l,c;const d=new Date(t.datetime),h="hourly"===this._activeMode,u=(null===(r=this.hass)||void 0===r?void 0:r.language)||navigator.language||"de-DE",p=Number.isNaN(d.getTime())?"":h?d.toLocaleTimeString(u,{hour:"2-digit",minute:"2-digit"}):this._formatDayLabel(d,a),g=!h&&0===e&&!Number.isNaN(d.getTime())&&this._isSameLocalDay(d,a),m=null!==(l=t.temperature)&&void 0!==l?l:t.temp_max,f=null!==(c=t.templow)&&void 0!==c?c:t.temp_min,b=t.precipitation_probability,_=o&&void 0!==b&&b>=10;if(h){if(void 0===m)return V``;const e=Math.min(Math.max((m-i)/Math.max(s-i,.5)*100,6),100),n=this._getBarScaleStyles(i,m,i,s);return V`
        <div class="forecast-row hourly-row ${o?"with-rain":""}">
          <span class="day-name">${p}</span>
          <span class="icon-small"><ha-icon icon="${this._getIcon(t.condition)}"></ha-icon></span>
          ${o?V`
            <span class="rain-prob">${_?`${Math.round(b)}%`:""}</span>
          `:""}
          <div class="hourly-bar-wrap">
            <div class="bar-track">
              <div class="bar-fill-window" style="left:0%;right:${(100-e).toFixed(2)}%">
                <div class="bar-fill-scale" style="${n.scaleStyle}"></div>
              </div>
            </div>
            <span class="val-high">${Math.round(m)}°</span>
          </div>
        </div>
      `}if(void 0===m&&void 0===f)return V``;const v=null!=f?f:m,y=null!=m?m:f,x=this._getBarScaleStyles(v,y,i,s),w=Math.max(s-i,.5),k=g&&void 0!==n?Math.min(Math.max((n-i)/w*100,2),98):void 0;return V`
      <div class="forecast-row daily-row ${g?"is-today":""} ${o?"with-rain":""}">
        <span class="day-name">${p}</span>
        <span class="icon-small"><ha-icon icon="${this._getIcon(t.condition)}"></ha-icon></span>
        ${o?V`
          <span class="rain-prob">${_?`${Math.round(b)}%`:""}</span>
        `:""}
        <div class="bars">
          <span class="val-low">${void 0!==f?`${Math.round(f)}°`:"--"}</span>
          <div class="bar-track">
            <div class="bar-fill-window" style="${x.windowStyle}">
              <div class="bar-fill-scale" style="${x.scaleStyle}"></div>
            </div>
            ${void 0!==k?V`
              <span class="temp-now-dot" style="left: ${k.toFixed(2)}%;"></span>
            `:""}
          </div>
          <span class="val-high">${Math.round(y)}°</span>
        </div>
      </div>
    `}render(){var t,e,i,s,n,o,a,r;if(!this.config||!this.hass)return V``;const l=this.config.entity?this.hass.states[this.config.entity]:void 0,c=(null==l?void 0:l.state)&&"unknown"!==l.state&&"unavailable"!==l.state?l.state:"",d=function(t){switch(t){case"lightning":case"lightning-rainy":case"exceptional":return"storm";case"rainy":case"pouring":return"rain";case"snowy":case"snowy-rainy":case"hail":return"snow";case"fog":return"fog";case"cloudy":case"windy":case"windy-variant":return"cloudy";default:return"clear"}}(c),h=this._resolveTimeOfDay(),u=this._getCurrentTemperature(),p=function(t,e,i){const s={night:{base:"#182334",sky:"#2d4b7d",skyOp:.72},dawn:{base:"#2b3047",sky:"#c46b3b",skyOp:.78},morning:{base:"#1e4a6e",sky:"#308bc2",skyOp:.74},day:{base:"#1d527c",sky:"#3692cc",skyOp:.76},afternoon:{base:"#244b6d",sky:"#bf7939",skyOp:.7},dusk:{base:"#2c2946",sky:"#a84d5e",skyOp:.76}};let n=s[t].base,o=s[t].sky,a=s[t].skyOp,r="transparent",l=0;return"cloudy"===e?(n="night"===t?"#1c2630":"#31414e",o="night"===t?"#2e4154":"#4e677a",a=.62):"fog"===e?(n="night"===t?"#202930":"#37444c",o="#5c6f7a",a=.58):"rain"===e?(n="night"===t?"#17232f":"#223747",o="#2a5a78",a=.68,r="#237299",l=.62):"storm"===e?(n="#23243b",o="#5a409c",a=.74,r="#3b4a8c",l=.65):"snow"===e&&(n="night"===t?"#1a2938":"#263f54",o="#488db0",a=.68,r="#5aa8c9",l=.52),void 0!==i&&Number.isFinite(i)&&(i<=0&&0===l?(r="#3e8fb5",l=.45):i>=28&&"clear"===e&&(r="#b5562b",l=.52)),{base:n,skyGlow:o,skyOpacity:a,accentGlow:r,accentOpacity:l}}(h,d,this._toCelsius(u)),g=this._layoutMode(this._cardWidth,this._cardHeight),m="tiny"===g,f="small"===g,b=!1!==this.config.show_details&&!m&&(0===this._cardWidth||this._cardWidth>=230),_=this._getNumericSensorOrFallback(this.config.humidity_sensor,null===(t=null==l?void 0:l.attributes)||void 0===t?void 0:t.humidity,"humidity"),v=this._getNumericSensorOrFallback(this.config.wind_sensor,null===(e=null==l?void 0:l.attributes)||void 0===e?void 0:e.wind_speed,"wind"),y=this.config.wind_sensor&&(null===(s=null===(i=this.hass.states[this.config.wind_sensor])||void 0===i?void 0:i.attributes)||void 0===s?void 0:s.unit_of_measurement)||(null===(n=null==l?void 0:l.attributes)||void 0===n?void 0:n.wind_speed_unit)||"km/h",x=this._forecast||[],w=this._computeMaxForecastRows(g),k=w>0?x.slice(0,w):[],$=!1!==this.config.show_forecast&&w>0,M=this._getForecastBounds(k.length?k:x);let S,C;if(x.length>0)if("daily"===this._activeMode){const t=x[0];S=null!==(o=t.temperature)&&void 0!==o?o:t.temp_max,C=null!==(a=t.templow)&&void 0!==a?a:t.temp_min}else{const t=x.slice(0,8),e=this._getForecastBounds(t);S=e.max,C=e.min}const E=void 0!==this.config.title?this.config.title:(null===(r=null==l?void 0:l.attributes)||void 0===r?void 0:r.friendly_name)||"Wetter",T=this._localizeCondition(c),A=$t[d],P=void 0!==u?`${Math.round(u)}`:"--",z=(0===this._cardWidth||this._cardWidth>=240)&&k.some(t=>{var e;return(null!==(e=t.precipitation_probability)&&void 0!==e?e:0)>=10}),I=new Date,O=(this.hass.language||navigator.language||"de").toLowerCase().startsWith("de");return V`
      <ha-card
        class="weather-card ${g}"
        role="button"
        tabindex="0"
        aria-label="${E||"Wetter"}"
        @click=${t=>this._openMoreInfo(this.config.entity,t)}
        @keydown=${t=>this._handleKeyDown(t,this.config.entity)}
      >
        ${this.config.lite?V`
          <div class="bg-layer" style="background-color: ${yt(p.base,p.skyGlow,.35*p.skyOpacity)};"></div>
        `:V`
          <div class="bg-layer" style="background-color: ${p.base};">
            <div
              class="glow glow-sky"
              style="background-color: ${p.skyGlow}; opacity: ${p.skyOpacity};"
            ></div>
            <div
              class="glow glow-accent"
              style="background-color: ${p.accentGlow}; opacity: ${p.accentOpacity};"
            ></div>
          </div>
        `}

        <div class="container">
          ${m||!E&&!b?"":V`
            <div class="top-bar">
              ${E?V`<div class="title">${E}</div>`:V`<div></div>`}
              <div class="top-pills">
                ${b&&void 0!==_?V`
                  <div
                    class="metric-pill"
                    title="Luftfeuchtigkeit"
                    @click=${t=>this._openMoreInfo(this.config.humidity_sensor||this.config.entity,t)}
                  >
                    <ha-icon icon="mdi:water-percent"></ha-icon>
                    <span>${Math.round(_)}%</span>
                  </div>
                `:""}
                ${b&&void 0!==v&&(0===this._cardWidth||this._cardWidth>=295)?V`
                  <div
                    class="metric-pill"
                    title="Wind"
                    @click=${t=>this._openMoreInfo(this.config.wind_sensor||this.config.entity,t)}
                  >
                    <ha-icon icon="mdi:weather-windy"></ha-icon>
                    <span>${Math.round(v)} ${y}</span>
                  </div>
                `:""}
                ${$?V`
                  <button
                    type="button"
                    class="metric-pill mode-btn"
                    title="${"daily"===this._activeMode?O?"Auf stündlich wechseln":"Switch to hourly":O?"Auf täglich wechseln":"Switch to daily"}"
                    @click=${t=>this._toggleMode(t)}
                  >
                    ${"daily"===this._activeMode?O?"Tage":"Daily":"24h"}
                  </button>
                `:""}
              </div>
            </div>
          `}

          <div class="hero">
            <div class="hero-left">
              <div
                class="temp-big ${this.config.temp_sensor?"interactive-val":""}"
                @click=${t=>this.config.temp_sensor?this._openMoreInfo(this.config.temp_sensor,t):void 0}
              >
                ${P}<span class="temp-unit">°</span>
              </div>

              ${m?"":V`
                <div class="hero-status">
                  ${T?V`
                    <div class="condition-line">
                      <span class="dot" style="background: ${A};"></span>
                      <span class="condition-text">${T}</span>
                    </div>
                  `:""}
                  ${void 0!==S||void 0!==C?V`
                    <div class="hl-line">
                      ${void 0!==C?V`<span>↓ ${Math.round(C)}°</span>`:""}
                      ${void 0!==S?V`<span>↑ ${Math.round(S)}°</span>`:""}
                    </div>
                  `:""}
                </div>
              `}
            </div>

            <div class="hero-right">
              <ha-icon icon="${this._getIcon(c)}" class="main-icon"></ha-icon>
              ${!m||void 0===S&&void 0===C?"":V`
                <div class="hl-compact">
                  ${void 0!==C?`${Math.round(C)}°/`:""}${void 0!==S?`${Math.round(S)}°`:""}
                </div>
              `}
            </div>
          </div>

          ${$?V`
            <div class="forecast-panel ${f?"compact":""}">
              ${null===this._forecast?V`
                <div class="loading">${O?"Lade Vorhersage…":"Loading forecast…"}</div>
              `:0===k.length?V`
                <div class="loading">${O?"Keine Vorhersage":"No forecast"}</div>
              `:k.map((t,e)=>this._renderRow(t,e,M.min,M.max,u,z,I))}
            </div>
          `:""}
        </div>
      </ha-card>
    `}static get styles(){return[o`
      :host {
        display: block;
        height: 100%;
        isolation: isolate;
      }

      ha-card.weather-card {
        width: 100%;
        height: 100%;
        position: relative;
        overflow: hidden;
        box-sizing: border-box;
        background: transparent;
        color: #ffffff;
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: var(--ha-card-box-shadow, none);
        border: none;
        cursor: pointer;
        container-type: inline-size;
      }

      ha-card.weather-card:focus-visible {
        outline: 2px solid rgba(255, 255, 255, 0.8);
        outline-offset: 2px;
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
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.22));
      }
      .glow {
        position: absolute;
        inset: 0;
        transition: background-color 1s ease, opacity 1s ease;
      }
      .glow-sky {
        -webkit-mask-image: radial-gradient(72% 62% at 86% 8%, #000 12%, transparent 100%);
        mask-image: radial-gradient(72% 62% at 86% 8%, #000 12%, transparent 100%);
      }
      .glow-accent {
        -webkit-mask-image: radial-gradient(68% 58% at 14% 96%, #000 10%, transparent 100%);
        mask-image: radial-gradient(68% 58% at 14% 96%, #000 10%, transparent 100%);
      }

      .container {
        position: relative;
        z-index: 1;
        height: 100%;
        padding: clamp(12px, 4.4cqi, 18px);
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: clamp(6px, 2.2cqi, 10px);
        min-height: 0;
        overflow: hidden;
      }

      /* Top Header Bar */
      .top-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex: 0 0 auto;
        min-width: 0;
      }
      .title {
        font-size: clamp(0.78rem, 3.8cqi, 1.05rem);
        font-weight: 500;
        opacity: 0.92;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .top-pills {
        display: flex;
        align-items: center;
        gap: 5px;
        margin-left: auto;
        flex: 0 0 auto;
      }
      .metric-pill {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 3px 7px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.24);
        color: rgba(255, 255, 255, 0.92);
        font-size: clamp(0.6rem, 2.4cqi, 0.74rem);
        font-weight: 400;
        line-height: 1.1;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .metric-pill ha-icon {
        --mdc-icon-size: clamp(12px, 3cqi, 14px);
        width: clamp(12px, 3cqi, 14px);
        height: clamp(12px, 3cqi, 14px);
        opacity: 0.82;
      }
      button.mode-btn {
        border: none;
        font-family: inherit;
        cursor: pointer;
        font-weight: 500;
        letter-spacing: 0.02em;
        transition: background-color 0.2s ease;
      }
      button.mode-btn:hover {
        background: rgba(255, 255, 255, 0.16);
      }

      /* Hero Temperature + Condition Row */
      .hero {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: clamp(8px, 3cqi, 14px);
        flex: 0 0 auto;
        min-width: 0;
      }
      .hero-left {
        display: flex;
        align-items: center;
        gap: clamp(8px, 3cqi, 14px);
        min-width: 0;
      }
      .temp-big {
        font-size: clamp(2.1rem, 13cqi, 3.6rem);
        font-weight: 200;
        line-height: 0.96;
        letter-spacing: -0.03em;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
        flex: 0 0 auto;
      }
      .temp-big.interactive-val {
        cursor: pointer;
      }
      .temp-unit {
        font-size: 0.62em;
        font-weight: 200;
        opacity: 0.82;
        vertical-align: top;
      }

      .hero-status {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
      }
      .condition-line {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .dot {
        flex: 0 0 auto;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.22);
      }
      .condition-text {
        font-size: clamp(0.72rem, 3.4cqi, 0.95rem);
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .hl-line {
        display: flex;
        align-items: center;
        gap: 9px;
        padding-left: 14px;
        font-size: clamp(0.66rem, 2.8cqi, 0.84rem);
        font-weight: 400;
        opacity: 0.82;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }

      .hero-right {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        flex: 0 0 auto;
      }
      .main-icon {
        --mdc-icon-size: clamp(26px, 9.5cqi, 42px);
        width: clamp(26px, 9.5cqi, 42px);
        height: clamp(26px, 9.5cqi, 42px);
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
        opacity: 0.96;
      }
      .hl-compact {
        margin-top: 2px;
        font-size: clamp(0.62rem, 2.8cqi, 0.78rem);
        opacity: 0.8;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }

      /* Forecast Glass Panel (matches EnergyFlow / SimpleClimate tiles) */
      .forecast-panel {
        background: rgba(0, 0, 0, 0.22);
        border-radius: 14px;
        padding: 6px clamp(8px, 3.2cqi, 12px);
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;
        gap: 1px;
        flex: 1 1 auto;
        min-height: 0;
        overflow: hidden;
      }
      .forecast-panel.compact {
        padding: 4px 8px;
        border-radius: 12px;
      }

      .forecast-row {
        display: grid;
        grid-template-columns: minmax(34px, 46px) 24px 1fr;
        align-items: center;
        column-gap: 6px;
        height: 25px;
        font-size: clamp(0.7rem, 3cqi, 0.86rem);
        font-variant-numeric: tabular-nums;
      }
      .forecast-panel.compact .forecast-row {
        height: 23px;
      }
      .forecast-row.with-rain {
        grid-template-columns: minmax(34px, 46px) 22px minmax(26px, 32px) 1fr;
      }

      .day-name {
        font-weight: 400;
        opacity: 0.84;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .forecast-row.is-today .day-name {
        font-weight: 600;
        opacity: 1;
      }

      .icon-small {
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .icon-small ha-icon {
        --mdc-icon-size: 18px;
        width: 18px;
        height: 18px;
        opacity: 0.92;
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35));
      }

      .rain-prob {
        font-size: 0.82em;
        font-weight: 500;
        color: #82c8ff;
        text-align: right;
        white-space: nowrap;
      }

      .bars,
      .hourly-bar-wrap {
        display: flex;
        align-items: center;
        gap: 7px;
        min-width: 0;
      }

      .val-low {
        opacity: 0.66;
        min-width: 2.25em;
        text-align: right;
        flex: 0 0 auto;
      }
      .val-high {
        font-weight: 500;
        min-width: 2.25em;
        text-align: right;
        flex: 0 0 auto;
      }

      .bar-track {
        flex: 1 1 auto;
        height: 5px;
        background: rgba(255, 255, 255, 0.16);
        border-radius: 3px;
        position: relative;
        min-width: 34px;
        overflow: visible;
      }
      .bar-fill-window {
        position: absolute;
        top: 0;
        bottom: 0;
        min-width: 6px;
        border-radius: 3px;
        overflow: hidden;
        transition: left 0.4s ease, right 0.4s ease;
      }
      .bar-fill-scale {
        position: absolute;
        top: 0;
        bottom: 0;
        background: linear-gradient(90deg, #5be3d8 0%, #8fe3b0 42%, #ffd56b 72%, #ff8a7a 100%);
        border-radius: 3px;
        opacity: 0.92;
        transition: width 0.4s ease, left 0.4s ease;
      }
      .temp-now-dot {
        position: absolute;
        top: 50%;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 0 0 1.5px rgba(0, 0, 0, 0.4);
        transform: translate(-50%, -50%);
        pointer-events: none;
      }

      .loading {
        text-align: center;
        font-size: 0.76rem;
        opacity: 0.65;
        padding: 8px 4px;
      }

      /* Small & Tiny Modes */
      ha-card.small .container {
        padding: 10px 14px;
        gap: 6px;
      }
      ha-card.small .temp-big {
        font-size: clamp(1.8rem, 11cqi, 2.7rem);
      }
      ha-card.tiny .container {
        padding: 10px 12px;
        justify-content: center;
      }
      ha-card.tiny .temp-big {
        font-size: clamp(1.7rem, 15cqi, 2.5rem);
      }
    `,_t]}}customElements.get("slick-minimal-weather-card")||customElements.define("slick-minimal-weather-card",Mt);class St extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){if(!this._config)return;const e={...this._config,...t.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return V``;return V`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${[{name:"entity",label:"Wetter-Entität",selector:{entity:{domain:"weather"}}},{name:"title",label:"Titel",selector:{text:{}}},{name:"lite",label:"Lite-Modus (einfarbig, ohne Animationen – für schwache Wandtablets)",selector:{boolean:{}}},{name:"mode",label:"Vorhersage-Modus",selector:{select:{mode:"dropdown",options:[{value:"daily",label:"Täglich"},{value:"hourly",label:"Stündlich"}]}}},{name:"show_forecast",label:"Vorhersage anzeigen",selector:{boolean:{}}},{name:"show_details",label:"Details (Luftfeuchte / Wind) anzeigen",selector:{boolean:{}}},{name:"temp_sensor",label:"Temperatur-Override (Sensor, optional)",selector:{entity:{domain:"sensor"}}},{name:"humidity_sensor",label:"Luftfeuchte-Override (Sensor, optional)",selector:{entity:{domain:"sensor"}}},{name:"wind_sensor",label:"Wind-Override (Sensor, optional)",selector:{entity:{domain:"sensor"}}},{name:"sun_entity",label:"Sonnen-Entität (für Tageszeit-Farben)",selector:{entity:{domain:"sun"}}}]}
        .computeLabel=${t=>t.label||t.name}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}customElements.get("slick-minimal-weather-card-editor")||customElements.define("slick-minimal-weather-card-editor",St),window.customCards=window.customCards||[],window.customCards.push({type:"slick-minimal-weather-card",name:"Slick Minimal Weather",preview:!0,description:"Minimalist weather card with ambient sun/weather surfaces and daily/hourly forecast."});const Ct="http://www.w3.org/2000/svg",Et=36e5,Tt=["#38bdf8","#fb923c","#a78bfa","#34d399","#f472b6","#facc15"];console.info("%c SQUIRCLE-CLOCK-CARD %c 0.4.0 ","color: white; background: #795548; font-weight: 700;","color: #795548; background: white; font-weight: 700;");const At={day:{surface:"#213544",primaryGlow:"#2c6c82",secondaryGlow:"#2b5968"},dawn:{surface:"#2d2d42",primaryGlow:"#995838",secondaryGlow:"#3b4f78"},dusk:{surface:"#2b2940",primaryGlow:"#8f4b52",secondaryGlow:"#36446e"},night:{surface:"#17212e",primaryGlow:"#283d63",secondaryGlow:"#1f364d"},neutral:{surface:"#1f2e3b",primaryGlow:"#2c5670",secondaryGlow:"#264459"}},Pt=[{name:"display_mode",label:"Anzeigemodus",selector:{select:{mode:"dropdown",options:[{value:"digital",label:"Digital (Hybrid)"},{value:"analog",label:"Analog (Klassisch)"}]}}},{name:"lite",label:"Lite-Modus (einfarbig, ohne Animationen – für schwache Wandtablets)",selector:{boolean:{}}},{name:"font_style",label:"Schriftart",selector:{select:{mode:"dropdown",options:[{value:"standard",label:"Standard (Apple)"},{value:"thin",label:"Modern & Dünn (iOS)"},{value:"retro",label:"Retro Bahnhof (DIN-Style)"}]}}},{name:"surface_style",label:"Oberfläche",selector:{select:{mode:"dropdown",options:[{value:"slick",label:"Slick Ambient (wie Klima & Energie)"},{value:"theme",label:"Home Assistant Theme"}]}}},{name:"time_format",label:"Zeitformat (Digital)",selector:{select:{mode:"dropdown",options:[{value:"24h",label:"24 Stunden"},{value:"12h",label:"12 Stunden (AM/PM)"}]}}},{name:"show_seconds",label:"Sekunden anzeigen",selector:{boolean:{}}},{name:"show_date",label:"Datum anzeigen",selector:{boolean:{}}},{name:"show_ticks",label:"Skala / Ticks am Rand anzeigen",selector:{boolean:{}}},{name:"smooth_seconds",label:"Fließender Sekundenzeiger (nur Analog, etwas mehr CPU)",selector:{boolean:{}}},{name:"timezone",label:"Zeitzone (optional, z. B. Europe/Vienna)",selector:{text:{}}},{name:"timezone_entity",label:"Zeitzonen-Entität (optional)",selector:{entity:{}}},{name:"sun_entity",label:"Sonnen-Entität für Tag/Nacht-Ton (optional)",selector:{entity:{domain:"sun"}}}];class zt extends lt{constructor(){super(...arguments),this._width=0,this._height=0,this._borderRadius=16,this._entityIds=new Set,this._normalizedTimers=[],this._hasLastHourTimer=!1,this._lastAmbientPhase="neutral",this._hourHand=null,this._minuteHand=null,this._secondHandGroup=null,this._timeDisplay=null,this._ampmDisplay=null,this._dateDisplay=null,this._timerBgLayer=null,this._timerFgLayer=null,this._ticks=[],this._timeFormatterKey="",this._dateFormatterKey="",this._lastMinKey="",this._lastDayKey="",this._lastSecond=-1,this._lastHourAngle=-999,this._lastMinAngle=-999,this._lastSecAngle=-999,this._lastTimerKey="",this._onVisibilityChange=()=>{document.hidden?this._stopClock():(this._tickNow(!0),this._scheduleNextTick(!1))}}static get properties(){return{hass:{attribute:!1},config:{state:!0},_width:{state:!0},_height:{state:!0}}}static getConfigElement(){return document.createElement("slick-squircle-clock-editor")}static getStubConfig(){return{type:"custom:slick-squircle-clock-card",display_mode:"digital",font_style:"standard",surface_style:"slick",show_seconds:!0,show_date:!0,show_ticks:!0}}getCardSize(){return 2}getLayoutOptions(){return{grid_rows:2,grid_columns:2,grid_min_rows:1,grid_min_columns:1}}setConfig(t){if(!t)throw new Error("Invalid configuration");const e={display_mode:"digital",font_style:"standard",surface_style:"slick",time_format:"24h",show_seconds:!0,show_date:!0,show_ticks:!0,smooth_seconds:!1,sun_entity:"sun.sun",...t};if(e.display_mode&&!["analog","digital"].includes(e.display_mode))throw new Error(`Invalid display_mode: ${e.display_mode}`);if(e.font_style&&!["standard","thin","retro"].includes(e.font_style))throw new Error(`Invalid font_style: ${e.font_style}`);if(e.surface_style&&!["slick","theme"].includes(e.surface_style))throw new Error(`Invalid surface_style: ${e.surface_style}`);if(e.time_format&&!["24h","12h"].includes(e.time_format))throw new Error(`Invalid time_format: ${e.time_format}`);this.config=e,vt(this,this.config),this._normalizedTimers=(e.timers||[]).map((t,e)=>{var i;if("string"==typeof t){const i=t.trim();return i?{entity:i,color:Tt[e%Tt.length]}:void 0}if(t&&"object"==typeof t&&"string"==typeof t.entity){const s=t.entity.trim();if(!s)return;return{entity:s,name:t.name,color:(null===(i=t.color)||void 0===i?void 0:i.trim())||Tt[e%Tt.length]}}}).filter(t=>Boolean(t)),this._entityIds=ht(this.config),"theme"!==this.config.surface_style&&this.config.sun_entity&&this._entityIds.add(this.config.sun_entity),this._resetTickCache(),this._scheduleNextTick(!0)}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibilityChange),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const t=Math.round(e.contentRect.width),i=Math.round(e.contentRect.height);t<=0||i<=0||(Math.abs(t-this._width)>=2||Math.abs(i-this._height)>=2)&&(this._width=t,this._height=i,this._measureBorderRadius(t,i))}}),this._resizeObserver.observe(this),document.hidden||this._scheduleNextTick(!0)}disconnectedCallback(){var t;this._stopClock(),document.removeEventListener("visibilitychange",this._onVisibilityChange),null===(t=this._resizeObserver)||void 0===t||t.disconnect(),this._resizeObserver=void 0,super.disconnectedCallback()}shouldUpdate(t){if(!ut(t,this.hass,this._entityIds))return!1;if(1===t.size&&t.has("hass")){const e=t.get("hass");if(e&&this.hass&&e.localize===this.hass.localize&&e.themes===this.hass.themes){const t=this._resolveTimezone(),i=this._computeAmbientPhase(),s=t!==this._lastTimezoneValue,n=i!==this._lastAmbientPhase,o=this._normalizedTimers.some(t=>{var i;return e.states[t.entity]!==(null===(i=this.hass)||void 0===i?void 0:i.states[t.entity])});if(o&&this._timerBgLayer&&this._timerFgLayer&&(this._updateTimers(new Date,t,!0),this._scheduleNextTick(!1)),!s&&!n&&(!o||this._timerBgLayer&&this._timerFgLayer))return!1}}return!0}updated(t){if(super.updated(t),0===this._width||0===this._height){const t=this.getBoundingClientRect();t.width>0&&t.height>0&&(this._width=Math.round(t.width),this._height=Math.round(t.height),this._measureBorderRadius(this._width,this._height))}this._lastTimezoneValue=this._resolveTimezone(),this._lastAmbientPhase=this._computeAmbientPhase(),this._cacheDomRefs(),this._resetTickCache(),this._tickNow(!0),t.has("config")&&!document.hidden&&this._scheduleNextTick(!1)}_measureBorderRadius(t,e){const i=Math.min(t,e),s=this.renderRoot.querySelector("ha-card"),n=window.getComputedStyle(s||this).borderTopLeftRadius||"";let o=parseFloat(n);n.includes("%")&&Number.isFinite(o)&&(o=i*o/100),this._borderRadius=Number.isFinite(o)&&o>0?Math.min(o,i/2):Math.min(20,.14*i)}_cacheDomRefs(){var t,e;const i=this.renderRoot;if(this._hourHand=i.querySelector("#hour-hand"),this._minuteHand=i.querySelector("#minute-hand"),this._secondHandGroup=i.querySelector("#second-hand-group"),this._timeDisplay=i.querySelector("#time-display"),this._ampmDisplay=i.querySelector("#ampm-display"),this._dateDisplay=i.querySelector("#date-display"),this._timerBgLayer=i.querySelector("#timer-bg-layer"),this._timerFgLayer=i.querySelector("#timer-fg-layer"),this._ticks=[],"digital"===(null===(t=this.config)||void 0===t?void 0:t.display_mode)&&!1!==(null===(e=this.config)||void 0===e?void 0:e.show_ticks))for(let t=0;t<60;t++)this._ticks.push(i.querySelector(`#tick-${t}`))}_resetTickCache(){this._lastMinKey="",this._lastDayKey="",this._lastSecond=-1,this._lastHourAngle=-999,this._lastMinAngle=-999,this._lastSecAngle=-999,this._lastTimerKey=""}_resolveTimezone(){var t,e,i,s;let n=(null===(e=null===(t=this.config)||void 0===t?void 0:t.timezone)||void 0===e?void 0:e.trim())||void 0;if((null===(i=this.config)||void 0===i?void 0:i.timezone_entity)&&this.hass){const t=this.hass.states[this.config.timezone_entity],e=null===(s=null==t?void 0:t.state)||void 0===s?void 0:s.trim();e&&"unknown"!==e&&"unavailable"!==e&&(n=e)}return n}_formatTimezoneBadge(t){if(!t)return"";const e=t.split("/");return(e[e.length-1]||t).replace(/_/g," ")}_resolveLocale(){var t,e;return(null===(t=this.hass)||void 0===t?void 0:t.language)||(null===(e=this.hass)||void 0===e?void 0:e.selectedLanguage)||navigator.language||"de-DE"}_computeAmbientPhase(){var t,e,i,s;if("theme"===(null===(t=this.config)||void 0===t?void 0:t.surface_style))return"neutral";const n=null===(e=this.config)||void 0===e?void 0:e.sun_entity;if(!n||!(null===(s=null===(i=this.hass)||void 0===i?void 0:i.states)||void 0===s?void 0:s[n]))return"neutral";const o=this.hass.states[n].attributes,a="number"==typeof(null==o?void 0:o.elevation)?o.elevation:void 0;return void 0===a?"neutral":function(t,e){return t<-8?"night":t<6?e?"dawn":"dusk":"day"}(a,Boolean(null==o?void 0:o.rising))}_getTimeParts(t,e){const i=e||"__local__";if(this._timeFormatterKey!==i||!this._timeFormatter){this._timeFormatterKey=i;try{this._timeFormatter=new Intl.DateTimeFormat("en-US",{...e?{timeZone:e}:{},year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{this._timeFormatter=new Intl.DateTimeFormat("en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}}const s=this._timeFormatter.formatToParts(t);let n="",o="",a="",r=t.getHours(),l=t.getMinutes(),c=t.getSeconds();for(const t of s)switch(t.type){case"year":n=t.value;break;case"month":o=t.value;break;case"day":a=t.value;break;case"hour":r=Number(t.value)%24;break;case"minute":l=Number(t.value);break;case"second":c=Number(t.value)}return{hours24:r,minutes:l,seconds:c,ms:t.getMilliseconds(),dayKey:`${n}-${o}-${a}`}}_formatDateText(t,e,i){const s=this._resolveLocale(),n=`${s}|${e||"__local__"}|${i?"c":"f"}`;if(this._dateFormatterKey!==n||!this._dateFormatter){this._dateFormatterKey=n;const t=i?{weekday:"short",day:"numeric"}:{weekday:"short",day:"numeric",month:"short"};try{this._dateFormatter=new Intl.DateTimeFormat(s,{...t,...e?{timeZone:e}:{}})}catch{this._dateFormatter=new Intl.DateTimeFormat(s,t)}}return this._dateFormatter.format(t)}_stopClock(){void 0!==this._tickTimeout&&(window.clearTimeout(this._tickTimeout),this._tickTimeout=void 0)}_scheduleNextTick(t){var e,i,s;if(this._stopClock(),!this.isConnected||document.hidden)return;t&&this._tickNow(!1);const n=Date.now(),o=!1!==(null===(e=this.config)||void 0===e?void 0:e.show_seconds);let a;a="analog"===(null===(i=this.config)||void 0===i?void 0:i.display_mode)&&o&&Boolean(null===(s=this.config)||void 0===s?void 0:s.smooth_seconds)?100-n%100:o?1e3-n%1e3+15:this._hasLastHourTimer?2e3-n%2e3+20:6e4-n%6e4+40,this._tickTimeout=window.setTimeout(()=>{this._tickNow(!1),this._scheduleNextTick(!1)},Math.max(25,a))}_tickNow(t){if(!this.config)return;const e=new Date,i=this._resolveTimezone(),s=this._getTimeParts(e,i);"analog"===this.config.display_mode?this._updateAnalog(s,e,i,t):this._updateDigital(s,e,i,t),this._updateTimers(e,i,t)}_parseDurationMs(t,e,i){const s=t.trim();if(!s)return;if(s.includes(":")){const t=s.split(":").map(t=>Number(t));if(t.some(t=>!Number.isFinite(t)||t<0))return;return 3===t.length?1e3*(3600*t[0]+60*t[1]+t[2]):2===t.length?1e3*(60*t[0]+t[1]):void 0}const n=Number(s);if(!Number.isFinite(n)||n<=0)return;const o=(e||"").trim().toLowerCase();return"ms"===o||"millisecond"===o||"milliseconds"===o?n:"s"===o||"sec"===o||"secs"===o||"second"===o||"seconds"===o?1e3*n:"min"===o||"mins"===o||"m"===o||"minute"===o||"minutes"===o?6e4*n:"h"===o||"hr"===o||"hrs"===o||"hour"===o||"hours"===o?36e5*n:"duration"===i?1e3*n:void 0}_resolveTimerTargetMs(t,e){var i,s,n;const o=null===(s=null===(i=this.hass)||void 0===i?void 0:i.states)||void 0===s?void 0:s[t];if(!o)return;const a=String(null!==(n=o.state)&&void 0!==n?n:"").trim(),r=a.toLowerCase();if(!a||["unavailable","unknown","none","off","idle","paused"].includes(r))return;const l=o.attributes||{};if(t.startsWith("timer.")){if("active"!==r)return;if("string"==typeof l.finishes_at){const t=Date.parse(l.finishes_at);if(Number.isFinite(t)&&t>e)return t}if("string"==typeof l.remaining){const t=this._parseDurationMs(l.remaining),i=Date.parse(o.last_changed||o.last_updated||"")||e;if(t&&i+t>e)return i+t}return}if("string"==typeof l.finishes_at){const t=Date.parse(l.finishes_at);if(Number.isFinite(t)&&t>e)return t}const c=String(l.device_class||"").toLowerCase();if("timestamp"===c||/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(a)){const t=Date.parse(a);return Number.isFinite(t)&&t>e?t:void 0}const d=this._parseDurationMs(a,l.unit_of_measurement,c);if(void 0!==d&&d>0){const t=Date.parse(o.last_updated||o.last_changed||""),i=(Number.isFinite(t)?t:e)+d;if(i>e)return i}}_collectActiveTimers(t,e){if(!this._normalizedTimers.length||!this.hass)return[];const i=t.getTime(),s=this._getTimeParts(t,e),n=6*(s.minutes+(s.seconds+s.ms/1e3)/60),o=[];for(const t of this._normalizedTimers){const s=this._resolveTimerTargetMs(t.entity,i);if(void 0===s)continue;const a=s-i;if(a<=0)continue;if(a<=Et){const e=Math.min(360,a/Et*360),i=(n+e)%360;o.push({entity:t.entity,name:t.name,color:t.color,targetMs:s,remainingMs:a,inLastHour:!0,startAngle:n,endAngle:i,sweepDeg:e})}else{const i=this._getTimeParts(new Date(s),e),n=30*(i.hours24%12+i.minutes/60);o.push({entity:t.entity,name:t.name,color:t.color,targetMs:s,remainingMs:a,inLastHour:!1,startAngle:n,endAngle:n,sweepDeg:0})}}return o}_buildSquircleSectorPath(t,e,i,s,n,o){const a=i/2,r=s/2,l=Math.max(.5,Math.min(360,e)),c=Math.max(4,Math.ceil(l/2.5)),d=[`M ${a.toFixed(2)} ${r.toFixed(2)}`];for(let e=0;e<=c;e++){const a=t+l*e/c,r=this._getPointOnRoundedRect(a,i,s,n,o);d.push(`L ${r.x.toFixed(2)} ${r.y.toFixed(2)}`)}return d.push("Z"),d.join(" ")}_buildSquircleBandPath(t,e,i,s,n,o,a){const r=Math.max(.5,Math.min(360,e)),l=Math.max(4,Math.ceil(r/2.5)),c=[];for(let e=0;e<=l;e++){const a=t+r*e/l,d=this._getPointOnRoundedRect(a,i,s,n,o);c.push(`${0===e?"M":"L"} ${d.x.toFixed(2)} ${d.y.toFixed(2)}`)}for(let e=l;e>=0;e--){const o=t+r*e/l,d=this._getPointOnRoundedRect(o,i,s,n,a);c.push(`L ${d.x.toFixed(2)} ${d.y.toFixed(2)}`)}return c.push("Z"),c.join(" ")}_updateTimers(t,e,i){if(!this._timerBgLayer||!this._timerFgLayer)return void(this._hasLastHourTimer=!1);const s=this._collectActiveTimers(t,e);this._hasLastHourTimer=s.some(t=>t.inLastHour);const n=this._width||220,o=this._height||220,a=Math.min(n,o),r=this._borderRadius||Math.min(20,.14*a),l=`${n}x${o}:${s.map(t=>`${t.entity}|${t.color}|${t.inLastHour?1:0}|${t.startAngle.toFixed(1)}|${t.endAngle.toFixed(1)}|${t.sweepDeg.toFixed(1)}`).join(";")}`;if(!i&&l===this._lastTimerKey)return;if(this._lastTimerKey=l,this._timerBgLayer.replaceChildren(),this._timerFgLayer.replaceChildren(),!s.length)return;const c="analog"===this.config.display_mode,d=Math.max(5,Math.round(.032*a)),h=c?Math.max(9,Math.round(.068*a)):Math.max(7,Math.round(.048*a)),u=Math.max(2,d-1.5),p=d+h+Math.max(2,Math.round(.012*a)),g=Math.max(3,Math.min(5,.018*a)),m=p+Math.max(2,Math.round(.01*a)),f=Math.max(4,Math.min(7,Math.round(.025*a))),b=s.filter(t=>t.inLastHour).sort((t,e)=>e.remainingMs-t.remainingMs),_=b.length>1?.12:.18;b.forEach((t,e)=>{const i=document.createElementNS(Ct,"path");i.setAttribute("d",this._buildSquircleSectorPath(t.startAngle,t.sweepDeg,n,o,r,m)),i.setAttribute("fill",t.color),i.setAttribute("fill-opacity",String(_)),this._timerBgLayer.appendChild(i);const s=m+e*(f+2),l=s+f;if(l<.44*a){const e=document.createElementNS(Ct,"path");e.setAttribute("d",this._buildSquircleBandPath(t.startAngle,t.sweepDeg,n,o,r,s,l)),e.setAttribute("fill",t.color),e.setAttribute("fill-opacity","0.88"),this._timerBgLayer.appendChild(e)}});for(const t of s){const e=this._getPointOnRoundedRect(t.endAngle,n,o,r,u),i=this._getPointOnRoundedRect(t.endAngle,n,o,r,p),s=document.createElementNS(Ct,"line");s.setAttribute("class","timer-marker"),s.setAttribute("x1",i.x.toFixed(2)),s.setAttribute("y1",i.y.toFixed(2)),s.setAttribute("x2",e.x.toFixed(2)),s.setAttribute("y2",e.y.toFixed(2)),s.setAttribute("stroke",t.color),s.setAttribute("stroke-width",g.toFixed(1)),s.setAttribute("stroke-linecap","round"),this.config.lite||(s.style.filter=`drop-shadow(0 0 3px ${t.color})`),this._timerFgLayer.appendChild(s)}}_updateAnalog(t,e,i,s){const n=(this._width||220)/2,o=(this._height||220)/2,a=!1!==this.config.show_seconds,r=a&&Boolean(this.config.smooth_seconds)?t.seconds+t.ms/1e3:t.seconds,l=t.minutes+r/60,c=t.hours24%12+l/60,d=Math.round(6*r*10)/10,h=Math.round(6*l*10)/10,u=Math.round(30*c*10)/10;this._secondHandGroup&&a&&(s||d!==this._lastSecAngle)&&(this._secondHandGroup.setAttribute("transform",`rotate(${d} ${n} ${o})`),this._lastSecAngle=d),this._minuteHand&&(s||h!==this._lastMinAngle)&&(this._minuteHand.setAttribute("transform",`rotate(${h} ${n} ${o})`),this._lastMinAngle=h),this._hourHand&&(s||u!==this._lastHourAngle)&&(this._hourHand.setAttribute("transform",`rotate(${u} ${n} ${o})`),this._lastHourAngle=u),this._dateDisplay&&(s||this._lastDayKey!==t.dayKey)&&(this._dateDisplay.textContent=this._formatDateText(e,i,!0),this._lastDayKey=t.dayKey)}_updateDigital(t,e,i,s){var n,o,a,r,l,c;const d=`${t.hours24}:${t.minutes}`;if(this._timeDisplay&&(s||this._lastMinKey!==d)){const e="12h"===this.config.time_format,i=e?t.hours24%12||12:t.hours24,s=e?String(i):String(i).padStart(2,"0"),n=String(t.minutes).padStart(2,"0");this._timeDisplay.textContent=`${s}:${n}`,this._ampmDisplay&&e&&(this._ampmDisplay.textContent=t.hours24>=12?"PM":"AM"),this._lastMinKey=d}if(this._dateDisplay&&(s||this._lastDayKey!==t.dayKey)){const s=Math.min(this._width||220,this._height||220);this._dateDisplay.textContent=this._formatDateText(e,i,s<165),this._lastDayKey=t.dayKey}if(!1!==this.config.show_seconds&&60===this._ticks.length&&(s||this._lastSecond!==t.seconds)){const e=this._lastSecond;e>=0&&(null===(n=this._ticks[e])||void 0===n||n.classList.remove("active-tick"),null===(o=this._ticks[(e+59)%60])||void 0===o||o.classList.remove("trail-1"),null===(a=this._ticks[(e+58)%60])||void 0===a||a.classList.remove("trail-2"));const i=t.seconds%60;null===(r=this._ticks[i])||void 0===r||r.classList.add("active-tick"),null===(l=this._ticks[(i+59)%60])||void 0===l||l.classList.add("trail-1"),null===(c=this._ticks[(i+58)%60])||void 0===c||c.classList.add("trail-2"),this._lastSecond=i}}_getPointOnRoundedRect(t,e,i,s,n){const o=(t-90)*(Math.PI/180),a=Math.cos(o),r=Math.sin(o),l=Math.abs(a),c=Math.abs(r),d=Math.max(.5,(e-2*n)/2),h=Math.max(.5,(i-2*n)/2),u=Math.min(Math.max(0,s-n),d,h),p=l>1e-9?d/l:1/0,g=c>1e-9?h/c:1/0,m=Math.min(p,g);let f=a*m,b=r*m;const _=Math.max(0,d-u),v=Math.max(0,h-u);if(Math.abs(f)>_&&Math.abs(b)>v){const t=Math.abs(f)-_,e=Math.abs(b)-v,i=Math.hypot(t,e);i>1e-9&&(f=(_+t/i*u)*Math.sign(f),b=(v+e/i*u)*Math.sign(b))}return{x:e/2+f,y:i/2+b}}_renderTicks(t,e,i,s,n){if(!1===this.config.show_ticks)return q``;const o="retro"===this.config.font_style,a="thin"===this.config.font_style,r=Math.max(5,Math.round(.032*s)),l=n?Math.max(9,Math.round(.068*s)):Math.max(7,Math.round(.048*s)),c=n?Math.max(5,Math.round(.036*s)):Math.max(4,Math.round(.028*s)),d=[];for(let s=0;s<60;s++){const h=s%5==0,u=6*s,p=this._getPointOnRoundedRect(u,t,e,i,r),g=this._getPointOnRoundedRect(u,t,e,i,r+(h?l:c));let m=h?n?2.6:2.1:1.3;o&&(m=h?4:1.8),a&&(m=h?1.8:1.1);const f=h?"tick hour-tick":"tick minute-tick";d.push(q`
        <line
          id="${n?`atick-${s}`:`tick-${s}`}"
          class="${f}"
          x1="${g.x.toFixed(2)}"
          y1="${g.y.toFixed(2)}"
          x2="${p.x.toFixed(2)}"
          y2="${p.y.toFixed(2)}"
          stroke-width="${m}"
        />
      `)}return d}_renderAnalogDial(t,e,i,s){const n=t/2,o=e/2,a="retro"===this.config.font_style,r="thin"===this.config.font_style,l=s>=115,c=!1!==this.config.show_seconds,d=!1!==this.config.show_date&&s>=150,h=Math.max(24,.195*s),u=this._getPointOnRoundedRect(0,t,e,i,h),p=this._getPointOnRoundedRect(90,t,e,i,h),g=this._getPointOnRoundedRect(180,t,e,i,h),m=this._getPointOnRoundedRect(270,t,e,i,h),f=Math.max(11,Math.min(22,.092*s)),b=.255*s,_=.365*s,v=.405*s,y=.085*s,x=Math.max(3,Math.min(6.5,s*(a?.032:r?.018:.026))),w=Math.max(2.2,Math.min(4.8,s*(a?.023:r?.014:.019))),k=Math.max(3,Math.min(5,.02*s));return V`
      <svg class="clock-svg" viewBox="0 0 ${t} ${e}" aria-hidden="true">
        <g id="timer-bg-layer" class="timer-bg-layer"></g>
        ${this._renderTicks(t,e,i,s,!0)}
        <g id="timer-fg-layer" class="timer-fg-layer"></g>

        ${l?q`
          <text class="analog-num" style="font-size: ${f}px" x="${u.x.toFixed(1)}" y="${u.y.toFixed(1)}">12</text>
          <text class="analog-num" style="font-size: ${f}px" x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}">3</text>
          ${d?"":q`
            <text class="analog-num" style="font-size: ${f}px" x="${g.x.toFixed(1)}" y="${g.y.toFixed(1)}">6</text>
          `}
          <text class="analog-num" style="font-size: ${f}px" x="${m.x.toFixed(1)}" y="${m.y.toFixed(1)}">9</text>
        `:""}

        <line
          id="hour-hand"
          class="hand hour-hand"
          x1="${n}"
          y1="${o}"
          x2="${n}"
          y2="${(o-b).toFixed(2)}"
          stroke-width="${x.toFixed(1)}"
        />
        <line
          id="minute-hand"
          class="hand minute-hand"
          x1="${n}"
          y1="${o}"
          x2="${n}"
          y2="${(o-_).toFixed(2)}"
          stroke-width="${w.toFixed(1)}"
        />

        ${c?q`
          <g id="second-hand-group" class="second-hand-group">
            <line
              class="second-hand"
              x1="${n}"
              y1="${(o+y).toFixed(2)}"
              x2="${n}"
              y2="${(o-v).toFixed(2)}"
              stroke-width="${a?"2.2":"1.8"}"
            />
            ${a?q`
              <circle class="second-lollipop" cx="${n}" cy="${(o-.78*v).toFixed(2)}" r="${Math.max(3,.022*s).toFixed(1)}" />
            `:""}
          </g>
        `:""}

        <circle class="center-cap-outer" cx="${n}" cy="${o}" r="${(k+1.2).toFixed(1)}" />
        <circle class="center-cap-inner" cx="${n}" cy="${o}" r="${(.55*k).toFixed(1)}" />
      </svg>

      ${d?V`
        <div class="analog-date-pill" id="date-display" style="font-size: ${Math.max(9.5,Math.min(13,.056*s))}px"></div>
      `:""}
    `}_renderDigitalDial(t,e,i,s){const n=!1!==this.config.show_date&&s>=84,o="12h"===this.config.time_format,a=this._resolveTimezone(),r=this._formatTimezoneBadge(a),l=t>1.45*e?Math.min(.44*e,.24*t):s*(o?.235:.26),c=Math.max(10,Math.min(16,.072*s)),d=!1!==this.config.show_ticks||this._normalizedTimers.length>0;return V`
      ${d?V`
        <svg class="clock-svg" viewBox="0 0 ${t} ${e}" aria-hidden="true">
          <g id="timer-bg-layer" class="timer-bg-layer"></g>
          ${this._renderTicks(t,e,i,s,!1)}
          <g id="timer-fg-layer" class="timer-fg-layer"></g>
        </svg>
      `:""}

      <div class="digital-container">
        ${r&&s>=120?V`
          <div class="tz-pill">${r}</div>
        `:""}

        <div class="time-row">
          <span class="time-big" id="time-display" style="font-size: ${Math.max(18,l).toFixed(1)}px">--:--</span>
          ${o?V`
            <span class="ampm" id="ampm-display" style="font-size: ${Math.max(10,.28*l).toFixed(1)}px"></span>
          `:""}
        </div>

        ${n?V`
          <div class="date-rule"></div>
          <div class="date-small" id="date-display" style="font-size: ${c.toFixed(1)}px"></div>
        `:""}
      </div>
    `}render(){if(!this.config)return V``;const t=this._width||220,e=this._height||220,i=Math.min(t,e),s=this._borderRadius||Math.min(20,.14*i),n="analog"===this.config.display_mode,o="theme"!==this.config.surface_style,a=this.config.font_style||"standard",r=this._computeAmbientPhase(),l=At[r];return V`
      <ha-card class="clock-card ${o?"surface-slick":"surface-theme"} font-${a}">
        ${o?V`
          ${this.config.lite?V`
            <div class="bg-layer" style="background-color: ${yt(l.surface,l.primaryGlow,.3)};"></div>
          `:V`
            <div class="bg-layer" style="background-color: ${l.surface};">
              <div class="glow glow-primary" style="background-color: ${l.primaryGlow};"></div>
              <div class="glow glow-secondary" style="background-color: ${l.secondaryGlow};"></div>
            </div>
          `}
        `:""}

        <div class="content-layer">
          ${n?this._renderAnalogDial(t,e,s,i):this._renderDigitalDial(t,e,s,i)}
        </div>
      </ha-card>
    `}static get styles(){return[o`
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
    `,_t]}}const It=[{name:"entity",label:"Entität",selector:{entity:{domain:["sensor","timer"]}}}];class Ot extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_emitConfig(t){this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}_valueChanged(t){if(!this._config||!this.hass)return;const e={...this._config,...t.detail.value};this._emitConfig(e)}_getTimerList(){var t;return((null===(t=this._config)||void 0===t?void 0:t.timers)||[]).map((t,e)=>"string"==typeof t?{entity:t,color:Tt[e%Tt.length]}:{entity:t.entity||"",name:t.name,color:t.color||Tt[e%Tt.length]})}_updateTimer(t,e){const i=this._getTimerList();i[t]={...i[t],...e},this._emitConfig({...this._config,timers:i})}_addTimer(){const t=this._getTimerList();t.push({entity:"",color:Tt[t.length%Tt.length]}),this._emitConfig({...this._config,timers:t})}_removeTimer(t){const e=this._getTimerList();e.splice(t,1);const i={...this._config};e.length?i.timers=e:delete i.timers,this._emitConfig(i)}render(){if(!this.hass||!this._config)return V``;const t=this._getTimerList();return V`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${Pt}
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
        ${t.map((t,e)=>V`
            <div class="timer-row">
              <input
                type="color"
                class="color-input"
                .value=${t.color||Tt[e%Tt.length]}
                title="Farbe"
                @change=${t=>this._updateTimer(e,{color:t.target.value})}
              />
              <ha-form
                class="entity-selector"
                .hass=${this.hass}
                .data=${{entity:t.entity}}
                .schema=${It}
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
    `}static get styles(){return o`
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
    `}}
/*!
 * @kurkle/color v0.3.4
 * https://github.com/kurkle/color#readme
 * (c) 2024 Jukka Kurkela
 * Released under the MIT License
 */
function Dt(t){return t+.5|0}customElements.get("slick-squircle-clock-card")||customElements.define("slick-squircle-clock-card",zt),customElements.get("slick-squircle-clock-editor")||customElements.define("slick-squircle-clock-editor",Ot),window.customCards=window.customCards||[],window.customCards.push({type:"slick-squircle-clock-card",name:"Slick Squircle Clock",preview:!0,description:"A customizable clock card with analog and digital modes."});const Ft=(t,e,i)=>Math.max(Math.min(t,i),e);function Rt(t){return Ft(Dt(2.55*t),0,255)}function Lt(t){return Ft(Dt(255*t),0,255)}function Nt(t){return Ft(Dt(t/2.55)/100,0,1)}function Bt(t){return Ft(Dt(100*t),0,100)}const Ht={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,A:10,B:11,C:12,D:13,E:14,F:15,a:10,b:11,c:12,d:13,e:14,f:15},Wt=[..."0123456789ABCDEF"],Vt=t=>Wt[15&t],qt=t=>Wt[(240&t)>>4]+Wt[15&t],jt=t=>(240&t)>>4==(15&t);function Gt(t){var e=(t=>jt(t.r)&&jt(t.g)&&jt(t.b)&&jt(t.a))(t)?Vt:qt;return t?"#"+e(t.r)+e(t.g)+e(t.b)+((t,e)=>t<255?e(t):"")(t.a,e):void 0}const Ut=/^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;function Kt(t,e,i){const s=e*Math.min(i,1-i),n=(e,n=(e+t/30)%12)=>i-s*Math.max(Math.min(n-3,9-n,1),-1);return[n(0),n(8),n(4)]}function Yt(t,e,i){const s=(s,n=(s+t/60)%6)=>i-i*e*Math.max(Math.min(n,4-n,1),0);return[s(5),s(3),s(1)]}function Xt(t,e,i){const s=Kt(t,1,.5);let n;for(e+i>1&&(n=1/(e+i),e*=n,i*=n),n=0;n<3;n++)s[n]*=1-e-i,s[n]+=e;return s}function Zt(t){const e=t.r/255,i=t.g/255,s=t.b/255,n=Math.max(e,i,s),o=Math.min(e,i,s),a=(n+o)/2;let r,l,c;return n!==o&&(c=n-o,l=a>.5?c/(2-n-o):c/(n+o),r=function(t,e,i,s,n){return t===n?(e-i)/s+(e<i?6:0):e===n?(i-t)/s+2:(t-e)/s+4}(e,i,s,c,n),r=60*r+.5),[0|r,l||0,a]}function Qt(t,e,i,s){return(Array.isArray(e)?t(e[0],e[1],e[2]):t(e,i,s)).map(Lt)}function Jt(t,e,i){return Qt(Kt,t,e,i)}function te(t){return(t%360+360)%360}function ee(t){const e=Ut.exec(t);let i,s=255;if(!e)return;e[5]!==i&&(s=e[6]?Rt(+e[5]):Lt(+e[5]));const n=te(+e[2]),o=+e[3]/100,a=+e[4]/100;return i="hwb"===e[1]?function(t,e,i){return Qt(Xt,t,e,i)}(n,o,a):"hsv"===e[1]?function(t,e,i){return Qt(Yt,t,e,i)}(n,o,a):Jt(n,o,a),{r:i[0],g:i[1],b:i[2],a:s}}const ie={x:"dark",Z:"light",Y:"re",X:"blu",W:"gr",V:"medium",U:"slate",A:"ee",T:"ol",S:"or",B:"ra",C:"lateg",D:"ights",R:"in",Q:"turquois",E:"hi",P:"ro",O:"al",N:"le",M:"de",L:"yello",F:"en",K:"ch",G:"arks",H:"ea",I:"ightg",J:"wh"},se={OiceXe:"f0f8ff",antiquewEte:"faebd7",aqua:"ffff",aquamarRe:"7fffd4",azuY:"f0ffff",beige:"f5f5dc",bisque:"ffe4c4",black:"0",blanKedOmond:"ffebcd",Xe:"ff",XeviTet:"8a2be2",bPwn:"a52a2a",burlywood:"deb887",caMtXe:"5f9ea0",KartYuse:"7fff00",KocTate:"d2691e",cSO:"ff7f50",cSnflowerXe:"6495ed",cSnsilk:"fff8dc",crimson:"dc143c",cyan:"ffff",xXe:"8b",xcyan:"8b8b",xgTMnPd:"b8860b",xWay:"a9a9a9",xgYF:"6400",xgYy:"a9a9a9",xkhaki:"bdb76b",xmagFta:"8b008b",xTivegYF:"556b2f",xSange:"ff8c00",xScEd:"9932cc",xYd:"8b0000",xsOmon:"e9967a",xsHgYF:"8fbc8f",xUXe:"483d8b",xUWay:"2f4f4f",xUgYy:"2f4f4f",xQe:"ced1",xviTet:"9400d3",dAppRk:"ff1493",dApskyXe:"bfff",dimWay:"696969",dimgYy:"696969",dodgerXe:"1e90ff",fiYbrick:"b22222",flSOwEte:"fffaf0",foYstWAn:"228b22",fuKsia:"ff00ff",gaRsbSo:"dcdcdc",ghostwEte:"f8f8ff",gTd:"ffd700",gTMnPd:"daa520",Way:"808080",gYF:"8000",gYFLw:"adff2f",gYy:"808080",honeyMw:"f0fff0",hotpRk:"ff69b4",RdianYd:"cd5c5c",Rdigo:"4b0082",ivSy:"fffff0",khaki:"f0e68c",lavFMr:"e6e6fa",lavFMrXsh:"fff0f5",lawngYF:"7cfc00",NmoncEffon:"fffacd",ZXe:"add8e6",ZcSO:"f08080",Zcyan:"e0ffff",ZgTMnPdLw:"fafad2",ZWay:"d3d3d3",ZgYF:"90ee90",ZgYy:"d3d3d3",ZpRk:"ffb6c1",ZsOmon:"ffa07a",ZsHgYF:"20b2aa",ZskyXe:"87cefa",ZUWay:"778899",ZUgYy:"778899",ZstAlXe:"b0c4de",ZLw:"ffffe0",lime:"ff00",limegYF:"32cd32",lRF:"faf0e6",magFta:"ff00ff",maPon:"800000",VaquamarRe:"66cdaa",VXe:"cd",VScEd:"ba55d3",VpurpN:"9370db",VsHgYF:"3cb371",VUXe:"7b68ee",VsprRggYF:"fa9a",VQe:"48d1cc",VviTetYd:"c71585",midnightXe:"191970",mRtcYam:"f5fffa",mistyPse:"ffe4e1",moccasR:"ffe4b5",navajowEte:"ffdead",navy:"80",Tdlace:"fdf5e6",Tive:"808000",TivedBb:"6b8e23",Sange:"ffa500",SangeYd:"ff4500",ScEd:"da70d6",pOegTMnPd:"eee8aa",pOegYF:"98fb98",pOeQe:"afeeee",pOeviTetYd:"db7093",papayawEp:"ffefd5",pHKpuff:"ffdab9",peru:"cd853f",pRk:"ffc0cb",plum:"dda0dd",powMrXe:"b0e0e6",purpN:"800080",YbeccapurpN:"663399",Yd:"ff0000",Psybrown:"bc8f8f",PyOXe:"4169e1",saddNbPwn:"8b4513",sOmon:"fa8072",sandybPwn:"f4a460",sHgYF:"2e8b57",sHshell:"fff5ee",siFna:"a0522d",silver:"c0c0c0",skyXe:"87ceeb",UXe:"6a5acd",UWay:"708090",UgYy:"708090",snow:"fffafa",sprRggYF:"ff7f",stAlXe:"4682b4",tan:"d2b48c",teO:"8080",tEstN:"d8bfd8",tomato:"ff6347",Qe:"40e0d0",viTet:"ee82ee",JHt:"f5deb3",wEte:"ffffff",wEtesmoke:"f5f5f5",Lw:"ffff00",LwgYF:"9acd32"};let ne;function oe(t){ne||(ne=function(){const t={},e=Object.keys(se),i=Object.keys(ie);let s,n,o,a,r;for(s=0;s<e.length;s++){for(a=r=e[s],n=0;n<i.length;n++)o=i[n],r=r.replace(o,ie[o]);o=parseInt(se[a],16),t[r]=[o>>16&255,o>>8&255,255&o]}return t}(),ne.transparent=[0,0,0,0]);const e=ne[t.toLowerCase()];return e&&{r:e[0],g:e[1],b:e[2],a:4===e.length?e[3]:255}}const ae=/^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/;const re=t=>t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055,le=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4);function ce(t,e,i){if(t){let s=Zt(t);s[e]=Math.max(0,Math.min(s[e]+s[e]*i,0===e?360:1)),s=Jt(s),t.r=s[0],t.g=s[1],t.b=s[2]}}function de(t,e){return t?Object.assign(e||{},t):t}function he(t){var e={r:0,g:0,b:0,a:255};return Array.isArray(t)?t.length>=3&&(e={r:t[0],g:t[1],b:t[2],a:255},t.length>3&&(e.a=Lt(t[3]))):(e=de(t,{r:0,g:0,b:0,a:1})).a=Lt(e.a),e}function ue(t){return"r"===t.charAt(0)?function(t){const e=ae.exec(t);let i,s,n,o=255;if(e){if(e[7]!==i){const t=+e[7];o=e[8]?Rt(t):Ft(255*t,0,255)}return i=+e[1],s=+e[3],n=+e[5],i=255&(e[2]?Rt(i):Ft(i,0,255)),s=255&(e[4]?Rt(s):Ft(s,0,255)),n=255&(e[6]?Rt(n):Ft(n,0,255)),{r:i,g:s,b:n,a:o}}}(t):ee(t)}class pe{constructor(t){if(t instanceof pe)return t;const e=typeof t;let i;var s,n,o;"object"===e?i=he(t):"string"===e&&(o=(s=t).length,"#"===s[0]&&(4===o||5===o?n={r:255&17*Ht[s[1]],g:255&17*Ht[s[2]],b:255&17*Ht[s[3]],a:5===o?17*Ht[s[4]]:255}:7!==o&&9!==o||(n={r:Ht[s[1]]<<4|Ht[s[2]],g:Ht[s[3]]<<4|Ht[s[4]],b:Ht[s[5]]<<4|Ht[s[6]],a:9===o?Ht[s[7]]<<4|Ht[s[8]]:255})),i=n||oe(t)||ue(t)),this._rgb=i,this._valid=!!i}get valid(){return this._valid}get rgb(){var t=de(this._rgb);return t&&(t.a=Nt(t.a)),t}set rgb(t){this._rgb=he(t)}rgbString(){return this._valid?function(t){return t&&(t.a<255?`rgba(${t.r}, ${t.g}, ${t.b}, ${Nt(t.a)})`:`rgb(${t.r}, ${t.g}, ${t.b})`)}(this._rgb):void 0}hexString(){return this._valid?Gt(this._rgb):void 0}hslString(){return this._valid?function(t){if(!t)return;const e=Zt(t),i=e[0],s=Bt(e[1]),n=Bt(e[2]);return t.a<255?`hsla(${i}, ${s}%, ${n}%, ${Nt(t.a)})`:`hsl(${i}, ${s}%, ${n}%)`}(this._rgb):void 0}mix(t,e){if(t){const i=this.rgb,s=t.rgb;let n;const o=e===n?.5:e,a=2*o-1,r=i.a-s.a,l=((a*r===-1?a:(a+r)/(1+a*r))+1)/2;n=1-l,i.r=255&l*i.r+n*s.r+.5,i.g=255&l*i.g+n*s.g+.5,i.b=255&l*i.b+n*s.b+.5,i.a=o*i.a+(1-o)*s.a,this.rgb=i}return this}interpolate(t,e){return t&&(this._rgb=function(t,e,i){const s=le(Nt(t.r)),n=le(Nt(t.g)),o=le(Nt(t.b));return{r:Lt(re(s+i*(le(Nt(e.r))-s))),g:Lt(re(n+i*(le(Nt(e.g))-n))),b:Lt(re(o+i*(le(Nt(e.b))-o))),a:t.a+i*(e.a-t.a)}}(this._rgb,t._rgb,e)),this}clone(){return new pe(this.rgb)}alpha(t){return this._rgb.a=Lt(t),this}clearer(t){return this._rgb.a*=1-t,this}greyscale(){const t=this._rgb,e=Dt(.3*t.r+.59*t.g+.11*t.b);return t.r=t.g=t.b=e,this}opaquer(t){return this._rgb.a*=1+t,this}negate(){const t=this._rgb;return t.r=255-t.r,t.g=255-t.g,t.b=255-t.b,this}lighten(t){return ce(this._rgb,2,t),this}darken(t){return ce(this._rgb,2,-t),this}saturate(t){return ce(this._rgb,1,t),this}desaturate(t){return ce(this._rgb,1,-t),this}rotate(t){return function(t,e){var i=Zt(t);i[0]=te(i[0]+e),i=Jt(i),t.r=i[0],t.g=i[1],t.b=i[2]}(this._rgb,t),this}}
/*!
 * Chart.js v4.5.1
 * https://www.chartjs.org
 * (c) 2025 Chart.js Contributors
 * Released under the MIT License
 */function ge(){}const me=(()=>{let t=0;return()=>t++})();function fe(t){return null==t}function be(t){if(Array.isArray&&Array.isArray(t))return!0;const e=Object.prototype.toString.call(t);return"[object"===e.slice(0,7)&&"Array]"===e.slice(-6)}function _e(t){return null!==t&&"[object Object]"===Object.prototype.toString.call(t)}function ve(t){return("number"==typeof t||t instanceof Number)&&isFinite(+t)}function ye(t,e){return ve(t)?t:e}function xe(t,e){return void 0===t?e:t}function we(t,e,i){if(t&&"function"==typeof t.call)return t.apply(i,e)}function ke(t,e,i,s){let n,o,a;if(be(t))for(o=t.length,n=0;n<o;n++)e.call(i,t[n],n);else if(_e(t))for(a=Object.keys(t),o=a.length,n=0;n<o;n++)e.call(i,t[a[n]],a[n])}function $e(t,e){let i,s,n,o;if(!t||!e||t.length!==e.length)return!1;for(i=0,s=t.length;i<s;++i)if(n=t[i],o=e[i],n.datasetIndex!==o.datasetIndex||n.index!==o.index)return!1;return!0}function Me(t){if(be(t))return t.map(Me);if(_e(t)){const e=Object.create(null),i=Object.keys(t),s=i.length;let n=0;for(;n<s;++n)e[i[n]]=Me(t[i[n]]);return e}return t}function Se(t){return-1===["__proto__","prototype","constructor"].indexOf(t)}function Ce(t,e,i,s){if(!Se(t))return;const n=e[t],o=i[t];_e(n)&&_e(o)?Ee(n,o,s):e[t]=Me(o)}function Ee(t,e,i){const s=be(e)?e:[e],n=s.length;if(!_e(t))return t;const o=(i=i||{}).merger||Ce;let a;for(let e=0;e<n;++e){if(a=s[e],!_e(a))continue;const n=Object.keys(a);for(let e=0,s=n.length;e<s;++e)o(n[e],t,a,i)}return t}function Te(t,e){return Ee(t,e,{merger:Ae})}function Ae(t,e,i){if(!Se(t))return;const s=e[t],n=i[t];_e(s)&&_e(n)?Te(s,n):Object.prototype.hasOwnProperty.call(e,t)||(e[t]=Me(n))}const Pe={"":t=>t,x:t=>t.x,y:t=>t.y};function ze(t,e){const i=Pe[e]||(Pe[e]=function(t){const e=function(t){const e=t.split("."),i=[];let s="";for(const t of e)s+=t,s.endsWith("\\")?s=s.slice(0,-1)+".":(i.push(s),s="");return i}(t);return t=>{for(const i of e){if(""===i)break;t=t&&t[i]}return t}}(e));return i(t)}function Ie(t){return t.charAt(0).toUpperCase()+t.slice(1)}const Oe=t=>void 0!==t,De=t=>"function"==typeof t,Fe=(t,e)=>{if(t.size!==e.size)return!1;for(const i of t)if(!e.has(i))return!1;return!0};const Re=Math.PI,Le=2*Re,Ne=Le+Re,Be=Number.POSITIVE_INFINITY,He=Re/180,We=Re/2,Ve=Re/4,qe=2*Re/3,je=Math.log10,Ge=Math.sign;function Ue(t,e,i){return Math.abs(t-e)<i}function Ke(t){const e=Math.round(t);t=Ue(t,e,t/1e3)?e:t;const i=Math.pow(10,Math.floor(je(t))),s=t/i;return(s<=1?1:s<=2?2:s<=5?5:10)*i}function Ye(t){return!function(t){return"symbol"==typeof t||"object"==typeof t&&null!==t&&!(Symbol.toPrimitive in t||"toString"in t||"valueOf"in t)}(t)&&!isNaN(parseFloat(t))&&isFinite(t)}function Xe(t){return t*(Re/180)}function Ze(t){if(!ve(t))return;let e=1,i=0;for(;Math.round(t*e)/e!==t;)e*=10,i++;return i}function Qe(t,e){return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}function Je(t,e){return(t-e+Ne)%Le-Re}function ti(t){return(t%Le+Le)%Le}function ei(t,e,i,s){const n=ti(t),o=ti(e),a=ti(i),r=ti(o-n),l=ti(a-n),c=ti(n-o),d=ti(n-a);return n===o||n===a||s&&o===a||r>l&&c<d}function ii(t,e,i){return Math.max(e,Math.min(i,t))}function si(t,e,i,s=1e-6){return t>=Math.min(e,i)-s&&t<=Math.max(e,i)+s}function ni(t,e,i){i=i||(i=>t[i]<e);let s,n=t.length-1,o=0;for(;n-o>1;)s=o+n>>1,i(s)?o=s:n=s;return{lo:o,hi:n}}const oi=(t,e,i,s)=>ni(t,i,s?s=>{const n=t[s][e];return n<i||n===i&&t[s+1][e]===i}:s=>t[s][e]<i),ai=(t,e,i)=>ni(t,i,s=>t[s][e]>=i);const ri=["push","pop","shift","splice","unshift"];function li(t,e){const i=t._chartjs;if(!i)return;const s=i.listeners,n=s.indexOf(e);-1!==n&&s.splice(n,1),s.length>0||(ri.forEach(e=>{delete t[e]}),delete t._chartjs)}const ci="undefined"==typeof window?function(t){return t()}:window.requestAnimationFrame;function di(t,e){let i=[],s=!1;return function(...n){i=n,s||(s=!0,ci.call(window,()=>{s=!1,t.apply(e,i)}))}}const hi=(t,e,i)=>"start"===t?e:"end"===t?i:(e+i)/2;const ui=t=>0===t||1===t,pi=(t,e,i)=>-Math.pow(2,10*(t-=1))*Math.sin((t-e)*Le/i),gi=(t,e,i)=>Math.pow(2,-10*t)*Math.sin((t-e)*Le/i)+1,mi={linear:t=>t,easeInQuad:t=>t*t,easeOutQuad:t=>-t*(t-2),easeInOutQuad:t=>(t/=.5)<1?.5*t*t:-.5*(--t*(t-2)-1),easeInCubic:t=>t*t*t,easeOutCubic:t=>(t-=1)*t*t+1,easeInOutCubic:t=>(t/=.5)<1?.5*t*t*t:.5*((t-=2)*t*t+2),easeInQuart:t=>t*t*t*t,easeOutQuart:t=>-((t-=1)*t*t*t-1),easeInOutQuart:t=>(t/=.5)<1?.5*t*t*t*t:-.5*((t-=2)*t*t*t-2),easeInQuint:t=>t*t*t*t*t,easeOutQuint:t=>(t-=1)*t*t*t*t+1,easeInOutQuint:t=>(t/=.5)<1?.5*t*t*t*t*t:.5*((t-=2)*t*t*t*t+2),easeInSine:t=>1-Math.cos(t*We),easeOutSine:t=>Math.sin(t*We),easeInOutSine:t=>-.5*(Math.cos(Re*t)-1),easeInExpo:t=>0===t?0:Math.pow(2,10*(t-1)),easeOutExpo:t=>1===t?1:1-Math.pow(2,-10*t),easeInOutExpo:t=>ui(t)?t:t<.5?.5*Math.pow(2,10*(2*t-1)):.5*(2-Math.pow(2,-10*(2*t-1))),easeInCirc:t=>t>=1?t:-(Math.sqrt(1-t*t)-1),easeOutCirc:t=>Math.sqrt(1-(t-=1)*t),easeInOutCirc:t=>(t/=.5)<1?-.5*(Math.sqrt(1-t*t)-1):.5*(Math.sqrt(1-(t-=2)*t)+1),easeInElastic:t=>ui(t)?t:pi(t,.075,.3),easeOutElastic:t=>ui(t)?t:gi(t,.075,.3),easeInOutElastic(t){const e=.1125;return ui(t)?t:t<.5?.5*pi(2*t,e,.45):.5+.5*gi(2*t-1,e,.45)},easeInBack(t){const e=1.70158;return t*t*((e+1)*t-e)},easeOutBack(t){const e=1.70158;return(t-=1)*t*((e+1)*t+e)+1},easeInOutBack(t){let e=1.70158;return(t/=.5)<1?t*t*((1+(e*=1.525))*t-e)*.5:.5*((t-=2)*t*((1+(e*=1.525))*t+e)+2)},easeInBounce:t=>1-mi.easeOutBounce(1-t),easeOutBounce(t){const e=7.5625,i=2.75;return t<1/i?e*t*t:t<2/i?e*(t-=1.5/i)*t+.75:t<2.5/i?e*(t-=2.25/i)*t+.9375:e*(t-=2.625/i)*t+.984375},easeInOutBounce:t=>t<.5?.5*mi.easeInBounce(2*t):.5*mi.easeOutBounce(2*t-1)+.5};function fi(t){if(t&&"object"==typeof t){const e=t.toString();return"[object CanvasPattern]"===e||"[object CanvasGradient]"===e}return!1}function bi(t){return fi(t)?t:new pe(t)}function _i(t){return fi(t)?t:new pe(t).saturate(.5).darken(.1).hexString()}const vi=["x","y","borderWidth","radius","tension"],yi=["color","borderColor","backgroundColor"];const xi=new Map;function wi(t,e,i){return function(t,e){e=e||{};const i=t+JSON.stringify(e);let s=xi.get(i);return s||(s=new Intl.NumberFormat(t,e),xi.set(i,s)),s}(e,i).format(t)}var ki={formatters:{values:t=>be(t)?t:""+t,numeric(t,e,i){if(0===t)return"0";const s=this.chart.options.locale;let n,o=t;if(i.length>1){const e=Math.max(Math.abs(i[0].value),Math.abs(i[i.length-1].value));(e<1e-4||e>1e15)&&(n="scientific"),o=function(t,e){let i=e.length>3?e[2].value-e[1].value:e[1].value-e[0].value;Math.abs(i)>=1&&t!==Math.floor(t)&&(i=t-Math.floor(t));return i}(t,i)}const a=je(Math.abs(o)),r=isNaN(a)?1:Math.max(Math.min(-1*Math.floor(a),20),0),l={notation:n,minimumFractionDigits:r,maximumFractionDigits:r};return Object.assign(l,this.options.ticks.format),wi(t,s,l)}}};const $i=Object.create(null),Mi=Object.create(null);function Si(t,e){if(!e)return t;const i=e.split(".");for(let e=0,s=i.length;e<s;++e){const s=i[e];t=t[s]||(t[s]=Object.create(null))}return t}function Ci(t,e,i){return"string"==typeof e?Ee(Si(t,e),i):Ee(Si(t,""),e)}class Ei{constructor(t,e){this.animation=void 0,this.backgroundColor="rgba(0,0,0,0.1)",this.borderColor="rgba(0,0,0,0.1)",this.color="#666",this.datasets={},this.devicePixelRatio=t=>t.chart.platform.getDevicePixelRatio(),this.elements={},this.events=["mousemove","mouseout","click","touchstart","touchmove"],this.font={family:"'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",size:12,style:"normal",lineHeight:1.2,weight:null},this.hover={},this.hoverBackgroundColor=(t,e)=>_i(e.backgroundColor),this.hoverBorderColor=(t,e)=>_i(e.borderColor),this.hoverColor=(t,e)=>_i(e.color),this.indexAxis="x",this.interaction={mode:"nearest",intersect:!0,includeInvisible:!1},this.maintainAspectRatio=!0,this.onHover=null,this.onClick=null,this.parsing=!0,this.plugins={},this.responsive=!0,this.scale=void 0,this.scales={},this.showLine=!0,this.drawActiveElementsOnTop=!0,this.describe(t),this.apply(e)}set(t,e){return Ci(this,t,e)}get(t){return Si(this,t)}describe(t,e){return Ci(Mi,t,e)}override(t,e){return Ci($i,t,e)}route(t,e,i,s){const n=Si(this,t),o=Si(this,i),a="_"+e;Object.defineProperties(n,{[a]:{value:n[e],writable:!0},[e]:{enumerable:!0,get(){const t=this[a],e=o[s];return _e(t)?Object.assign({},e,t):xe(t,e)},set(t){this[a]=t}}})}apply(t){t.forEach(t=>t(this))}}var Ti=new Ei({_scriptable:t=>!t.startsWith("on"),_indexable:t=>"events"!==t,hover:{_fallback:"interaction"},interaction:{_scriptable:!1,_indexable:!1}},[function(t){t.set("animation",{delay:void 0,duration:1e3,easing:"easeOutQuart",fn:void 0,from:void 0,loop:void 0,to:void 0,type:void 0}),t.describe("animation",{_fallback:!1,_indexable:!1,_scriptable:t=>"onProgress"!==t&&"onComplete"!==t&&"fn"!==t}),t.set("animations",{colors:{type:"color",properties:yi},numbers:{type:"number",properties:vi}}),t.describe("animations",{_fallback:"animation"}),t.set("transitions",{active:{animation:{duration:400}},resize:{animation:{duration:0}},show:{animations:{colors:{from:"transparent"},visible:{type:"boolean",duration:0}}},hide:{animations:{colors:{to:"transparent"},visible:{type:"boolean",easing:"linear",fn:t=>0|t}}}})},function(t){t.set("layout",{autoPadding:!0,padding:{top:0,right:0,bottom:0,left:0}})},function(t){t.set("scale",{display:!0,offset:!1,reverse:!1,beginAtZero:!1,bounds:"ticks",clip:!0,grace:0,grid:{display:!0,lineWidth:1,drawOnChartArea:!0,drawTicks:!0,tickLength:8,tickWidth:(t,e)=>e.lineWidth,tickColor:(t,e)=>e.color,offset:!1},border:{display:!0,dash:[],dashOffset:0,width:1},title:{display:!1,text:"",padding:{top:4,bottom:4}},ticks:{minRotation:0,maxRotation:50,mirror:!1,textStrokeWidth:0,textStrokeColor:"",padding:3,display:!0,autoSkip:!0,autoSkipPadding:3,labelOffset:0,callback:ki.formatters.values,minor:{},major:{},align:"center",crossAlign:"near",showLabelBackdrop:!1,backdropColor:"rgba(255, 255, 255, 0.75)",backdropPadding:2}}),t.route("scale.ticks","color","","color"),t.route("scale.grid","color","","borderColor"),t.route("scale.border","color","","borderColor"),t.route("scale.title","color","","color"),t.describe("scale",{_fallback:!1,_scriptable:t=>!t.startsWith("before")&&!t.startsWith("after")&&"callback"!==t&&"parser"!==t,_indexable:t=>"borderDash"!==t&&"tickBorderDash"!==t&&"dash"!==t}),t.describe("scales",{_fallback:"scale"}),t.describe("scale.ticks",{_scriptable:t=>"backdropPadding"!==t&&"callback"!==t,_indexable:t=>"backdropPadding"!==t})}]);function Ai(t,e,i,s,n){let o=e[n];return o||(o=e[n]=t.measureText(n).width,i.push(n)),o>s&&(s=o),s}function Pi(t,e,i){const s=t.currentDevicePixelRatio,n=0!==i?Math.max(i/2,.5):0;return Math.round((e-n)*s)/s+n}function zi(t,e){(e||t)&&((e=e||t.getContext("2d")).save(),e.resetTransform(),e.clearRect(0,0,t.width,t.height),e.restore())}function Ii(t,e,i,s){!function(t,e,i,s){let n,o,a,r,l,c,d,h;const u=e.pointStyle,p=e.rotation,g=e.radius;let m=(p||0)*He;if(u&&"object"==typeof u&&(n=u.toString(),"[object HTMLImageElement]"===n||"[object HTMLCanvasElement]"===n))return t.save(),t.translate(i,s),t.rotate(m),t.drawImage(u,-u.width/2,-u.height/2,u.width,u.height),void t.restore();if(isNaN(g)||g<=0)return;switch(t.beginPath(),u){default:t.arc(i,s,g,0,Le),t.closePath();break;case"triangle":c=g,t.moveTo(i+Math.sin(m)*c,s-Math.cos(m)*g),m+=qe,t.lineTo(i+Math.sin(m)*c,s-Math.cos(m)*g),m+=qe,t.lineTo(i+Math.sin(m)*c,s-Math.cos(m)*g),t.closePath();break;case"rectRounded":l=.516*g,r=g-l,o=Math.cos(m+Ve)*r,d=Math.cos(m+Ve)*r,a=Math.sin(m+Ve)*r,h=Math.sin(m+Ve)*r,t.arc(i-d,s-a,l,m-Re,m-We),t.arc(i+h,s-o,l,m-We,m),t.arc(i+d,s+a,l,m,m+We),t.arc(i-h,s+o,l,m+We,m+Re),t.closePath();break;case"rect":if(!p){r=Math.SQRT1_2*g,c=r,t.rect(i-c,s-r,2*c,2*r);break}m+=Ve;case"rectRot":d=Math.cos(m)*g,o=Math.cos(m)*g,a=Math.sin(m)*g,h=Math.sin(m)*g,t.moveTo(i-d,s-a),t.lineTo(i+h,s-o),t.lineTo(i+d,s+a),t.lineTo(i-h,s+o),t.closePath();break;case"crossRot":m+=Ve;case"cross":d=Math.cos(m)*g,o=Math.cos(m)*g,a=Math.sin(m)*g,h=Math.sin(m)*g,t.moveTo(i-d,s-a),t.lineTo(i+d,s+a),t.moveTo(i+h,s-o),t.lineTo(i-h,s+o);break;case"star":d=Math.cos(m)*g,o=Math.cos(m)*g,a=Math.sin(m)*g,h=Math.sin(m)*g,t.moveTo(i-d,s-a),t.lineTo(i+d,s+a),t.moveTo(i+h,s-o),t.lineTo(i-h,s+o),m+=Ve,d=Math.cos(m)*g,o=Math.cos(m)*g,a=Math.sin(m)*g,h=Math.sin(m)*g,t.moveTo(i-d,s-a),t.lineTo(i+d,s+a),t.moveTo(i+h,s-o),t.lineTo(i-h,s+o);break;case"line":o=Math.cos(m)*g,a=Math.sin(m)*g,t.moveTo(i-o,s-a),t.lineTo(i+o,s+a);break;case"dash":t.moveTo(i,s),t.lineTo(i+Math.cos(m)*g,s+Math.sin(m)*g);break;case!1:t.closePath()}t.fill(),e.borderWidth>0&&t.stroke()}(t,e,i,s)}function Oi(t,e,i){return i=i||.5,!e||t&&t.x>e.left-i&&t.x<e.right+i&&t.y>e.top-i&&t.y<e.bottom+i}function Di(t,e){t.save(),t.beginPath(),t.rect(e.left,e.top,e.right-e.left,e.bottom-e.top),t.clip()}function Fi(t){t.restore()}function Ri(t,e,i,s,n){if(!e)return t.lineTo(i.x,i.y);if("middle"===n){const s=(e.x+i.x)/2;t.lineTo(s,e.y),t.lineTo(s,i.y)}else"after"===n!=!!s?t.lineTo(e.x,i.y):t.lineTo(i.x,e.y);t.lineTo(i.x,i.y)}function Li(t,e,i,s){if(!e)return t.lineTo(i.x,i.y);t.bezierCurveTo(s?e.cp1x:e.cp2x,s?e.cp1y:e.cp2y,s?i.cp2x:i.cp1x,s?i.cp2y:i.cp1y,i.x,i.y)}function Ni(t,e,i,s,n){if(n.strikethrough||n.underline){const o=t.measureText(s),a=e-o.actualBoundingBoxLeft,r=e+o.actualBoundingBoxRight,l=i-o.actualBoundingBoxAscent,c=i+o.actualBoundingBoxDescent,d=n.strikethrough?(l+c)/2:c;t.strokeStyle=t.fillStyle,t.beginPath(),t.lineWidth=n.decorationWidth||2,t.moveTo(a,d),t.lineTo(r,d),t.stroke()}}function Bi(t,e){const i=t.fillStyle;t.fillStyle=e.color,t.fillRect(e.left,e.top,e.width,e.height),t.fillStyle=i}function Hi(t,e,i,s,n,o={}){const a=be(e)?e:[e],r=o.strokeWidth>0&&""!==o.strokeColor;let l,c;for(t.save(),t.font=n.string,function(t,e){e.translation&&t.translate(e.translation[0],e.translation[1]),fe(e.rotation)||t.rotate(e.rotation),e.color&&(t.fillStyle=e.color),e.textAlign&&(t.textAlign=e.textAlign),e.textBaseline&&(t.textBaseline=e.textBaseline)}(t,o),l=0;l<a.length;++l)c=a[l],o.backdrop&&Bi(t,o.backdrop),r&&(o.strokeColor&&(t.strokeStyle=o.strokeColor),fe(o.strokeWidth)||(t.lineWidth=o.strokeWidth),t.strokeText(c,i,s,o.maxWidth)),t.fillText(c,i,s,o.maxWidth),Ni(t,i,s,c,o),s+=Number(n.lineHeight);t.restore()}function Wi(t,e){const{x:i,y:s,w:n,h:o,radius:a}=e;t.arc(i+a.topLeft,s+a.topLeft,a.topLeft,1.5*Re,Re,!0),t.lineTo(i,s+o-a.bottomLeft),t.arc(i+a.bottomLeft,s+o-a.bottomLeft,a.bottomLeft,Re,We,!0),t.lineTo(i+n-a.bottomRight,s+o),t.arc(i+n-a.bottomRight,s+o-a.bottomRight,a.bottomRight,We,0,!0),t.lineTo(i+n,s+a.topRight),t.arc(i+n-a.topRight,s+a.topRight,a.topRight,0,-We,!0),t.lineTo(i+a.topLeft,s)}const Vi=/^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/,qi=/^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/;function ji(t,e){const i=(""+t).match(Vi);if(!i||"normal"===i[1])return 1.2*e;switch(t=+i[2],i[3]){case"px":return t;case"%":t/=100}return e*t}const Gi=t=>+t||0;function Ui(t,e){const i={},s=_e(e),n=s?Object.keys(e):e,o=_e(t)?s?i=>xe(t[i],t[e[i]]):e=>t[e]:()=>t;for(const t of n)i[t]=Gi(o(t));return i}function Ki(t){return Ui(t,["topLeft","topRight","bottomLeft","bottomRight"])}function Yi(t){const e=function(t){return Ui(t,{top:"y",right:"x",bottom:"y",left:"x"})}(t);return e.width=e.left+e.right,e.height=e.top+e.bottom,e}function Xi(t,e){t=t||{},e=e||Ti.font;let i=xe(t.size,e.size);"string"==typeof i&&(i=parseInt(i,10));let s=xe(t.style,e.style);s&&!(""+s).match(qi)&&(console.warn('Invalid font style specified: "'+s+'"'),s=void 0);const n={family:xe(t.family,e.family),lineHeight:ji(xe(t.lineHeight,e.lineHeight),i),size:i,style:s,weight:xe(t.weight,e.weight),string:""};return n.string=function(t){return!t||fe(t.size)||fe(t.family)?null:(t.style?t.style+" ":"")+(t.weight?t.weight+" ":"")+t.size+"px "+t.family}(n),n}function Zi(t,e,i,s){let n,o,a;for(n=0,o=t.length;n<o;++n)if(a=t[n],void 0!==a&&void 0!==a)return a}function Qi(t,e,i){const{min:s,max:n}=t,o=(r=(n-s)/2,"string"==typeof(a=e)&&a.endsWith("%")?parseFloat(a)/100*r:+a);var a,r;const l=(t,e)=>i&&0===t?0:t+e;return{min:l(s,-Math.abs(o)),max:l(n,o)}}function Ji(t,e){return Object.assign(Object.create(t),e)}function ts(t,e=[""],i,s,n=()=>t[0]){const o=i||t;void 0===s&&(s=hs("_fallback",t));const a={[Symbol.toStringTag]:"Object",_cacheable:!0,_scopes:t,_rootScopes:o,_fallback:s,_getTarget:n,override:i=>ts([i,...t],e,o,s)};return new Proxy(a,{deleteProperty:(e,i)=>(delete e[i],delete e._keys,delete t[0][i],!0),get:(i,s)=>os(i,s,()=>function(t,e,i,s){let n;for(const o of e)if(n=hs(ss(o,t),i),void 0!==n)return ns(t,n)?cs(i,s,t,n):n}(s,e,t,i)),getOwnPropertyDescriptor:(t,e)=>Reflect.getOwnPropertyDescriptor(t._scopes[0],e),getPrototypeOf:()=>Reflect.getPrototypeOf(t[0]),has:(t,e)=>us(t).includes(e),ownKeys:t=>us(t),set(t,e,i){const s=t._storage||(t._storage=n());return t[e]=s[e]=i,delete t._keys,!0}})}function es(t,e,i,s){const n={_cacheable:!1,_proxy:t,_context:e,_subProxy:i,_stack:new Set,_descriptors:is(t,s),setContext:e=>es(t,e,i,s),override:n=>es(t.override(n),e,i,s)};return new Proxy(n,{deleteProperty:(e,i)=>(delete e[i],delete t[i],!0),get:(t,e,i)=>os(t,e,()=>function(t,e,i){const{_proxy:s,_context:n,_subProxy:o,_descriptors:a}=t;let r=s[e];De(r)&&a.isScriptable(e)&&(r=function(t,e,i,s){const{_proxy:n,_context:o,_subProxy:a,_stack:r}=i;if(r.has(t))throw new Error("Recursion detected: "+Array.from(r).join("->")+"->"+t);r.add(t);let l=e(o,a||s);r.delete(t),ns(t,l)&&(l=cs(n._scopes,n,t,l));return l}(e,r,t,i));be(r)&&r.length&&(r=function(t,e,i,s){const{_proxy:n,_context:o,_subProxy:a,_descriptors:r}=i;if(void 0!==o.index&&s(t))return e[o.index%e.length];if(_e(e[0])){const i=e,s=n._scopes.filter(t=>t!==i);e=[];for(const l of i){const i=cs(s,n,t,l);e.push(es(i,o,a&&a[t],r))}}return e}(e,r,t,a.isIndexable));ns(e,r)&&(r=es(r,n,o&&o[e],a));return r}(t,e,i)),getOwnPropertyDescriptor:(e,i)=>e._descriptors.allKeys?Reflect.has(t,i)?{enumerable:!0,configurable:!0}:void 0:Reflect.getOwnPropertyDescriptor(t,i),getPrototypeOf:()=>Reflect.getPrototypeOf(t),has:(e,i)=>Reflect.has(t,i),ownKeys:()=>Reflect.ownKeys(t),set:(e,i,s)=>(t[i]=s,delete e[i],!0)})}function is(t,e={scriptable:!0,indexable:!0}){const{_scriptable:i=e.scriptable,_indexable:s=e.indexable,_allKeys:n=e.allKeys}=t;return{allKeys:n,scriptable:i,indexable:s,isScriptable:De(i)?i:()=>i,isIndexable:De(s)?s:()=>s}}const ss=(t,e)=>t?t+Ie(e):e,ns=(t,e)=>_e(e)&&"adapters"!==t&&(null===Object.getPrototypeOf(e)||e.constructor===Object);function os(t,e,i){if(Object.prototype.hasOwnProperty.call(t,e)||"constructor"===e)return t[e];const s=i();return t[e]=s,s}function as(t,e,i){return De(t)?t(e,i):t}const rs=(t,e)=>!0===t?e:"string"==typeof t?ze(e,t):void 0;function ls(t,e,i,s,n){for(const o of e){const e=rs(i,o);if(e){t.add(e);const o=as(e._fallback,i,n);if(void 0!==o&&o!==i&&o!==s)return o}else if(!1===e&&void 0!==s&&i!==s)return null}return!1}function cs(t,e,i,s){const n=e._rootScopes,o=as(e._fallback,i,s),a=[...t,...n],r=new Set;r.add(s);let l=ds(r,a,i,o||i,s);return null!==l&&((void 0===o||o===i||(l=ds(r,a,o,l,s),null!==l))&&ts(Array.from(r),[""],n,o,()=>function(t,e,i){const s=t._getTarget();e in s||(s[e]={});const n=s[e];if(be(n)&&_e(i))return i;return n||{}}(e,i,s)))}function ds(t,e,i,s,n){for(;i;)i=ls(t,e,i,s,n);return i}function hs(t,e){for(const i of e){if(!i)continue;const e=i[t];if(void 0!==e)return e}}function us(t){let e=t._keys;return e||(e=t._keys=function(t){const e=new Set;for(const i of t)for(const t of Object.keys(i).filter(t=>!t.startsWith("_")))e.add(t);return Array.from(e)}(t._scopes)),e}const ps=Number.EPSILON||1e-14,gs=(t,e)=>e<t.length&&!t[e].skip&&t[e],ms=t=>"x"===t?"y":"x";function fs(t,e,i,s){const n=t.skip?e:t,o=e,a=i.skip?e:i,r=Qe(o,n),l=Qe(a,o);let c=r/(r+l),d=l/(r+l);c=isNaN(c)?0:c,d=isNaN(d)?0:d;const h=s*c,u=s*d;return{previous:{x:o.x-h*(a.x-n.x),y:o.y-h*(a.y-n.y)},next:{x:o.x+u*(a.x-n.x),y:o.y+u*(a.y-n.y)}}}function bs(t,e="x"){const i=ms(e),s=t.length,n=Array(s).fill(0),o=Array(s);let a,r,l,c=gs(t,0);for(a=0;a<s;++a)if(r=l,l=c,c=gs(t,a+1),l){if(c){const t=c[e]-l[e];n[a]=0!==t?(c[i]-l[i])/t:0}o[a]=r?c?Ge(n[a-1])!==Ge(n[a])?0:(n[a-1]+n[a])/2:n[a-1]:n[a]}!function(t,e,i){const s=t.length;let n,o,a,r,l,c=gs(t,0);for(let d=0;d<s-1;++d)l=c,c=gs(t,d+1),l&&c&&(Ue(e[d],0,ps)?i[d]=i[d+1]=0:(n=i[d]/e[d],o=i[d+1]/e[d],r=Math.pow(n,2)+Math.pow(o,2),r<=9||(a=3/Math.sqrt(r),i[d]=n*a*e[d],i[d+1]=o*a*e[d])))}(t,n,o),function(t,e,i="x"){const s=ms(i),n=t.length;let o,a,r,l=gs(t,0);for(let c=0;c<n;++c){if(a=r,r=l,l=gs(t,c+1),!r)continue;const n=r[i],d=r[s];a&&(o=(n-a[i])/3,r[`cp1${i}`]=n-o,r[`cp1${s}`]=d-o*e[c]),l&&(o=(l[i]-n)/3,r[`cp2${i}`]=n+o,r[`cp2${s}`]=d+o*e[c])}}(t,o,e)}function _s(t,e,i){return Math.max(Math.min(t,i),e)}function vs(t,e,i,s,n){let o,a,r,l;if(e.spanGaps&&(t=t.filter(t=>!t.skip)),"monotone"===e.cubicInterpolationMode)bs(t,n);else{let i=s?t[t.length-1]:t[0];for(o=0,a=t.length;o<a;++o)r=t[o],l=fs(i,r,t[Math.min(o+1,a-(s?0:1))%a],e.tension),r.cp1x=l.previous.x,r.cp1y=l.previous.y,r.cp2x=l.next.x,r.cp2y=l.next.y,i=r}e.capBezierPoints&&function(t,e){let i,s,n,o,a,r=Oi(t[0],e);for(i=0,s=t.length;i<s;++i)a=o,o=r,r=i<s-1&&Oi(t[i+1],e),o&&(n=t[i],a&&(n.cp1x=_s(n.cp1x,e.left,e.right),n.cp1y=_s(n.cp1y,e.top,e.bottom)),r&&(n.cp2x=_s(n.cp2x,e.left,e.right),n.cp2y=_s(n.cp2y,e.top,e.bottom)))}(t,i)}function ys(){return"undefined"!=typeof window&&"undefined"!=typeof document}function xs(t){let e=t.parentNode;return e&&"[object ShadowRoot]"===e.toString()&&(e=e.host),e}function ws(t,e,i){let s;return"string"==typeof t?(s=parseInt(t,10),-1!==t.indexOf("%")&&(s=s/100*e.parentNode[i])):s=t,s}const ks=t=>t.ownerDocument.defaultView.getComputedStyle(t,null);const $s=["top","right","bottom","left"];function Ms(t,e,i){const s={};i=i?"-"+i:"";for(let n=0;n<4;n++){const o=$s[n];s[o]=parseFloat(t[e+"-"+o+i])||0}return s.width=s.left+s.right,s.height=s.top+s.bottom,s}function Ss(t,e){if("native"in t)return t;const{canvas:i,currentDevicePixelRatio:s}=e,n=ks(i),o="border-box"===n.boxSizing,a=Ms(n,"padding"),r=Ms(n,"border","width"),{x:l,y:c,box:d}=function(t,e){const i=t.touches,s=i&&i.length?i[0]:t,{offsetX:n,offsetY:o}=s;let a,r,l=!1;if(((t,e,i)=>(t>0||e>0)&&(!i||!i.shadowRoot))(n,o,t.target))a=n,r=o;else{const t=e.getBoundingClientRect();a=s.clientX-t.left,r=s.clientY-t.top,l=!0}return{x:a,y:r,box:l}}(t,i),h=a.left+(d&&r.left),u=a.top+(d&&r.top);let{width:p,height:g}=e;return o&&(p-=a.width+r.width,g-=a.height+r.height),{x:Math.round((l-h)/p*i.width/s),y:Math.round((c-u)/g*i.height/s)}}const Cs=t=>Math.round(10*t)/10;function Es(t,e,i,s){const n=ks(t),o=Ms(n,"margin"),a=ws(n.maxWidth,t,"clientWidth")||Be,r=ws(n.maxHeight,t,"clientHeight")||Be,l=function(t,e,i){let s,n;if(void 0===e||void 0===i){const o=t&&xs(t);if(o){const t=o.getBoundingClientRect(),a=ks(o),r=Ms(a,"border","width"),l=Ms(a,"padding");e=t.width-l.width-r.width,i=t.height-l.height-r.height,s=ws(a.maxWidth,o,"clientWidth"),n=ws(a.maxHeight,o,"clientHeight")}else e=t.clientWidth,i=t.clientHeight}return{width:e,height:i,maxWidth:s||Be,maxHeight:n||Be}}(t,e,i);let{width:c,height:d}=l;if("content-box"===n.boxSizing){const t=Ms(n,"border","width"),e=Ms(n,"padding");c-=e.width+t.width,d-=e.height+t.height}c=Math.max(0,c-o.width),d=Math.max(0,s?c/s:d-o.height),c=Cs(Math.min(c,a,l.maxWidth)),d=Cs(Math.min(d,r,l.maxHeight)),c&&!d&&(d=Cs(c/2));return(void 0!==e||void 0!==i)&&s&&l.height&&d>l.height&&(d=l.height,c=Cs(Math.floor(d*s))),{width:c,height:d}}function Ts(t,e,i){const s=e||1,n=Cs(t.height*s),o=Cs(t.width*s);t.height=Cs(t.height),t.width=Cs(t.width);const a=t.canvas;return a.style&&(i||!a.style.height&&!a.style.width)&&(a.style.height=`${t.height}px`,a.style.width=`${t.width}px`),(t.currentDevicePixelRatio!==s||a.height!==n||a.width!==o)&&(t.currentDevicePixelRatio=s,a.height=n,a.width=o,t.ctx.setTransform(s,0,0,s,0,0),!0)}const As=function(){let t=!1;try{const e={get passive(){return t=!0,!1}};ys()&&(window.addEventListener("test",null,e),window.removeEventListener("test",null,e))}catch(t){}return t}();function Ps(t,e){const i=function(t,e){return ks(t).getPropertyValue(e)}(t,e),s=i&&i.match(/^(\d+)(\.\d+)?px$/);return s?+s[1]:void 0}function zs(t,e,i,s){return{x:t.x+i*(e.x-t.x),y:t.y+i*(e.y-t.y)}}function Is(t,e,i,s){return{x:t.x+i*(e.x-t.x),y:"middle"===s?i<.5?t.y:e.y:"after"===s?i<1?t.y:e.y:i>0?e.y:t.y}}function Os(t,e,i,s){const n={x:t.cp2x,y:t.cp2y},o={x:e.cp1x,y:e.cp1y},a=zs(t,n,i),r=zs(n,o,i),l=zs(o,e,i),c=zs(a,r,i),d=zs(r,l,i);return zs(c,d,i)}function Ds(t,e,i){return t?function(t,e){return{x:i=>t+t+e-i,setWidth(t){e=t},textAlign:t=>"center"===t?t:"right"===t?"left":"right",xPlus:(t,e)=>t-e,leftForLtr:(t,e)=>t-e}}(e,i):{x:t=>t,setWidth(t){},textAlign:t=>t,xPlus:(t,e)=>t+e,leftForLtr:(t,e)=>t}}function Fs(t){return"angle"===t?{between:ei,compare:Je,normalize:ti}:{between:si,compare:(t,e)=>t-e,normalize:t=>t}}function Rs({start:t,end:e,count:i,loop:s,style:n}){return{start:t%i,end:e%i,loop:s&&(e-t+1)%i==0,style:n}}function Ls(t,e,i){if(!i)return[t];const{property:s,start:n,end:o}=i,a=e.length,{compare:r,between:l,normalize:c}=Fs(s),{start:d,end:h,loop:u,style:p}=function(t,e,i){const{property:s,start:n,end:o}=i,{between:a,normalize:r}=Fs(s),l=e.length;let c,d,{start:h,end:u,loop:p}=t;if(p){for(h+=l,u+=l,c=0,d=l;c<d&&a(r(e[h%l][s]),n,o);++c)h--,u--;h%=l,u%=l}return u<h&&(u+=l),{start:h,end:u,loop:p,style:t.style}}(t,e,i),g=[];let m,f,b,_=!1,v=null;const y=()=>_||l(n,b,m)&&0!==r(n,b),x=()=>!_||0===r(o,m)||l(o,b,m);for(let t=d,i=d;t<=h;++t)f=e[t%a],f.skip||(m=c(f[s]),m!==b&&(_=l(m,n,o),null===v&&y()&&(v=0===r(m,n)?t:i),null!==v&&x()&&(g.push(Rs({start:v,end:t,loop:u,count:a,style:p})),v=null),i=t,b=m));return null!==v&&g.push(Rs({start:v,end:h,loop:u,count:a,style:p})),g}function Ns(t,e){const i=[],s=t.segments;for(let n=0;n<s.length;n++){const o=Ls(s[n],t.points,e);o.length&&i.push(...o)}return i}function Bs(t,e,i,s){return s&&s.setContext&&i?function(t,e,i,s){const n=t._chart.getContext(),o=Hs(t.options),{_datasetIndex:a,options:{spanGaps:r}}=t,l=i.length,c=[];let d=o,h=e[0].start,u=h;function p(t,e,s,n){const o=r?-1:1;if(t!==e){for(t+=l;i[t%l].skip;)t-=o;for(;i[e%l].skip;)e+=o;t%l!==e%l&&(c.push({start:t%l,end:e%l,loop:s,style:n}),d=n,h=e%l)}}for(const t of e){h=r?h:t.start;let e,o=i[h%l];for(u=h+1;u<=t.end;u++){const r=i[u%l];e=Hs(s.setContext(Ji(n,{type:"segment",p0:o,p1:r,p0DataIndex:(u-1)%l,p1DataIndex:u%l,datasetIndex:a}))),Ws(e,d)&&p(h,u-1,t.loop,d),o=r,d=e}h<u-1&&p(h,u-1,t.loop,d)}return c}(t,e,i,s):e}function Hs(t){return{backgroundColor:t.backgroundColor,borderCapStyle:t.borderCapStyle,borderDash:t.borderDash,borderDashOffset:t.borderDashOffset,borderJoinStyle:t.borderJoinStyle,borderWidth:t.borderWidth,borderColor:t.borderColor}}function Ws(t,e){if(!e)return!1;const i=[],s=function(t,e){return fi(e)?(i.includes(e)||i.push(e),i.indexOf(e)):e};return JSON.stringify(t,s)!==JSON.stringify(e,s)}function Vs(t,e,i){return t.options.clip?t[i]:e[i]}function qs(t,e){const i=e._clip;if(i.disabled)return!1;const s=function(t,e){const{xScale:i,yScale:s}=t;return i&&s?{left:Vs(i,e,"left"),right:Vs(i,e,"right"),top:Vs(s,e,"top"),bottom:Vs(s,e,"bottom")}:e}(e,t.chartArea);return{left:!1===i.left?0:s.left-(!0===i.left?0:i.left),right:!1===i.right?t.width:s.right+(!0===i.right?0:i.right),top:!1===i.top?0:s.top-(!0===i.top?0:i.top),bottom:!1===i.bottom?t.height:s.bottom+(!0===i.bottom?0:i.bottom)}}
/*!
 * Chart.js v4.5.1
 * https://www.chartjs.org
 * (c) 2025 Chart.js Contributors
 * Released under the MIT License
 */class js{constructor(){this._request=null,this._charts=new Map,this._running=!1,this._lastDate=void 0}_notify(t,e,i,s){const n=e.listeners[s],o=e.duration;n.forEach(s=>s({chart:t,initial:e.initial,numSteps:o,currentStep:Math.min(i-e.start,o)}))}_refresh(){this._request||(this._running=!0,this._request=ci.call(window,()=>{this._update(),this._request=null,this._running&&this._refresh()}))}_update(t=Date.now()){let e=0;this._charts.forEach((i,s)=>{if(!i.running||!i.items.length)return;const n=i.items;let o,a=n.length-1,r=!1;for(;a>=0;--a)o=n[a],o._active?(o._total>i.duration&&(i.duration=o._total),o.tick(t),r=!0):(n[a]=n[n.length-1],n.pop());r&&(s.draw(),this._notify(s,i,t,"progress")),n.length||(i.running=!1,this._notify(s,i,t,"complete"),i.initial=!1),e+=n.length}),this._lastDate=t,0===e&&(this._running=!1)}_getAnims(t){const e=this._charts;let i=e.get(t);return i||(i={running:!1,initial:!0,items:[],listeners:{complete:[],progress:[]}},e.set(t,i)),i}listen(t,e,i){this._getAnims(t).listeners[e].push(i)}add(t,e){e&&e.length&&this._getAnims(t).items.push(...e)}has(t){return this._getAnims(t).items.length>0}start(t){const e=this._charts.get(t);e&&(e.running=!0,e.start=Date.now(),e.duration=e.items.reduce((t,e)=>Math.max(t,e._duration),0),this._refresh())}running(t){if(!this._running)return!1;const e=this._charts.get(t);return!!(e&&e.running&&e.items.length)}stop(t){const e=this._charts.get(t);if(!e||!e.items.length)return;const i=e.items;let s=i.length-1;for(;s>=0;--s)i[s].cancel();e.items=[],this._notify(t,e,Date.now(),"complete")}remove(t){return this._charts.delete(t)}}var Gs=new js;const Us="transparent",Ks={boolean:(t,e,i)=>i>.5?e:t,color(t,e,i){const s=bi(t||Us),n=s.valid&&bi(e||Us);return n&&n.valid?n.mix(s,i).hexString():e},number:(t,e,i)=>t+(e-t)*i};class Ys{constructor(t,e,i,s){const n=e[i];s=Zi([t.to,s,n,t.from]);const o=Zi([t.from,n,s]);this._active=!0,this._fn=t.fn||Ks[t.type||typeof o],this._easing=mi[t.easing]||mi.linear,this._start=Math.floor(Date.now()+(t.delay||0)),this._duration=this._total=Math.floor(t.duration),this._loop=!!t.loop,this._target=e,this._prop=i,this._from=o,this._to=s,this._promises=void 0}active(){return this._active}update(t,e,i){if(this._active){this._notify(!1);const s=this._target[this._prop],n=i-this._start,o=this._duration-n;this._start=i,this._duration=Math.floor(Math.max(o,t.duration)),this._total+=n,this._loop=!!t.loop,this._to=Zi([t.to,e,s,t.from]),this._from=Zi([t.from,s,e])}}cancel(){this._active&&(this.tick(Date.now()),this._active=!1,this._notify(!1))}tick(t){const e=t-this._start,i=this._duration,s=this._prop,n=this._from,o=this._loop,a=this._to;let r;if(this._active=n!==a&&(o||e<i),!this._active)return this._target[s]=a,void this._notify(!0);e<0?this._target[s]=n:(r=e/i%2,r=o&&r>1?2-r:r,r=this._easing(Math.min(1,Math.max(0,r))),this._target[s]=this._fn(n,a,r))}wait(){const t=this._promises||(this._promises=[]);return new Promise((e,i)=>{t.push({res:e,rej:i})})}_notify(t){const e=t?"res":"rej",i=this._promises||[];for(let t=0;t<i.length;t++)i[t][e]()}}class Xs{constructor(t,e){this._chart=t,this._properties=new Map,this.configure(e)}configure(t){if(!_e(t))return;const e=Object.keys(Ti.animation),i=this._properties;Object.getOwnPropertyNames(t).forEach(s=>{const n=t[s];if(!_e(n))return;const o={};for(const t of e)o[t]=n[t];(be(n.properties)&&n.properties||[s]).forEach(t=>{t!==s&&i.has(t)||i.set(t,o)})})}_animateOptions(t,e){const i=e.options,s=function(t,e){if(!e)return;let i=t.options;if(!i)return void(t.options=e);i.$shared&&(t.options=i=Object.assign({},i,{$shared:!1,$animations:{}}));return i}(t,i);if(!s)return[];const n=this._createAnimations(s,i);return i.$shared&&function(t,e){const i=[],s=Object.keys(e);for(let e=0;e<s.length;e++){const n=t[s[e]];n&&n.active()&&i.push(n.wait())}return Promise.all(i)}(t.options.$animations,i).then(()=>{t.options=i},()=>{}),n}_createAnimations(t,e){const i=this._properties,s=[],n=t.$animations||(t.$animations={}),o=Object.keys(e),a=Date.now();let r;for(r=o.length-1;r>=0;--r){const l=o[r];if("$"===l.charAt(0))continue;if("options"===l){s.push(...this._animateOptions(t,e));continue}const c=e[l];let d=n[l];const h=i.get(l);if(d){if(h&&d.active()){d.update(h,c,a);continue}d.cancel()}h&&h.duration?(n[l]=d=new Ys(h,t,l,c),s.push(d)):t[l]=c}return s}update(t,e){if(0===this._properties.size)return void Object.assign(t,e);const i=this._createAnimations(t,e);return i.length?(Gs.add(this._chart,i),!0):void 0}}function Zs(t,e){const i=t&&t.options||{},s=i.reverse,n=void 0===i.min?e:0,o=void 0===i.max?e:0;return{start:s?o:n,end:s?n:o}}function Qs(t,e){const i=[],s=t._getSortedDatasetMetas(e);let n,o;for(n=0,o=s.length;n<o;++n)i.push(s[n].index);return i}function Js(t,e,i,s={}){const n=t.keys,o="single"===s.mode;let a,r,l,c;if(null===e)return;let d=!1;for(a=0,r=n.length;a<r;++a){if(l=+n[a],l===i){if(d=!0,s.all)continue;break}c=t.values[l],ve(c)&&(o||0===e||Ge(e)===Ge(c))&&(e+=c)}return d||s.all?e:0}function tn(t,e){const i=t&&t.options.stacked;return i||void 0===i&&void 0!==e.stack}function en(t,e,i){const s=t[e]||(t[e]={});return s[i]||(s[i]={})}function sn(t,e,i,s){for(const n of e.getMatchingVisibleMetas(s).reverse()){const e=t[n.index];if(i&&e>0||!i&&e<0)return n.index}return null}function nn(t,e){const{chart:i,_cachedMeta:s}=t,n=i._stacks||(i._stacks={}),{iScale:o,vScale:a,index:r}=s,l=o.axis,c=a.axis,d=function(t,e,i){return`${t.id}.${e.id}.${i.stack||i.type}`}(o,a,s),h=e.length;let u;for(let t=0;t<h;++t){const i=e[t],{[l]:o,[c]:h}=i;u=(i._stacks||(i._stacks={}))[c]=en(n,d,o),u[r]=h,u._top=sn(u,a,!0,s.type),u._bottom=sn(u,a,!1,s.type);(u._visualValues||(u._visualValues={}))[r]=h}}function on(t,e){const i=t.scales;return Object.keys(i).filter(t=>i[t].axis===e).shift()}function an(t,e){const i=t.controller.index,s=t.vScale&&t.vScale.axis;if(s){e=e||t._parsed;for(const t of e){const e=t._stacks;if(!e||void 0===e[s]||void 0===e[s][i])return;delete e[s][i],void 0!==e[s]._visualValues&&void 0!==e[s]._visualValues[i]&&delete e[s]._visualValues[i]}}}const rn=t=>"reset"===t||"none"===t,ln=(t,e)=>e?t:Object.assign({},t);class cn{static defaults={};static datasetElementType=null;static dataElementType=null;constructor(t,e){this.chart=t,this._ctx=t.ctx,this.index=e,this._cachedDataOpts={},this._cachedMeta=this.getMeta(),this._type=this._cachedMeta.type,this.options=void 0,this._parsing=!1,this._data=void 0,this._objectData=void 0,this._sharedOptions=void 0,this._drawStart=void 0,this._drawCount=void 0,this.enableOptionSharing=!1,this.supportsDecimation=!1,this.$context=void 0,this._syncList=[],this.datasetElementType=new.target.datasetElementType,this.dataElementType=new.target.dataElementType,this.initialize()}initialize(){const t=this._cachedMeta;this.configure(),this.linkScales(),t._stacked=tn(t.vScale,t),this.addElements(),this.options.fill&&!this.chart.isPluginEnabled("filler")&&console.warn("Tried to use the 'fill' option without the 'Filler' plugin enabled. Please import and register the 'Filler' plugin and make sure it is not disabled in the options")}updateIndex(t){this.index!==t&&an(this._cachedMeta),this.index=t}linkScales(){const t=this.chart,e=this._cachedMeta,i=this.getDataset(),s=(t,e,i,s)=>"x"===t?e:"r"===t?s:i,n=e.xAxisID=xe(i.xAxisID,on(t,"x")),o=e.yAxisID=xe(i.yAxisID,on(t,"y")),a=e.rAxisID=xe(i.rAxisID,on(t,"r")),r=e.indexAxis,l=e.iAxisID=s(r,n,o,a),c=e.vAxisID=s(r,o,n,a);e.xScale=this.getScaleForId(n),e.yScale=this.getScaleForId(o),e.rScale=this.getScaleForId(a),e.iScale=this.getScaleForId(l),e.vScale=this.getScaleForId(c)}getDataset(){return this.chart.data.datasets[this.index]}getMeta(){return this.chart.getDatasetMeta(this.index)}getScaleForId(t){return this.chart.scales[t]}_getOtherScale(t){const e=this._cachedMeta;return t===e.iScale?e.vScale:e.iScale}reset(){this._update("reset")}_destroy(){const t=this._cachedMeta;this._data&&li(this._data,this),t._stacked&&an(t)}_dataCheck(){const t=this.getDataset(),e=t.data||(t.data=[]),i=this._data;if(_e(e)){const t=this._cachedMeta;this._data=function(t,e){const{iScale:i,vScale:s}=e,n="x"===i.axis?"x":"y",o="x"===s.axis?"x":"y",a=Object.keys(t),r=new Array(a.length);let l,c,d;for(l=0,c=a.length;l<c;++l)d=a[l],r[l]={[n]:d,[o]:t[d]};return r}(e,t)}else if(i!==e){if(i){li(i,this);const t=this._cachedMeta;an(t),t._parsed=[]}e&&Object.isExtensible(e)&&(n=this,(s=e)._chartjs?s._chartjs.listeners.push(n):(Object.defineProperty(s,"_chartjs",{configurable:!0,enumerable:!1,value:{listeners:[n]}}),ri.forEach(t=>{const e="_onData"+Ie(t),i=s[t];Object.defineProperty(s,t,{configurable:!0,enumerable:!1,value(...t){const n=i.apply(this,t);return s._chartjs.listeners.forEach(i=>{"function"==typeof i[e]&&i[e](...t)}),n}})}))),this._syncList=[],this._data=e}var s,n}addElements(){const t=this._cachedMeta;this._dataCheck(),this.datasetElementType&&(t.dataset=new this.datasetElementType)}buildOrUpdateElements(t){const e=this._cachedMeta,i=this.getDataset();let s=!1;this._dataCheck();const n=e._stacked;e._stacked=tn(e.vScale,e),e.stack!==i.stack&&(s=!0,an(e),e.stack=i.stack),this._resyncElements(t),(s||n!==e._stacked)&&(nn(this,e._parsed),e._stacked=tn(e.vScale,e))}configure(){const t=this.chart.config,e=t.datasetScopeKeys(this._type),i=t.getOptionScopes(this.getDataset(),e,!0);this.options=t.createResolver(i,this.getContext()),this._parsing=this.options.parsing,this._cachedDataOpts={}}parse(t,e){const{_cachedMeta:i,_data:s}=this,{iScale:n,_stacked:o}=i,a=n.axis;let r,l,c,d=0===t&&e===s.length||i._sorted,h=t>0&&i._parsed[t-1];if(!1===this._parsing)i._parsed=s,i._sorted=!0,c=s;else{c=be(s[t])?this.parseArrayData(i,s,t,e):_e(s[t])?this.parseObjectData(i,s,t,e):this.parsePrimitiveData(i,s,t,e);const n=()=>null===l[a]||h&&l[a]<h[a];for(r=0;r<e;++r)i._parsed[r+t]=l=c[r],d&&(n()&&(d=!1),h=l);i._sorted=d}o&&nn(this,c)}parsePrimitiveData(t,e,i,s){const{iScale:n,vScale:o}=t,a=n.axis,r=o.axis,l=n.getLabels(),c=n===o,d=new Array(s);let h,u,p;for(h=0,u=s;h<u;++h)p=h+i,d[h]={[a]:c||n.parse(l[p],p),[r]:o.parse(e[p],p)};return d}parseArrayData(t,e,i,s){const{xScale:n,yScale:o}=t,a=new Array(s);let r,l,c,d;for(r=0,l=s;r<l;++r)c=r+i,d=e[c],a[r]={x:n.parse(d[0],c),y:o.parse(d[1],c)};return a}parseObjectData(t,e,i,s){const{xScale:n,yScale:o}=t,{xAxisKey:a="x",yAxisKey:r="y"}=this._parsing,l=new Array(s);let c,d,h,u;for(c=0,d=s;c<d;++c)h=c+i,u=e[h],l[c]={x:n.parse(ze(u,a),h),y:o.parse(ze(u,r),h)};return l}getParsed(t){return this._cachedMeta._parsed[t]}getDataElement(t){return this._cachedMeta.data[t]}applyStack(t,e,i){const s=this.chart,n=this._cachedMeta,o=e[t.axis];return Js({keys:Qs(s,!0),values:e._stacks[t.axis]._visualValues},o,n.index,{mode:i})}updateRangeFromParsed(t,e,i,s){const n=i[e.axis];let o=null===n?NaN:n;const a=s&&i._stacks[e.axis];s&&a&&(s.values=a,o=Js(s,n,this._cachedMeta.index)),t.min=Math.min(t.min,o),t.max=Math.max(t.max,o)}getMinMax(t,e){const i=this._cachedMeta,s=i._parsed,n=i._sorted&&t===i.iScale,o=s.length,a=this._getOtherScale(t),r=((t,e,i)=>t&&!e.hidden&&e._stacked&&{keys:Qs(i,!0),values:null})(e,i,this.chart),l={min:Number.POSITIVE_INFINITY,max:Number.NEGATIVE_INFINITY},{min:c,max:d}=function(t){const{min:e,max:i,minDefined:s,maxDefined:n}=t.getUserBounds();return{min:s?e:Number.NEGATIVE_INFINITY,max:n?i:Number.POSITIVE_INFINITY}}(a);let h,u;function p(){u=s[h];const e=u[a.axis];return!ve(u[t.axis])||c>e||d<e}for(h=0;h<o&&(p()||(this.updateRangeFromParsed(l,t,u,r),!n));++h);if(n)for(h=o-1;h>=0;--h)if(!p()){this.updateRangeFromParsed(l,t,u,r);break}return l}getAllParsedValues(t){const e=this._cachedMeta._parsed,i=[];let s,n,o;for(s=0,n=e.length;s<n;++s)o=e[s][t.axis],ve(o)&&i.push(o);return i}getMaxOverflow(){return!1}getLabelAndValue(t){const e=this._cachedMeta,i=e.iScale,s=e.vScale,n=this.getParsed(t);return{label:i?""+i.getLabelForValue(n[i.axis]):"",value:s?""+s.getLabelForValue(n[s.axis]):""}}_update(t){const e=this._cachedMeta;this.update(t||"default"),e._clip=function(t){let e,i,s,n;return _e(t)?(e=t.top,i=t.right,s=t.bottom,n=t.left):e=i=s=n=t,{top:e,right:i,bottom:s,left:n,disabled:!1===t}}(xe(this.options.clip,function(t,e,i){if(!1===i)return!1;const s=Zs(t,i),n=Zs(e,i);return{top:n.end,right:s.end,bottom:n.start,left:s.start}}(e.xScale,e.yScale,this.getMaxOverflow())))}update(t){}draw(){const t=this._ctx,e=this.chart,i=this._cachedMeta,s=i.data||[],n=e.chartArea,o=[],a=this._drawStart||0,r=this._drawCount||s.length-a,l=this.options.drawActiveElementsOnTop;let c;for(i.dataset&&i.dataset.draw(t,n,a,r),c=a;c<a+r;++c){const e=s[c];e.hidden||(e.active&&l?o.push(e):e.draw(t,n))}for(c=0;c<o.length;++c)o[c].draw(t,n)}getStyle(t,e){const i=e?"active":"default";return void 0===t&&this._cachedMeta.dataset?this.resolveDatasetElementOptions(i):this.resolveDataElementOptions(t||0,i)}getContext(t,e,i){const s=this.getDataset();let n;if(t>=0&&t<this._cachedMeta.data.length){const e=this._cachedMeta.data[t];n=e.$context||(e.$context=function(t,e,i){return Ji(t,{active:!1,dataIndex:e,parsed:void 0,raw:void 0,element:i,index:e,mode:"default",type:"data"})}(this.getContext(),t,e)),n.parsed=this.getParsed(t),n.raw=s.data[t],n.index=n.dataIndex=t}else n=this.$context||(this.$context=function(t,e){return Ji(t,{active:!1,dataset:void 0,datasetIndex:e,index:e,mode:"default",type:"dataset"})}(this.chart.getContext(),this.index)),n.dataset=s,n.index=n.datasetIndex=this.index;return n.active=!!e,n.mode=i,n}resolveDatasetElementOptions(t){return this._resolveElementOptions(this.datasetElementType.id,t)}resolveDataElementOptions(t,e){return this._resolveElementOptions(this.dataElementType.id,e,t)}_resolveElementOptions(t,e="default",i){const s="active"===e,n=this._cachedDataOpts,o=t+"-"+e,a=n[o],r=this.enableOptionSharing&&Oe(i);if(a)return ln(a,r);const l=this.chart.config,c=l.datasetElementScopeKeys(this._type,t),d=s?[`${t}Hover`,"hover",t,""]:[t,""],h=l.getOptionScopes(this.getDataset(),c),u=Object.keys(Ti.elements[t]),p=l.resolveNamedOptions(h,u,()=>this.getContext(i,s,e),d);return p.$shared&&(p.$shared=r,n[o]=Object.freeze(ln(p,r))),p}_resolveAnimations(t,e,i){const s=this.chart,n=this._cachedDataOpts,o=`animation-${e}`,a=n[o];if(a)return a;let r;if(!1!==s.options.animation){const s=this.chart.config,n=s.datasetAnimationScopeKeys(this._type,e),o=s.getOptionScopes(this.getDataset(),n);r=s.createResolver(o,this.getContext(t,i,e))}const l=new Xs(s,r&&r.animations);return r&&r._cacheable&&(n[o]=Object.freeze(l)),l}getSharedOptions(t){if(t.$shared)return this._sharedOptions||(this._sharedOptions=Object.assign({},t))}includeOptions(t,e){return!e||rn(t)||this.chart._animationsDisabled}_getSharedOptions(t,e){const i=this.resolveDataElementOptions(t,e),s=this._sharedOptions,n=this.getSharedOptions(i),o=this.includeOptions(e,n)||n!==s;return this.updateSharedOptions(n,e,i),{sharedOptions:n,includeOptions:o}}updateElement(t,e,i,s){rn(s)?Object.assign(t,i):this._resolveAnimations(e,s).update(t,i)}updateSharedOptions(t,e,i){t&&!rn(e)&&this._resolveAnimations(void 0,e).update(t,i)}_setStyle(t,e,i,s){t.active=s;const n=this.getStyle(e,s);this._resolveAnimations(e,i,s).update(t,{options:!s&&this.getSharedOptions(n)||n})}removeHoverStyle(t,e,i){this._setStyle(t,i,"active",!1)}setHoverStyle(t,e,i){this._setStyle(t,i,"active",!0)}_removeDatasetHoverStyle(){const t=this._cachedMeta.dataset;t&&this._setStyle(t,void 0,"active",!1)}_setDatasetHoverStyle(){const t=this._cachedMeta.dataset;t&&this._setStyle(t,void 0,"active",!0)}_resyncElements(t){const e=this._data,i=this._cachedMeta.data;for(const[t,e,i]of this._syncList)this[t](e,i);this._syncList=[];const s=i.length,n=e.length,o=Math.min(n,s);o&&this.parse(0,o),n>s?this._insertElements(s,n-s,t):n<s&&this._removeElements(n,s-n)}_insertElements(t,e,i=!0){const s=this._cachedMeta,n=s.data,o=t+e;let a;const r=t=>{for(t.length+=e,a=t.length-1;a>=o;a--)t[a]=t[a-e]};for(r(n),a=t;a<o;++a)n[a]=new this.dataElementType;this._parsing&&r(s._parsed),this.parse(t,e),i&&this.updateElements(n,t,e,"reset")}updateElements(t,e,i,s){}_removeElements(t,e){const i=this._cachedMeta;if(this._parsing){const s=i._parsed.splice(t,e);i._stacked&&an(i,s)}i.data.splice(t,e)}_sync(t){if(this._parsing)this._syncList.push(t);else{const[e,i,s]=t;this[e](i,s)}this.chart._dataChanges.push([this.index,...t])}_onDataPush(){const t=arguments.length;this._sync(["_insertElements",this.getDataset().data.length-t,t])}_onDataPop(){this._sync(["_removeElements",this._cachedMeta.data.length-1,1])}_onDataShift(){this._sync(["_removeElements",0,1])}_onDataSplice(t,e){e&&this._sync(["_removeElements",t,e]);const i=arguments.length-2;i&&this._sync(["_insertElements",t,i])}_onDataUnshift(){this._sync(["_insertElements",0,arguments.length])}}class dn extends cn{static id="line";static defaults={datasetElementType:"line",dataElementType:"point",showLine:!0,spanGaps:!1};static overrides={scales:{_index_:{type:"category"},_value_:{type:"linear"}}};initialize(){this.enableOptionSharing=!0,this.supportsDecimation=!0,super.initialize()}update(t){const e=this._cachedMeta,{dataset:i,data:s=[],_dataset:n}=e,o=this.chart._animationsDisabled;let{start:a,count:r}=function(t,e,i){const s=e.length;let n=0,o=s;if(t._sorted){const{iScale:a,vScale:r,_parsed:l}=t,c=t.dataset&&t.dataset.options?t.dataset.options.spanGaps:null,d=a.axis,{min:h,max:u,minDefined:p,maxDefined:g}=a.getUserBounds();if(p){if(n=Math.min(oi(l,d,h).lo,i?s:oi(e,d,a.getPixelForValue(h)).lo),c){const t=l.slice(0,n+1).reverse().findIndex(t=>!fe(t[r.axis]));n-=Math.max(0,t)}n=ii(n,0,s-1)}if(g){let t=Math.max(oi(l,a.axis,u,!0).hi+1,i?0:oi(e,d,a.getPixelForValue(u),!0).hi+1);if(c){const e=l.slice(t-1).findIndex(t=>!fe(t[r.axis]));t+=Math.max(0,e)}o=ii(t,n,s)-n}else o=s-n}return{start:n,count:o}}(e,s,o);this._drawStart=a,this._drawCount=r,function(t){const{xScale:e,yScale:i,_scaleRanges:s}=t,n={xmin:e.min,xmax:e.max,ymin:i.min,ymax:i.max};if(!s)return t._scaleRanges=n,!0;const o=s.xmin!==e.min||s.xmax!==e.max||s.ymin!==i.min||s.ymax!==i.max;return Object.assign(s,n),o}(e)&&(a=0,r=s.length),i._chart=this.chart,i._datasetIndex=this.index,i._decimated=!!n._decimated,i.points=s;const l=this.resolveDatasetElementOptions(t);this.options.showLine||(l.borderWidth=0),l.segment=this.options.segment,this.updateElement(i,void 0,{animated:!o,options:l},t),this.updateElements(s,a,r,t)}updateElements(t,e,i,s){const n="reset"===s,{iScale:o,vScale:a,_stacked:r,_dataset:l}=this._cachedMeta,{sharedOptions:c,includeOptions:d}=this._getSharedOptions(e,s),h=o.axis,u=a.axis,{spanGaps:p,segment:g}=this.options,m=Ye(p)?p:Number.POSITIVE_INFINITY,f=this.chart._animationsDisabled||n||"none"===s,b=e+i,_=t.length;let v=e>0&&this.getParsed(e-1);for(let i=0;i<_;++i){const p=t[i],_=f?p:{};if(i<e||i>=b){_.skip=!0;continue}const y=this.getParsed(i),x=fe(y[u]),w=_[h]=o.getPixelForValue(y[h],i),k=_[u]=n||x?a.getBasePixel():a.getPixelForValue(r?this.applyStack(a,y,r):y[u],i);_.skip=isNaN(w)||isNaN(k)||x,_.stop=i>0&&Math.abs(y[h]-v[h])>m,g&&(_.parsed=y,_.raw=l.data[i]),d&&(_.options=c||this.resolveDataElementOptions(i,p.active?"active":s)),f||this.updateElement(p,i,_,s),v=y}}getMaxOverflow(){const t=this._cachedMeta,e=t.dataset,i=e.options&&e.options.borderWidth||0,s=t.data||[];if(!s.length)return i;const n=s[0].size(this.resolveDataElementOptions(0)),o=s[s.length-1].size(this.resolveDataElementOptions(s.length-1));return Math.max(i,n,o)/2}draw(){const t=this._cachedMeta;t.dataset.updateControlPoints(this.chart.chartArea,t.iScale.axis),super.draw()}}function hn(t,e,i,s){const{controller:n,data:o,_sorted:a}=t,r=n._cachedMeta.iScale,l=t.dataset&&t.dataset.options?t.dataset.options.spanGaps:null;if(r&&e===r.axis&&"r"!==e&&a&&o.length){const a=r._reversePixels?ai:oi;if(!s){const s=a(o,e,i);if(l){const{vScale:e}=n._cachedMeta,{_parsed:i}=t,o=i.slice(0,s.lo+1).reverse().findIndex(t=>!fe(t[e.axis]));s.lo-=Math.max(0,o);const a=i.slice(s.hi).findIndex(t=>!fe(t[e.axis]));s.hi+=Math.max(0,a)}return s}if(n._sharedOptions){const t=o[0],s="function"==typeof t.getRange&&t.getRange(e);if(s){const t=a(o,e,i-s),n=a(o,e,i+s);return{lo:t.lo,hi:n.hi}}}}return{lo:0,hi:o.length-1}}function un(t,e,i,s,n){const o=t.getSortedVisibleDatasetMetas(),a=i[e];for(let t=0,i=o.length;t<i;++t){const{index:i,data:r}=o[t],{lo:l,hi:c}=hn(o[t],e,a,n);for(let t=l;t<=c;++t){const e=r[t];e.skip||s(e,i,t)}}}function pn(t,e,i,s,n){const o=[];if(!n&&!t.isPointInArea(e))return o;return un(t,i,e,function(i,a,r){(n||Oi(i,t.chartArea,0))&&i.inRange(e.x,e.y,s)&&o.push({element:i,datasetIndex:a,index:r})},!0),o}function gn(t,e,i,s){let n=[];return un(t,i,e,function(t,i,o){const{startAngle:a,endAngle:r}=t.getProps(["startAngle","endAngle"],s),{angle:l}=function(t,e){const i=e.x-t.x,s=e.y-t.y,n=Math.sqrt(i*i+s*s);let o=Math.atan2(s,i);return o<-.5*Re&&(o+=Le),{angle:o,distance:n}}(t,{x:e.x,y:e.y});ei(l,a,r)&&n.push({element:t,datasetIndex:i,index:o})}),n}function mn(t,e,i,s,n,o){let a=[];const r=function(t){const e=-1!==t.indexOf("x"),i=-1!==t.indexOf("y");return function(t,s){const n=e?Math.abs(t.x-s.x):0,o=i?Math.abs(t.y-s.y):0;return Math.sqrt(Math.pow(n,2)+Math.pow(o,2))}}(i);let l=Number.POSITIVE_INFINITY;return un(t,i,e,function(i,c,d){const h=i.inRange(e.x,e.y,n);if(s&&!h)return;const u=i.getCenterPoint(n);if(!(!!o||t.isPointInArea(u))&&!h)return;const p=r(e,u);p<l?(a=[{element:i,datasetIndex:c,index:d}],l=p):p===l&&a.push({element:i,datasetIndex:c,index:d})}),a}function fn(t,e,i,s,n,o){return o||t.isPointInArea(e)?"r"!==i||s?mn(t,e,i,s,n,o):gn(t,e,i,n):[]}function bn(t,e,i,s,n){const o=[],a="x"===i?"inXRange":"inYRange";let r=!1;return un(t,i,e,(t,s,l)=>{t[a]&&t[a](e[i],n)&&(o.push({element:t,datasetIndex:s,index:l}),r=r||t.inRange(e.x,e.y,n))}),s&&!r?[]:o}var _n={modes:{index(t,e,i,s){const n=Ss(e,t),o=i.axis||"x",a=i.includeInvisible||!1,r=i.intersect?pn(t,n,o,s,a):fn(t,n,o,!1,s,a),l=[];return r.length?(t.getSortedVisibleDatasetMetas().forEach(t=>{const e=r[0].index,i=t.data[e];i&&!i.skip&&l.push({element:i,datasetIndex:t.index,index:e})}),l):[]},dataset(t,e,i,s){const n=Ss(e,t),o=i.axis||"xy",a=i.includeInvisible||!1;let r=i.intersect?pn(t,n,o,s,a):fn(t,n,o,!1,s,a);if(r.length>0){const e=r[0].datasetIndex,i=t.getDatasetMeta(e).data;r=[];for(let t=0;t<i.length;++t)r.push({element:i[t],datasetIndex:e,index:t})}return r},point:(t,e,i,s)=>pn(t,Ss(e,t),i.axis||"xy",s,i.includeInvisible||!1),nearest(t,e,i,s){const n=Ss(e,t),o=i.axis||"xy",a=i.includeInvisible||!1;return fn(t,n,o,i.intersect,s,a)},x:(t,e,i,s)=>bn(t,Ss(e,t),"x",i.intersect,s),y:(t,e,i,s)=>bn(t,Ss(e,t),"y",i.intersect,s)}};const vn=["left","top","right","bottom"];function yn(t,e){return t.filter(t=>t.pos===e)}function xn(t,e){return t.filter(t=>-1===vn.indexOf(t.pos)&&t.box.axis===e)}function wn(t,e){return t.sort((t,i)=>{const s=e?i:t,n=e?t:i;return s.weight===n.weight?s.index-n.index:s.weight-n.weight})}function kn(t,e){const i=function(t){const e={};for(const i of t){const{stack:t,pos:s,stackWeight:n}=i;if(!t||!vn.includes(s))continue;const o=e[t]||(e[t]={count:0,placed:0,weight:0,size:0});o.count++,o.weight+=n}return e}(t),{vBoxMaxWidth:s,hBoxMaxHeight:n}=e;let o,a,r;for(o=0,a=t.length;o<a;++o){r=t[o];const{fullSize:a}=r.box,l=i[r.stack],c=l&&r.stackWeight/l.weight;r.horizontal?(r.width=c?c*s:a&&e.availableWidth,r.height=n):(r.width=s,r.height=c?c*n:a&&e.availableHeight)}return i}function $n(t,e,i,s){return Math.max(t[i],e[i])+Math.max(t[s],e[s])}function Mn(t,e){t.top=Math.max(t.top,e.top),t.left=Math.max(t.left,e.left),t.bottom=Math.max(t.bottom,e.bottom),t.right=Math.max(t.right,e.right)}function Sn(t,e,i,s){const{pos:n,box:o}=i,a=t.maxPadding;if(!_e(n)){i.size&&(t[n]-=i.size);const e=s[i.stack]||{size:0,count:1};e.size=Math.max(e.size,i.horizontal?o.height:o.width),i.size=e.size/e.count,t[n]+=i.size}o.getPadding&&Mn(a,o.getPadding());const r=Math.max(0,e.outerWidth-$n(a,t,"left","right")),l=Math.max(0,e.outerHeight-$n(a,t,"top","bottom")),c=r!==t.w,d=l!==t.h;return t.w=r,t.h=l,i.horizontal?{same:c,other:d}:{same:d,other:c}}function Cn(t,e){const i=e.maxPadding;function s(t){const s={left:0,top:0,right:0,bottom:0};return t.forEach(t=>{s[t]=Math.max(e[t],i[t])}),s}return s(t?["left","right"]:["top","bottom"])}function En(t,e,i,s){const n=[];let o,a,r,l,c,d;for(o=0,a=t.length,c=0;o<a;++o){r=t[o],l=r.box,l.update(r.width||e.w,r.height||e.h,Cn(r.horizontal,e));const{same:a,other:h}=Sn(e,i,r,s);c|=a&&n.length,d=d||h,l.fullSize||n.push(r)}return c&&En(n,e,i,s)||d}function Tn(t,e,i,s,n){t.top=i,t.left=e,t.right=e+s,t.bottom=i+n,t.width=s,t.height=n}function An(t,e,i,s){const n=i.padding;let{x:o,y:a}=e;for(const r of t){const t=r.box,l=s[r.stack]||{placed:0,weight:1},c=r.stackWeight/l.weight||1;if(r.horizontal){const s=e.w*c,o=l.size||t.height;Oe(l.start)&&(a=l.start),t.fullSize?Tn(t,n.left,a,i.outerWidth-n.right-n.left,o):Tn(t,e.left+l.placed,a,s,o),l.start=a,l.placed+=s,a=t.bottom}else{const s=e.h*c,a=l.size||t.width;Oe(l.start)&&(o=l.start),t.fullSize?Tn(t,o,n.top,a,i.outerHeight-n.bottom-n.top):Tn(t,o,e.top+l.placed,a,s),l.start=o,l.placed+=s,o=t.right}}e.x=o,e.y=a}var Pn={addBox(t,e){t.boxes||(t.boxes=[]),e.fullSize=e.fullSize||!1,e.position=e.position||"top",e.weight=e.weight||0,e._layers=e._layers||function(){return[{z:0,draw(t){e.draw(t)}}]},t.boxes.push(e)},removeBox(t,e){const i=t.boxes?t.boxes.indexOf(e):-1;-1!==i&&t.boxes.splice(i,1)},configure(t,e,i){e.fullSize=i.fullSize,e.position=i.position,e.weight=i.weight},update(t,e,i,s){if(!t)return;const n=Yi(t.options.layout.padding),o=Math.max(e-n.width,0),a=Math.max(i-n.height,0),r=function(t){const e=function(t){const e=[];let i,s,n,o,a,r;for(i=0,s=(t||[]).length;i<s;++i)n=t[i],({position:o,options:{stack:a,stackWeight:r=1}}=n),e.push({index:i,box:n,pos:o,horizontal:n.isHorizontal(),weight:n.weight,stack:a&&o+a,stackWeight:r});return e}(t),i=wn(e.filter(t=>t.box.fullSize),!0),s=wn(yn(e,"left"),!0),n=wn(yn(e,"right")),o=wn(yn(e,"top"),!0),a=wn(yn(e,"bottom")),r=xn(e,"x"),l=xn(e,"y");return{fullSize:i,leftAndTop:s.concat(o),rightAndBottom:n.concat(l).concat(a).concat(r),chartArea:yn(e,"chartArea"),vertical:s.concat(n).concat(l),horizontal:o.concat(a).concat(r)}}(t.boxes),l=r.vertical,c=r.horizontal;ke(t.boxes,t=>{"function"==typeof t.beforeLayout&&t.beforeLayout()});const d=l.reduce((t,e)=>e.box.options&&!1===e.box.options.display?t:t+1,0)||1,h=Object.freeze({outerWidth:e,outerHeight:i,padding:n,availableWidth:o,availableHeight:a,vBoxMaxWidth:o/2/d,hBoxMaxHeight:a/2}),u=Object.assign({},n);Mn(u,Yi(s));const p=Object.assign({maxPadding:u,w:o,h:a,x:n.left,y:n.top},n),g=kn(l.concat(c),h);En(r.fullSize,p,h,g),En(l,p,h,g),En(c,p,h,g)&&En(l,p,h,g),function(t){const e=t.maxPadding;function i(i){const s=Math.max(e[i]-t[i],0);return t[i]+=s,s}t.y+=i("top"),t.x+=i("left"),i("right"),i("bottom")}(p),An(r.leftAndTop,p,h,g),p.x+=p.w,p.y+=p.h,An(r.rightAndBottom,p,h,g),t.chartArea={left:p.left,top:p.top,right:p.left+p.w,bottom:p.top+p.h,height:p.h,width:p.w},ke(r.chartArea,e=>{const i=e.box;Object.assign(i,t.chartArea),i.update(p.w,p.h,{left:0,top:0,right:0,bottom:0})})}};class zn{acquireContext(t,e){}releaseContext(t){return!1}addEventListener(t,e,i){}removeEventListener(t,e,i){}getDevicePixelRatio(){return 1}getMaximumSize(t,e,i,s){return e=Math.max(0,e||t.width),i=i||t.height,{width:e,height:Math.max(0,s?Math.floor(e/s):i)}}isAttached(t){return!0}updateConfig(t){}}class In extends zn{acquireContext(t){return t&&t.getContext&&t.getContext("2d")||null}updateConfig(t){t.options.animation=!1}}const On="$chartjs",Dn={touchstart:"mousedown",touchmove:"mousemove",touchend:"mouseup",pointerenter:"mouseenter",pointerdown:"mousedown",pointermove:"mousemove",pointerup:"mouseup",pointerleave:"mouseout",pointerout:"mouseout"},Fn=t=>null===t||""===t;const Rn=!!As&&{passive:!0};function Ln(t,e,i){t&&t.canvas&&t.canvas.removeEventListener(e,i,Rn)}function Nn(t,e){for(const i of t)if(i===e||i.contains(e))return!0}function Bn(t,e,i){const s=t.canvas,n=new MutationObserver(t=>{let e=!1;for(const i of t)e=e||Nn(i.addedNodes,s),e=e&&!Nn(i.removedNodes,s);e&&i()});return n.observe(document,{childList:!0,subtree:!0}),n}function Hn(t,e,i){const s=t.canvas,n=new MutationObserver(t=>{let e=!1;for(const i of t)e=e||Nn(i.removedNodes,s),e=e&&!Nn(i.addedNodes,s);e&&i()});return n.observe(document,{childList:!0,subtree:!0}),n}const Wn=new Map;let Vn=0;function qn(){const t=window.devicePixelRatio;t!==Vn&&(Vn=t,Wn.forEach((e,i)=>{i.currentDevicePixelRatio!==t&&e()}))}function jn(t,e,i){const s=t.canvas,n=s&&xs(s);if(!n)return;const o=di((t,e)=>{const s=n.clientWidth;i(t,e),s<n.clientWidth&&i()},window),a=new ResizeObserver(t=>{const e=t[0],i=e.contentRect.width,s=e.contentRect.height;0===i&&0===s||o(i,s)});return a.observe(n),function(t,e){Wn.size||window.addEventListener("resize",qn),Wn.set(t,e)}(t,o),a}function Gn(t,e,i){i&&i.disconnect(),"resize"===e&&function(t){Wn.delete(t),Wn.size||window.removeEventListener("resize",qn)}(t)}function Un(t,e,i){const s=t.canvas,n=di(e=>{null!==t.ctx&&i(function(t,e){const i=Dn[t.type]||t.type,{x:s,y:n}=Ss(t,e);return{type:i,chart:e,native:t,x:void 0!==s?s:null,y:void 0!==n?n:null}}(e,t))},t);return function(t,e,i){t&&t.addEventListener(e,i,Rn)}(s,e,n),n}class Kn extends zn{acquireContext(t,e){const i=t&&t.getContext&&t.getContext("2d");return i&&i.canvas===t?(function(t,e){const i=t.style,s=t.getAttribute("height"),n=t.getAttribute("width");if(t[On]={initial:{height:s,width:n,style:{display:i.display,height:i.height,width:i.width}}},i.display=i.display||"block",i.boxSizing=i.boxSizing||"border-box",Fn(n)){const e=Ps(t,"width");void 0!==e&&(t.width=e)}if(Fn(s))if(""===t.style.height)t.height=t.width/(e||2);else{const e=Ps(t,"height");void 0!==e&&(t.height=e)}}(t,e),i):null}releaseContext(t){const e=t.canvas;if(!e[On])return!1;const i=e[On].initial;["height","width"].forEach(t=>{const s=i[t];fe(s)?e.removeAttribute(t):e.setAttribute(t,s)});const s=i.style||{};return Object.keys(s).forEach(t=>{e.style[t]=s[t]}),e.width=e.width,delete e[On],!0}addEventListener(t,e,i){this.removeEventListener(t,e);const s=t.$proxies||(t.$proxies={}),n={attach:Bn,detach:Hn,resize:jn}[e]||Un;s[e]=n(t,e,i)}removeEventListener(t,e){const i=t.$proxies||(t.$proxies={}),s=i[e];if(!s)return;({attach:Gn,detach:Gn,resize:Gn}[e]||Ln)(t,e,s),i[e]=void 0}getDevicePixelRatio(){return window.devicePixelRatio}getMaximumSize(t,e,i,s){return Es(t,e,i,s)}isAttached(t){const e=t&&xs(t);return!(!e||!e.isConnected)}}class Yn{static defaults={};static defaultRoutes=void 0;x;y;active=!1;options;$animations;tooltipPosition(t){const{x:e,y:i}=this.getProps(["x","y"],t);return{x:e,y:i}}hasValue(){return Ye(this.x)&&Ye(this.y)}getProps(t,e){const i=this.$animations;if(!e||!i)return this;const s={};return t.forEach(t=>{s[t]=i[t]&&i[t].active()?i[t]._to:this[t]}),s}}function Xn(t,e){const i=t.options.ticks,s=function(t){const e=t.options.offset,i=t._tickSize(),s=t._length/i+(e?0:1),n=t._maxLength/i;return Math.floor(Math.min(s,n))}(t),n=Math.min(i.maxTicksLimit||s,s),o=i.major.enabled?function(t){const e=[];let i,s;for(i=0,s=t.length;i<s;i++)t[i].major&&e.push(i);return e}(e):[],a=o.length,r=o[0],l=o[a-1],c=[];if(a>n)return function(t,e,i,s){let n,o=0,a=i[0];for(s=Math.ceil(s),n=0;n<t.length;n++)n===a&&(e.push(t[n]),o++,a=i[o*s])}(e,c,o,a/n),c;const d=function(t,e,i){const s=function(t){const e=t.length;let i,s;if(e<2)return!1;for(s=t[0],i=1;i<e;++i)if(t[i]-t[i-1]!==s)return!1;return s}(t),n=e.length/i;if(!s)return Math.max(n,1);const o=function(t){const e=[],i=Math.sqrt(t);let s;for(s=1;s<i;s++)t%s===0&&(e.push(s),e.push(t/s));return i===(0|i)&&e.push(i),e.sort((t,e)=>t-e).pop(),e}(s);for(let t=0,e=o.length-1;t<e;t++){const e=o[t];if(e>n)return e}return Math.max(n,1)}(o,e,n);if(a>0){let t,i;const s=a>1?Math.round((l-r)/(a-1)):null;for(Zn(e,c,d,fe(s)?0:r-s,r),t=0,i=a-1;t<i;t++)Zn(e,c,d,o[t],o[t+1]);return Zn(e,c,d,l,fe(s)?e.length:l+s),c}return Zn(e,c,d),c}function Zn(t,e,i,s,n){const o=xe(s,0),a=Math.min(xe(n,t.length),t.length);let r,l,c,d=0;for(i=Math.ceil(i),n&&(r=n-s,i=r/Math.floor(r/i)),c=o;c<0;)d++,c=Math.round(o+d*i);for(l=Math.max(o,0);l<a;l++)l===c&&(e.push(t[l]),d++,c=Math.round(o+d*i))}const Qn=(t,e,i)=>"top"===e||"left"===e?t[e]+i:t[e]-i,Jn=(t,e)=>Math.min(e||t,t);function to(t,e){const i=[],s=t.length/e,n=t.length;let o=0;for(;o<n;o+=s)i.push(t[Math.floor(o)]);return i}function eo(t,e,i){const s=t.ticks.length,n=Math.min(e,s-1),o=t._startPixel,a=t._endPixel,r=1e-6;let l,c=t.getPixelForTick(n);if(!(i&&(l=1===s?Math.max(c-o,a-c):0===e?(t.getPixelForTick(1)-c)/2:(c-t.getPixelForTick(n-1))/2,c+=n<e?l:-l,c<o-r||c>a+r)))return c}function io(t){return t.drawTicks?t.tickLength:0}function so(t,e){if(!t.display)return 0;const i=Xi(t.font,e),s=Yi(t.padding);return(be(t.text)?t.text.length:1)*i.lineHeight+s.height}function no(t,e,i){let s=(t=>"start"===t?"left":"end"===t?"right":"center")(t);return(i&&"right"!==e||!i&&"right"===e)&&(s=(t=>"left"===t?"right":"right"===t?"left":t)(s)),s}class oo extends Yn{constructor(t){super(),this.id=t.id,this.type=t.type,this.options=void 0,this.ctx=t.ctx,this.chart=t.chart,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.width=void 0,this.height=void 0,this._margins={left:0,right:0,top:0,bottom:0},this.maxWidth=void 0,this.maxHeight=void 0,this.paddingTop=void 0,this.paddingBottom=void 0,this.paddingLeft=void 0,this.paddingRight=void 0,this.axis=void 0,this.labelRotation=void 0,this.min=void 0,this.max=void 0,this._range=void 0,this.ticks=[],this._gridLineItems=null,this._labelItems=null,this._labelSizes=null,this._length=0,this._maxLength=0,this._longestTextCache={},this._startPixel=void 0,this._endPixel=void 0,this._reversePixels=!1,this._userMax=void 0,this._userMin=void 0,this._suggestedMax=void 0,this._suggestedMin=void 0,this._ticksLength=0,this._borderValue=0,this._cache={},this._dataLimitsCached=!1,this.$context=void 0}init(t){this.options=t.setContext(this.getContext()),this.axis=t.axis,this._userMin=this.parse(t.min),this._userMax=this.parse(t.max),this._suggestedMin=this.parse(t.suggestedMin),this._suggestedMax=this.parse(t.suggestedMax)}parse(t,e){return t}getUserBounds(){let{_userMin:t,_userMax:e,_suggestedMin:i,_suggestedMax:s}=this;return t=ye(t,Number.POSITIVE_INFINITY),e=ye(e,Number.NEGATIVE_INFINITY),i=ye(i,Number.POSITIVE_INFINITY),s=ye(s,Number.NEGATIVE_INFINITY),{min:ye(t,i),max:ye(e,s),minDefined:ve(t),maxDefined:ve(e)}}getMinMax(t){let e,{min:i,max:s,minDefined:n,maxDefined:o}=this.getUserBounds();if(n&&o)return{min:i,max:s};const a=this.getMatchingVisibleMetas();for(let r=0,l=a.length;r<l;++r)e=a[r].controller.getMinMax(this,t),n||(i=Math.min(i,e.min)),o||(s=Math.max(s,e.max));return i=o&&i>s?s:i,s=n&&i>s?i:s,{min:ye(i,ye(s,i)),max:ye(s,ye(i,s))}}getPadding(){return{left:this.paddingLeft||0,top:this.paddingTop||0,right:this.paddingRight||0,bottom:this.paddingBottom||0}}getTicks(){return this.ticks}getLabels(){const t=this.chart.data;return this.options.labels||(this.isHorizontal()?t.xLabels:t.yLabels)||t.labels||[]}getLabelItems(t=this.chart.chartArea){return this._labelItems||(this._labelItems=this._computeLabelItems(t))}beforeLayout(){this._cache={},this._dataLimitsCached=!1}beforeUpdate(){we(this.options.beforeUpdate,[this])}update(t,e,i){const{beginAtZero:s,grace:n,ticks:o}=this.options,a=o.sampleSize;this.beforeUpdate(),this.maxWidth=t,this.maxHeight=e,this._margins=i=Object.assign({left:0,right:0,top:0,bottom:0},i),this.ticks=null,this._labelSizes=null,this._gridLineItems=null,this._labelItems=null,this.beforeSetDimensions(),this.setDimensions(),this.afterSetDimensions(),this._maxLength=this.isHorizontal()?this.width+i.left+i.right:this.height+i.top+i.bottom,this._dataLimitsCached||(this.beforeDataLimits(),this.determineDataLimits(),this.afterDataLimits(),this._range=Qi(this,n,s),this._dataLimitsCached=!0),this.beforeBuildTicks(),this.ticks=this.buildTicks()||[],this.afterBuildTicks();const r=a<this.ticks.length;this._convertTicksToLabels(r?to(this.ticks,a):this.ticks),this.configure(),this.beforeCalculateLabelRotation(),this.calculateLabelRotation(),this.afterCalculateLabelRotation(),o.display&&(o.autoSkip||"auto"===o.source)&&(this.ticks=Xn(this,this.ticks),this._labelSizes=null,this.afterAutoSkip()),r&&this._convertTicksToLabels(this.ticks),this.beforeFit(),this.fit(),this.afterFit(),this.afterUpdate()}configure(){let t,e,i=this.options.reverse;this.isHorizontal()?(t=this.left,e=this.right):(t=this.top,e=this.bottom,i=!i),this._startPixel=t,this._endPixel=e,this._reversePixels=i,this._length=e-t,this._alignToPixels=this.options.alignToPixels}afterUpdate(){we(this.options.afterUpdate,[this])}beforeSetDimensions(){we(this.options.beforeSetDimensions,[this])}setDimensions(){this.isHorizontal()?(this.width=this.maxWidth,this.left=0,this.right=this.width):(this.height=this.maxHeight,this.top=0,this.bottom=this.height),this.paddingLeft=0,this.paddingTop=0,this.paddingRight=0,this.paddingBottom=0}afterSetDimensions(){we(this.options.afterSetDimensions,[this])}_callHooks(t){this.chart.notifyPlugins(t,this.getContext()),we(this.options[t],[this])}beforeDataLimits(){this._callHooks("beforeDataLimits")}determineDataLimits(){}afterDataLimits(){this._callHooks("afterDataLimits")}beforeBuildTicks(){this._callHooks("beforeBuildTicks")}buildTicks(){return[]}afterBuildTicks(){this._callHooks("afterBuildTicks")}beforeTickToLabelConversion(){we(this.options.beforeTickToLabelConversion,[this])}generateTickLabels(t){const e=this.options.ticks;let i,s,n;for(i=0,s=t.length;i<s;i++)n=t[i],n.label=we(e.callback,[n.value,i,t],this)}afterTickToLabelConversion(){we(this.options.afterTickToLabelConversion,[this])}beforeCalculateLabelRotation(){we(this.options.beforeCalculateLabelRotation,[this])}calculateLabelRotation(){const t=this.options,e=t.ticks,i=Jn(this.ticks.length,t.ticks.maxTicksLimit),s=e.minRotation||0,n=e.maxRotation;let o,a,r,l=s;if(!this._isVisible()||!e.display||s>=n||i<=1||!this.isHorizontal())return void(this.labelRotation=s);const c=this._getLabelSizes(),d=c.widest.width,h=c.highest.height,u=ii(this.chart.width-d,0,this.maxWidth);o=t.offset?this.maxWidth/i:u/(i-1),d+6>o&&(o=u/(i-(t.offset?.5:1)),a=this.maxHeight-io(t.grid)-e.padding-so(t.title,this.chart.options.font),r=Math.sqrt(d*d+h*h),l=Math.min(Math.asin(ii((c.highest.height+6)/o,-1,1)),Math.asin(ii(a/r,-1,1))-Math.asin(ii(h/r,-1,1)))*(180/Re),l=Math.max(s,Math.min(n,l))),this.labelRotation=l}afterCalculateLabelRotation(){we(this.options.afterCalculateLabelRotation,[this])}afterAutoSkip(){}beforeFit(){we(this.options.beforeFit,[this])}fit(){const t={width:0,height:0},{chart:e,options:{ticks:i,title:s,grid:n}}=this,o=this._isVisible(),a=this.isHorizontal();if(o){const o=so(s,e.options.font);if(a?(t.width=this.maxWidth,t.height=io(n)+o):(t.height=this.maxHeight,t.width=io(n)+o),i.display&&this.ticks.length){const{first:e,last:s,widest:n,highest:o}=this._getLabelSizes(),r=2*i.padding,l=Xe(this.labelRotation),c=Math.cos(l),d=Math.sin(l);if(a){const e=i.mirror?0:d*n.width+c*o.height;t.height=Math.min(this.maxHeight,t.height+e+r)}else{const e=i.mirror?0:c*n.width+d*o.height;t.width=Math.min(this.maxWidth,t.width+e+r)}this._calculatePadding(e,s,d,c)}}this._handleMargins(),a?(this.width=this._length=e.width-this._margins.left-this._margins.right,this.height=t.height):(this.width=t.width,this.height=this._length=e.height-this._margins.top-this._margins.bottom)}_calculatePadding(t,e,i,s){const{ticks:{align:n,padding:o},position:a}=this.options,r=0!==this.labelRotation,l="top"!==a&&"x"===this.axis;if(this.isHorizontal()){const a=this.getPixelForTick(0)-this.left,c=this.right-this.getPixelForTick(this.ticks.length-1);let d=0,h=0;r?l?(d=s*t.width,h=i*e.height):(d=i*t.height,h=s*e.width):"start"===n?h=e.width:"end"===n?d=t.width:"inner"!==n&&(d=t.width/2,h=e.width/2),this.paddingLeft=Math.max((d-a+o)*this.width/(this.width-a),0),this.paddingRight=Math.max((h-c+o)*this.width/(this.width-c),0)}else{let i=e.height/2,s=t.height/2;"start"===n?(i=0,s=t.height):"end"===n&&(i=e.height,s=0),this.paddingTop=i+o,this.paddingBottom=s+o}}_handleMargins(){this._margins&&(this._margins.left=Math.max(this.paddingLeft,this._margins.left),this._margins.top=Math.max(this.paddingTop,this._margins.top),this._margins.right=Math.max(this.paddingRight,this._margins.right),this._margins.bottom=Math.max(this.paddingBottom,this._margins.bottom))}afterFit(){we(this.options.afterFit,[this])}isHorizontal(){const{axis:t,position:e}=this.options;return"top"===e||"bottom"===e||"x"===t}isFullSize(){return this.options.fullSize}_convertTicksToLabels(t){let e,i;for(this.beforeTickToLabelConversion(),this.generateTickLabels(t),e=0,i=t.length;e<i;e++)fe(t[e].label)&&(t.splice(e,1),i--,e--);this.afterTickToLabelConversion()}_getLabelSizes(){let t=this._labelSizes;if(!t){const e=this.options.ticks.sampleSize;let i=this.ticks;e<i.length&&(i=to(i,e)),this._labelSizes=t=this._computeLabelSizes(i,i.length,this.options.ticks.maxTicksLimit)}return t}_computeLabelSizes(t,e,i){const{ctx:s,_longestTextCache:n}=this,o=[],a=[],r=Math.floor(e/Jn(e,i));let l,c,d,h,u,p,g,m,f,b,_,v=0,y=0;for(l=0;l<e;l+=r){if(h=t[l].label,u=this._resolveTickFontOptions(l),s.font=p=u.string,g=n[p]=n[p]||{data:{},gc:[]},m=u.lineHeight,f=b=0,fe(h)||be(h)){if(be(h))for(c=0,d=h.length;c<d;++c)_=h[c],fe(_)||be(_)||(f=Ai(s,g.data,g.gc,f,_),b+=m)}else f=Ai(s,g.data,g.gc,f,h),b=m;o.push(f),a.push(b),v=Math.max(f,v),y=Math.max(b,y)}!function(t,e){ke(t,t=>{const i=t.gc,s=i.length/2;let n;if(s>e){for(n=0;n<s;++n)delete t.data[i[n]];i.splice(0,s)}})}(n,e);const x=o.indexOf(v),w=a.indexOf(y),k=t=>({width:o[t]||0,height:a[t]||0});return{first:k(0),last:k(e-1),widest:k(x),highest:k(w),widths:o,heights:a}}getLabelForValue(t){return t}getPixelForValue(t,e){return NaN}getValueForPixel(t){}getPixelForTick(t){const e=this.ticks;return t<0||t>e.length-1?null:this.getPixelForValue(e[t].value)}getPixelForDecimal(t){this._reversePixels&&(t=1-t);const e=this._startPixel+t*this._length;return ii(this._alignToPixels?Pi(this.chart,e,0):e,-32768,32767)}getDecimalForPixel(t){const e=(t-this._startPixel)/this._length;return this._reversePixels?1-e:e}getBasePixel(){return this.getPixelForValue(this.getBaseValue())}getBaseValue(){const{min:t,max:e}=this;return t<0&&e<0?e:t>0&&e>0?t:0}getContext(t){const e=this.ticks||[];if(t>=0&&t<e.length){const i=e[t];return i.$context||(i.$context=function(t,e,i){return Ji(t,{tick:i,index:e,type:"tick"})}(this.getContext(),t,i))}return this.$context||(this.$context=Ji(this.chart.getContext(),{scale:this,type:"scale"}))}_tickSize(){const t=this.options.ticks,e=Xe(this.labelRotation),i=Math.abs(Math.cos(e)),s=Math.abs(Math.sin(e)),n=this._getLabelSizes(),o=t.autoSkipPadding||0,a=n?n.widest.width+o:0,r=n?n.highest.height+o:0;return this.isHorizontal()?r*i>a*s?a/i:r/s:r*s<a*i?r/i:a/s}_isVisible(){const t=this.options.display;return"auto"!==t?!!t:this.getMatchingVisibleMetas().length>0}_computeGridLineItems(t){const e=this.axis,i=this.chart,s=this.options,{grid:n,position:o,border:a}=s,r=n.offset,l=this.isHorizontal(),c=this.ticks.length+(r?1:0),d=io(n),h=[],u=a.setContext(this.getContext()),p=u.display?u.width:0,g=p/2,m=function(t){return Pi(i,t,p)};let f,b,_,v,y,x,w,k,$,M,S,C;if("top"===o)f=m(this.bottom),x=this.bottom-d,k=f-g,M=m(t.top)+g,C=t.bottom;else if("bottom"===o)f=m(this.top),M=t.top,C=m(t.bottom)-g,x=f+g,k=this.top+d;else if("left"===o)f=m(this.right),y=this.right-d,w=f-g,$=m(t.left)+g,S=t.right;else if("right"===o)f=m(this.left),$=t.left,S=m(t.right)-g,y=f+g,w=this.left+d;else if("x"===e){if("center"===o)f=m((t.top+t.bottom)/2+.5);else if(_e(o)){const t=Object.keys(o)[0],e=o[t];f=m(this.chart.scales[t].getPixelForValue(e))}M=t.top,C=t.bottom,x=f+g,k=x+d}else if("y"===e){if("center"===o)f=m((t.left+t.right)/2);else if(_e(o)){const t=Object.keys(o)[0],e=o[t];f=m(this.chart.scales[t].getPixelForValue(e))}y=f-g,w=y-d,$=t.left,S=t.right}const E=xe(s.ticks.maxTicksLimit,c),T=Math.max(1,Math.ceil(c/E));for(b=0;b<c;b+=T){const t=this.getContext(b),e=n.setContext(t),s=a.setContext(t),o=e.lineWidth,c=e.color,d=s.dash||[],u=s.dashOffset,p=e.tickWidth,g=e.tickColor,m=e.tickBorderDash||[],f=e.tickBorderDashOffset;_=eo(this,b,r),void 0!==_&&(v=Pi(i,_,o),l?y=w=$=S=v:x=k=M=C=v,h.push({tx1:y,ty1:x,tx2:w,ty2:k,x1:$,y1:M,x2:S,y2:C,width:o,color:c,borderDash:d,borderDashOffset:u,tickWidth:p,tickColor:g,tickBorderDash:m,tickBorderDashOffset:f}))}return this._ticksLength=c,this._borderValue=f,h}_computeLabelItems(t){const e=this.axis,i=this.options,{position:s,ticks:n}=i,o=this.isHorizontal(),a=this.ticks,{align:r,crossAlign:l,padding:c,mirror:d}=n,h=io(i.grid),u=h+c,p=d?-c:u,g=-Xe(this.labelRotation),m=[];let f,b,_,v,y,x,w,k,$,M,S,C,E="middle";if("top"===s)x=this.bottom-p,w=this._getXAxisLabelAlignment();else if("bottom"===s)x=this.top+p,w=this._getXAxisLabelAlignment();else if("left"===s){const t=this._getYAxisLabelAlignment(h);w=t.textAlign,y=t.x}else if("right"===s){const t=this._getYAxisLabelAlignment(h);w=t.textAlign,y=t.x}else if("x"===e){if("center"===s)x=(t.top+t.bottom)/2+u;else if(_e(s)){const t=Object.keys(s)[0],e=s[t];x=this.chart.scales[t].getPixelForValue(e)+u}w=this._getXAxisLabelAlignment()}else if("y"===e){if("center"===s)y=(t.left+t.right)/2-u;else if(_e(s)){const t=Object.keys(s)[0],e=s[t];y=this.chart.scales[t].getPixelForValue(e)}w=this._getYAxisLabelAlignment(h).textAlign}"y"===e&&("start"===r?E="top":"end"===r&&(E="bottom"));const T=this._getLabelSizes();for(f=0,b=a.length;f<b;++f){_=a[f],v=_.label;const t=n.setContext(this.getContext(f));k=this.getPixelForTick(f)+n.labelOffset,$=this._resolveTickFontOptions(f),M=$.lineHeight,S=be(v)?v.length:1;const e=S/2,i=t.color,r=t.textStrokeColor,c=t.textStrokeWidth;let h,u=w;if(o?(y=k,"inner"===w&&(u=f===b-1?this.options.reverse?"left":"right":0===f?this.options.reverse?"right":"left":"center"),C="top"===s?"near"===l||0!==g?-S*M+M/2:"center"===l?-T.highest.height/2-e*M+M:-T.highest.height+M/2:"near"===l||0!==g?M/2:"center"===l?T.highest.height/2-e*M:T.highest.height-S*M,d&&(C*=-1),0===g||t.showLabelBackdrop||(y+=M/2*Math.sin(g))):(x=k,C=(1-S)*M/2),t.showLabelBackdrop){const e=Yi(t.backdropPadding),i=T.heights[f],s=T.widths[f];let n=C-e.top,o=0-e.left;switch(E){case"middle":n-=i/2;break;case"bottom":n-=i}switch(w){case"center":o-=s/2;break;case"right":o-=s;break;case"inner":f===b-1?o-=s:f>0&&(o-=s/2)}h={left:o,top:n,width:s+e.width,height:i+e.height,color:t.backdropColor}}m.push({label:v,font:$,textOffset:C,options:{rotation:g,color:i,strokeColor:r,strokeWidth:c,textAlign:u,textBaseline:E,translation:[y,x],backdrop:h}})}return m}_getXAxisLabelAlignment(){const{position:t,ticks:e}=this.options;if(-Xe(this.labelRotation))return"top"===t?"left":"right";let i="center";return"start"===e.align?i="left":"end"===e.align?i="right":"inner"===e.align&&(i="inner"),i}_getYAxisLabelAlignment(t){const{position:e,ticks:{crossAlign:i,mirror:s,padding:n}}=this.options,o=t+n,a=this._getLabelSizes().widest.width;let r,l;return"left"===e?s?(l=this.right+n,"near"===i?r="left":"center"===i?(r="center",l+=a/2):(r="right",l+=a)):(l=this.right-o,"near"===i?r="right":"center"===i?(r="center",l-=a/2):(r="left",l=this.left)):"right"===e?s?(l=this.left+n,"near"===i?r="right":"center"===i?(r="center",l-=a/2):(r="left",l-=a)):(l=this.left+o,"near"===i?r="left":"center"===i?(r="center",l+=a/2):(r="right",l=this.right)):r="right",{textAlign:r,x:l}}_computeLabelArea(){if(this.options.ticks.mirror)return;const t=this.chart,e=this.options.position;return"left"===e||"right"===e?{top:0,left:this.left,bottom:t.height,right:this.right}:"top"===e||"bottom"===e?{top:this.top,left:0,bottom:this.bottom,right:t.width}:void 0}drawBackground(){const{ctx:t,options:{backgroundColor:e},left:i,top:s,width:n,height:o}=this;e&&(t.save(),t.fillStyle=e,t.fillRect(i,s,n,o),t.restore())}getLineWidthForValue(t){const e=this.options.grid;if(!this._isVisible()||!e.display)return 0;const i=this.ticks.findIndex(e=>e.value===t);if(i>=0){return e.setContext(this.getContext(i)).lineWidth}return 0}drawGrid(t){const e=this.options.grid,i=this.ctx,s=this._gridLineItems||(this._gridLineItems=this._computeGridLineItems(t));let n,o;const a=(t,e,s)=>{s.width&&s.color&&(i.save(),i.lineWidth=s.width,i.strokeStyle=s.color,i.setLineDash(s.borderDash||[]),i.lineDashOffset=s.borderDashOffset,i.beginPath(),i.moveTo(t.x,t.y),i.lineTo(e.x,e.y),i.stroke(),i.restore())};if(e.display)for(n=0,o=s.length;n<o;++n){const t=s[n];e.drawOnChartArea&&a({x:t.x1,y:t.y1},{x:t.x2,y:t.y2},t),e.drawTicks&&a({x:t.tx1,y:t.ty1},{x:t.tx2,y:t.ty2},{color:t.tickColor,width:t.tickWidth,borderDash:t.tickBorderDash,borderDashOffset:t.tickBorderDashOffset})}}drawBorder(){const{chart:t,ctx:e,options:{border:i,grid:s}}=this,n=i.setContext(this.getContext()),o=i.display?n.width:0;if(!o)return;const a=s.setContext(this.getContext(0)).lineWidth,r=this._borderValue;let l,c,d,h;this.isHorizontal()?(l=Pi(t,this.left,o)-o/2,c=Pi(t,this.right,a)+a/2,d=h=r):(d=Pi(t,this.top,o)-o/2,h=Pi(t,this.bottom,a)+a/2,l=c=r),e.save(),e.lineWidth=n.width,e.strokeStyle=n.color,e.beginPath(),e.moveTo(l,d),e.lineTo(c,h),e.stroke(),e.restore()}drawLabels(t){if(!this.options.ticks.display)return;const e=this.ctx,i=this._computeLabelArea();i&&Di(e,i);const s=this.getLabelItems(t);for(const t of s){const i=t.options,s=t.font;Hi(e,t.label,0,t.textOffset,s,i)}i&&Fi(e)}drawTitle(){const{ctx:t,options:{position:e,title:i,reverse:s}}=this;if(!i.display)return;const n=Xi(i.font),o=Yi(i.padding),a=i.align;let r=n.lineHeight/2;"bottom"===e||"center"===e||_e(e)?(r+=o.bottom,be(i.text)&&(r+=n.lineHeight*(i.text.length-1))):r+=o.top;const{titleX:l,titleY:c,maxWidth:d,rotation:h}=function(t,e,i,s){const{top:n,left:o,bottom:a,right:r,chart:l}=t,{chartArea:c,scales:d}=l;let h,u,p,g=0;const m=a-n,f=r-o;if(t.isHorizontal()){if(u=hi(s,o,r),_e(i)){const t=Object.keys(i)[0],s=i[t];p=d[t].getPixelForValue(s)+m-e}else p="center"===i?(c.bottom+c.top)/2+m-e:Qn(t,i,e);h=r-o}else{if(_e(i)){const t=Object.keys(i)[0],s=i[t];u=d[t].getPixelForValue(s)-f+e}else u="center"===i?(c.left+c.right)/2-f+e:Qn(t,i,e);p=hi(s,a,n),g="left"===i?-We:We}return{titleX:u,titleY:p,maxWidth:h,rotation:g}}(this,r,e,a);Hi(t,i.text,0,0,n,{color:i.color,maxWidth:d,rotation:h,textAlign:no(a,e,s),textBaseline:"middle",translation:[l,c]})}draw(t){this._isVisible()&&(this.drawBackground(),this.drawGrid(t),this.drawBorder(),this.drawTitle(),this.drawLabels(t))}_layers(){const t=this.options,e=t.ticks&&t.ticks.z||0,i=xe(t.grid&&t.grid.z,-1),s=xe(t.border&&t.border.z,0);return this._isVisible()&&this.draw===oo.prototype.draw?[{z:i,draw:t=>{this.drawBackground(),this.drawGrid(t),this.drawTitle()}},{z:s,draw:()=>{this.drawBorder()}},{z:e,draw:t=>{this.drawLabels(t)}}]:[{z:e,draw:t=>{this.draw(t)}}]}getMatchingVisibleMetas(t){const e=this.chart.getSortedVisibleDatasetMetas(),i=this.axis+"AxisID",s=[];let n,o;for(n=0,o=e.length;n<o;++n){const o=e[n];o[i]!==this.id||t&&o.type!==t||s.push(o)}return s}_resolveTickFontOptions(t){return Xi(this.options.ticks.setContext(this.getContext(t)).font)}_maxDigits(){const t=this._resolveTickFontOptions(0).lineHeight;return(this.isHorizontal()?this.width:this.height)/t}}class ao{constructor(t,e,i){this.type=t,this.scope=e,this.override=i,this.items=Object.create(null)}isForType(t){return Object.prototype.isPrototypeOf.call(this.type.prototype,t.prototype)}register(t){const e=Object.getPrototypeOf(t);let i;(function(t){return"id"in t&&"defaults"in t})(e)&&(i=this.register(e));const s=this.items,n=t.id,o=this.scope+"."+n;if(!n)throw new Error("class does not have id: "+t);return n in s||(s[n]=t,function(t,e,i){const s=Ee(Object.create(null),[i?Ti.get(i):{},Ti.get(e),t.defaults]);Ti.set(e,s),t.defaultRoutes&&function(t,e){Object.keys(e).forEach(i=>{const s=i.split("."),n=s.pop(),o=[t].concat(s).join("."),a=e[i].split("."),r=a.pop(),l=a.join(".");Ti.route(o,n,l,r)})}(e,t.defaultRoutes);t.descriptors&&Ti.describe(e,t.descriptors)}(t,o,i),this.override&&Ti.override(t.id,t.overrides)),o}get(t){return this.items[t]}unregister(t){const e=this.items,i=t.id,s=this.scope;i in e&&delete e[i],s&&i in Ti[s]&&(delete Ti[s][i],this.override&&delete $i[i])}}class ro{constructor(){this.controllers=new ao(cn,"datasets",!0),this.elements=new ao(Yn,"elements"),this.plugins=new ao(Object,"plugins"),this.scales=new ao(oo,"scales"),this._typedRegistries=[this.controllers,this.scales,this.elements]}add(...t){this._each("register",t)}remove(...t){this._each("unregister",t)}addControllers(...t){this._each("register",t,this.controllers)}addElements(...t){this._each("register",t,this.elements)}addPlugins(...t){this._each("register",t,this.plugins)}addScales(...t){this._each("register",t,this.scales)}getController(t){return this._get(t,this.controllers,"controller")}getElement(t){return this._get(t,this.elements,"element")}getPlugin(t){return this._get(t,this.plugins,"plugin")}getScale(t){return this._get(t,this.scales,"scale")}removeControllers(...t){this._each("unregister",t,this.controllers)}removeElements(...t){this._each("unregister",t,this.elements)}removePlugins(...t){this._each("unregister",t,this.plugins)}removeScales(...t){this._each("unregister",t,this.scales)}_each(t,e,i){[...e].forEach(e=>{const s=i||this._getRegistryForType(e);i||s.isForType(e)||s===this.plugins&&e.id?this._exec(t,s,e):ke(e,e=>{const s=i||this._getRegistryForType(e);this._exec(t,s,e)})})}_exec(t,e,i){const s=Ie(t);we(i["before"+s],[],i),e[t](i),we(i["after"+s],[],i)}_getRegistryForType(t){for(let e=0;e<this._typedRegistries.length;e++){const i=this._typedRegistries[e];if(i.isForType(t))return i}return this.plugins}_get(t,e,i){const s=e.get(t);if(void 0===s)throw new Error('"'+t+'" is not a registered '+i+".");return s}}var lo=new ro;class co{constructor(){this._init=void 0}notify(t,e,i,s){if("beforeInit"===e&&(this._init=this._createDescriptors(t,!0),this._notify(this._init,t,"install")),void 0===this._init)return;const n=s?this._descriptors(t).filter(s):this._descriptors(t),o=this._notify(n,t,e,i);return"afterDestroy"===e&&(this._notify(n,t,"stop"),this._notify(this._init,t,"uninstall"),this._init=void 0),o}_notify(t,e,i,s){s=s||{};for(const n of t){const t=n.plugin;if(!1===we(t[i],[e,s,n.options],t)&&s.cancelable)return!1}return!0}invalidate(){fe(this._cache)||(this._oldCache=this._cache,this._cache=void 0)}_descriptors(t){if(this._cache)return this._cache;const e=this._cache=this._createDescriptors(t);return this._notifyStateChanges(t),e}_createDescriptors(t,e){const i=t&&t.config,s=xe(i.options&&i.options.plugins,{}),n=function(t){const e={},i=[],s=Object.keys(lo.plugins.items);for(let t=0;t<s.length;t++)i.push(lo.getPlugin(s[t]));const n=t.plugins||[];for(let t=0;t<n.length;t++){const s=n[t];-1===i.indexOf(s)&&(i.push(s),e[s.id]=!0)}return{plugins:i,localIds:e}}(i);return!1!==s||e?function(t,{plugins:e,localIds:i},s,n){const o=[],a=t.getContext();for(const r of e){const e=r.id,l=ho(s[e],n);null!==l&&o.push({plugin:r,options:uo(t.config,{plugin:r,local:i[e]},l,a)})}return o}(t,n,s,e):[]}_notifyStateChanges(t){const e=this._oldCache||[],i=this._cache,s=(t,e)=>t.filter(t=>!e.some(e=>t.plugin.id===e.plugin.id));this._notify(s(e,i),t,"stop"),this._notify(s(i,e),t,"start")}}function ho(t,e){return e||!1!==t?!0===t?{}:t:null}function uo(t,{plugin:e,local:i},s,n){const o=t.pluginScopeKeys(e),a=t.getOptionScopes(s,o);return i&&e.defaults&&a.push(e.defaults),t.createResolver(a,n,[""],{scriptable:!1,indexable:!1,allKeys:!0})}function po(t,e){const i=Ti.datasets[t]||{};return((e.datasets||{})[t]||{}).indexAxis||e.indexAxis||i.indexAxis||"x"}function go(t){if("x"===t||"y"===t||"r"===t)return t}function mo(t){return"top"===t||"bottom"===t?"x":"left"===t||"right"===t?"y":void 0}function fo(t,...e){if(go(t))return t;for(const i of e){const e=i.axis||mo(i.position)||t.length>1&&go(t[0].toLowerCase());if(e)return e}throw new Error(`Cannot determine type of '${t}' axis. Please provide 'axis' or 'position' option.`)}function bo(t,e,i){if(i[e+"AxisID"]===t)return{axis:e}}function _o(t,e){const i=$i[t.type]||{scales:{}},s=e.scales||{},n=po(t.type,e),o=Object.create(null);return Object.keys(s).forEach(e=>{const a=s[e];if(!_e(a))return console.error(`Invalid scale configuration for scale: ${e}`);if(a._proxy)return console.warn(`Ignoring resolver passed as options for scale: ${e}`);const r=fo(e,a,function(t,e){if(e.data&&e.data.datasets){const i=e.data.datasets.filter(e=>e.xAxisID===t||e.yAxisID===t);if(i.length)return bo(t,"x",i[0])||bo(t,"y",i[0])}return{}}(e,t),Ti.scales[a.type]),l=function(t,e){return t===e?"_index_":"_value_"}(r,n),c=i.scales||{};o[e]=Te(Object.create(null),[{axis:r},a,c[r],c[l]])}),t.data.datasets.forEach(i=>{const n=i.type||t.type,a=i.indexAxis||po(n,e),r=($i[n]||{}).scales||{};Object.keys(r).forEach(t=>{const e=function(t,e){let i=t;return"_index_"===t?i=e:"_value_"===t&&(i="x"===e?"y":"x"),i}(t,a),n=i[e+"AxisID"]||e;o[n]=o[n]||Object.create(null),Te(o[n],[{axis:e},s[n],r[t]])})}),Object.keys(o).forEach(t=>{const e=o[t];Te(e,[Ti.scales[e.type],Ti.scale])}),o}function vo(t){const e=t.options||(t.options={});e.plugins=xe(e.plugins,{}),e.scales=_o(t,e)}function yo(t){return(t=t||{}).datasets=t.datasets||[],t.labels=t.labels||[],t}const xo=new Map,wo=new Set;function ko(t,e){let i=xo.get(t);return i||(i=e(),xo.set(t,i),wo.add(i)),i}const $o=(t,e,i)=>{const s=ze(e,i);void 0!==s&&t.add(s)};class Mo{constructor(t){this._config=function(t){return(t=t||{}).data=yo(t.data),vo(t),t}(t),this._scopeCache=new Map,this._resolverCache=new Map}get platform(){return this._config.platform}get type(){return this._config.type}set type(t){this._config.type=t}get data(){return this._config.data}set data(t){this._config.data=yo(t)}get options(){return this._config.options}set options(t){this._config.options=t}get plugins(){return this._config.plugins}update(){const t=this._config;this.clearCache(),vo(t)}clearCache(){this._scopeCache.clear(),this._resolverCache.clear()}datasetScopeKeys(t){return ko(t,()=>[[`datasets.${t}`,""]])}datasetAnimationScopeKeys(t,e){return ko(`${t}.transition.${e}`,()=>[[`datasets.${t}.transitions.${e}`,`transitions.${e}`],[`datasets.${t}`,""]])}datasetElementScopeKeys(t,e){return ko(`${t}-${e}`,()=>[[`datasets.${t}.elements.${e}`,`datasets.${t}`,`elements.${e}`,""]])}pluginScopeKeys(t){const e=t.id;return ko(`${this.type}-plugin-${e}`,()=>[[`plugins.${e}`,...t.additionalOptionScopes||[]]])}_cachedScopes(t,e){const i=this._scopeCache;let s=i.get(t);return s&&!e||(s=new Map,i.set(t,s)),s}getOptionScopes(t,e,i){const{options:s,type:n}=this,o=this._cachedScopes(t,i),a=o.get(e);if(a)return a;const r=new Set;e.forEach(e=>{t&&(r.add(t),e.forEach(e=>$o(r,t,e))),e.forEach(t=>$o(r,s,t)),e.forEach(t=>$o(r,$i[n]||{},t)),e.forEach(t=>$o(r,Ti,t)),e.forEach(t=>$o(r,Mi,t))});const l=Array.from(r);return 0===l.length&&l.push(Object.create(null)),wo.has(e)&&o.set(e,l),l}chartOptionScopes(){const{options:t,type:e}=this;return[t,$i[e]||{},Ti.datasets[e]||{},{type:e},Ti,Mi]}resolveNamedOptions(t,e,i,s=[""]){const n={$shared:!0},{resolver:o,subPrefixes:a}=So(this._resolverCache,t,s);let r=o;if(function(t,e){const{isScriptable:i,isIndexable:s}=is(t);for(const n of e){const e=i(n),o=s(n),a=(o||e)&&t[n];if(e&&(De(a)||Co(a))||o&&be(a))return!0}return!1}(o,e)){n.$shared=!1;r=es(o,i=De(i)?i():i,this.createResolver(t,i,a))}for(const t of e)n[t]=r[t];return n}createResolver(t,e,i=[""],s){const{resolver:n}=So(this._resolverCache,t,i);return _e(e)?es(n,e,void 0,s):n}}function So(t,e,i){let s=t.get(e);s||(s=new Map,t.set(e,s));const n=i.join();let o=s.get(n);if(!o){o={resolver:ts(e,i),subPrefixes:i.filter(t=>!t.toLowerCase().includes("hover"))},s.set(n,o)}return o}const Co=t=>_e(t)&&Object.getOwnPropertyNames(t).some(e=>De(t[e]));const Eo=["top","bottom","left","right","chartArea"];function To(t,e){return"top"===t||"bottom"===t||-1===Eo.indexOf(t)&&"x"===e}function Ao(t,e){return function(i,s){return i[t]===s[t]?i[e]-s[e]:i[t]-s[t]}}function Po(t){const e=t.chart,i=e.options.animation;e.notifyPlugins("afterRender"),we(i&&i.onComplete,[t],e)}function zo(t){const e=t.chart,i=e.options.animation;we(i&&i.onProgress,[t],e)}function Io(t){return ys()&&"string"==typeof t?t=document.getElementById(t):t&&t.length&&(t=t[0]),t&&t.canvas&&(t=t.canvas),t}const Oo={},Do=t=>{const e=Io(t);return Object.values(Oo).filter(t=>t.canvas===e).pop()};function Fo(t,e,i){const s=Object.keys(t);for(const n of s){const s=+n;if(s>=e){const o=t[n];delete t[n],(i>0||s>e)&&(t[s+i]=o)}}}class Ro{static defaults=Ti;static instances=Oo;static overrides=$i;static registry=lo;static version="4.5.1";static getChart=Do;static register(...t){lo.add(...t),Lo()}static unregister(...t){lo.remove(...t),Lo()}constructor(t,e){const i=this.config=new Mo(e),s=Io(t),n=Do(s);if(n)throw new Error("Canvas is already in use. Chart with ID '"+n.id+"' must be destroyed before the canvas with ID '"+n.canvas.id+"' can be reused.");const o=i.createResolver(i.chartOptionScopes(),this.getContext());this.platform=new(i.platform||function(t){return!ys()||"undefined"!=typeof OffscreenCanvas&&t instanceof OffscreenCanvas?In:Kn}(s)),this.platform.updateConfig(i);const a=this.platform.acquireContext(s,o.aspectRatio),r=a&&a.canvas,l=r&&r.height,c=r&&r.width;this.id=me(),this.ctx=a,this.canvas=r,this.width=c,this.height=l,this._options=o,this._aspectRatio=this.aspectRatio,this._layers=[],this._metasets=[],this._stacks=void 0,this.boxes=[],this.currentDevicePixelRatio=void 0,this.chartArea=void 0,this._active=[],this._lastEvent=void 0,this._listeners={},this._responsiveListeners=void 0,this._sortedMetasets=[],this.scales={},this._plugins=new co,this.$proxies={},this._hiddenIndices={},this.attached=!1,this._animationsDisabled=void 0,this.$context=void 0,this._doResize=function(t,e){let i;return function(...s){return e?(clearTimeout(i),i=setTimeout(t,e,s)):t.apply(this,s),e}}(t=>this.update(t),o.resizeDelay||0),this._dataChanges=[],Oo[this.id]=this,a&&r?(Gs.listen(this,"complete",Po),Gs.listen(this,"progress",zo),this._initialize(),this.attached&&this.update()):console.error("Failed to create chart: can't acquire context from the given item")}get aspectRatio(){const{options:{aspectRatio:t,maintainAspectRatio:e},width:i,height:s,_aspectRatio:n}=this;return fe(t)?e&&n?n:s?i/s:null:t}get data(){return this.config.data}set data(t){this.config.data=t}get options(){return this._options}set options(t){this.config.options=t}get registry(){return lo}_initialize(){return this.notifyPlugins("beforeInit"),this.options.responsive?this.resize():Ts(this,this.options.devicePixelRatio),this.bindEvents(),this.notifyPlugins("afterInit"),this}clear(){return zi(this.canvas,this.ctx),this}stop(){return Gs.stop(this),this}resize(t,e){Gs.running(this)?this._resizeBeforeDraw={width:t,height:e}:this._resize(t,e)}_resize(t,e){const i=this.options,s=this.canvas,n=i.maintainAspectRatio&&this.aspectRatio,o=this.platform.getMaximumSize(s,t,e,n),a=i.devicePixelRatio||this.platform.getDevicePixelRatio(),r=this.width?"resize":"attach";this.width=o.width,this.height=o.height,this._aspectRatio=this.aspectRatio,Ts(this,a,!0)&&(this.notifyPlugins("resize",{size:o}),we(i.onResize,[this,o],this),this.attached&&this._doResize(r)&&this.render())}ensureScalesHaveIDs(){ke(this.options.scales||{},(t,e)=>{t.id=e})}buildOrUpdateScales(){const t=this.options,e=t.scales,i=this.scales,s=Object.keys(i).reduce((t,e)=>(t[e]=!1,t),{});let n=[];e&&(n=n.concat(Object.keys(e).map(t=>{const i=e[t],s=fo(t,i),n="r"===s,o="x"===s;return{options:i,dposition:n?"chartArea":o?"bottom":"left",dtype:n?"radialLinear":o?"category":"linear"}}))),ke(n,e=>{const n=e.options,o=n.id,a=fo(o,n),r=xe(n.type,e.dtype);void 0!==n.position&&To(n.position,a)===To(e.dposition)||(n.position=e.dposition),s[o]=!0;let l=null;if(o in i&&i[o].type===r)l=i[o];else{l=new(lo.getScale(r))({id:o,type:r,ctx:this.ctx,chart:this}),i[l.id]=l}l.init(n,t)}),ke(s,(t,e)=>{t||delete i[e]}),ke(i,t=>{Pn.configure(this,t,t.options),Pn.addBox(this,t)})}_updateMetasets(){const t=this._metasets,e=this.data.datasets.length,i=t.length;if(t.sort((t,e)=>t.index-e.index),i>e){for(let t=e;t<i;++t)this._destroyDatasetMeta(t);t.splice(e,i-e)}this._sortedMetasets=t.slice(0).sort(Ao("order","index"))}_removeUnreferencedMetasets(){const{_metasets:t,data:{datasets:e}}=this;t.length>e.length&&delete this._stacks,t.forEach((t,i)=>{0===e.filter(e=>e===t._dataset).length&&this._destroyDatasetMeta(i)})}buildOrUpdateControllers(){const t=[],e=this.data.datasets;let i,s;for(this._removeUnreferencedMetasets(),i=0,s=e.length;i<s;i++){const s=e[i];let n=this.getDatasetMeta(i);const o=s.type||this.config.type;if(n.type&&n.type!==o&&(this._destroyDatasetMeta(i),n=this.getDatasetMeta(i)),n.type=o,n.indexAxis=s.indexAxis||po(o,this.options),n.order=s.order||0,n.index=i,n.label=""+s.label,n.visible=this.isDatasetVisible(i),n.controller)n.controller.updateIndex(i),n.controller.linkScales();else{const e=lo.getController(o),{datasetElementType:s,dataElementType:a}=Ti.datasets[o];Object.assign(e,{dataElementType:lo.getElement(a),datasetElementType:s&&lo.getElement(s)}),n.controller=new e(this,i),t.push(n.controller)}}return this._updateMetasets(),t}_resetElements(){ke(this.data.datasets,(t,e)=>{this.getDatasetMeta(e).controller.reset()},this)}reset(){this._resetElements(),this.notifyPlugins("reset")}update(t){const e=this.config;e.update();const i=this._options=e.createResolver(e.chartOptionScopes(),this.getContext()),s=this._animationsDisabled=!i.animation;if(this._updateScales(),this._checkEventBindings(),this._updateHiddenIndices(),this._plugins.invalidate(),!1===this.notifyPlugins("beforeUpdate",{mode:t,cancelable:!0}))return;const n=this.buildOrUpdateControllers();this.notifyPlugins("beforeElementsUpdate");let o=0;for(let t=0,e=this.data.datasets.length;t<e;t++){const{controller:e}=this.getDatasetMeta(t),i=!s&&-1===n.indexOf(e);e.buildOrUpdateElements(i),o=Math.max(+e.getMaxOverflow(),o)}o=this._minPadding=i.layout.autoPadding?o:0,this._updateLayout(o),s||ke(n,t=>{t.reset()}),this._updateDatasets(t),this.notifyPlugins("afterUpdate",{mode:t}),this._layers.sort(Ao("z","_idx"));const{_active:a,_lastEvent:r}=this;r?this._eventHandler(r,!0):a.length&&this._updateHoverStyles(a,a,!0),this.render()}_updateScales(){ke(this.scales,t=>{Pn.removeBox(this,t)}),this.ensureScalesHaveIDs(),this.buildOrUpdateScales()}_checkEventBindings(){const t=this.options,e=new Set(Object.keys(this._listeners)),i=new Set(t.events);Fe(e,i)&&!!this._responsiveListeners===t.responsive||(this.unbindEvents(),this.bindEvents())}_updateHiddenIndices(){const{_hiddenIndices:t}=this,e=this._getUniformDataChanges()||[];for(const{method:i,start:s,count:n}of e){Fo(t,s,"_removeElements"===i?-n:n)}}_getUniformDataChanges(){const t=this._dataChanges;if(!t||!t.length)return;this._dataChanges=[];const e=this.data.datasets.length,i=e=>new Set(t.filter(t=>t[0]===e).map((t,e)=>e+","+t.splice(1).join(","))),s=i(0);for(let t=1;t<e;t++)if(!Fe(s,i(t)))return;return Array.from(s).map(t=>t.split(",")).map(t=>({method:t[1],start:+t[2],count:+t[3]}))}_updateLayout(t){if(!1===this.notifyPlugins("beforeLayout",{cancelable:!0}))return;Pn.update(this,this.width,this.height,t);const e=this.chartArea,i=e.width<=0||e.height<=0;this._layers=[],ke(this.boxes,t=>{i&&"chartArea"===t.position||(t.configure&&t.configure(),this._layers.push(...t._layers()))},this),this._layers.forEach((t,e)=>{t._idx=e}),this.notifyPlugins("afterLayout")}_updateDatasets(t){if(!1!==this.notifyPlugins("beforeDatasetsUpdate",{mode:t,cancelable:!0})){for(let t=0,e=this.data.datasets.length;t<e;++t)this.getDatasetMeta(t).controller.configure();for(let e=0,i=this.data.datasets.length;e<i;++e)this._updateDataset(e,De(t)?t({datasetIndex:e}):t);this.notifyPlugins("afterDatasetsUpdate",{mode:t})}}_updateDataset(t,e){const i=this.getDatasetMeta(t),s={meta:i,index:t,mode:e,cancelable:!0};!1!==this.notifyPlugins("beforeDatasetUpdate",s)&&(i.controller._update(e),s.cancelable=!1,this.notifyPlugins("afterDatasetUpdate",s))}render(){!1!==this.notifyPlugins("beforeRender",{cancelable:!0})&&(Gs.has(this)?this.attached&&!Gs.running(this)&&Gs.start(this):(this.draw(),Po({chart:this})))}draw(){let t;if(this._resizeBeforeDraw){const{width:t,height:e}=this._resizeBeforeDraw;this._resizeBeforeDraw=null,this._resize(t,e)}if(this.clear(),this.width<=0||this.height<=0)return;if(!1===this.notifyPlugins("beforeDraw",{cancelable:!0}))return;const e=this._layers;for(t=0;t<e.length&&e[t].z<=0;++t)e[t].draw(this.chartArea);for(this._drawDatasets();t<e.length;++t)e[t].draw(this.chartArea);this.notifyPlugins("afterDraw")}_getSortedDatasetMetas(t){const e=this._sortedMetasets,i=[];let s,n;for(s=0,n=e.length;s<n;++s){const n=e[s];t&&!n.visible||i.push(n)}return i}getSortedVisibleDatasetMetas(){return this._getSortedDatasetMetas(!0)}_drawDatasets(){if(!1===this.notifyPlugins("beforeDatasetsDraw",{cancelable:!0}))return;const t=this.getSortedVisibleDatasetMetas();for(let e=t.length-1;e>=0;--e)this._drawDataset(t[e]);this.notifyPlugins("afterDatasetsDraw")}_drawDataset(t){const e=this.ctx,i={meta:t,index:t.index,cancelable:!0},s=qs(this,t);!1!==this.notifyPlugins("beforeDatasetDraw",i)&&(s&&Di(e,s),t.controller.draw(),s&&Fi(e),i.cancelable=!1,this.notifyPlugins("afterDatasetDraw",i))}isPointInArea(t){return Oi(t,this.chartArea,this._minPadding)}getElementsAtEventForMode(t,e,i,s){const n=_n.modes[e];return"function"==typeof n?n(this,t,i,s):[]}getDatasetMeta(t){const e=this.data.datasets[t],i=this._metasets;let s=i.filter(t=>t&&t._dataset===e).pop();return s||(s={type:null,data:[],dataset:null,controller:null,hidden:null,xAxisID:null,yAxisID:null,order:e&&e.order||0,index:t,_dataset:e,_parsed:[],_sorted:!1},i.push(s)),s}getContext(){return this.$context||(this.$context=Ji(null,{chart:this,type:"chart"}))}getVisibleDatasetCount(){return this.getSortedVisibleDatasetMetas().length}isDatasetVisible(t){const e=this.data.datasets[t];if(!e)return!1;const i=this.getDatasetMeta(t);return"boolean"==typeof i.hidden?!i.hidden:!e.hidden}setDatasetVisibility(t,e){this.getDatasetMeta(t).hidden=!e}toggleDataVisibility(t){this._hiddenIndices[t]=!this._hiddenIndices[t]}getDataVisibility(t){return!this._hiddenIndices[t]}_updateVisibility(t,e,i){const s=i?"show":"hide",n=this.getDatasetMeta(t),o=n.controller._resolveAnimations(void 0,s);Oe(e)?(n.data[e].hidden=!i,this.update()):(this.setDatasetVisibility(t,i),o.update(n,{visible:i}),this.update(e=>e.datasetIndex===t?s:void 0))}hide(t,e){this._updateVisibility(t,e,!1)}show(t,e){this._updateVisibility(t,e,!0)}_destroyDatasetMeta(t){const e=this._metasets[t];e&&e.controller&&e.controller._destroy(),delete this._metasets[t]}_stop(){let t,e;for(this.stop(),Gs.remove(this),t=0,e=this.data.datasets.length;t<e;++t)this._destroyDatasetMeta(t)}destroy(){this.notifyPlugins("beforeDestroy");const{canvas:t,ctx:e}=this;this._stop(),this.config.clearCache(),t&&(this.unbindEvents(),zi(t,e),this.platform.releaseContext(e),this.canvas=null,this.ctx=null),delete Oo[this.id],this.notifyPlugins("afterDestroy")}toBase64Image(...t){return this.canvas.toDataURL(...t)}bindEvents(){this.bindUserEvents(),this.options.responsive?this.bindResponsiveEvents():this.attached=!0}bindUserEvents(){const t=this._listeners,e=this.platform,i=(i,s)=>{e.addEventListener(this,i,s),t[i]=s},s=(t,e,i)=>{t.offsetX=e,t.offsetY=i,this._eventHandler(t)};ke(this.options.events,t=>i(t,s))}bindResponsiveEvents(){this._responsiveListeners||(this._responsiveListeners={});const t=this._responsiveListeners,e=this.platform,i=(i,s)=>{e.addEventListener(this,i,s),t[i]=s},s=(i,s)=>{t[i]&&(e.removeEventListener(this,i,s),delete t[i])},n=(t,e)=>{this.canvas&&this.resize(t,e)};let o;const a=()=>{s("attach",a),this.attached=!0,this.resize(),i("resize",n),i("detach",o)};o=()=>{this.attached=!1,s("resize",n),this._stop(),this._resize(0,0),i("attach",a)},e.isAttached(this.canvas)?a():o()}unbindEvents(){ke(this._listeners,(t,e)=>{this.platform.removeEventListener(this,e,t)}),this._listeners={},ke(this._responsiveListeners,(t,e)=>{this.platform.removeEventListener(this,e,t)}),this._responsiveListeners=void 0}updateHoverStyle(t,e,i){const s=i?"set":"remove";let n,o,a,r;for("dataset"===e&&(n=this.getDatasetMeta(t[0].datasetIndex),n.controller["_"+s+"DatasetHoverStyle"]()),a=0,r=t.length;a<r;++a){o=t[a];const e=o&&this.getDatasetMeta(o.datasetIndex).controller;e&&e[s+"HoverStyle"](o.element,o.datasetIndex,o.index)}}getActiveElements(){return this._active||[]}setActiveElements(t){const e=this._active||[],i=t.map(({datasetIndex:t,index:e})=>{const i=this.getDatasetMeta(t);if(!i)throw new Error("No dataset found at index "+t);return{datasetIndex:t,element:i.data[e],index:e}});!$e(i,e)&&(this._active=i,this._lastEvent=null,this._updateHoverStyles(i,e))}notifyPlugins(t,e,i){return this._plugins.notify(this,t,e,i)}isPluginEnabled(t){return 1===this._plugins._cache.filter(e=>e.plugin.id===t).length}_updateHoverStyles(t,e,i){const s=this.options.hover,n=(t,e)=>t.filter(t=>!e.some(e=>t.datasetIndex===e.datasetIndex&&t.index===e.index)),o=n(e,t),a=i?t:n(t,e);o.length&&this.updateHoverStyle(o,s.mode,!1),a.length&&s.mode&&this.updateHoverStyle(a,s.mode,!0)}_eventHandler(t,e){const i={event:t,replay:e,cancelable:!0,inChartArea:this.isPointInArea(t)},s=e=>(e.options.events||this.options.events).includes(t.native.type);if(!1===this.notifyPlugins("beforeEvent",i,s))return;const n=this._handleEvent(t,e,i.inChartArea);return i.cancelable=!1,this.notifyPlugins("afterEvent",i,s),(n||i.changed)&&this.render(),this}_handleEvent(t,e,i){const{_active:s=[],options:n}=this,o=e,a=this._getActiveElements(t,s,i,o),r=function(t){return"mouseup"===t.type||"click"===t.type||"contextmenu"===t.type}(t),l=function(t,e,i,s){return i&&"mouseout"!==t.type?s?e:t:null}(t,this._lastEvent,i,r);i&&(this._lastEvent=null,we(n.onHover,[t,a,this],this),r&&we(n.onClick,[t,a,this],this));const c=!$e(a,s);return(c||e)&&(this._active=a,this._updateHoverStyles(a,s,e)),this._lastEvent=l,c}_getActiveElements(t,e,i,s){if("mouseout"===t.type)return[];if(!i)return e;const n=this.options.hover;return this.getElementsAtEventForMode(t,n.mode,n,s)}}function Lo(){return ke(Ro.instances,t=>t._plugins.invalidate())}function No(t,e,i=e){t.lineCap=xe(i.borderCapStyle,e.borderCapStyle),t.setLineDash(xe(i.borderDash,e.borderDash)),t.lineDashOffset=xe(i.borderDashOffset,e.borderDashOffset),t.lineJoin=xe(i.borderJoinStyle,e.borderJoinStyle),t.lineWidth=xe(i.borderWidth,e.borderWidth),t.strokeStyle=xe(i.borderColor,e.borderColor)}function Bo(t,e,i){t.lineTo(i.x,i.y)}function Ho(t,e,i={}){const s=t.length,{start:n=0,end:o=s-1}=i,{start:a,end:r}=e,l=Math.max(n,a),c=Math.min(o,r),d=n<a&&o<a||n>r&&o>r;return{count:s,start:l,loop:e.loop,ilen:c<l&&!d?s+c-l:c-l}}function Wo(t,e,i,s){const{points:n,options:o}=e,{count:a,start:r,loop:l,ilen:c}=Ho(n,i,s),d=function(t){return t.stepped?Ri:t.tension||"monotone"===t.cubicInterpolationMode?Li:Bo}(o);let h,u,p,{move:g=!0,reverse:m}=s||{};for(h=0;h<=c;++h)u=n[(r+(m?c-h:h))%a],u.skip||(g?(t.moveTo(u.x,u.y),g=!1):d(t,p,u,m,o.stepped),p=u);return l&&(u=n[(r+(m?c:0))%a],d(t,p,u,m,o.stepped)),!!l}function Vo(t,e,i,s){const n=e.points,{count:o,start:a,ilen:r}=Ho(n,i,s),{move:l=!0,reverse:c}=s||{};let d,h,u,p,g,m,f=0,b=0;const _=t=>(a+(c?r-t:t))%o,v=()=>{p!==g&&(t.lineTo(f,g),t.lineTo(f,p),t.lineTo(f,m))};for(l&&(h=n[_(0)],t.moveTo(h.x,h.y)),d=0;d<=r;++d){if(h=n[_(d)],h.skip)continue;const e=h.x,i=h.y,s=0|e;s===u?(i<p?p=i:i>g&&(g=i),f=(b*f+e)/++b):(v(),t.lineTo(e,i),u=s,b=0,p=g=i),m=i}v()}function qo(t){const e=t.options,i=e.borderDash&&e.borderDash.length;return!(t._decimated||t._loop||e.tension||"monotone"===e.cubicInterpolationMode||e.stepped||i)?Vo:Wo}const jo="function"==typeof Path2D;function Go(t,e,i,s){jo&&!e.options.segment?function(t,e,i,s){let n=e._path;n||(n=e._path=new Path2D,e.path(n,i,s)&&n.closePath()),No(t,e.options),t.stroke(n)}(t,e,i,s):function(t,e,i,s){const{segments:n,options:o}=e,a=qo(e);for(const r of n)No(t,o,r.style),t.beginPath(),a(t,e,r,{start:i,end:i+s-1})&&t.closePath(),t.stroke()}(t,e,i,s)}class Uo extends Yn{static id="line";static defaults={borderCapStyle:"butt",borderDash:[],borderDashOffset:0,borderJoinStyle:"miter",borderWidth:3,capBezierPoints:!0,cubicInterpolationMode:"default",fill:!1,spanGaps:!1,stepped:!1,tension:0};static defaultRoutes={backgroundColor:"backgroundColor",borderColor:"borderColor"};static descriptors={_scriptable:!0,_indexable:t=>"borderDash"!==t&&"fill"!==t};constructor(t){super(),this.animated=!0,this.options=void 0,this._chart=void 0,this._loop=void 0,this._fullLoop=void 0,this._path=void 0,this._points=void 0,this._segments=void 0,this._decimated=!1,this._pointsUpdated=!1,this._datasetIndex=void 0,t&&Object.assign(this,t)}updateControlPoints(t,e){const i=this.options;if((i.tension||"monotone"===i.cubicInterpolationMode)&&!i.stepped&&!this._pointsUpdated){const s=i.spanGaps?this._loop:this._fullLoop;vs(this._points,i,t,s,e),this._pointsUpdated=!0}}set points(t){this._points=t,delete this._segments,delete this._path,this._pointsUpdated=!1}get points(){return this._points}get segments(){return this._segments||(this._segments=function(t,e){const i=t.points,s=t.options.spanGaps,n=i.length;if(!n)return[];const o=!!t._loop,{start:a,end:r}=function(t,e,i,s){let n=0,o=e-1;if(i&&!s)for(;n<e&&!t[n].skip;)n++;for(;n<e&&t[n].skip;)n++;for(n%=e,i&&(o+=n);o>n&&t[o%e].skip;)o--;return o%=e,{start:n,end:o}}(i,n,o,s);return Bs(t,!0===s?[{start:a,end:r,loop:o}]:function(t,e,i,s){const n=t.length,o=[];let a,r=e,l=t[e];for(a=e+1;a<=i;++a){const i=t[a%n];i.skip||i.stop?l.skip||(s=!1,o.push({start:e%n,end:(a-1)%n,loop:s}),e=r=i.stop?a:null):(r=a,l.skip&&(e=a)),l=i}return null!==r&&o.push({start:e%n,end:r%n,loop:s}),o}(i,a,r<a?r+n:r,!!t._fullLoop&&0===a&&r===n-1),i,e)}(this,this.options.segment))}first(){const t=this.segments,e=this.points;return t.length&&e[t[0].start]}last(){const t=this.segments,e=this.points,i=t.length;return i&&e[t[i-1].end]}interpolate(t,e){const i=this.options,s=t[e],n=this.points,o=Ns(this,{property:e,start:s,end:s});if(!o.length)return;const a=[],r=function(t){return t.stepped?Is:t.tension||"monotone"===t.cubicInterpolationMode?Os:zs}(i);let l,c;for(l=0,c=o.length;l<c;++l){const{start:c,end:d}=o[l],h=n[c],u=n[d];if(h===u){a.push(h);continue}const p=r(h,u,Math.abs((s-h[e])/(u[e]-h[e])),i.stepped);p[e]=t[e],a.push(p)}return 1===a.length?a[0]:a}pathSegment(t,e,i){return qo(this)(t,this,e,i)}path(t,e,i){const s=this.segments,n=qo(this);let o=this._loop;e=e||0,i=i||this.points.length-e;for(const a of s)o&=n(t,this,a,{start:e,end:e+i-1});return!!o}draw(t,e,i,s){const n=this.options||{};(this.points||[]).length&&n.borderWidth&&(t.save(),Go(t,this,i,s),t.restore()),this.animated&&(this._pointsUpdated=!1,this._path=void 0)}}function Ko(t,e,i,s){const n=t.options,{[i]:o}=t.getProps([i],s);return Math.abs(e-o)<n.radius+n.hitRadius}class Yo extends Yn{static id="point";parsed;skip;stop;static defaults={borderWidth:1,hitRadius:1,hoverBorderWidth:1,hoverRadius:4,pointStyle:"circle",radius:3,rotation:0};static defaultRoutes={backgroundColor:"backgroundColor",borderColor:"borderColor"};constructor(t){super(),this.options=void 0,this.parsed=void 0,this.skip=void 0,this.stop=void 0,t&&Object.assign(this,t)}inRange(t,e,i){const s=this.options,{x:n,y:o}=this.getProps(["x","y"],i);return Math.pow(t-n,2)+Math.pow(e-o,2)<Math.pow(s.hitRadius+s.radius,2)}inXRange(t,e){return Ko(this,t,"x",e)}inYRange(t,e){return Ko(this,t,"y",e)}getCenterPoint(t){const{x:e,y:i}=this.getProps(["x","y"],t);return{x:e,y:i}}size(t){let e=(t=t||this.options||{}).radius||0;e=Math.max(e,e&&t.hoverRadius||0);return 2*(e+(e&&t.borderWidth||0))}draw(t,e){const i=this.options;this.skip||i.radius<.1||!Oi(this,e,this.size(i)/2)||(t.strokeStyle=i.borderColor,t.lineWidth=i.borderWidth,t.fillStyle=i.backgroundColor,Ii(t,i,this.x,this.y))}getRange(){const t=this.options||{};return t.radius+t.hitRadius}}function Xo(t,e,i,s){if(s)return;let n=e[t],o=i[t];return"angle"===t&&(n=ti(n),o=ti(o)),{property:t,start:n,end:o}}function Zo(t,e,i){for(;e>t;e--){const t=i[e];if(!isNaN(t.x)&&!isNaN(t.y))break}return e}function Qo(t,e,i,s){return t&&e?s(t[i],e[i]):t?t[i]:e?e[i]:0}function Jo(t,e){let i=[],s=!1;return be(t)?(s=!0,i=t):i=function(t,e){const{x:i=null,y:s=null}=t||{},n=e.points,o=[];return e.segments.forEach(({start:t,end:e})=>{e=Zo(t,e,n);const a=n[t],r=n[e];null!==s?(o.push({x:a.x,y:s}),o.push({x:r.x,y:s})):null!==i&&(o.push({x:i,y:a.y}),o.push({x:i,y:r.y}))}),o}(t,e),i.length?new Uo({points:i,options:{tension:0},_loop:s,_fullLoop:s}):null}function ta(t){return t&&!1!==t.fill}function ea(t,e,i){let s=t[e].fill;const n=[e];let o;if(!i)return s;for(;!1!==s&&-1===n.indexOf(s);){if(!ve(s))return s;if(o=t[s],!o)return!1;if(o.visible)return s;n.push(s),s=o.fill}return!1}function ia(t,e,i){const s=function(t){const e=t.options,i=e.fill;let s=xe(i&&i.target,i);void 0===s&&(s=!!e.backgroundColor);if(!1===s||null===s)return!1;if(!0===s)return"origin";return s}(t);if(_e(s))return!isNaN(s.value)&&s;let n=parseFloat(s);return ve(n)&&Math.floor(n)===n?function(t,e,i,s){"-"!==t&&"+"!==t||(i=e+i);if(i===e||i<0||i>=s)return!1;return i}(s[0],e,n,i):["origin","start","end","stack","shape"].indexOf(s)>=0&&s}function sa(t,e,i){const s=[];for(let n=0;n<i.length;n++){const o=i[n],{first:a,last:r,point:l}=na(o,e,"x");if(!(!l||a&&r))if(a)s.unshift(l);else if(t.push(l),!r)break}t.push(...s)}function na(t,e,i){const s=t.interpolate(e,i);if(!s)return{};const n=s[i],o=t.segments,a=t.points;let r=!1,l=!1;for(let t=0;t<o.length;t++){const e=o[t],s=a[e.start][i],c=a[e.end][i];if(si(n,s,c)){r=n===s,l=n===c;break}}return{first:r,last:l,point:s}}class oa{constructor(t){this.x=t.x,this.y=t.y,this.radius=t.radius}pathSegment(t,e,i){const{x:s,y:n,radius:o}=this;return e=e||{start:0,end:Le},t.arc(s,n,o,e.end,e.start,!0),!i.bounds}interpolate(t){const{x:e,y:i,radius:s}=this,n=t.angle;return{x:e+Math.cos(n)*s,y:i+Math.sin(n)*s,angle:n}}}function aa(t){const{chart:e,fill:i,line:s}=t;if(ve(i))return function(t,e){const i=t.getDatasetMeta(e),s=i&&t.isDatasetVisible(e);return s?i.dataset:null}(e,i);if("stack"===i)return function(t){const{scale:e,index:i,line:s}=t,n=[],o=s.segments,a=s.points,r=function(t,e){const i=[],s=t.getMatchingVisibleMetas("line");for(let t=0;t<s.length;t++){const n=s[t];if(n.index===e)break;n.hidden||i.unshift(n.dataset)}return i}(e,i);r.push(Jo({x:null,y:e.bottom},s));for(let t=0;t<o.length;t++){const e=o[t];for(let t=e.start;t<=e.end;t++)sa(n,a[t],r)}return new Uo({points:n,options:{}})}(t);if("shape"===i)return!0;const n=function(t){const e=t.scale||{};if(e.getPointPositionForValue)return function(t){const{scale:e,fill:i}=t,s=e.options,n=e.getLabels().length,o=s.reverse?e.max:e.min,a=function(t,e,i){let s;return s="start"===t?i:"end"===t?e.options.reverse?e.min:e.max:_e(t)?t.value:e.getBaseValue(),s}(i,e,o),r=[];if(s.grid.circular){const t=e.getPointPositionForValue(0,o);return new oa({x:t.x,y:t.y,radius:e.getDistanceFromCenterForValue(a)})}for(let t=0;t<n;++t)r.push(e.getPointPositionForValue(t,a));return r}(t);return function(t){const{scale:e={},fill:i}=t,s=function(t,e){let i=null;return"start"===t?i=e.bottom:"end"===t?i=e.top:_e(t)?i=e.getPixelForValue(t.value):e.getBasePixel&&(i=e.getBasePixel()),i}(i,e);if(ve(s)){const t=e.isHorizontal();return{x:t?s:null,y:t?null:s}}return null}(t)}(t);return n instanceof oa?n:Jo(n,s)}function ra(t,e,i){const s=aa(e),{chart:n,index:o,line:a,scale:r,axis:l}=e,c=a.options,d=c.fill,h=c.backgroundColor,{above:u=h,below:p=h}=d||{},g=n.getDatasetMeta(o),m=qs(n,g);s&&a.points.length&&(Di(t,i),function(t,e){const{line:i,target:s,above:n,below:o,area:a,scale:r,clip:l}=e,c=i._loop?"angle":e.axis;t.save();let d=o;o!==n&&("x"===c?(la(t,s,a.top),da(t,{line:i,target:s,color:n,scale:r,property:c,clip:l}),t.restore(),t.save(),la(t,s,a.bottom)):"y"===c&&(ca(t,s,a.left),da(t,{line:i,target:s,color:o,scale:r,property:c,clip:l}),t.restore(),t.save(),ca(t,s,a.right),d=n));da(t,{line:i,target:s,color:d,scale:r,property:c,clip:l}),t.restore()}(t,{line:a,target:s,above:u,below:p,area:i,scale:r,axis:l,clip:m}),Fi(t))}function la(t,e,i){const{segments:s,points:n}=e;let o=!0,a=!1;t.beginPath();for(const r of s){const{start:s,end:l}=r,c=n[s],d=n[Zo(s,l,n)];o?(t.moveTo(c.x,c.y),o=!1):(t.lineTo(c.x,i),t.lineTo(c.x,c.y)),a=!!e.pathSegment(t,r,{move:a}),a?t.closePath():t.lineTo(d.x,i)}t.lineTo(e.first().x,i),t.closePath(),t.clip()}function ca(t,e,i){const{segments:s,points:n}=e;let o=!0,a=!1;t.beginPath();for(const r of s){const{start:s,end:l}=r,c=n[s],d=n[Zo(s,l,n)];o?(t.moveTo(c.x,c.y),o=!1):(t.lineTo(i,c.y),t.lineTo(c.x,c.y)),a=!!e.pathSegment(t,r,{move:a}),a?t.closePath():t.lineTo(i,d.y)}t.lineTo(i,e.first().y),t.closePath(),t.clip()}function da(t,e){const{line:i,target:s,property:n,color:o,scale:a,clip:r}=e,l=function(t,e,i){const s=t.segments,n=t.points,o=e.points,a=[];for(const t of s){let{start:s,end:r}=t;r=Zo(s,r,n);const l=Xo(i,n[s],n[r],t.loop);if(!e.segments){a.push({source:t,target:l,start:n[s],end:n[r]});continue}const c=Ns(e,l);for(const e of c){const s=Xo(i,o[e.start],o[e.end],e.loop),r=Ls(t,n,s);for(const t of r)a.push({source:t,target:e,start:{[i]:Qo(l,s,"start",Math.max)},end:{[i]:Qo(l,s,"end",Math.min)}})}}return a}(i,s,n);for(const{source:e,target:c,start:d,end:h}of l){const{style:{backgroundColor:l=o}={}}=e,u=!0!==s;t.save(),t.fillStyle=l,ha(t,a,r,u&&Xo(n,d,h)),t.beginPath();const p=!!i.pathSegment(t,e);let g;if(u){p?t.closePath():ua(t,s,h,n);const e=!!s.pathSegment(t,c,{move:p,reverse:!0});g=p&&e,g||ua(t,s,d,n)}t.closePath(),t.fill(g?"evenodd":"nonzero"),t.restore()}}function ha(t,e,i,s){const n=e.chart.chartArea,{property:o,start:a,end:r}=s||{};if("x"===o||"y"===o){let e,s,l,c;"x"===o?(e=a,s=n.top,l=r,c=n.bottom):(e=n.left,s=a,l=n.right,c=r),t.beginPath(),i&&(e=Math.max(e,i.left),l=Math.min(l,i.right),s=Math.max(s,i.top),c=Math.min(c,i.bottom)),t.rect(e,s,l-e,c-s),t.clip()}}function ua(t,e,i,s){const n=e.interpolate(i,s);n&&t.lineTo(n.x,n.y)}var pa={id:"filler",afterDatasetsUpdate(t,e,i){const s=(t.data.datasets||[]).length,n=[];let o,a,r,l;for(a=0;a<s;++a)o=t.getDatasetMeta(a),r=o.dataset,l=null,r&&r.options&&r instanceof Uo&&(l={visible:t.isDatasetVisible(a),index:a,fill:ia(r,a,s),chart:t,axis:o.controller.options.indexAxis,scale:o.vScale,line:r}),o.$filler=l,n.push(l);for(a=0;a<s;++a)l=n[a],l&&!1!==l.fill&&(l.fill=ea(n,a,i.propagate))},beforeDraw(t,e,i){const s="beforeDraw"===i.drawTime,n=t.getSortedVisibleDatasetMetas(),o=t.chartArea;for(let e=n.length-1;e>=0;--e){const i=n[e].$filler;i&&(i.line.updateControlPoints(o,i.axis),s&&i.fill&&ra(t.ctx,i,o))}},beforeDatasetsDraw(t,e,i){if("beforeDatasetsDraw"!==i.drawTime)return;const s=t.getSortedVisibleDatasetMetas();for(let e=s.length-1;e>=0;--e){const i=s[e].$filler;ta(i)&&ra(t.ctx,i,t.chartArea)}},beforeDatasetDraw(t,e,i){const s=e.meta.$filler;ta(s)&&"beforeDatasetDraw"===i.drawTime&&ra(t.ctx,s,t.chartArea)},defaults:{propagate:!0,drawTime:"beforeDatasetDraw"}};const ga={average(t){if(!t.length)return!1;let e,i,s=new Set,n=0,o=0;for(e=0,i=t.length;e<i;++e){const i=t[e].element;if(i&&i.hasValue()){const t=i.tooltipPosition();s.add(t.x),n+=t.y,++o}}if(0===o||0===s.size)return!1;const a=[...s].reduce((t,e)=>t+e)/s.size;return{x:a,y:n/o}},nearest(t,e){if(!t.length)return!1;let i,s,n,o=e.x,a=e.y,r=Number.POSITIVE_INFINITY;for(i=0,s=t.length;i<s;++i){const s=t[i].element;if(s&&s.hasValue()){const t=Qe(e,s.getCenterPoint());t<r&&(r=t,n=s)}}if(n){const t=n.tooltipPosition();o=t.x,a=t.y}return{x:o,y:a}}};function ma(t,e){return e&&(be(e)?Array.prototype.push.apply(t,e):t.push(e)),t}function fa(t){return("string"==typeof t||t instanceof String)&&t.indexOf("\n")>-1?t.split("\n"):t}function ba(t,e){const{element:i,datasetIndex:s,index:n}=e,o=t.getDatasetMeta(s).controller,{label:a,value:r}=o.getLabelAndValue(n);return{chart:t,label:a,parsed:o.getParsed(n),raw:t.data.datasets[s].data[n],formattedValue:r,dataset:o.getDataset(),dataIndex:n,datasetIndex:s,element:i}}function _a(t,e){const i=t.chart.ctx,{body:s,footer:n,title:o}=t,{boxWidth:a,boxHeight:r}=e,l=Xi(e.bodyFont),c=Xi(e.titleFont),d=Xi(e.footerFont),h=o.length,u=n.length,p=s.length,g=Yi(e.padding);let m=g.height,f=0,b=s.reduce((t,e)=>t+e.before.length+e.lines.length+e.after.length,0);if(b+=t.beforeBody.length+t.afterBody.length,h&&(m+=h*c.lineHeight+(h-1)*e.titleSpacing+e.titleMarginBottom),b){m+=p*(e.displayColors?Math.max(r,l.lineHeight):l.lineHeight)+(b-p)*l.lineHeight+(b-1)*e.bodySpacing}u&&(m+=e.footerMarginTop+u*d.lineHeight+(u-1)*e.footerSpacing);let _=0;const v=function(t){f=Math.max(f,i.measureText(t).width+_)};return i.save(),i.font=c.string,ke(t.title,v),i.font=l.string,ke(t.beforeBody.concat(t.afterBody),v),_=e.displayColors?a+2+e.boxPadding:0,ke(s,t=>{ke(t.before,v),ke(t.lines,v),ke(t.after,v)}),_=0,i.font=d.string,ke(t.footer,v),i.restore(),f+=g.width,{width:f,height:m}}function va(t,e,i,s){const{x:n,width:o}=i,{width:a,chartArea:{left:r,right:l}}=t;let c="center";return"center"===s?c=n<=(r+l)/2?"left":"right":n<=o/2?c="left":n>=a-o/2&&(c="right"),function(t,e,i,s){const{x:n,width:o}=s,a=i.caretSize+i.caretPadding;return"left"===t&&n+o+a>e.width||"right"===t&&n-o-a<0||void 0}(c,t,e,i)&&(c="center"),c}function ya(t,e,i){const s=i.yAlign||e.yAlign||function(t,e){const{y:i,height:s}=e;return i<s/2?"top":i>t.height-s/2?"bottom":"center"}(t,i);return{xAlign:i.xAlign||e.xAlign||va(t,e,i,s),yAlign:s}}function xa(t,e,i,s){const{caretSize:n,caretPadding:o,cornerRadius:a}=t,{xAlign:r,yAlign:l}=i,c=n+o,{topLeft:d,topRight:h,bottomLeft:u,bottomRight:p}=Ki(a);let g=function(t,e){let{x:i,width:s}=t;return"right"===e?i-=s:"center"===e&&(i-=s/2),i}(e,r);const m=function(t,e,i){let{y:s,height:n}=t;return"top"===e?s+=i:s-="bottom"===e?n+i:n/2,s}(e,l,c);return"center"===l?"left"===r?g+=c:"right"===r&&(g-=c):"left"===r?g-=Math.max(d,u)+n:"right"===r&&(g+=Math.max(h,p)+n),{x:ii(g,0,s.width-e.width),y:ii(m,0,s.height-e.height)}}function wa(t,e,i){const s=Yi(i.padding);return"center"===e?t.x+t.width/2:"right"===e?t.x+t.width-s.right:t.x+s.left}function ka(t){return ma([],fa(t))}function $a(t,e){const i=e&&e.dataset&&e.dataset.tooltip&&e.dataset.tooltip.callbacks;return i?t.override(i):t}const Ma={beforeTitle:ge,title(t){if(t.length>0){const e=t[0],i=e.chart.data.labels,s=i?i.length:0;if(this&&this.options&&"dataset"===this.options.mode)return e.dataset.label||"";if(e.label)return e.label;if(s>0&&e.dataIndex<s)return i[e.dataIndex]}return""},afterTitle:ge,beforeBody:ge,beforeLabel:ge,label(t){if(this&&this.options&&"dataset"===this.options.mode)return t.label+": "+t.formattedValue||t.formattedValue;let e=t.dataset.label||"";e&&(e+=": ");const i=t.formattedValue;return fe(i)||(e+=i),e},labelColor(t){const e=t.chart.getDatasetMeta(t.datasetIndex).controller.getStyle(t.dataIndex);return{borderColor:e.borderColor,backgroundColor:e.backgroundColor,borderWidth:e.borderWidth,borderDash:e.borderDash,borderDashOffset:e.borderDashOffset,borderRadius:0}},labelTextColor(){return this.options.bodyColor},labelPointStyle(t){const e=t.chart.getDatasetMeta(t.datasetIndex).controller.getStyle(t.dataIndex);return{pointStyle:e.pointStyle,rotation:e.rotation}},afterLabel:ge,afterBody:ge,beforeFooter:ge,footer:ge,afterFooter:ge};function Sa(t,e,i,s){const n=t[e].call(i,s);return void 0===n?Ma[e].call(i,s):n}class Ca extends Yn{static positioners=ga;constructor(t){super(),this.opacity=0,this._active=[],this._eventPosition=void 0,this._size=void 0,this._cachedAnimations=void 0,this._tooltipItems=[],this.$animations=void 0,this.$context=void 0,this.chart=t.chart,this.options=t.options,this.dataPoints=void 0,this.title=void 0,this.beforeBody=void 0,this.body=void 0,this.afterBody=void 0,this.footer=void 0,this.xAlign=void 0,this.yAlign=void 0,this.x=void 0,this.y=void 0,this.height=void 0,this.width=void 0,this.caretX=void 0,this.caretY=void 0,this.labelColors=void 0,this.labelPointStyles=void 0,this.labelTextColors=void 0}initialize(t){this.options=t,this._cachedAnimations=void 0,this.$context=void 0}_resolveAnimations(){const t=this._cachedAnimations;if(t)return t;const e=this.chart,i=this.options.setContext(this.getContext()),s=i.enabled&&e.options.animation&&i.animations,n=new Xs(this.chart,s);return s._cacheable&&(this._cachedAnimations=Object.freeze(n)),n}getContext(){return this.$context||(this.$context=(t=this.chart.getContext(),e=this,i=this._tooltipItems,Ji(t,{tooltip:e,tooltipItems:i,type:"tooltip"})));var t,e,i}getTitle(t,e){const{callbacks:i}=e,s=Sa(i,"beforeTitle",this,t),n=Sa(i,"title",this,t),o=Sa(i,"afterTitle",this,t);let a=[];return a=ma(a,fa(s)),a=ma(a,fa(n)),a=ma(a,fa(o)),a}getBeforeBody(t,e){return ka(Sa(e.callbacks,"beforeBody",this,t))}getBody(t,e){const{callbacks:i}=e,s=[];return ke(t,t=>{const e={before:[],lines:[],after:[]},n=$a(i,t);ma(e.before,fa(Sa(n,"beforeLabel",this,t))),ma(e.lines,Sa(n,"label",this,t)),ma(e.after,fa(Sa(n,"afterLabel",this,t))),s.push(e)}),s}getAfterBody(t,e){return ka(Sa(e.callbacks,"afterBody",this,t))}getFooter(t,e){const{callbacks:i}=e,s=Sa(i,"beforeFooter",this,t),n=Sa(i,"footer",this,t),o=Sa(i,"afterFooter",this,t);let a=[];return a=ma(a,fa(s)),a=ma(a,fa(n)),a=ma(a,fa(o)),a}_createItems(t){const e=this._active,i=this.chart.data,s=[],n=[],o=[];let a,r,l=[];for(a=0,r=e.length;a<r;++a)l.push(ba(this.chart,e[a]));return t.filter&&(l=l.filter((e,s,n)=>t.filter(e,s,n,i))),t.itemSort&&(l=l.sort((e,s)=>t.itemSort(e,s,i))),ke(l,e=>{const i=$a(t.callbacks,e);s.push(Sa(i,"labelColor",this,e)),n.push(Sa(i,"labelPointStyle",this,e)),o.push(Sa(i,"labelTextColor",this,e))}),this.labelColors=s,this.labelPointStyles=n,this.labelTextColors=o,this.dataPoints=l,l}update(t,e){const i=this.options.setContext(this.getContext()),s=this._active;let n,o=[];if(s.length){const t=ga[i.position].call(this,s,this._eventPosition);o=this._createItems(i),this.title=this.getTitle(o,i),this.beforeBody=this.getBeforeBody(o,i),this.body=this.getBody(o,i),this.afterBody=this.getAfterBody(o,i),this.footer=this.getFooter(o,i);const e=this._size=_a(this,i),a=Object.assign({},t,e),r=ya(this.chart,i,a),l=xa(i,a,r,this.chart);this.xAlign=r.xAlign,this.yAlign=r.yAlign,n={opacity:1,x:l.x,y:l.y,width:e.width,height:e.height,caretX:t.x,caretY:t.y}}else 0!==this.opacity&&(n={opacity:0});this._tooltipItems=o,this.$context=void 0,n&&this._resolveAnimations().update(this,n),t&&i.external&&i.external.call(this,{chart:this.chart,tooltip:this,replay:e})}drawCaret(t,e,i,s){const n=this.getCaretPosition(t,i,s);e.lineTo(n.x1,n.y1),e.lineTo(n.x2,n.y2),e.lineTo(n.x3,n.y3)}getCaretPosition(t,e,i){const{xAlign:s,yAlign:n}=this,{caretSize:o,cornerRadius:a}=i,{topLeft:r,topRight:l,bottomLeft:c,bottomRight:d}=Ki(a),{x:h,y:u}=t,{width:p,height:g}=e;let m,f,b,_,v,y;return"center"===n?(v=u+g/2,"left"===s?(m=h,f=m-o,_=v+o,y=v-o):(m=h+p,f=m+o,_=v-o,y=v+o),b=m):(f="left"===s?h+Math.max(r,c)+o:"right"===s?h+p-Math.max(l,d)-o:this.caretX,"top"===n?(_=u,v=_-o,m=f-o,b=f+o):(_=u+g,v=_+o,m=f+o,b=f-o),y=_),{x1:m,x2:f,x3:b,y1:_,y2:v,y3:y}}drawTitle(t,e,i){const s=this.title,n=s.length;let o,a,r;if(n){const l=Ds(i.rtl,this.x,this.width);for(t.x=wa(this,i.titleAlign,i),e.textAlign=l.textAlign(i.titleAlign),e.textBaseline="middle",o=Xi(i.titleFont),a=i.titleSpacing,e.fillStyle=i.titleColor,e.font=o.string,r=0;r<n;++r)e.fillText(s[r],l.x(t.x),t.y+o.lineHeight/2),t.y+=o.lineHeight+a,r+1===n&&(t.y+=i.titleMarginBottom-a)}}_drawColorBox(t,e,i,s,n){const o=this.labelColors[i],a=this.labelPointStyles[i],{boxHeight:r,boxWidth:l}=n,c=Xi(n.bodyFont),d=wa(this,"left",n),h=s.x(d),u=r<c.lineHeight?(c.lineHeight-r)/2:0,p=e.y+u;if(n.usePointStyle){const e={radius:Math.min(l,r)/2,pointStyle:a.pointStyle,rotation:a.rotation,borderWidth:1},i=s.leftForLtr(h,l)+l/2,c=p+r/2;t.strokeStyle=n.multiKeyBackground,t.fillStyle=n.multiKeyBackground,Ii(t,e,i,c),t.strokeStyle=o.borderColor,t.fillStyle=o.backgroundColor,Ii(t,e,i,c)}else{t.lineWidth=_e(o.borderWidth)?Math.max(...Object.values(o.borderWidth)):o.borderWidth||1,t.strokeStyle=o.borderColor,t.setLineDash(o.borderDash||[]),t.lineDashOffset=o.borderDashOffset||0;const e=s.leftForLtr(h,l),i=s.leftForLtr(s.xPlus(h,1),l-2),a=Ki(o.borderRadius);Object.values(a).some(t=>0!==t)?(t.beginPath(),t.fillStyle=n.multiKeyBackground,Wi(t,{x:e,y:p,w:l,h:r,radius:a}),t.fill(),t.stroke(),t.fillStyle=o.backgroundColor,t.beginPath(),Wi(t,{x:i,y:p+1,w:l-2,h:r-2,radius:a}),t.fill()):(t.fillStyle=n.multiKeyBackground,t.fillRect(e,p,l,r),t.strokeRect(e,p,l,r),t.fillStyle=o.backgroundColor,t.fillRect(i,p+1,l-2,r-2))}t.fillStyle=this.labelTextColors[i]}drawBody(t,e,i){const{body:s}=this,{bodySpacing:n,bodyAlign:o,displayColors:a,boxHeight:r,boxWidth:l,boxPadding:c}=i,d=Xi(i.bodyFont);let h=d.lineHeight,u=0;const p=Ds(i.rtl,this.x,this.width),g=function(i){e.fillText(i,p.x(t.x+u),t.y+h/2),t.y+=h+n},m=p.textAlign(o);let f,b,_,v,y,x,w;for(e.textAlign=o,e.textBaseline="middle",e.font=d.string,t.x=wa(this,m,i),e.fillStyle=i.bodyColor,ke(this.beforeBody,g),u=a&&"right"!==m?"center"===o?l/2+c:l+2+c:0,v=0,x=s.length;v<x;++v){for(f=s[v],b=this.labelTextColors[v],e.fillStyle=b,ke(f.before,g),_=f.lines,a&&_.length&&(this._drawColorBox(e,t,v,p,i),h=Math.max(d.lineHeight,r)),y=0,w=_.length;y<w;++y)g(_[y]),h=d.lineHeight;ke(f.after,g)}u=0,h=d.lineHeight,ke(this.afterBody,g),t.y-=n}drawFooter(t,e,i){const s=this.footer,n=s.length;let o,a;if(n){const r=Ds(i.rtl,this.x,this.width);for(t.x=wa(this,i.footerAlign,i),t.y+=i.footerMarginTop,e.textAlign=r.textAlign(i.footerAlign),e.textBaseline="middle",o=Xi(i.footerFont),e.fillStyle=i.footerColor,e.font=o.string,a=0;a<n;++a)e.fillText(s[a],r.x(t.x),t.y+o.lineHeight/2),t.y+=o.lineHeight+i.footerSpacing}}drawBackground(t,e,i,s){const{xAlign:n,yAlign:o}=this,{x:a,y:r}=t,{width:l,height:c}=i,{topLeft:d,topRight:h,bottomLeft:u,bottomRight:p}=Ki(s.cornerRadius);e.fillStyle=s.backgroundColor,e.strokeStyle=s.borderColor,e.lineWidth=s.borderWidth,e.beginPath(),e.moveTo(a+d,r),"top"===o&&this.drawCaret(t,e,i,s),e.lineTo(a+l-h,r),e.quadraticCurveTo(a+l,r,a+l,r+h),"center"===o&&"right"===n&&this.drawCaret(t,e,i,s),e.lineTo(a+l,r+c-p),e.quadraticCurveTo(a+l,r+c,a+l-p,r+c),"bottom"===o&&this.drawCaret(t,e,i,s),e.lineTo(a+u,r+c),e.quadraticCurveTo(a,r+c,a,r+c-u),"center"===o&&"left"===n&&this.drawCaret(t,e,i,s),e.lineTo(a,r+d),e.quadraticCurveTo(a,r,a+d,r),e.closePath(),e.fill(),s.borderWidth>0&&e.stroke()}_updateAnimationTarget(t){const e=this.chart,i=this.$animations,s=i&&i.x,n=i&&i.y;if(s||n){const i=ga[t.position].call(this,this._active,this._eventPosition);if(!i)return;const o=this._size=_a(this,t),a=Object.assign({},i,this._size),r=ya(e,t,a),l=xa(t,a,r,e);s._to===l.x&&n._to===l.y||(this.xAlign=r.xAlign,this.yAlign=r.yAlign,this.width=o.width,this.height=o.height,this.caretX=i.x,this.caretY=i.y,this._resolveAnimations().update(this,l))}}_willRender(){return!!this.opacity}draw(t){const e=this.options.setContext(this.getContext());let i=this.opacity;if(!i)return;this._updateAnimationTarget(e);const s={width:this.width,height:this.height},n={x:this.x,y:this.y};i=Math.abs(i)<.001?0:i;const o=Yi(e.padding),a=this.title.length||this.beforeBody.length||this.body.length||this.afterBody.length||this.footer.length;e.enabled&&a&&(t.save(),t.globalAlpha=i,this.drawBackground(n,t,s,e),function(t,e){let i,s;"ltr"!==e&&"rtl"!==e||(i=t.canvas.style,s=[i.getPropertyValue("direction"),i.getPropertyPriority("direction")],i.setProperty("direction",e,"important"),t.prevTextDirection=s)}(t,e.textDirection),n.y+=o.top,this.drawTitle(n,t,e),this.drawBody(n,t,e),this.drawFooter(n,t,e),function(t,e){void 0!==e&&(delete t.prevTextDirection,t.canvas.style.setProperty("direction",e[0],e[1]))}(t,e.textDirection),t.restore())}getActiveElements(){return this._active||[]}setActiveElements(t,e){const i=this._active,s=t.map(({datasetIndex:t,index:e})=>{const i=this.chart.getDatasetMeta(t);if(!i)throw new Error("Cannot find a dataset at index "+t);return{datasetIndex:t,element:i.data[e],index:e}}),n=!$e(i,s),o=this._positionChanged(s,e);(n||o)&&(this._active=s,this._eventPosition=e,this._ignoreReplayEvents=!0,this.update(!0))}handleEvent(t,e,i=!0){if(e&&this._ignoreReplayEvents)return!1;this._ignoreReplayEvents=!1;const s=this.options,n=this._active||[],o=this._getActiveElements(t,n,e,i),a=this._positionChanged(o,t),r=e||!$e(o,n)||a;return r&&(this._active=o,(s.enabled||s.external)&&(this._eventPosition={x:t.x,y:t.y},this.update(!0,e))),r}_getActiveElements(t,e,i,s){const n=this.options;if("mouseout"===t.type)return[];if(!s)return e.filter(t=>this.chart.data.datasets[t.datasetIndex]&&void 0!==this.chart.getDatasetMeta(t.datasetIndex).controller.getParsed(t.index));const o=this.chart.getElementsAtEventForMode(t,n.mode,n,i);return n.reverse&&o.reverse(),o}_positionChanged(t,e){const{caretX:i,caretY:s,options:n}=this,o=ga[n.position].call(this,t,e);return!1!==o&&(i!==o.x||s!==o.y)}}var Ea={id:"tooltip",_element:Ca,positioners:ga,afterInit(t,e,i){i&&(t.tooltip=new Ca({chart:t,options:i}))},beforeUpdate(t,e,i){t.tooltip&&t.tooltip.initialize(i)},reset(t,e,i){t.tooltip&&t.tooltip.initialize(i)},afterDraw(t){const e=t.tooltip;if(e&&e._willRender()){const i={tooltip:e};if(!1===t.notifyPlugins("beforeTooltipDraw",{...i,cancelable:!0}))return;e.draw(t.ctx),t.notifyPlugins("afterTooltipDraw",i)}},afterEvent(t,e){if(t.tooltip){const i=e.replay;t.tooltip.handleEvent(e.event,i,e.inChartArea)&&(e.changed=!0)}},defaults:{enabled:!0,external:null,position:"average",backgroundColor:"rgba(0,0,0,0.8)",titleColor:"#fff",titleFont:{weight:"bold"},titleSpacing:2,titleMarginBottom:6,titleAlign:"left",bodyColor:"#fff",bodySpacing:2,bodyFont:{},bodyAlign:"left",footerColor:"#fff",footerSpacing:2,footerMarginTop:6,footerFont:{weight:"bold"},footerAlign:"left",padding:6,caretPadding:2,caretSize:5,cornerRadius:6,boxHeight:(t,e)=>e.bodyFont.size,boxWidth:(t,e)=>e.bodyFont.size,multiKeyBackground:"#fff",displayColors:!0,boxPadding:0,borderColor:"rgba(0,0,0,0)",borderWidth:0,animation:{duration:400,easing:"easeOutQuart"},animations:{numbers:{type:"number",properties:["x","y","width","height","caretX","caretY"]},opacity:{easing:"linear",duration:200}},callbacks:Ma},defaultRoutes:{bodyFont:"font",footerFont:"font",titleFont:"font"},descriptors:{_scriptable:t=>"filter"!==t&&"itemSort"!==t&&"external"!==t,_indexable:!1,callbacks:{_scriptable:!1,_indexable:!1},animation:{_fallback:!1},animations:{_fallback:"animation"}},additionalOptionScopes:["interaction"]};function Ta(t,e,i,s){const n=t.indexOf(e);if(-1===n)return((t,e,i,s)=>("string"==typeof e?(i=t.push(e)-1,s.unshift({index:i,label:e})):isNaN(e)&&(i=null),i))(t,e,i,s);return n!==t.lastIndexOf(e)?i:n}function Aa(t){const e=this.getLabels();return t>=0&&t<e.length?e[t]:t}class Pa extends oo{static id="category";static defaults={ticks:{callback:Aa}};constructor(t){super(t),this._startValue=void 0,this._valueRange=0,this._addedLabels=[]}init(t){const e=this._addedLabels;if(e.length){const t=this.getLabels();for(const{index:i,label:s}of e)t[i]===s&&t.splice(i,1);this._addedLabels=[]}super.init(t)}parse(t,e){if(fe(t))return null;const i=this.getLabels();return((t,e)=>null===t?null:ii(Math.round(t),0,e))(e=isFinite(e)&&i[e]===t?e:Ta(i,t,xe(e,t),this._addedLabels),i.length-1)}determineDataLimits(){const{minDefined:t,maxDefined:e}=this.getUserBounds();let{min:i,max:s}=this.getMinMax(!0);"ticks"===this.options.bounds&&(t||(i=0),e||(s=this.getLabels().length-1)),this.min=i,this.max=s}buildTicks(){const t=this.min,e=this.max,i=this.options.offset,s=[];let n=this.getLabels();n=0===t&&e===n.length-1?n:n.slice(t,e+1),this._valueRange=Math.max(n.length-(i?0:1),1),this._startValue=this.min-(i?.5:0);for(let i=t;i<=e;i++)s.push({value:i});return s}getLabelForValue(t){return Aa.call(this,t)}configure(){super.configure(),this.isHorizontal()||(this._reversePixels=!this._reversePixels)}getPixelForValue(t){return"number"!=typeof t&&(t=this.parse(t)),null===t?NaN:this.getPixelForDecimal((t-this._startValue)/this._valueRange)}getPixelForTick(t){const e=this.ticks;return t<0||t>e.length-1?null:this.getPixelForValue(e[t].value)}getValueForPixel(t){return Math.round(this._startValue+this.getDecimalForPixel(t)*this._valueRange)}getBasePixel(){return this.bottom}}function za(t,e){const i=[],{bounds:s,step:n,min:o,max:a,precision:r,count:l,maxTicks:c,maxDigits:d,includeBounds:h}=t,u=n||1,p=c-1,{min:g,max:m}=e,f=!fe(o),b=!fe(a),_=!fe(l),v=(m-g)/(d+1);let y,x,w,k,$=Ke((m-g)/p/u)*u;if($<1e-14&&!f&&!b)return[{value:g},{value:m}];k=Math.ceil(m/$)-Math.floor(g/$),k>p&&($=Ke(k*$/p/u)*u),fe(r)||(y=Math.pow(10,r),$=Math.ceil($*y)/y),"ticks"===s?(x=Math.floor(g/$)*$,w=Math.ceil(m/$)*$):(x=g,w=m),f&&b&&n&&function(t,e){const i=Math.round(t);return i-e<=t&&i+e>=t}((a-o)/n,$/1e3)?(k=Math.round(Math.min((a-o)/$,c)),$=(a-o)/k,x=o,w=a):_?(x=f?o:x,w=b?a:w,k=l-1,$=(w-x)/k):(k=(w-x)/$,k=Ue(k,Math.round(k),$/1e3)?Math.round(k):Math.ceil(k));const M=Math.max(Ze($),Ze(x));y=Math.pow(10,fe(r)?M:r),x=Math.round(x*y)/y,w=Math.round(w*y)/y;let S=0;for(f&&(h&&x!==o?(i.push({value:o}),x<o&&S++,Ue(Math.round((x+S*$)*y)/y,o,Ia(o,v,t))&&S++):x<o&&S++);S<k;++S){const t=Math.round((x+S*$)*y)/y;if(b&&t>a)break;i.push({value:t})}return b&&h&&w!==a?i.length&&Ue(i[i.length-1].value,a,Ia(a,v,t))?i[i.length-1].value=a:i.push({value:a}):b&&w!==a||i.push({value:w}),i}function Ia(t,e,{horizontal:i,minRotation:s}){const n=Xe(s),o=(i?Math.sin(n):Math.cos(n))||.001,a=.75*e*(""+t).length;return Math.min(e/o,a)}class Oa extends oo{constructor(t){super(t),this.start=void 0,this.end=void 0,this._startValue=void 0,this._endValue=void 0,this._valueRange=0}parse(t,e){return fe(t)||("number"==typeof t||t instanceof Number)&&!isFinite(+t)?null:+t}handleTickRangeOptions(){const{beginAtZero:t}=this.options,{minDefined:e,maxDefined:i}=this.getUserBounds();let{min:s,max:n}=this;const o=t=>s=e?s:t,a=t=>n=i?n:t;if(t){const t=Ge(s),e=Ge(n);t<0&&e<0?a(0):t>0&&e>0&&o(0)}if(s===n){let e=0===n?1:Math.abs(.05*n);a(n+e),t||o(s-e)}this.min=s,this.max=n}getTickLimit(){const t=this.options.ticks;let e,{maxTicksLimit:i,stepSize:s}=t;return s?(e=Math.ceil(this.max/s)-Math.floor(this.min/s)+1,e>1e3&&(console.warn(`scales.${this.id}.ticks.stepSize: ${s} would result generating up to ${e} ticks. Limiting to 1000.`),e=1e3)):(e=this.computeTickLimit(),i=i||11),i&&(e=Math.min(i,e)),e}computeTickLimit(){return Number.POSITIVE_INFINITY}buildTicks(){const t=this.options,e=t.ticks;let i=this.getTickLimit();i=Math.max(2,i);const s=za({maxTicks:i,bounds:t.bounds,min:t.min,max:t.max,precision:e.precision,step:e.stepSize,count:e.count,maxDigits:this._maxDigits(),horizontal:this.isHorizontal(),minRotation:e.minRotation||0,includeBounds:!1!==e.includeBounds},this._range||this);return"ticks"===t.bounds&&function(t,e,i){let s,n,o;for(s=0,n=t.length;s<n;s++)o=t[s][i],isNaN(o)||(e.min=Math.min(e.min,o),e.max=Math.max(e.max,o))}(s,this,"value"),t.reverse?(s.reverse(),this.start=this.max,this.end=this.min):(this.start=this.min,this.end=this.max),s}configure(){const t=this.ticks;let e=this.min,i=this.max;if(super.configure(),this.options.offset&&t.length){const s=(i-e)/Math.max(t.length-1,1)/2;e-=s,i+=s}this._startValue=e,this._endValue=i,this._valueRange=i-e}getLabelForValue(t){return wi(t,this.chart.options.locale,this.options.ticks.format)}}class Da extends Oa{static id="linear";static defaults={ticks:{callback:ki.formatters.numeric}};determineDataLimits(){const{min:t,max:e}=this.getMinMax(!0);this.min=ve(t)?t:0,this.max=ve(e)?e:1,this.handleTickRangeOptions()}computeTickLimit(){const t=this.isHorizontal(),e=t?this.width:this.height,i=Xe(this.options.ticks.minRotation),s=(t?Math.sin(i):Math.cos(i))||.001,n=this._resolveTickFontOptions(0);return Math.ceil(e/Math.min(40,n.lineHeight/s))}getPixelForValue(t){return null===t?NaN:this.getPixelForDecimal((t-this._startValue)/this._valueRange)}getValueForPixel(t){return this._startValue+this.getDecimalForPixel(t)*this._valueRange}}function Fa(t,e){return e/100*216.7*function(t){return 6.112*Math.exp(17.62*t/(243.12+t))}(t)/(273.15+t)}const Ra="#2f6f5e",La="#465660",Na=[[0,Ra],[.17,"#80591f"],[1,"#7d2f20"]],Ba=[[0,Ra],[.17,"#285f80"],[1,"#1d3f80"]],Ha={good:"#8fe3b0",warn:"#ffd56b",bad:"#ff8a7a",neutral:"rgba(255, 255, 255, 0.6)"};function Wa(t,e,i){const s=parseInt(t.slice(1),16),n=parseInt(e.slice(1),16),o=t=>{const e=s>>t&255,o=n>>t&255;return Math.round(e+(o-e)*i)};return`rgb(${o(16)}, ${o(8)}, ${o(0)})`}function Va(t,e){for(let i=1;i<t.length;i++){const[s,n]=t[i-1],[o,a]=t[i];if(e<=o)return Wa(n,a,(e-s)/(o-s))}return t[t.length-1][1]}function qa(t){return t>=65?"good":t>=35?"warn":"bad"}const ja={ok:void 0,dry:"#7a6a36",humid:"#5a5292",ventilate:"#6a4fb0",urgent:"#a02c8c"},Ga="#d4571a",Ua="#2283b8";function Ka(t){const e=String(null!=t?t:"").toLowerCase();return"heating"===e||"preheating"===e?"heating":"cooling"===e?"cooling":void 0}Ro.register(dn,Uo,Yo,Da,Pa,pa,Ea);console.info("%c SIMPLE-CLIMATE-CARD %c 0.2.0 ","color: white; background: #ff9800; font-weight: 700;","color: #ff9800; background: white; font-weight: 700;");const Ya=["on","true","heat","heating","active","running"],Xa={id:"slickActivityBands",beforeDatasetsDraw(t){var e;const i=t.$activityBands,s=t.chartArea,n=null===(e=t.getDatasetMeta(0))||void 0===e?void 0:e.data;if(!(null==i?void 0:i.length)||!s||!n||n.length<2)return;const o=t.$activityStyle||{fill:"rgba(255, 87, 34, 0.5)",edge:"rgba(255, 255, 255, 0.55)"},a=n.length-1,r=t=>n[0].x+t/a*(n[a].x-n[0].x),l=t.ctx,c=()=>{l.moveTo(n[0].x,n[0].y);for(let t=1;t<n.length;t++){const e=n[t-1],i=n[t];void 0!==e.cp2x&&void 0!==i.cp1x?l.bezierCurveTo(e.cp2x,e.cp2y,i.cp1x,i.cp1y,i.x,i.y):l.lineTo(i.x,i.y)}};l.save();for(const t of i){const e=r(t.start),i=Math.max(r(t.end),e+1);l.save(),l.beginPath(),l.rect(e,s.top,i-e,s.bottom-s.top),l.clip(),l.beginPath(),c(),l.lineTo(n[a].x,s.bottom),l.lineTo(n[0].x,s.bottom),l.closePath(),l.fillStyle=o.fill,l.fill(),l.restore(),l.beginPath(),l.setLineDash([2,2]),l.lineWidth=1,l.strokeStyle=o.edge;for(const t of[e,i])t<=s.left+.5||t>=s.right-.5||(l.moveTo(Math.round(t)+.5,s.top),l.lineTo(Math.round(t)+.5,s.bottom));l.stroke(),l.setLineDash([])}l.restore()}};class Za extends lt{constructor(){super(...arguments),this._graphHistory={},this._graphFetchInFlight=new Set,this._graphCacheMs=3e5,this._charts=new Map,this._chartGraphs=new Map,this._entityIds=new Set,this._ventOpen=!1}static get properties(){return{hass:{attribute:!1},config:{state:!0},_ventOpen:{state:!0}}}static getConfigElement(){return document.createElement("slick-simple-climate-card-editor")}static getStubConfig(){return{type:"custom:slick-simple-climate-card",entity:"",name:"Climate"}}getCardSize(){return 2}getLayoutOptions(){return{grid_rows:2,grid_columns:2,grid_min_rows:1,grid_min_columns:1}}setConfig(t){if(!t)throw new Error("Invalid configuration");if(this.config={name:"Climate",...t},vt(this,this.config),this._entityIds=ht(this.config),this.config.name&&"string"!=typeof this.config.name)throw new Error("name must be a string");if(this.config.hot_water_entity&&"string"!=typeof this.config.hot_water_entity)throw new Error("hot_water_entity must be a string");if(this.config.hot_water_active_entity&&"string"!=typeof this.config.hot_water_active_entity)throw new Error("hot_water_active_entity must be a string");if(this.config.sensors&&"object"!=typeof this.config.sensors)throw new Error("sensors must be an object")}disconnectedCallback(){for(const t of this._charts.values())t.destroy();this._charts.clear(),this._chartGraphs.clear(),super.disconnectedCallback()}shouldUpdate(t){return ut(t,this.hass,this._entityIds)}updated(){this._syncCharts()}_getChartPalette(t){return"tank-graph"===t?{line:"rgba(255, 255, 255, 0.82)",fill:"rgba(255, 255, 255, 0.10)"}:{line:"rgba(255, 255, 255, 0.95)",fill:"rgba(255, 255, 255, 0.12)"}}_syncCharts(){const t=this.renderRoot.querySelectorAll("canvas.graph-canvas[data-key]"),e=new Set;t.forEach(t=>{var i;const s=t.dataset.key,n=t.dataset.colorClass||"heating-graph";if(!s)return;e.add(s);const o=this._graphHistory[s];if(!(null===(i=null==o?void 0:o.points)||void 0===i?void 0:i.length))return;const a=this._getChartPalette(n),r=o.points.map((t,e)=>e),l=o.points.length,c=this._charts.get(s);if(c&&c.canvas===t){if(this._chartGraphs.get(s)===o)return;this._chartGraphs.set(s,o),c.data.labels=r,c.$activityBands=o.bands;const t=c.data.datasets[0];return t.data=o.points,t.borderColor=a.line,t.backgroundColor=a.fill,t.tension=.58,t.cubicInterpolationMode="monotone",void c.update("none")}c&&c.destroy();const d=t.getContext("2d");if(!d)return;const h=new Ro(d,{type:"line",data:{labels:r,datasets:[{data:o.points,borderColor:a.line,backgroundColor:a.fill,fill:!0,tension:.58,cubicInterpolationMode:"monotone",borderWidth:1.7,pointRadius:t=>t.dataIndex===l-1?1.8:0,pointHoverRadius:0,pointBackgroundColor:a.line,pointBorderColor:"rgba(0, 0, 0, 0.35)",pointBorderWidth:.6}]},options:{animation:!1,responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1},tooltip:{enabled:!1}},scales:{x:{display:!1,grid:{display:!1},border:{display:!1}},y:{display:!1,grid:{display:!1},border:{display:!1}}},elements:{line:{capBezierPoints:!0}},layout:{padding:{top:2,right:0,bottom:1,left:0}}},plugins:[Xa]});h.$activityBands=o.bands,h.$activityStyle={fill:"rgba(255, 190, 92, 0.5)",edge:"rgba(255, 222, 170, 0.6)"},h.update("none"),this._charts.set(s,h),this._chartGraphs.set(s,o)});for(const[t,i]of this._charts.entries())e.has(t)||(i.destroy(),this._charts.delete(t),this._chartGraphs.delete(t))}_formatTemperature(t){const e="number"==typeof t?t:parseFloat(String(t));return Number.isFinite(e)?`${e}°`:"--"}_resolveMinMaxSources(t){var e,i,s,n,o;const a="temperature"===t?this.config.temperature_sensors:this.config.humidity_sensors;if(Array.isArray(a))return a.filter(t=>"string"==typeof t&&t.includes("."));const r="temperature"===t?this.config.indoor_temperature_entity||(null===(e=this.config.sensors)||void 0===e?void 0:e.temp):this.config.indoor_humidity_entity||this.config.humidity_entity;if(!r)return[];const l=null===(o=null===(n=null===(s=null===(i=this.hass)||void 0===i?void 0:i.states)||void 0===s?void 0:s[r])||void 0===n?void 0:n.attributes)||void 0===o?void 0:o.entity_id;return Array.isArray(l)?l.filter(t=>"string"==typeof t&&t.includes(".")):"string"==typeof l&&l.includes(".")?[l]:[]}_resolveAreaId(t){var e,i,s,n,o;const a=null===(i=null===(e=this.hass)||void 0===e?void 0:e.entities)||void 0===i?void 0:i[t];return(null==a?void 0:a.area_id)?a.area_id:(null==a?void 0:a.device_id)&&(null===(o=null===(n=null===(s=this.hass)||void 0===s?void 0:s.devices)||void 0===n?void 0:n[a.device_id])||void 0===o?void 0:o.area_id)||void 0}_resolveAreaName(t){var e,i,s;const n=this._resolveAreaId(t),o=n?null===(s=null===(i=null===(e=this.hass)||void 0===e?void 0:e.areas)||void 0===i?void 0:i[n])||void 0===s?void 0:s.name:void 0;return"string"==typeof o&&o.length?o:void 0}_isGerman(){var t;return String((null===(t=this.hass)||void 0===t?void 0:t.language)||"").toLowerCase().startsWith("de")}_numericState(t){var e,i,s,n;const o=t?parseFloat(null!==(n=null===(s=null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[t])||void 0===s?void 0:s.state)&&void 0!==n?n:""):NaN;return Number.isFinite(o)?o:void 0}_number(t,e){const i="number"==typeof t?t:parseFloat(String(null!=t?t:""));return Number.isFinite(i)?i:e}_renderStatus(t,e,i,s,n="",o){return V`
      <div class="status ${o?"clickable":""}" title="${n}" @click=${null!=o?o:()=>{}}>
        <div class="status-main"><span class="dot" style="background: ${null!=e?e:Ha[null!=t?t:"neutral"]};"></span><span class="status-text">${i}</span></div>
        <div class="status-sub">${s}</div>
      </div>
    `}_pairedTemperature(t){var e,i,s,n;const o=null===(s=null===(i=null===(e=this.hass)||void 0===e?void 0:e.entities)||void 0===i?void 0:i[t])||void 0===s?void 0:s.device_id;if(!o)return;const a=t=>{var e,i;return(null===(i=null===(e=this.hass.entities)||void 0===e?void 0:e[t])||void 0===i?void 0:i.device_id)===o},r=null!==(n=this._resolveMinMaxSources("temperature").find(a))&&void 0!==n?n:Object.keys(this.hass.entities).find(t=>{var e,i;return t.startsWith("sensor.")&&a(t)&&"temperature"===(null===(i=null===(e=this.hass.states[t])||void 0===e?void 0:e.attributes)||void 0===i?void 0:i.device_class)});return r&&this._entityIds.add(r),r}_referenceTemperature(){var t,e,i,s,n,o;return null!==(e=this._numericState(null===(t=this.config.sensors)||void 0===t?void 0:t.temp))&&void 0!==e?e:this._number(null===(o=null===(n=null===(s=null===(i=this.hass)||void 0===i?void 0:i.states)||void 0===s?void 0:s[this.config.entity])||void 0===n?void 0:n.attributes)||void 0===o?void 0:o.current_temperature,NaN)}_roomHumidity(t){this._entityIds.add(t);const e=this._numericState(t);if(void 0===e||!0!==this.config.humidity_temperature_correction)return e;const i=this._referenceTemperature();if(void 0===i||!Number.isFinite(i))return e;const s=this._pairedTemperature(t);if(!s)return e;const n=this._numericState(s);return void 0===n?void 0:function(t,e,i){const s=Fa(e,t)/Fa(i,100)*100;return Math.min(100,Math.max(0,s))}(e,n,i)}_roomAverage(t){const e="temperature"===t?this.config.temperature_sensors:this.config.humidity_sensors,i="temperature"===t?this.config.indoor_temperature_entity:this.config.indoor_humidity_entity;if(!("humidity"===t&&!0===this.config.humidity_temperature_correction)&&!Array.isArray(e)&&i){const t=this._numericState(i);if(void 0!==t)return t}const s=this._resolveMinMaxSources(t).map(e=>"humidity"===t?this._roomHumidity(e):this._numericState(e)).filter(t=>void 0!==t);return s.length?s.reduce((t,e)=>t+e,0)/s.length:void 0}_renderScale(t,e,i,s,n,o,a,r){const l=t=>Math.min(100,Math.max(0,(t-i)/(s-i)*100)),c=l(n),d=null!=e?e:t;return V`
      <div class="scale-row" @click=${t=>{r&&this._openEntityMoreInfo(r,t)}}>
        <div class="scale">
          <div class="scale-band" style="left: ${c}%; width: ${Math.max(1.5,l(o)-c)}%;"></div>
          ${void 0!==e&&void 0!==t?V`<div class="scale-tick" style="left: ${l(t)}%;"></div>`:V``}
          ${void 0!==d?V`<div class="scale-marker" style="left: ${l(d)}%;"></div>`:V``}
        </div>
        ${void 0!==e?V`<div class="scale-average">Ø ${a(e)}</div>`:V``}
      </div>
    `}_renderTemperatureStatus(t,e){const i=this._isGerman(),s=t.delta.toFixed(1),n={ok:i?"Im Ziel":"On target",cold:i?`${s}° zu kalt`:`${s}° too cold`,warm:i?`${s}° zu warm`:`${s}° too warm`,off:i?"Heizung aus":"Off",unknown:i?"Kein Messwert":"No reading"}[t.kind],o={heating:["Heizt","Heating"],preheating:["Heizt vor","Preheating"],cooling:["Kühlt","Cooling"],drying:["Entfeuchtet","Drying"],fan:["Lüfter läuft","Fan running"],defrosting:["Enteist","Defrosting"],idle:["Bereit","Idle"]}[String(e.attributes.hvac_action||"").toLowerCase()],a="off"!==t.kind&&o?o[i?0:1]:"",r="cold"===t.kind?"#ffb765":"warm"===t.kind?"#8cc8ff":"ok"===t.kind?Ha.good:void 0;return this._renderStatus(void 0,r,n,a)}_evaluateVentilation(t){const e=Array.isArray(this.config.ventilation_entities)?this.config.ventilation_entities:[],i=this._resolveMinMaxSources("humidity"),s=this._number(this.config.humidity_high,65),n=!0===this.config.humidity_temperature_correction,o=e.filter(t=>{var e;return"on"===(null===(e=this.hass.states[t])||void 0===e?void 0:e.state)}).map(t=>{var e,s,n,o;const a=this._resolveAreaId(t),r=String((null===(s=null===(e=this.hass.states[t])||void 0===e?void 0:e.attributes)||void 0===s?void 0:s.friendly_name)||t).replace(/^Lüften\s+/i,""),l=a?i.filter(t=>this._resolveAreaId(t)===a):[],c=l.filter(t=>{var e,i;return String((null===(i=null===(e=this.hass.states[t])||void 0===e?void 0:e.attributes)||void 0===i?void 0:i.friendly_name)||"").toLowerCase().includes(r.toLowerCase())}),d=(c.length?c:l).map(t=>this._roomHumidity(t)).filter(t=>void 0!==t),h=a?null===(o=null===(n=this.hass.areas)||void 0===n?void 0:n[a])||void 0===o?void 0:o.name:void 0;return{name:r,area:null!=a?a:t,areaName:h,humidity:d.length?Math.max(...d):void 0}}).filter(t=>!n||void 0===t.humidity||t.humidity>s).filter((t,e,i)=>i.findIndex(e=>e.area===t.area)===e).map(t=>({...t,name:t.areaName||t.name})),a=function(t){const{humidity:e,flagged:i,low:s,high:n,critical:o}=t;return i.length?i.some(t=>void 0!==t&&t>=o)?{state:"urgent",level:"bad"}:{state:"ventilate",level:"warn"}:e>n?{state:"humid",level:"warn"}:e<s?{state:"dry",level:"warn"}:{state:"ok",level:"good"}}({humidity:t,flagged:o.map(t=>t.humidity),low:this._number(this.config.humidity_low,40),high:s,critical:this._number(this.config.humidity_critical,80)});return{...a,rooms:o.map(t=>t.name)}}_renderVentilationStatus(t){const e=this._isGerman(),{state:i,level:s,rooms:n}=t,o={urgent:e?"Dringend lüften":"Ventilate now",ventilate:e?"Lüften":"Ventilate",humid:e?"Feucht":"Humid",dry:e?"Trocken":"Dry",ok:e?"Gut":"Good"}[i],a=1===n.length?n[0]:n.length?`${n.length} ${e?"Räume":"rooms"}`:"";return this._renderStatus(s,void 0,o,a,n.join(", "),t=>{t.stopPropagation(),this._ventOpen=!this._ventOpen})}_ventilationRows(t){var e,i,s,n,o;const a={"🔴":{prio:0,color:Ha.bad},"🔵":{prio:1,color:"#8cc8ff"},"🟠":{prio:2,color:"#ffb765"},"🟡":{prio:3,color:Ha.warn},"⚪":{prio:4,color:Ha.neutral}},r=Array.isArray(this.config.ventilation_advice_entities)&&this.config.ventilation_advice_entities.length?this.config.ventilation_advice_entities:this._discoverVentilationAdvice(),l=[],c=[];if(!r.length){for(const e of t.rooms)l.push({prio:0,color:Ha.bad,name:e,head:this._isGerman()?"Lüften":"Ventilate",detail:""});return{active:l,fine:c}}for(const t of r){const r=this.hass.states[t],d=String(null!==(e=null==r?void 0:r.state)&&void 0!==e?e:"").trim();if(!r||!d||"unknown"===d||"unavailable"===d)continue;const h=this._resolveAreaId(t),u=h&&(null===(s=null===(i=this.hass.areas)||void 0===i?void 0:i[h])||void 0===s?void 0:s.name)||String((null===(n=r.attributes)||void 0===n?void 0:n.friendly_name)||t).replace(/^Lüftungsempfehlung\s+/i,""),p=Array.from(d)[0],g=d.slice(p.length).trim();if("🟢"===p){c.push(u);continue}const m=null!==(o=a[p])&&void 0!==o?o:{prio:5,color:Ha.neutral},f=a[p]?g:d,b=f.indexOf(" – ");l.push({...m,name:u,head:b>=0?f.slice(0,b):f,detail:b>=0?f.slice(b+3):""})}l.sort((t,e)=>t.prio-e.prio);const d=l.filter((t,e)=>l.findIndex(e=>e.name===t.name)===e),h=[...new Set(c)].filter(t=>!d.some(e=>e.name===t));return{active:d,fine:h}}_discoverVentilationAdvice(){const t=/^(🔴|🔵|🟠|🟡|⚪|🟢) /u,e=Object.keys(this.hass.states).filter(e=>{var i,s;return e.startsWith("input_text.")&&t.test(String(null!==(s=null===(i=this.hass.states[e])||void 0===i?void 0:i.state)&&void 0!==s?s:""))}).sort();for(const t of e)this._entityIds.add(t);return e}_renderVentilationPanel(t){if(!this._ventOpen||!t)return V``;const e=this._isGerman(),{active:i,fine:s}=this._ventilationRows(t);return V`
      <div class="vent-panel" @click=${t=>{t.stopPropagation(),this._ventOpen=!1}}>
        <div class="vent-head">
          <span>${e?"Lüften":"Ventilation"}</span>
          <ha-icon icon="mdi:close"></ha-icon>
        </div>
        <div class="vent-list">
          ${i.length?i.map(t=>V`
                <div class="vent-row">
                  <span class="dot" style="background: ${t.color};"></span>
                  <div class="vent-body">
                    <div class="vent-title"><b>${t.name}</b> · ${t.head}</div>
                    ${t.detail?V`<div class="vent-detail">${t.detail}</div>`:""}
                  </div>
                </div>
              `):V`<div class="vent-row"><span class="dot" style="background: ${Ha.good};"></span>
                <div class="vent-body"><div class="vent-title">${e?"Kein Raum muss gelüftet werden":"No room needs ventilation"}</div></div></div>`}
          ${s.length?V`<div class="vent-fine">${e?"Kein Bedarf":"Fine"}: ${s.join(", ")}</div>`:""}
        </div>
      </div>
    `}_renderSurface(t,e,i,s=!1){if(this.config.lite){const t=function(t,e){const i=String(null!=t?t:"").toLowerCase();if(["off","unavailable","unknown",""].includes(i))return La;if("off"===String(null!=e?e:"").toLowerCase())return La;const s=Ka(e);return"heating"===s?"#8a4a22":"cooling"===s?"#1f5f8c":Ra}(e.state,e.attributes.hvac_action);return V`<div class="bg-layer" style="background-color: ${t};"></div>`}const n="off"===e.state?void 0:Ka(e.attributes.hvac_action),o=this._numericState(this.config.air_quality_entity),a=void 0===o?void 0:"warn"===(r=qa(o))?"#7d7a1c":"bad"===r?"#8f7400":void 0;var r;const l=(t,e)=>V`
      <div class="glow ${t} ${e?"on":""}" style="background-color: ${null!=e?e:"transparent"};"></div>
    `;return V`
      <div class="bg-layer" style="background-color: ${function(t){return"cold"===t.kind?Va(Na,t.intensity):"warm"===t.kind?Va(Ba,t.intensity):"ok"===t.kind?Ra:La}(t)};">
        ${l("glow-air",i)}
        ${l("glow-quality",a)}
        ${l("glow-heating","heating"===n?Ga:void 0)}
        ${l("glow-cooling","cooling"===n?Ua:void 0)}
        ${l("glow-tank",s?Ga:void 0)}
      </div>
    `}_renderAirQuality(){const t=this.config.air_quality_entity;if(!t)return V``;const e=this._isGerman(),i=this._numericState(t),s=void 0===i?"neutral":qa(i),n={good:e?"Gut":"Good",warn:e?"Mäßig":"Moderate",bad:e?"Schlecht":"Poor",neutral:e?"Kein Wert":"No value"}[s];return V`
      <div class="air-quality" @click=${e=>this._openEntityMoreInfo(t,e)}>
        <span class="dot" style="background: ${Ha[s]};"></span>
        <span class="status-text">LQI ${void 0===i?"":V`<b>${Math.round(i)}</b> · `}${n}</span>
      </div>
    `}_collectExtremes(t,e){let i,s;for(const n of t){this._entityIds.add(n);const t=e(n);if(void 0===t)continue;const o={value:t,entityId:n,area:this._resolveAreaName(n)};(!i||t<i.value)&&(i=o),(!s||t>s.value)&&(s=o)}return{min:i,max:s}}_renderMinMax(t){if(!1===this.config.show_min_max)return V``;const e=this._resolveMinMaxSources(t);if(!e.length)return V``;const{min:i,max:s}=this._collectExtremes(e,e=>"humidity"===t?this._roomHumidity(e):this._numericState(e));if(!i||!s)return V``;const n=!1!==this.config.show_min_max_area,o=e=>"temperature"===t?`${e.toFixed(1)}°`:`${Math.round(e)}%`,a=(t,e,i)=>{const s=n&&i.area?i.area:e;return V`
        <div
          class="range-group"
          title="${i.area?`${i.area}: `:""}${o(i.value)}"
          @click=${t=>this._openEntityMoreInfo(i.entityId,t)}
        >
          <div class="range-label">
            <span class="range-arrow">${t}</span><span class="range-area">${s}</span>
          </div>
          <div class="range-val">${o(i.value)}</div>
        </div>
      `};return V`
      <div class="range-row">
        ${a("↓","Min",i)}
        ${a("↑","Max",s)}
      </div>
    `}_getClimateModeIcon(t){var e;const i=String((null==t?void 0:t.state)||(null===(e=null==t?void 0:t.attributes)||void 0===e?void 0:e.hvac_action)||"").toLowerCase();return"heat"===i||"heating"===i?"mdi:fire":"cool"===i||"cooling"===i?"mdi:snowflake":"heat_cool"===i||"auto"===i?"mdi:autorenew":"off"===i?"mdi:power-off":"mdi:thermostat"}_getHotWaterModeIcon(t){var e,i;const s=(null===(e=null==t?void 0:t.attributes)||void 0===e?void 0:e.operation_mode)||(null===(i=null==t?void 0:t.attributes)||void 0===i?void 0:i.preset_mode)||(null==t?void 0:t.state)||"",n=String(s).toLowerCase();return n.includes("eco")?"mdi:leaf":n.includes("high")||n.includes("boost")||n.includes("performance")||n.includes("power")||n.includes("hoch")?"mdi:fire":"off"===n?"mdi:power-off":"mdi:water-thermometer"}_isHotWaterActive(t){var e,i,s;if(!t)return!1;if(this.config.hot_water_active_entity&&this.hass){const t=this.hass.states[this.config.hot_water_active_entity];if(t){const i=null===(e=t.state)||void 0===e?void 0:e.toLowerCase();return"on"===i||"true"===i||"heat"===i||"heating"===i||"active"===i||"running"===i}}const n=String((null===(i=null==t?void 0:t.attributes)||void 0===i?void 0:i.operation_mode)||(null===(s=null==t?void 0:t.attributes)||void 0===s?void 0:s.preset_mode)||"").toLowerCase();return n.includes("high")||n.includes("boost")||n.includes("performance")||n.includes("power")||n.includes("hoch")}_getClimateActivityIndicator(t){var e;const i=String((null===(e=null==t?void 0:t.attributes)||void 0===e?void 0:e.hvac_action)||(null==t?void 0:t.state)||"").toLowerCase();return"heating"===i||"heat"===i?{icon:"mdi:fire",tone:"heating"}:"cooling"===i||"cool"===i?{icon:"mdi:snowflake",tone:"cooling"}:void 0}_renderModeIcon(t,e){const i=(null==e?void 0:e.icon)||t,s=e?`bubble-icon active-mode-icon ${e.tone}`:"bubble-icon";return V`
      <div class="target-icon-wrap">
        <ha-icon icon="${i}" class="${s}"></ha-icon>
      </div>
    `}_getGraphCacheKey(t,e){const i=t.attributeKey?`${t.entityId}::${t.attributeKey}`:t.entityId;return e?`${i}|${e.entityId}${e.attributeKey?`::${e.attributeKey}`:""}`:i}_resolveHeatingGraphSource(t){var e;return this.config.heating_graph_entity?{entityId:this.config.heating_graph_entity}:(null===(e=this.config.sensors)||void 0===e?void 0:e.temp)?{entityId:this.config.sensors.temp}:{entityId:t,attributeKey:"current_temperature"}}_resolveHotWaterGraphSource(t){return this.config.hot_water_graph_entity?{entityId:this.config.hot_water_graph_entity}:t?{entityId:t,attributeKey:"current_temperature"}:void 0}_resolveHeatingActivitySource(t){if(!1!==this.config.show_activity_bands)return this.config.heating_active_entity?{entityId:this.config.heating_active_entity,activeValues:Ya}:{entityId:t,attributeKey:"hvac_action",activeValues:["heating"]}}_resolveHotWaterActivitySource(){if(!1!==this.config.show_activity_bands&&this.config.hot_water_active_entity)return{entityId:this.config.hot_water_active_entity,activeValues:Ya}}_isGraphFresh(t){const e=this._graphHistory[t];return!!e&&Date.now()-e.fetchedAt<this._graphCacheMs}_entryTime(t){return new Date(t.last_updated||t.last_changed).getTime()}async _ensureGraphHistory(t,e){var i,s;const n=this._getGraphCacheKey(t,e);if(this._isGraphFresh(n)||this._graphFetchInFlight.has(n))return;this._graphFetchInFlight.add(n);const o=new Date,a=new Date(o.getTime()-864e5),r=[t.entityId];e&&e.entityId!==t.entityId&&r.push(e.entityId);try{const l=await this.hass.callApi("GET",`history/period/${a.toISOString()}?filter_entity_id=${encodeURIComponent(r.join(","))}&end_time=${o.toISOString()}`),c=t=>(l||[]).find(e=>{var i;return(null===(i=null==e?void 0:e[0])||void 0===i?void 0:i.entity_id)===t})||[],d=c(t.entityId).map(e=>{var i;return{time:this._entryTime(e),value:parseFloat(String(t.attributeKey?null===(i=e.attributes)||void 0===i?void 0:i[t.attributeKey]:e.state))}}).filter(t=>Number.isFinite(t.value)&&Number.isFinite(t.time)),h=Math.max(72,Math.min(180,Math.round((this.getBoundingClientRect().width||300)/2.5))),u=this._resamplePoints(d,a.getTime(),o.getTime(),h),p=e&&u.length>1?this._computeActivityBands(c(e.entityId),e,a.getTime(),o.getTime(),u.length):[],g=(null===(s=null===(i=this.hass.states[t.entityId])||void 0===i?void 0:i.attributes)||void 0===s?void 0:s.unit_of_measurement)||"°C";this._graphHistory[n]={points:u,bands:p,unit:g,fetchedAt:Date.now()}}catch(e){console.error("SimpleClimate: Graph history fetch failed",t,e)}finally{this._graphFetchInFlight.delete(n),this.requestUpdate()}}_resamplePoints(t,e,i,s){if(!t.length)return[];const n=[],o=(i-e)/(s-1);let a=0;for(let i=0;i<s;i++){const s=e+i*o;for(;a+1<t.length&&t[a+1].time<=s;)a++;n.push(t[a].value)}return n}_computeActivityBands(t,e,i,s,n){const o=t=>(Math.min(Math.max(t,i),s)-i)/(s-i)*(n-1),a=t=>{var i;const s=e.attributeKey?null===(i=t.attributes)||void 0===i?void 0:i[e.attributeKey]:t.state;return e.activeValues.includes(String(null!=s?s:"").toLowerCase())},r=[];let l;for(const e of t){const t=this._entryTime(e);if(!Number.isFinite(t))continue;const i=a(e);i&&void 0===l?l=t:i||void 0===l||(r.push({start:o(l),end:o(t)}),l=void 0)}return void 0!==l&&r.push({start:o(l),end:o(s)}),r.filter(t=>t.end>t.start)}_renderGraphTile(t,e,i,s,n){const o=this._getGraphCacheKey(e,s),a=this._graphHistory[o];a&&this._isGraphFresh(o)||this._ensureGraphHistory(e,s);const r=(null==a?void 0:a.points)||[],l=r.length?r[r.length-1]:void 0,c=r.length?Math.min(...r):void 0,d=r.length?Math.max(...r):void 0;return V`
      <div class="graph-tile ${i}" @click=${t=>this._openEntityMoreInfo(n||e.entityId,t)}>
        <div class="graph-head">
          <div class="graph-title">${t}</div>
          <div class="graph-value">${void 0!==l?`${l.toFixed(1)}${(null==a?void 0:a.unit)||"°C"}`:"--"}</div>
        </div>
        <div class="graph-body">
          ${r.length?V`
                <canvas class="graph-canvas" data-key="${o}" data-color-class="${i}" aria-hidden="true"></canvas>
                <div class="graph-scale">
                  <span>${void 0!==d?`${d.toFixed(1)}${(null==a?void 0:a.unit)||"°C"}`:"--"}</span>
                  <span>${void 0!==c?`${c.toFixed(1)}${(null==a?void 0:a.unit)||"°C"}`:"--"}</span>
                </div>
              `:V`<div class="graph-empty">No 24h data</div>`}
        </div>
      </div>
    `}render(){var t,e,i;if(!this.config)return V``;if(!this.hass)return V`<ha-card style="padding:16px;">Loading...</ha-card>`;const s=this.config.entity;let n=this.hass.states[s];n||(n={entity_id:s,state:"unavailable",attributes:{friendly_name:this.config.name||s}});let o=n.attributes.current_temperature;if((null===(t=this.config.sensors)||void 0===t?void 0:t.temp)&&this.hass.states[this.config.sensors.temp]){const t=this.hass.states[this.config.sensors.temp];isNaN(parseFloat(t.state))||(o=parseFloat(t.state))}let a=n.attributes.target_temp_low,r=n.attributes.target_temp_high;const l=n.attributes.temperature;let c;void 0===a&&void 0!==l&&(a=l),void 0===r&&void 0!==l&&(r=l),void 0===a&&(a=20),void 0===r&&(r=24);const d=this.config.humidity_entity;if(d&&this.hass.states[d]){const t=parseFloat(this.hass.states[d].state);Number.isFinite(t)&&(c=t)}if(void 0===c){const t=parseFloat(String(n.attributes.current_humidity));Number.isFinite(t)&&(c=t)}const h=!1!==this.config.show_humidity&&void 0!==c;(null===(e=this.config.sensors)||void 0===e?void 0:e.target_low)&&this.hass.states[this.config.sensors.target_low]&&(a=parseFloat(this.hass.states[this.config.sensors.target_low].state)),(null===(i=this.config.sensors)||void 0===i?void 0:i.target_high)&&this.hass.states[this.config.sensors.target_high]&&(r=parseFloat(this.hass.states[this.config.sensors.target_high].state));const u=this.config.hot_water_entity,p=u?this.hass.states[u]:void 0,g=Boolean(this.config.show_heating_graph),m=Boolean(this.config.show_hot_water_graph&&u),f=g?this._resolveHeatingGraphSource(s):void 0,b=m?this._resolveHotWaterGraphSource(u):void 0,_=null==o?void 0:Number(o),v=Math.max(.5,this._number(this.config.temperature_span,3)),y=function(t,e,i,s,n=3){if(null==t||!Number.isFinite(t))return{kind:"unknown",delta:0,intensity:0};if(s)return{kind:"off",delta:0,intensity:0};const o=e===i,a=o?e-.3:e,r=o?i+.3:i,l=t=>Math.min(1,Math.max(0,t/n));return t<a?{kind:"cold",delta:e-t,intensity:l(a-t)}:t>r?{kind:"warm",delta:t-i,intensity:l(t-r)}:{kind:"ok",delta:0,intensity:0}}(_,a,r,"off"===n.state||"unavailable"===n.state,v),x=h?this._evaluateVentilation(c):void 0,w=this.config.name||n.attributes.friendly_name||"Climate",k=n.attributes.hvac_action?this.hass.localize(`state_attributes.climate.hvac_action.${n.attributes.hvac_action}`):this.hass.localize(`component.climate.state._.${n.state}`)||n.state;let $="mdi:thermostat";const M=n.attributes.hvac_action||n.state;"heating"===M?$="mdi:fire":"cooling"===M?$="mdi:snowflake":"idle"===M?$="mdi:check-circle-outline":"off"===M&&($="mdi:power-off");const S=[];f&&S.push(this._renderGraphTile("Inside 24h",f,"heating-graph",this._resolveHeatingActivitySource(s),s)),b&&S.push(this._renderGraphTile("Tank 24h",b,"tank-graph",this._resolveHotWaterActivitySource(),u));const C=2===S.length?"two-cols":"one-col";return V`
      <ha-card @click="${this._openMoreInfo}">
        ${this._renderSurface(y,n,x?ja[x.state]:void 0,this._isHotWaterActive(p))}

        <div class="container">
          <div class="header">
           <div class="header-left">
             <div class="name">${w}</div>
           </div>
           <div class="header-right">
             ${this._renderAirQuality()}
             <div class="header-state">
               <ha-icon icon="${$}" class="main-icon"></ha-icon>
               <div class="state-label">${k}</div>
             </div>
           </div>
          </div>

          <div class="readings ${h?"with-humidity":"single"}">
            <div class="reading-head value-temp">
              <div class="temp-big">
                ${void 0!==o?V`${o}<span class="unit">°</span>`:"--"}
              </div>
              ${this._renderTemperatureStatus(y,n)}
            </div>
            <div class="scale-temp">
              ${this._renderScale(_,this._roomAverage("temperature"),a-v,r+v,a,r,t=>`${t.toFixed(1)}°`,this.config.indoor_temperature_entity)}
            </div>
            <div class="range-slot slot-temp">${this._renderMinMax("temperature")}</div>
            ${h?V`
                  <div class="reading-sep"></div>
                  <div
                    class="reading-head value-hum"
                    @click=${t=>this._openEntityMoreInfo(d||s,t)}
                  >
                    <div class="temp-big humidity-big">
                      ${Math.round(c)}<span class="unit">%</span>
                    </div>
                    ${this._renderVentilationStatus(x)}
                  </div>
                  <div class="scale-hum">
                    ${this._renderScale(c,this._roomAverage("humidity"),0,100,this._number(this.config.humidity_low,40),this._number(this.config.humidity_high,65),t=>`${Math.round(t)}%`,this.config.indoor_humidity_entity)}
                  </div>
                  <div class="range-slot slot-hum">${this._renderMinMax("humidity")}</div>
                `:V``}
          </div>

          <div class="spacer"></div>

         <div class="metrics-row">
           <div class="footer-metrics ${p?"two-cols":"one-col"}">
               <div class="targets ${"off"!==n.state&&void 0!==a&&void 0!==r&&a!==r?"three-slots":"two-slots"}">
                 ${this._renderTargets(n,a,r)}
               </div>
               ${this._renderHotWater(p)}
             </div>
         </div>

          ${S.length?V`
                <div class="graph-row ${C}">
                  ${S}
                </div>
              `:V``}
        </div>
        ${this._renderVentilationPanel(x)}
      </ha-card>
    `}_renderTargets(t,e,i){const s=t.state,n=this._getClimateModeIcon(t),o=this._getClimateActivityIndicator(t);return"off"===s?V`
          ${this._renderModeIcon(n,o)}
          <div class="divider"></div>
          <div class="target-chip">OFF</div>
        `:void 0!==e&&void 0!==i&&e!==i?V`
          <div class="target-group">
            <div class="target-label">Min</div>
            <div class="target-val">${this._formatTemperature(e)}</div>
          </div>
          <div class="divider"></div>
          ${this._renderModeIcon(n,o)}
          <div class="divider"></div>
          <div class="target-group">
            <div class="target-label">Max</div>
            <div class="target-val">${this._formatTemperature(i)}</div>
          </div>
        `:V`
        ${this._renderModeIcon(n,o)}
        <div class="divider"></div>
        <div class="target-group">
          <div class="target-label">Target</div>
          <div class="target-val">${this._formatTemperature(null!=e?e:i)}</div>
        </div>
      `}_renderHotWater(t){if(!t)return V``;const e=t.entity_id,i=t.attributes.temperature,s=t.attributes.current_temperature,n=this._getHotWaterModeIcon(t),o=this._isHotWaterActive(t)?{icon:"mdi:fire",tone:"heating"}:void 0;return V`
        <div
          class="targets hot-water-bubble three-slots ${o?"active":""}"
          @click=${t=>this._openEntityMoreInfo(e,t)}
        >
          <div class="target-group">
            <div class="target-label">Temp</div>
            <div class="target-val">${this._formatTemperature(s)}</div>
          </div>
          <div class="divider"></div>
          ${this._renderModeIcon(n,o)}
          <div class="divider"></div>
          <div class="target-group">
            <div class="target-label">Set</div>
            <div class="target-val">${this._formatTemperature(i)}</div>
          </div>
        </div>
      `}_openMoreInfo(){this._openEntityMoreInfo(this.config.entity)}_openEntityMoreInfo(t,e){if(null==e||e.stopPropagation(),t){const e=new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0});this.dispatchEvent(e)}}static get styles(){return[o`
      :host {
        display: block;
        height: 100%;
      }
      ha-card {
        width: 100%;
        height: 100%;
        position: relative;
        overflow: hidden;
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: var(--ha-card-box-shadow, none);
        cursor: pointer;
        color: white;
        container-type: inline-size; /* Enable container query units (cqi) */
      }
      .bg-layer {
        position: absolute;
        top: 0; left: 0; right: 0; bottom: 0;
        z-index: 0;
        transition: background-color 1s ease;
      }
      .glow {
        position: absolute;
        inset: 0;
        opacity: 0;
        transition: background-color 1s ease, opacity 1s ease;
      }
      .glow.on {
        opacity: 1;
      }
      .glow-air {
        -webkit-mask-image: radial-gradient(24% 34% at 100% 38%, #000 10%, transparent 100%);
        mask-image: radial-gradient(24% 34% at 100% 38%, #000 10%, transparent 100%);
      }
      .glow-quality {
        -webkit-mask-image: radial-gradient(30% 28% at 68% 0%, #000 10%, transparent 100%);
        mask-image: radial-gradient(30% 28% at 68% 0%, #000 10%, transparent 100%);
      }
      .glow-heating {
        -webkit-mask-image: radial-gradient(82% 76% at 12% 100%, #000 20%, transparent 100%);
        mask-image: radial-gradient(82% 76% at 12% 100%, #000 20%, transparent 100%);
      }
      .glow-cooling {
        -webkit-mask-image: radial-gradient(82% 76% at 12% 0%, #000 20%, transparent 100%);
        mask-image: radial-gradient(82% 76% at 12% 0%, #000 20%, transparent 100%);
      }
      .glow-tank {
        -webkit-mask-image: radial-gradient(46% 62% at 92% 100%, #000 16%, transparent 100%);
        mask-image: radial-gradient(46% 62% at 92% 100%, #000 16%, transparent 100%);
      }
      /* Constant shading for depth */
      .bg-layer::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.16));
      }
      .container {
        position: relative;
        z-index: 1;
        padding: clamp(12px, 4%, 20px);
        height: 100%;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        min-height: 0;
        overflow: hidden;
      }
      
      /* Same two columns as the rows below */
      .header {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        align-items: center;
        gap: 8px;
        flex: 0 0 auto;
        min-height: 0;
      }

      .header-left {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        flex: 1 1 auto;
        min-width: 0;
      }
      
      .temp-big {
        font-size: clamp(2rem, 10cqi, 4rem);
        font-weight: 100;
        line-height: 1;
        text-shadow: 0 1px 4px rgba(0,0,0,0.3);
        white-space: nowrap;
        letter-spacing: -1px;
        margin-top: 2px;
      }
      .temp-big .unit {
        font-size: clamp(1rem, 4cqi, 2.2rem);
        vertical-align: top;
        opacity: 0.8;
        font-weight: 200;
      }

      /*
       * Temperature and humidity share one grid: both values sit in row 1 on a
       * common bottom edge, both min/max chips in row 2, so the columns line up
       * even though the two values use different font sizes.
       */
      .readings {
        display: grid;
        row-gap: 0;
        align-items: end;
        width: 100%;
        min-width: 0;
        flex: 0 0 auto;
        margin-top: clamp(2px, 0.8cqi, 6px);
      }
      .readings.single {
        grid-template-columns: minmax(0, 1fr);
      }
      /*
       * 1fr | 1fr with a hairline centred in the gutter: the two 3.5px gaps plus
       * the 1px rule add up to the 8px gutter of .graph-row and .footer-metrics,
       * so values, controls and graphs all sit on the same two columns.
       */
      .readings.with-humidity {
        grid-template-columns: minmax(0, 1fr) 1px minmax(0, 1fr);
        column-gap: 3.5px;
      }
      .readings.with-humidity > .value-temp { grid-area: 1 / 1; }
      .readings.with-humidity > .scale-temp { grid-area: 2 / 1; }
      .readings.with-humidity > .slot-temp  { grid-area: 3 / 1; }
      .readings.with-humidity > .value-hum  { grid-area: 1 / 3; }
      .readings.with-humidity > .scale-hum  { grid-area: 2 / 3; }
      .readings.with-humidity > .slot-hum   { grid-area: 3 / 3; }
      .readings.with-humidity > .reading-sep { grid-area: 1 / 2 / 4 / 3; }

      /*
       * Breathing room around the rule. The right-hand inset matches .graph-tile's
       * 11px padding, so the humidity texts line up with the tank graph's labels.
       */
      .readings.with-humidity > .value-temp,
      .readings.with-humidity > .scale-temp,
      .readings.with-humidity > .slot-temp {
        padding-right: 11px;
      }
      .readings.with-humidity > .value-hum,
      .readings.with-humidity > .scale-hum,
      .readings.with-humidity > .slot-hum,
      .header-right {
        padding-left: 11px;
      }

      .reading-head {
        display: flex;
        align-items: flex-end;
        gap: clamp(6px, 2cqi, 14px);
        min-width: 0;
      }
      .value-hum {
        cursor: pointer;
      }
      .status.clickable {
        cursor: pointer;
        border-radius: 8px;
        margin: -4px -6px -2px;
        padding: 4px 6px 4px;
      }
      .status.clickable:active {
        background: rgba(255, 255, 255, 0.12);
      }
      .vent-panel {
        position: absolute;
        inset: 0;
        z-index: 3;
        box-sizing: border-box;
        padding: clamp(12px, 4%, 20px);
        background: rgba(18, 24, 28, 0.97);
        display: flex;
        flex-direction: column;
        gap: 10px;
        overflow: hidden;
      }
      .vent-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: clamp(0.8rem, 3cqi, 1.1rem);
        font-weight: 500;
      }
      .vent-head ha-icon {
        --mdc-icon-size: 22px;
        opacity: 0.8;
      }
      .vent-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
        overflow-y: auto;
        min-height: 0;
      }
      .vent-row {
        display: flex;
        align-items: baseline;
        gap: 8px;
      }
      .vent-row .dot {
        transform: translateY(-1px);
      }
      .vent-body {
        min-width: 0;
        line-height: 1.25;
      }
      .vent-title {
        font-size: clamp(0.7rem, 2.6cqi, 0.95rem);
      }
      .vent-detail,
      .vent-fine {
        font-size: clamp(0.62rem, 2.2cqi, 0.82rem);
        opacity: 0.75;
      }
      .vent-fine {
        padding-left: 17px;
      }
      .status {
        min-width: 0;
        flex: 1 1 auto;
        padding-bottom: 2px;
        line-height: 1.2;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
      }
      .status-main,
      .air-quality {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
        font-size: clamp(0.66rem, 2.5cqi, 0.95rem);
        font-weight: 500;
      }
      .status-text {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .status-sub {
        min-height: 1.2em;
        padding-left: 15px;
        font-size: clamp(0.6rem, 2.1cqi, 0.8rem);
        opacity: 0.85;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .dot {
        flex: 0 0 auto;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.22);
      }

      .scale-row {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: clamp(4px, 1cqi, 7px);
        cursor: pointer;
      }
      .scale-average {
        flex: 0 0 auto;
        min-width: 3.4em;
        text-align: right;
        font-size: clamp(0.66rem, 2.3cqi, 0.88rem);
        font-weight: 500;
        line-height: 1.1;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
      }
      .scale-tick {
        position: absolute;
        top: -4px;
        bottom: -4px;
        width: 2px;
        border-radius: 1px;
        background: rgba(255, 255, 255, 0.85);
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.25);
        transform: translateX(-50%);
        transition: left 0.6s ease;
      }
      .scale {
        position: relative;
        flex: 1 1 auto;
        height: 4px;
        border-radius: 2px;
        background: rgba(255, 255, 255, 0.2);
      }
      .scale-band {
        position: absolute;
        top: 0;
        bottom: 0;
        border-radius: 2px;
        background: rgba(143, 227, 176, 0.8);
      }
      .scale-marker {
        position: absolute;
        top: 50%;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.3);
        transform: translate(-50%, -50%);
        transition: left 0.6s ease;
      }

      /* Vertical rule separating the temperature block from the humidity block */
      .reading-sep {
        width: 1px;
        align-self: stretch;
        justify-self: center;
        background: linear-gradient(
          to bottom,
          rgba(255, 255, 255, 0.04),
          rgba(255, 255, 255, 0.28) 30%,
          rgba(255, 255, 255, 0.28) 78%,
          rgba(255, 255, 255, 0.04)
        );
      }
      .range-slot {
        min-width: 0;
        display: flex;
      }
      .humidity-big {
        font-size: clamp(1.4rem, 7cqi, 2.8rem);
        opacity: 0.94;
      }
      .humidity-big .unit {
        font-size: clamp(0.8rem, 3cqi, 1.5rem);
      }

      .range-row {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        align-items: start;
        gap: clamp(8px, 2.2cqi, 18px);
        box-sizing: border-box;
        width: 100%;
        margin-top: clamp(6px, 1.5cqi, 11px);
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
      }
      .range-group {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        text-align: left;
        min-width: 0;
        cursor: pointer;
        line-height: 1.2;
      }
      .range-label {
        display: flex;
        align-items: center;
        gap: 3px;
        max-width: 100%;
        min-width: 0;
        font-size: clamp(0.5rem, 1.8cqi, 0.68rem);
        text-transform: uppercase;
        letter-spacing: 0.3px;
        opacity: 0.85;
      }
      .range-label .range-arrow {
        flex: 0 0 auto;
        opacity: 0.85;
        font-size: 1.05em;
      }
      .range-label .range-area {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .range-val {
        margin-top: 1px;
        font-size: clamp(0.8rem, 2.6cqi, 1.05rem);
        font-weight: 300;
        white-space: nowrap;
      }

      .header-right {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
      .air-quality {
        cursor: pointer;
        line-height: normal;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
      }
      .header-state {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        margin-left: auto;
        text-align: right;
      }
      .main-icon {
        --mdc-icon-size: clamp(22px, 7cqi, 36px);
        width: clamp(22px, 7cqi, 36px);
        height: clamp(22px, 7cqi, 36px);
        filter: drop-shadow(0 1px 2px rgba(0,0,0,0.3));
        margin-bottom: 4px;
      }
      .state-label {
        font-size: clamp(0.7rem, 3cqi, 1rem);
        font-weight: 300;
        opacity: 0.9;
        text-shadow: 0 1px 2px rgba(0,0,0,0.3);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .spacer {
        flex: 1;
        min-height: 0;
      }

      .metrics-row {
        display: block;
        flex: 0 0 auto;
        min-height: 0;
        margin-top: clamp(8px, 2cqi, 14px);
        margin-bottom: 6px;
      }
      /* Same column rhythm as .graph-row so controls and graphs line up */
      .footer-metrics {
        display: grid;
        gap: 8px;
        align-items: center;
        width: 100%;
      }
      .footer-metrics.one-col {
        grid-template-columns: 1fr;
      }
      .footer-metrics.two-cols {
        grid-template-columns: 1fr 1fr;
      }
      /* Same width as the graph tile below, content centred cleanly in equal columns */
      .footer-metrics > .targets {
        justify-self: stretch;
        width: 100%;
        box-sizing: border-box;
      }
      .footer-metrics > .targets > .divider {
        margin: 0;
      }
      
      .name {
        font-size: clamp(0.8rem, 3.5cqi, 1.1rem);
        font-weight: 500;
        text-shadow: 0 1px 2px rgba(0,0,0,0.3);
        opacity: 0.9;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
      }

      .targets {
        display: grid;
        align-items: center;
        justify-items: center;
        column-gap: 4px;
        background: rgba(0,0,0,0.26);
        border-radius: 20px;
        padding: 8px clamp(6px, 2.5%, 12px);
        backdrop-filter: blur(4px);
        flex: 0 0 auto;
        max-width: 100%;
        overflow: hidden;
      }
      .targets.three-slots {
        grid-template-columns: minmax(0, 1fr) 1px minmax(0, 1fr) 1px minmax(0, 1fr);
      }
      .targets.two-slots {
        grid-template-columns: minmax(0, 1fr) 1px minmax(0, 1fr);
      }
      .target-group {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        min-width: 0;
        width: 100%;
      }
      .target-icon-wrap {
        display: flex;
        align-items: center;
        justify-content: center;
        width: clamp(18px, 3.4cqi, 28px);
        height: clamp(18px, 3.4cqi, 28px);
        min-width: clamp(14px, 2.5cqi, 18px);
        flex: 0 0 auto;
        align-self: center;
        justify-self: center;
      }
      .target-label {
        font-size: clamp(0.55rem, 2cqi, 0.7rem);
        text-transform: uppercase;
        opacity: 0.7;
        text-align: center;
      }
      .target-val {
        font-size: clamp(0.75rem, 2.4cqi, 0.95rem);
        font-weight: 400;
        white-space: nowrap;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
      }
      /* Same fade-out rule as .reading-sep, so every separator matches */
      .divider {
        width: 1px;
        height: 30px;
        background: linear-gradient(
          to bottom,
          rgba(255, 255, 255, 0.04),
          rgba(255, 255, 255, 0.28) 30%,
          rgba(255, 255, 255, 0.28) 78%,
          rgba(255, 255, 255, 0.04)
        );
        margin: 0 12px;
      }
      .bubble-icon {
        --mdc-icon-size: clamp(14px, 2.6cqi, 18px);
        width: clamp(14px, 2.6cqi, 18px);
        height: clamp(14px, 2.6cqi, 18px);
        display: block;
        line-height: 1;
        opacity: 0.95;
      }
      .bubble-icon.active-mode-icon {
        animation: pulse-glow 1.5s ease-in-out infinite;
      }
      .bubble-icon.active-mode-icon.heating {
        color: #ffc27a;
        filter: drop-shadow(0 0 3px rgba(255, 152, 0, 0.6));
      }
      .bubble-icon.active-mode-icon.cooling {
        color: #81d4fa;
        filter: drop-shadow(0 0 3px rgba(33, 150, 243, 0.6));
        animation-name: pulse-glow-cool;
      }
      :host([lite]) .hot-water-bubble.active {
        background: #b8561c;
      }
      .hot-water-bubble {
        flex-shrink: 0;
        cursor: pointer;
      }
      @keyframes pulse-glow {
        0%, 100% {
          opacity: 1;
          filter: drop-shadow(0 0 3px rgba(255, 152, 0, 0.6));
        }
        50% {
          opacity: 0.7;
          filter: drop-shadow(0 0 6px rgba(255, 152, 0, 0.8));
        }
      }
      @keyframes pulse-glow-cool {
        0%, 100% {
          opacity: 1;
          filter: drop-shadow(0 0 3px rgba(33, 150, 243, 0.6));
        }
        50% {
          opacity: 0.7;
          filter: drop-shadow(0 0 6px rgba(129, 212, 250, 0.85));
        }
      }
      .target-chip {
        font-weight: 400;
        font-size: clamp(0.75rem, 2.4cqi, 0.95rem);
      }

      .graph-row {
        display: grid;
        gap: 8px;
        margin-top: 0;
      }
      .graph-row.one-col {
        grid-template-columns: 1fr;
      }
      .graph-row.two-cols {
        grid-template-columns: 1fr 1fr;
      }
      .graph-tile {
        cursor: pointer;
        background: rgba(0, 0, 0, 0.26);
        border-radius: 12px;
        padding: 9px 11px;
        backdrop-filter: blur(4px);
        min-width: 0;
      }
      .graph-head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 8px;
      }
      .graph-title {
        font-size: clamp(0.56rem, 1.8cqi, 0.7rem);
        text-transform: uppercase;
        letter-spacing: 0.04em;
        opacity: 0.72;
      }
      .graph-value {
        font-size: clamp(0.7rem, 2.1cqi, 0.9rem);
        font-weight: 450;
        white-space: nowrap;
      }
      .graph-body {
        margin-top: 5px;
        height: 52px;
        position: relative;
        display: grid;
        grid-template-rows: minmax(0, 1fr) auto;
        row-gap: 4px;
        min-height: 0;
      }
      .graph-body .graph-canvas {
        width: 100%;
        height: 100%;
        min-height: 28px;
        display: block;
      }
      .graph-grid {
        stroke: rgba(255, 255, 255, 0.14);
        stroke-width: 0.6;
        shape-rendering: crispEdges;
      }
      .sparkline {
        fill: none;
        stroke-width: 1.7;
        stroke-linecap: round;
        stroke-linejoin: round;
        vector-effect: non-scaling-stroke;
      }
      .sparkline-fill {
        stroke: none;
      }
      .sparkline-dot {
        stroke: rgba(0, 0, 0, 0.35);
        stroke-width: 0.6;
      }
      .heating-graph .sparkline {
        stroke: #ffd59a;
      }
      .heating-graph .sparkline-fill {
        fill: rgba(255, 183, 77, 0.2);
      }
      .heating-graph .sparkline-dot {
        fill: #ffd59a;
      }
      .tank-graph .sparkline {
        stroke: #9ad9ff;
      }
      .tank-graph .sparkline-fill {
        fill: rgba(79, 195, 247, 0.2);
      }
      .tank-graph .sparkline-dot {
        fill: #9ad9ff;
      }
      .graph-scale {
        margin-top: 2px;
        display: flex;
        justify-content: space-between;
        font-size: clamp(0.64rem, 1.92cqi, 0.78rem);
        font-weight: 520;
        opacity: 0.76;
        line-height: 1.1;
      }
      .graph-scale span {
        white-space: nowrap;
      }
      .graph-empty {
        font-size: clamp(0.6rem, 1.8cqi, 0.72rem);
        opacity: 0.75;
        line-height: 50px;
        text-align: center;
      }

      /* Narrow cards: everything in one column */
      @container (max-width: 320px) {
        .readings.with-humidity {
          display: flex;
          flex-direction: column;
          align-items: stretch;
        }
        .readings.with-humidity > .reading-sep {
          width: auto;
          height: 1px;
          margin: 10px 0 6px;
          background: rgba(255, 255, 255, 0.22);
        }
        .readings.with-humidity > *,
        .header-right {
          padding-left: 0 !important;
          padding-right: 0 !important;
        }
        .footer-metrics.two-cols,
        .graph-row.two-cols {
          grid-template-columns: minmax(0, 1fr);
        }
      }
    `,_t]}}customElements.get("slick-simple-climate-card")||customElements.define("slick-simple-climate-card",Za);class Qa extends lt{static get properties(){return{hass:{},_config:{}}}setConfig(t){this._config=t}_valueChanged(t){const e={...this._config,...t.detail.value},i=new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0});this.dispatchEvent(i)}render(){if(!this.hass||!this._config)return V``;return V`
        <ha-form
          .hass=${this.hass}
          .data=${this._config}
          .schema=${[{name:"entity",label:"Entity",selector:{entity:{domain:"climate"}}},{name:"name",label:"Name",selector:{text:{}}},{name:"lite",label:"Lite-Modus (einfarbig, ohne Animationen – für schwache Wandtablets)",selector:{boolean:{}}},{name:"hot_water_entity",label:"Hot Water Entity",selector:{entity:{domain:"water_heater"}}},{name:"hot_water_active_entity",label:"Hot Water Active Entity",selector:{entity:{}}},{name:"show_heating_graph",label:"Show Heating 24h Graph",selector:{boolean:{}}},{name:"heating_graph_entity",label:"Heating Graph Entity (optional)",selector:{entity:{}}},{name:"show_hot_water_graph",label:"Show Hot Water 24h Graph",selector:{boolean:{}}},{name:"hot_water_graph_entity",label:"Hot Water Graph Entity (optional)",selector:{entity:{}}},{name:"show_activity_bands",label:"Shade Heating / Hot Water Periods in Graphs (default on)",selector:{boolean:{}}},{name:"heating_active_entity",label:"Heating Active Entity (optional, default: hvac_action)",selector:{entity:{}}},{name:"humidity_entity",label:"Humidity Entity (optional, default: climate current_humidity)",selector:{entity:{domain:"sensor"}}},{name:"show_humidity",label:"Show Humidity next to Temperature (default on)",selector:{boolean:{}}},{name:"show_min_max",label:"Show House Min / Max Sub-Status (default on)",selector:{boolean:{}}},{name:"show_min_max_area",label:"Show Room Name in Min / Max (default on)",selector:{boolean:{}}},{name:"indoor_temperature_entity",label:"Room Temperature Group (average in the bar, members for min / max)",selector:{entity:{domain:"sensor"}}},{name:"indoor_humidity_entity",label:"Room Humidity Group (average in the bar, members for min / max)",selector:{entity:{domain:"sensor"}}},{name:"temperature_sensors",label:"Temperature Sensors for Min / Max (optional explicit list)",selector:{entity:{domain:"sensor",multiple:!0}}},{name:"humidity_sensors",label:"Humidity Sensors for Min / Max (optional explicit list)",selector:{entity:{domain:"sensor",multiple:!0}}},{name:"air_quality_entity",label:"Air Quality Score or Group (0-100, higher is better)",selector:{entity:{domain:"sensor"}}},{name:"ventilation_entities",label:"Ventilation Needed (one boolean per room)",selector:{entity:{domain:["input_boolean","binary_sensor"],multiple:!0}}},{name:"ventilation_advice_entities",label:"Ventilation Advice (optional; found automatically)",selector:{entity:{domain:["input_text","sensor"],multiple:!0}}},{name:"humidity_low",label:"Dry below % (default 40)",selector:{number:{min:0,max:100,mode:"box"}}},{name:"humidity_high",label:"Humid above % (default 65)",selector:{number:{min:0,max:100,mode:"box"}}},{name:"humidity_critical",label:"Flagged room urgent from % (default 80)",selector:{number:{min:0,max:100,mode:"box"}}},{name:"humidity_temperature_correction",label:"Convert room humidity to the climate temperature (average and ventilation)",selector:{boolean:{}}},{name:"temperature_span",label:"Full colour at ° outside target (default 3)",selector:{number:{min:.5,max:10,step:.5,mode:"box"}}}]}
          .computeLabel=${t=>t.label}
          @value-changed=${this._valueChanged}
        ></ha-form>
      `}}customElements.get("slick-simple-climate-card-editor")||customElements.define("slick-simple-climate-card-editor",Qa),window.customCards=window.customCards||[],window.customCards.push({type:"slick-simple-climate-card",name:"Slick Simple Climate",preview:!0,description:"A clean climate card with dynamic gradients."});const Ja={id:"zeroLine",afterDraw(t){var e,i,s;if(!Boolean(null===(s=null===(i=null===(e=t.options)||void 0===e?void 0:e.plugins)||void 0===i?void 0:i.zeroLine)||void 0===s?void 0:s.enabled))return;const n=t.scales.y,o=t.chartArea;if(!n||!o)return;const a=n.getPixelForValue(0);if(!Number.isFinite(a))return;if(a<o.top||a>o.bottom)return;const r=t.ctx;r.save(),r.strokeStyle="rgba(255, 255, 255, 0.24)",r.lineWidth=1,r.setLineDash([2,2]),r.beginPath(),r.moveTo(o.left,Math.round(a)+.5),r.lineTo(o.right,Math.round(a)+.5),r.stroke(),r.setLineDash([]),r.restore()}};Ro.register(dn,Uo,Yo,Da,Pa,pa,Ea,Ja);const tr={balanced:"#2f6f5e",surplus_battery:"#236668",surplus_grid:"#28587a",deficit_battery:"#5c4b37",deficit_grid:"#3d395c"},er={balanced:"#8fe3b0",surplus_battery:"#5be3d8",surplus_grid:"#7cb5ff",deficit_battery:"#ffb765",deficit_grid:"#b49cff"};console.info("%c ENERGY-FLOW-CARD %c 0.3.0 ","color: white; background: #4caf50; font-weight: 700;","color: #4caf50; background: white; font-weight: 700;");class ir extends lt{constructor(){super(...arguments),this._graphHistory={},this._graphFetchInFlight=new Set,this._graphCacheMs=3e5,this._charts=new Map,this._chartGraphs=new Map,this._entityIds=new Set,this._solarTodayFromTotalCache={},this._solarTodayFromTotalFetchInFlight=new Set,this._solarTodayFromTotalCacheMs=3e5,this._lastValidStates=new Map,this._discoveredCapacityEntity=null,this._discoveryAttempted=!1,this._width=0,this._height=0}static get properties(){return{hass:{attribute:!1},config:{state:!0}}}static getConfigElement(){return document.createElement("slick-energy-flow-card-editor")}static getStubConfig(){return{type:"custom:slick-energy-flow-card",title:"Energiefluss",solar_entity:"",grid_import_entity:"",grid_export_entity:"",battery_entity:"",battery_soc_entity:"",home_entity:""}}getCardSize(){return 3}getLayoutOptions(){return{grid_rows:4,grid_columns:12,grid_min_rows:2,grid_min_columns:4}}setConfig(t){var e;if(!t)throw new Error("Invalid configuration");const i={title:"Energiefluss",inverted_grid:!1,inverted_battery:!1,...t};if(i.inverted_grid&&"boolean"!=typeof i.inverted_grid)throw new Error("inverted_grid must be a boolean");if(i.inverted_battery&&"boolean"!=typeof i.inverted_battery)throw new Error("inverted_battery must be a boolean");(null===(e=this.config)||void 0===e?void 0:e.battery_soc_entity)!==i.battery_soc_entity&&(this._discoveredCapacityEntity=null,this._discoveryAttempted=!1),this.config=i,vt(this,this.config),this._entityIds=ht(this.config)}connectedCallback(){super.connectedCallback(),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const t=e.contentRect,i=Math.round(t.width),s=Math.round(t.height),n=this._layoutMode(this._width,this._height),o=this._layoutMode(i,s),a=Math.abs(i-this._width)>=24;this._width=i,this._height=s,(n!==o||a)&&this.requestUpdate()}}),this._resizeObserver.observe(this)}disconnectedCallback(){this._resizeObserver&&this._resizeObserver.disconnect();for(const t of this._charts.values())t.destroy();this._charts.clear(),this._chartGraphs.clear(),super.disconnectedCallback()}shouldUpdate(t){return ut(t,this.hass,this._entityIds)}updated(){this._syncPowerCharts()}_layoutMode(t,e){return e>0&&(e<120||t<220)?"tiny":e>0&&e<200?"small":"large"}_convertPowerToWatts(t,e){if(!Number.isFinite(t))return t;const i=String(e||"").trim().toLowerCase();return"mw"===i||i.startsWith("megawatt")?1e6*t:"kw"===i||i.startsWith("kilowatt")?1e3*t:t}_convertEnergyToKwh(t,e){if(!Number.isFinite(t))return t;const i=String(e||"").trim().toLowerCase();return i.includes("mwh")?1e3*t:i.includes("wh")&&!i.includes("kwh")?t/1e3:t}_getState(t){var e,i;if(!t)return 0;const s=this._lastValidStates.get(t),n=null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[t];if(!n)return null!=s?s:0;const o=parseFloat(n.state);return Number.isFinite(o)?(this._lastValidStates.set(t,o),o):null!=s?s:0}_getPowerInWatts(t){var e,i,s,n;if(!t)return 0;const o=this._getState(t),a=null===(n=null===(s=null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[t])||void 0===s?void 0:s.attributes)||void 0===n?void 0:n.unit_of_measurement;return this._convertPowerToWatts(o,a)}_numericState(t){var e,i,s,n;if(!t)return;const o=parseFloat(null!==(n=null===(s=null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[t])||void 0===s?void 0:s.state)&&void 0!==n?n:"");return Number.isFinite(o)?o:void 0}_getEntityEnergyInKwh(t){var e,i,s;if(!t||!(null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[t]))return;const n=this.hass.states[t],o=parseFloat(String(n.state));return Number.isFinite(o)?this._convertEnergyToKwh(o,null===(s=n.attributes)||void 0===s?void 0:s.unit_of_measurement):void 0}_formatEnergy(t,e=!0){if(!Number.isFinite(t))return"--";const i=Math.round(10*t)/10,s=Number.isInteger(i)&&Math.abs(i)>=10?String(i):i.toFixed(1);return e?`${s} kWh`:s}_formatPowerParts(t){const e=Math.abs(t);if(!Number.isFinite(e))return{num:"--",unit:""};if(e>=1e3){const t=e/1e3;return{num:t>=10?t.toFixed(1):t.toFixed(2).replace(/0$/,""),unit:"kW"}}return{num:`${Math.round(e)}`,unit:"W"}}_formatPower(t){const{num:e,unit:i}=this._formatPowerParts(t);return i?`${e} ${i}`:e}_formatDuration(t){if(!Number.isFinite(t)||t<=0||t>48)return"";const e=Math.round(60*t);if(e<1)return"";const i=Math.floor(e/60),s=e%60;return i<=0?`~${s} min`:s<5?`~${i} h`:`~${i}h ${String(s).padStart(2,"0")}m`}_resolveBatteryCapacityKwh(){var t;if("number"==typeof this.config.battery_capacity_kwh&&this.config.battery_capacity_kwh>0)return this.config.battery_capacity_kwh;if(this.config.battery_capacity_entity)return this._getEntityEnergyInKwh(this.config.battery_capacity_entity);if(this._discoveredCapacityEntity)return this._getEntityEnergyInKwh(this._discoveredCapacityEntity);if(!this._discoveryAttempted&&this.hass&&this.config.battery_soc_entity){this._discoveryAttempted=!0;const e=this.config.battery_soc_entity,i=null===(t=this.hass.entities)||void 0===t?void 0:t[e],s=null==i?void 0:i.device_id;let n;if(s&&this.hass.entities){const t=Object.keys(this.hass.entities).filter(t=>{var e;return t.startsWith("sensor.")&&(null===(e=this.hass.entities[t])||void 0===e?void 0:e.device_id)===s&&(t.includes("maximale_kapazitat")||t.includes("ausgelegte_kapazitat")||t.includes("capacity"))});n=t.find(t=>t.includes("maximale_kapazitat"))||t[0]}if(!n&&this.hass.states){const t=e.replace(/_(ladezustand|soc|state_of_charge|battery_level)$/i,"");if(t!==e){n=[`${t}_maximale_kapazitat`,`${t}_ausgelegte_kapazitat`,`${t}_capacity`].find(t=>Boolean(this.hass.states[t]))}}if(n)return this._discoveredCapacityEntity=n,this._entityIds.add(n),this._getEntityEnergyInKwh(n)}}_isSolarTodayFromTotalFresh(t){const e=this._solarTodayFromTotalCache[t];return!!e&&Date.now()-e.fetchedAt<this._solarTodayFromTotalCacheMs}async _ensureSolarTodayFromTotal(t){var e,i;if(!t||!this.hass||this._isSolarTodayFromTotalFresh(t)||this._solarTodayFromTotalFetchInFlight.has(t))return;this._solarTodayFromTotalFetchInFlight.add(t);const s=new Date,n=new Date(s);n.setHours(0,0,0,0);try{const o=await this.hass.callApi("GET",`history/period/${n.toISOString()}?filter_entity_id=${encodeURIComponent(t)}&end_time=${s.toISOString()}&minimal_response&no_attributes`),a=(null==o?void 0:o[0])||[],r=null===(e=this.hass.states)||void 0===e?void 0:e[t],l=null===(i=null==r?void 0:r.attributes)||void 0===i?void 0:i.unit_of_measurement,c=a.map(t=>{var e;return parseFloat(String(null!==(e=t.state)&&void 0!==e?e:t.s))}).filter(t=>Number.isFinite(t)).map(t=>this._convertEnergyToKwh(t,l));if(!c.length)return;let d=0,h=c[0];for(let t=1;t<c.length;t++){const e=c[t];e>=h?d+=e-h:e>=0&&(d+=e),h=e}this._solarTodayFromTotalCache[t]={value:Math.max(0,d),fetchedAt:Date.now()}}catch(e){console.error("EnergyFlow: Solar today-from-total fetch failed",t,e)}finally{this._solarTodayFromTotalFetchInFlight.delete(t),this.requestUpdate()}}_getSolarEnergyNumbers(t){var e,i,s,n;const o=this._getEntityEnergyInKwh(this.config.solar_today_energy_entity),a=this.config.solar_total_energy_entity?null===(e=this._solarTodayFromTotalCache[this.config.solar_total_energy_entity])||void 0===e?void 0:e.value:void 0;this.config.solar_total_energy_entity&&!this._isSolarTodayFromTotalFresh(this.config.solar_total_energy_entity)&&this._ensureSolarTodayFromTotal(this.config.solar_total_energy_entity);const r=null!==(i=null!=o?o:a)&&void 0!==i?i:this._getNumericAttribute(t,["today_energy","energy_today","total_energy_today","yield_today","energy_produced_today"]),l=null!==(s=this._getEntityEnergyInKwh(this.config.solar_expected_energy_entity))&&void 0!==s?s:this._getNumericAttribute(t,["forecast_today","energy_forecast_today","prognose_heute","predicted_energy_today","estimated_energy_today"]),c=null!==(n=this._getEntityEnergyInKwh(this.config.solar_remaining_energy_entity))&&void 0!==n?n:this._getNumericAttribute(t,["remaining_today","forecast_remaining","prognose_verbleibende_leistung_heute","remaining_energy_today","remaining_energy"]);return{today:r,expected:null!=l?l:void 0!==r&&void 0!==c?r+c:void 0,remaining:c}}_getNumericAttribute(t,e){if(null==t?void 0:t.attributes)for(const i of e){const e=parseFloat(String(t.attributes[i]));if(Number.isFinite(e))return e}}_getGraphCacheKey(t){return`${t.entityId}${t.secondaryEntityId?`::${t.secondaryEntityId}`:""}${t.centered?"::centered":""}${t.invert?"::invert":""}${t.absolute?"::abs":""}${t.zeroMin?"::zmin":""}`}_isGraphFresh(t){const e=this._graphHistory[this._getGraphCacheKey(t)];return!!e&&Date.now()-e.fetchedAt<this._graphCacheMs}_entryTime(t){const e=t.last_updated||t.last_changed||t.lu||t.lc;return"number"==typeof e?e<1e12?1e3*e:e:new Date(e).getTime()}_resamplePoints(t,e,i,s){if(!t.length)return[];const n=[],o=(i-e)/Math.max(1,s-1);let a=0;for(let i=0;i<s;i++){const s=e+i*o;for(;a+1<t.length&&t[a+1].time<=s;)a++;n.push(t[a].value)}return n}_smoothSeries(t,e=3){if(t.length<3||e<=1)return t;const i=Math.floor(e/2);return t.map((e,s)=>{if(s===t.length-1)return t[s];const n=Math.max(0,s-i),o=Math.min(t.length-1,s+i);let a=0,r=0;for(let e=n;e<=o;e++)a+=t[e],r+=1;return r?a/r:t[s]})}_getChartPalette(t){return t.includes("home-chart")?{line:"#8fe3b0",fill:"rgba(143, 227, 176, 0.16)"}:t.includes("grid-import-chart")?{line:"#b49cff",fill:"rgba(180, 156, 255, 0.18)"}:t.includes("grid-export-chart")?{line:"#7cb5ff",fill:"rgba(124, 181, 255, 0.18)"}:{line:"#ffd56b",fill:"rgba(255, 213, 107, 0.18)"}}_syncPowerCharts(){const t=this.renderRoot.querySelectorAll("canvas.stat-chart-canvas[data-chart-key]"),e=new Set;t.forEach(t=>{var i;const s=t.dataset.chartKey,n=t.dataset.sourceKey,o=t.dataset.colorClass||"solar-chart",a="1"===t.dataset.centered,r="1"===t.dataset.zeroMin;if(!s||!n)return;e.add(s);const l=this._graphHistory[n];if(!(null===(i=null==l?void 0:l.points)||void 0===i?void 0:i.length))return;const c=l.points,d=c.map((t,e)=>e),h=this._getChartPalette(o),u=c.length-1,p=a&&o.includes("grid-centered-chart");let g,m;if(a){const t=Math.max(...c.map(t=>Math.abs(t)),100);g=1.05*-t,m=1.05*t}else{const t=Math.min(...c),e=Math.max(...c);g=r?0:t,m=Math.max(e,(null!=g?g:0)+100)}const f=this._charts.get(s),b=c.map(t=>t>=0?t:null),_=c.map(t=>t<=0?t:null);if(f&&f.canvas===t){if(this._chartGraphs.get(s)===l)return;if(this._chartGraphs.set(s,l),f.data.labels=d,p&&2===f.data.datasets.length){const t=f.data.datasets[0],e=f.data.datasets[1];t.data=b,e.data=_}else{const t=f.data.datasets[0];t.data=c,t.borderColor=h.line,t.backgroundColor=a?"rgba(0,0,0,0)":h.fill}return f.options.plugins.zeroLine={enabled:a},f.options.scales={x:{display:!1,grid:{display:!1},border:{display:!1}},y:{display:!1,grid:{display:!1},border:{display:!1},min:g,max:m}},void f.update("none")}f&&f.destroy();const v=t.getContext("2d");if(!v)return;const y=new Ro(v,{type:"line",data:{labels:d,datasets:p?[{data:b,borderColor:"#b49cff",backgroundColor:"rgba(180, 156, 255, 0.20)",fill:{target:"origin"},tension:.45,cubicInterpolationMode:"monotone",borderWidth:1.7,pointRadius:t=>t.dataIndex===u&&null!==b[u]?1.8:0,pointHoverRadius:0,pointBackgroundColor:"#b49cff",pointBorderColor:"rgba(0, 0, 0, 0.35)",pointBorderWidth:.6,spanGaps:!1},{data:_,borderColor:"#7cb5ff",backgroundColor:"rgba(124, 181, 255, 0.20)",fill:{target:"origin"},tension:.45,cubicInterpolationMode:"monotone",borderWidth:1.7,pointRadius:t=>t.dataIndex===u&&null!==_[u]?1.8:0,pointHoverRadius:0,pointBackgroundColor:"#7cb5ff",pointBorderColor:"rgba(0, 0, 0, 0.35)",pointBorderWidth:.6,spanGaps:!1}]:[{data:c,borderColor:h.line,backgroundColor:a?"rgba(0,0,0,0)":h.fill,fill:!a,tension:.45,cubicInterpolationMode:"monotone",borderWidth:1.7,pointRadius:t=>t.dataIndex===u?1.8:0,pointHoverRadius:0,pointBackgroundColor:h.line,pointBorderColor:"rgba(0, 0, 0, 0.35)",pointBorderWidth:.6}]},options:{animation:!1,responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1},tooltip:{enabled:!1},zeroLine:{enabled:a}},scales:{x:{display:!1,grid:{display:!1},border:{display:!1}},y:{display:!1,grid:{display:!1},border:{display:!1},min:g,max:m}},elements:{line:{capBezierPoints:!0}},layout:{padding:{top:2,right:1,bottom:2,left:0}}}});this._charts.set(s,y),this._chartGraphs.set(s,l)});for(const[t,i]of this._charts.entries())e.has(t)||(i.destroy(),this._charts.delete(t),this._chartGraphs.delete(t))}async _ensureGraphHistory(t){var e,i;const s=this._getGraphCacheKey(t);if(this._isGraphFresh(t)||this._graphFetchInFlight.has(s)||!this.hass)return;this._graphFetchInFlight.add(s);const n=new Date,o=new Date(n.getTime()-864e5),a=[t.entityId];t.secondaryEntityId&&a.push(t.secondaryEntityId);try{const r=await this.hass.callApi("GET",`history/period/${o.toISOString()}?filter_entity_id=${encodeURIComponent(a.join(","))}&end_time=${n.toISOString()}&minimal_response&no_attributes`),l=t=>{var e,i,s;const n=(r||[]).find(e=>{var i;return(null===(i=null==e?void 0:e[0])||void 0===i?void 0:i.entity_id)===t})||(null==r?void 0:r[0])||[],o=null===(s=null===(i=null===(e=this.hass.states)||void 0===e?void 0:e[t])||void 0===i?void 0:i.attributes)||void 0===s?void 0:s.unit_of_measurement;return n.map(t=>{var e;return{time:this._entryTime(t),value:this._convertPowerToWatts(parseFloat(String(null!==(e=t.state)&&void 0!==e?e:t.s)),o)}}).filter(t=>Number.isFinite(t.value)&&Number.isFinite(t.time))},c=Math.max(48,Math.min(96,Math.round((this._width||360)/5)));let d=[];if(t.secondaryEntityId){const s=l(t.entityId),a=l(t.secondaryEntityId),r=this._resamplePoints(s,o.getTime(),n.getTime(),c),h=this._resamplePoints(a,o.getTime(),n.getTime(),c),u=Math.max(r.length,h.length);for(let t=0;t<u;t++)d.push((null!==(e=r[t])&&void 0!==e?e:0)-(null!==(i=h[t])&&void 0!==i?i:0))}else{const e=l(t.entityId);d=this._resamplePoints(e,o.getTime(),n.getTime(),c)}const h=d.map(e=>t.invert?-e:e).map(e=>t.absolute?Math.abs(e):e),u=h.length?Math.min(...h):0,p=h.length?Math.max(...h):0,g=this._smoothSeries(h,3);this._graphHistory[s]={points:g,rawMin:u,rawMax:p,fetchedAt:Date.now()}}catch(e){console.error("EnergyFlow: Graph history fetch failed",t,e)}finally{this._graphFetchInFlight.delete(s),this.requestUpdate()}}_renderPowerChart(t,e="solar-chart"){if(!t)return V``;const i=this._getGraphCacheKey(t),s=this._graphHistory[i];s&&this._isGraphFresh(t)||this._ensureGraphHistory(t);const n=(null==s?void 0:s.points)||[];if(!n.length)return V`<div class="stat-chart-empty">24h …</div>`;const o=`${i}::${e}`,a=s?s.rawMax:Math.max(...n),r=s?s.rawMin:Math.min(...n),l=t.centered?r<-10?`↑ ${this._formatPower(Math.abs(r))}`:"0 W":`${this._formatPower(Math.max(0,r))}`,c=t.centered?a>10?`↓ ${this._formatPower(a)}`:"0 W":`↑ ${this._formatPower(a)}`;return V`
      <div class="stat-chart-wrap ${e}">
        <div class="stat-chart">
          <canvas
            class="stat-chart-canvas"
            data-chart-key="${o}"
            data-source-key="${i}"
            data-color-class="${e}"
            data-centered="${t.centered?"1":"0"}"
            data-zero-min="${t.zeroMin?"1":"0"}"
            aria-hidden="true"
          ></canvas>
        </div>
        <div class="chart-scale">
          <span>${l}</span>
          <span>${c}</span>
        </div>
      </div>
    `}_openEntityMoreInfo(t,e){null==e||e.stopPropagation(),t&&this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:t}}))}_handleEntityKeyDown(t,e){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._openEntityMoreInfo(e,t))}_getGridDetailEntity(t){return this.config.grid_entity?this.config.grid_entity:t>10&&this.config.grid_import_entity?this.config.grid_import_entity:t<-10&&this.config.grid_export_entity?this.config.grid_export_entity:this.config.grid_import_entity||this.config.grid_export_entity}_getBatteryDetailEntity(){return this.config.battery_entity||this.config.battery_soc_entity}_clamp(t,e=0,i=1){return Math.min(i,Math.max(e,t))}_getLogarithmicPowerRatio(t,e=8e3,i=200){const s=Math.abs(t);if(s<=0||e<=0||i<=0)return 0;const n=Math.min(s,e),o=Math.log1p(n/i),a=Math.log1p(e/i);return a>0?this._clamp(o/a):0}_getFlowMode(t,e,i,s){const n=Math.max(80,.05*t),o=t>e+n;if(e>t+n){return Math.max(i,0)>=Math.max(s,0)?"deficit_grid":"deficit_battery"}if(o){return Math.max(-s,0)>=Math.max(-i,0)?"surplus_battery":"surplus_grid"}return i>100?"deficit_grid":s>100?"deficit_battery":s<-100?"surplus_battery":i<-100?"surplus_grid":"balanced"}_getFlowStatusText(t,e,i,s,n){const o=i>10?Math.min(100,Math.round(Math.max(0,i-Math.max(0,s))/i*100)):100;switch(t){case"deficit_grid":return{title:"Netzbezug",sub:e>20?`${o}% Eigenstrom`:`${this._formatPower(Math.max(0,s))} vom Netz`};case"deficit_battery":return{title:"Batteriebetrieb",sub:`${this._formatPower(Math.max(0,n))} aus Speicher`};case"surplus_battery":return{title:"Speicher lädt",sub:`${this._formatPower(Math.abs(Math.min(0,n)))} in Batterie`};case"surplus_grid":return{title:"Einspeisung",sub:`${this._formatPower(Math.abs(Math.min(0,s)))} ins Netz`};default:return{title:"Autark",sub:e>20?"100% Direktverbrauch":"Ruhezustand"}}}_renderSurface(t,e,i,s){const n=tr[t];if(this.config.lite)return V`<div class="bg-layer" style="background-color: ${n};"></div>`;const o=e>15?(.25+.75*this._getLogarithmicPowerRatio(e,8e3,150)).toFixed(2):"0",a=i>50?(.2+.75*this._getLogarithmicPowerRatio(i,6e3,250)).toFixed(2):"0",r=i<-50?(.2+.75*this._getLogarithmicPowerRatio(-i,6e3,250)).toFixed(2):"0",l=s<-50?(.25+.7*this._getLogarithmicPowerRatio(-s,5e3,200)).toFixed(2):"0",c=s>50?(.25+.7*this._getLogarithmicPowerRatio(s,5e3,200)).toFixed(2):"0";return V`
      <div class="bg-layer" style="background-color: ${n};">
        <div class="glow glow-solar" style="background-color: #d99b16; opacity: ${o};"></div>
        <div class="glow glow-grid-import" style="background-color: #6b4cd4; opacity: ${a};"></div>
        <div class="glow glow-grid-export" style="background-color: #2678d4; opacity: ${r};"></div>
        <div class="glow glow-batt-charge" style="background-color: #1ca39c; opacity: ${l};"></div>
        <div class="glow glow-batt-discharge" style="background-color: #d46b1e; opacity: ${c};"></div>
      </div>
    `}_renderValueBig(t,e=""){const{num:i,unit:s}=this._formatPowerParts(t);return V`
      <div class="power-big ${e}">
        ${i}<span class="unit">${s}</span>
      </div>
    `}render(){var t,e;if(!this.config)return V``;const i=this.hass,s=i?Math.max(0,this._getPowerInWatts(this.config.solar_entity)):0;let n=0;if(this.config.grid_entity)n=i?this._getPowerInWatts(this.config.grid_entity):0,this.config.inverted_grid&&(n=-n);else{n=this._getPowerInWatts(this.config.grid_import_entity)-this._getPowerInWatts(this.config.grid_export_entity)}let o=this._getPowerInWatts(this.config.battery_entity);this.config.inverted_battery&&(o=-o);const a=this._clamp(this._getState(this.config.battery_soc_entity),0,100),r=this.config.autarky_entity?this._numericState(this.config.autarky_entity):void 0,l=this.config.self_consumption_entity?this._numericState(this.config.self_consumption_entity):void 0;let c=0;c=this.config.home_entity?Math.abs(this._getPowerInWatts(this.config.home_entity)):Math.max(0,s+n+o);const d=Math.max(0,n),h=Math.max(0,o),u=Math.max(0,Math.min(s,Math.max(0,c-d-h))),p=Math.max(1,u+h+d),g=c>5?Math.round(u/p*100):0,m=c>5?Math.round(h/p*100):0,f=c>5?Math.max(0,100-g-m):0,b=c>5?Math.min(100,g+m):s>5?100:0,_=Boolean(this.config.battery_entity&&""!==this.config.battery_entity||this.config.battery_soc_entity&&""!==this.config.battery_soc_entity),v=o<-15,y=o>15,x=this._getFlowMode(s,c,n,o),w=er[x],k=this._getFlowStatusText(x,s,c,n,o),$=this.config.solar_entity?null===(e=null===(t=this.hass)||void 0===t?void 0:t.states)||void 0===e?void 0:e[this.config.solar_entity]:void 0,M=this._getSolarEnergyNumbers($),S=void 0!==M.today&&M.expected&&M.expected>.05?this._clamp(M.today/M.expected*100,0,100):void 0,C=this.config.solar_entity?{entityId:this.config.solar_entity,zeroMin:!0}:void 0,E=this.config.grid_entity?{entityId:this.config.grid_entity,centered:!0,invert:Boolean(this.config.inverted_grid)}:this.config.grid_import_entity&&this.config.grid_export_entity?{entityId:this.config.grid_import_entity,secondaryEntityId:this.config.grid_export_entity,centered:!0}:void 0,T=this.config.home_entity?{entityId:this.config.home_entity,absolute:!0,zeroMin:!0}:void 0,A=this.config.solar_entity,P=this.config.home_entity,z=this._getGridDetailEntity(n),I=this._getBatteryDetailEntity(),O=this._resolveBatteryCapacityKwh(),D=void 0!==O?a/100*O:void 0;let F="";if(void 0!==O&&Math.abs(o)>=40)if(v&&a<99.5){const t=(100-a)/100*O;F=this._formatDuration(t/(Math.abs(o)/1e3))}else if(y&&a>4){const t=Math.max(0,a-4)/100*O;F=this._formatDuration(t/(Math.abs(o)/1e3))}const R=this._layoutMode(this._width,this._height),L="tiny"===R,N="small"===R;let B="mdi:battery";const H=10*Math.round(a/10);B=H<=0?"mdi:battery-outline":H>=100?"mdi:battery":`mdi:battery-${H}`,v?B="mdi:battery-arrow-up":y&&(B="mdi:battery-arrow-down");const W=a<15?"#ff8a7a":v?"#5be3d8":y?"#ffb765":"#8ec5ff",q=n<-10,j=n>10,G=q?"#7cb5ff":j?"#b49cff":"rgba(255, 255, 255, 0.5)";return V`
      <ha-card class="${R}">
        ${this._renderSurface(x,s,n,o)}

        <div class="container">
          ${L?"":V`
            <div class="header">
              <div class="header-left">
                <div class="title">${this.config.title||"Energiefluss"}</div>
              </div>
              <div class="header-right">
                ${void 0!==r?V`
                  <div class="metric-pill" @click=${t=>this._openEntityMoreInfo(this.config.autarky_entity,t)}>
                    <span class="pill-label">AUT</span>
                    <span class="pill-val">${Math.round(r)}%</span>
                  </div>
                `:""}
                ${void 0!==l?V`
                  <div class="metric-pill" @click=${t=>this._openEntityMoreInfo(this.config.self_consumption_entity,t)}>
                    <span class="pill-label">EIG</span>
                    <span class="pill-val">${Math.round(l)}%</span>
                  </div>
                `:""}
                ${N&&_?V`
                  <div class="metric-pill" @click=${t=>this._openEntityMoreInfo(I,t)}>
                    <ha-icon icon="${B}" style="--mdc-icon-size: 14px; color: ${W};"></ha-icon>
                    <span class="pill-val">${Math.round(a)}%</span>
                  </div>
                `:""}
                <div class="flow-status">
                  <span class="dot" style="background: ${w};"></span>
                  <span class="flow-status-title">${k.title}</span>
                  ${!N&&k.sub?V`<span class="flow-status-sub">· ${k.sub}</span>`:""}
                </div>
              </div>
            </div>
          `}

          <!-- 3-Column Readings + 24h Sparklines -->
          <div class="columns">
            <!-- COLUMN 1: SOLAR -->
            <div
              class="col col-solar ${A?"interactive":""}"
              role="${A?"button":"region"}"
              tabindex="${A?"0":"-1"}"
              aria-label="Solar"
              @click=${t=>this._openEntityMoreInfo(A,t)}
              @keydown=${t=>this._handleEntityKeyDown(t,A)}
            >
              <div class="col-head">
                <ha-icon icon="mdi:solar-power-variant" class="col-icon solar-tone ${s>15?"active-pulse":""}"></ha-icon>
                <span class="col-label">Solar</span>
                ${void 0===S||L?"":V`<span class="col-aux">${Math.round(S)}%</span>`}
              </div>

              <div class="col-reading">
                ${this._renderValueBig(s)}
              </div>

              ${L?"":V`
                <div class="mini-bar-row" title="${void 0!==M.today&&void 0!==M.expected?`Heute: ${this._formatEnergy(M.today)} von Prognose ${this._formatEnergy(M.expected)}`:""}">
                  <div class="mini-bar">
                    <div class="mini-bar-fill solar-fill" style="width: ${null!=S?S:s>15?100:0}%;"></div>
                  </div>
                </div>
                <div class="col-meta">
                  ${void 0!==M.today||void 0!==M.expected?V`
                    <div class="meta-pair">
                      <span class="meta-key">Heute</span>
                      <span class="meta-val">${void 0!==M.today?this._formatEnergy(M.today,!1):"--"}${void 0!==M.expected?` / ${this._formatEnergy(M.expected)}`:" kWh"}</span>
                    </div>
                  `:V`
                    <div class="meta-pair">
                      <span class="meta-key">Status</span>
                      <span class="meta-val">${s>15?"Produziert":"0 W"}</span>
                    </div>
                  `}
                </div>
              `}

              ${L||N?"":this._renderPowerChart(C,"solar-chart")}
            </div>

            <div class="col-sep"></div>

            <!-- COLUMN 2: HOME -->
            <div
              class="col col-home ${P?"interactive":""}"
              role="${P?"button":"region"}"
              tabindex="${P?"0":"-1"}"
              aria-label="Hausverbrauch"
              @click=${t=>this._openEntityMoreInfo(P,t)}
              @keydown=${t=>this._handleEntityKeyDown(t,P)}
            >
              <div class="col-head">
                <ha-icon icon="mdi:home-lightning-bolt-outline" class="col-icon home-tone"></ha-icon>
                <span class="col-label">Haus</span>
                ${L?"":V`<span class="col-aux">${b}% autark</span>`}
              </div>

              <div class="col-reading">
                ${this._renderValueBig(c,"home-big")}
              </div>

              ${L?"":V`
                <div class="mini-bar-row" title="Deckung: ${g}% Solar · ${m}% Batterie · ${f}% Netz">
                  <div class="mini-bar split-bar">
                    ${g>0?V`<div class="split-seg seg-solar" style="width: ${g}%;"></div>`:""}
                    ${m>0?V`<div class="split-seg seg-batt" style="width: ${m}%;"></div>`:""}
                    ${f>0?V`<div class="split-seg seg-grid" style="width: ${f}%;"></div>`:""}
                  </div>
                </div>
                <div class="col-meta">
                  <div class="meta-pair">
                    <span class="meta-key">Quelle</span>
                    <span class="meta-val">
                      ${b>=99?"100% Eigenstrom":b>0?`${b}% Eigen · ${f}% Netz`:"100% Netzstrom"}
                    </span>
                  </div>
                </div>
              `}

              ${L||N?"":this._renderPowerChart(T,"home-chart")}
            </div>

            <div class="col-sep"></div>

            <!-- COLUMN 3: GRID -->
            <div
              class="col col-grid ${z?"interactive":""}"
              role="${z?"button":"region"}"
              tabindex="${z?"0":"-1"}"
              aria-label="Netz"
              @click=${t=>this._openEntityMoreInfo(z,t)}
              @keydown=${t=>this._handleEntityKeyDown(t,z)}
            >
              <div class="col-head">
                <ha-icon icon="mdi:transmission-tower" class="col-icon ${q?"export-tone":j?"import-tone":""}"></ha-icon>
                <span class="col-label">${q?"Einspeisung":"Netz"}</span>
                ${L?"":V`<span class="dot mini-dot" style="margin-left: auto; background: ${G};"></span>`}
              </div>

              <div class="col-reading">
                ${this._renderValueBig(Math.abs(n))}
              </div>

              ${L?"":V`
                <div class="mini-bar-row">
                  <div class="mini-bar">
                    <div
                      class="mini-bar-fill ${q?"export-fill":"import-fill"}"
                      style="width: ${Math.round(100*this._getLogarithmicPowerRatio(n,8e3,150))}%;"
                    ></div>
                  </div>
                </div>
                <div class="col-meta">
                  <div class="meta-pair">
                    <span class="meta-key">Richtung</span>
                    <span class="meta-val">${q?"↑ Einspeisung":j?"↓ Bezug":"Ausgeglichen"}</span>
                  </div>
                </div>
              `}

              ${L||N?"":this._renderPowerChart(E,"grid-centered-chart")}
            </div>
          </div>

          <!-- BATTERY FOOTER CHIP (Large Mode) -->
          ${!_||L||N?"":V`
            <div
              class="battery-chip ${I?"interactive":""}"
              role="${I?"button":"group"}"
              tabindex="${I?"0":"-1"}"
              aria-label="Batteriespeicher"
              @click=${t=>this._openEntityMoreInfo(I,t)}
              @keydown=${t=>this._handleEntityKeyDown(t,I)}
            >
              <div class="batt-left">
                <ha-icon icon="${B}" class="batt-icon ${v||y?"active-pulse":""}" style="color: ${W};"></ha-icon>
                <div class="batt-soc-group">
                  <div class="batt-soc">${a<10?a.toFixed(1):Math.round(a)}<span class="batt-unit">%</span></div>
                  ${void 0!==D&&void 0!==O?V`
                    <div class="batt-cap">${D.toFixed(1)} / ${O.toFixed(1)} kWh</div>
                  `:""}
                </div>
              </div>

              <div class="divider"></div>

              <div class="batt-middle">
                <div class="batt-bar-head">
                  <span class="batt-state-label">
                    <span class="dot mini-dot" style="background: ${W};"></span>
                    ${v?"Lädt":y?"Entlädt":a<10?"Leer (Standby)":"Standby"}
                  </span>
                  ${F?V`<span class="batt-eta">${F}</span>`:""}
                </div>
                <div class="batt-bar-track">
                  <div
                    class="batt-bar-fill"
                    style="width: ${Math.max(2,a)}%; background: ${a<15?"linear-gradient(90deg, #ff5b4f 0%, #ff8a7a 100%)":v?"linear-gradient(90deg, #2bc4b8 0%, #6ef0e5 100%)":"linear-gradient(90deg, #4f95ff 0%, #8fbfff 100%)"};"
                  ></div>
                </div>
              </div>

              <div class="divider"></div>

              <div class="batt-right">
                <div class="batt-power-label">${v?"Ladeleistung":y?"Entnahme":"Leistung"}</div>
                <div class="batt-power-val">${Math.abs(o)>10?this._formatPower(o):"0 W"}</div>
              </div>
            </div>
          `}
        </div>
      </ha-card>
    `}static get styles(){return[o`
      :host {
        display: block;
        height: 100%;
        isolation: isolate;
      }
      ha-card {
        width: 100%;
        height: 100%;
        position: relative;
        overflow: hidden;
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: var(--ha-card-box-shadow, none);
        border: none;
        color: white;
        container-type: inline-size;
      }

      /* Surface & multi-layer glow masks (aligned with SimpleClimateCard) */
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
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.18));
      }
      .glow {
        position: absolute;
        inset: 0;
        opacity: 0;
        transition: opacity 1s ease, background-color 1s ease;
      }
      .glow-solar {
        -webkit-mask-image: radial-gradient(65% 60% at 14% 0%, #000 15%, transparent 100%);
        mask-image: radial-gradient(65% 60% at 14% 0%, #000 15%, transparent 100%);
      }
      .glow-grid-import {
        -webkit-mask-image: radial-gradient(65% 65% at 92% 18%, #000 15%, transparent 100%);
        mask-image: radial-gradient(65% 65% at 92% 18%, #000 15%, transparent 100%);
      }
      .glow-grid-export {
        -webkit-mask-image: radial-gradient(65% 65% at 92% 0%, #000 15%, transparent 100%);
        mask-image: radial-gradient(65% 65% at 92% 0%, #000 15%, transparent 100%);
      }
      .glow-batt-charge,
      .glow-batt-discharge {
        -webkit-mask-image: radial-gradient(70% 55% at 50% 100%, #000 15%, transparent 100%);
        mask-image: radial-gradient(70% 55% at 50% 100%, #000 15%, transparent 100%);
      }

      .container {
        position: relative;
        z-index: 1;
        padding: clamp(12px, 3.6cqi, 20px);
        height: 100%;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: clamp(6px, 1.8cqi, 12px);
        min-height: 0;
        overflow: hidden;
      }

      /* Header */
      .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        flex: 0 0 auto;
        min-width: 0;
      }
      .header-left {
        min-width: 0;
        flex: 0 1 auto;
      }
      .title {
        font-size: clamp(0.8rem, 3.2cqi, 1.1rem);
        font-weight: 500;
        opacity: 0.92;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .header-right {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        margin-left: auto;
      }
      .metric-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 8px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.24);
        backdrop-filter: blur(4px);
        font-size: clamp(0.6rem, 2cqi, 0.76rem);
        cursor: pointer;
        white-space: nowrap;
      }
      .pill-label {
        opacity: 0.68;
        font-weight: 500;
        letter-spacing: 0.03em;
      }
      .pill-val {
        font-weight: 500;
        font-variant-numeric: tabular-nums;
      }
      .flow-status {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
        font-size: clamp(0.66rem, 2.3cqi, 0.9rem);
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
        white-space: nowrap;
      }
      .flow-status-title {
        font-weight: 500;
      }
      .flow-status-sub {
        opacity: 0.8;
        font-weight: 300;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .dot {
        flex: 0 0 auto;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.22);
      }
      .dot.mini-dot {
        width: 7px;
        height: 7px;
      }

      /* 3-Column Grid with vertical fade-out rules */
      .columns {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 1px minmax(0, 1fr) 1px minmax(0, 1fr);
        column-gap: clamp(8px, 2.2cqi, 14px);
        align-items: stretch;
        flex: 1 1 auto;
        min-height: 0;
      }
      .col-sep {
        width: 1px;
        align-self: stretch;
        background: linear-gradient(
          to bottom,
          rgba(255, 255, 255, 0.03),
          rgba(255, 255, 255, 0.24) 25%,
          rgba(255, 255, 255, 0.24) 78%,
          rgba(255, 255, 255, 0.03)
        );
      }
      .col {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        min-width: 0;
        min-height: 0;
      }
      .col.interactive {
        cursor: pointer;
        border-radius: 8px;
      }
      .col.interactive:focus-visible {
        outline: 2px solid rgba(255, 255, 255, 0.8);
        outline-offset: 2px;
      }

      .col-head {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .col-icon {
        --mdc-icon-size: clamp(15px, 3cqi, 19px);
        width: clamp(15px, 3cqi, 19px);
        height: clamp(15px, 3cqi, 19px);
        flex: 0 0 auto;
        opacity: 0.9;
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
      }
      .col-icon.solar-tone { color: #ffd56b; }
      .col-icon.home-tone  { color: #8fe3b0; }
      .col-icon.import-tone { color: #c4b0ff; }
      .col-icon.export-tone { color: #8cc8ff; }

      .col-label {
        font-size: clamp(0.56rem, 1.9cqi, 0.72rem);
        font-weight: 500;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        opacity: 0.78;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .col-aux {
        margin-left: auto;
        font-size: clamp(0.54rem, 1.7cqi, 0.68rem);
        font-weight: 500;
        opacity: 0.78;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }

      /* Big Typographic Power Reading */
      .col-reading {
        margin-top: clamp(1px, 0.5cqi, 4px);
        min-width: 0;
      }
      .power-big {
        font-size: clamp(1.35rem, 5.6cqi, 2.35rem);
        font-weight: 200;
        line-height: 1.02;
        letter-spacing: -0.5px;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
      }
      .power-big .unit {
        font-size: clamp(0.7rem, 2.5cqi, 1.1rem);
        font-weight: 300;
        opacity: 0.78;
        margin-left: 3px;
        vertical-align: baseline;
      }

      /* Mini Progress / Source Split Bars */
      .mini-bar-row {
        margin-top: clamp(3px, 0.8cqi, 6px);
      }
      .mini-bar {
        position: relative;
        width: 100%;
        height: 4px;
        border-radius: 2px;
        background: rgba(255, 255, 255, 0.16);
        overflow: hidden;
        display: flex;
      }
      .mini-bar-fill {
        height: 100%;
        border-radius: 2px;
        transition: width 0.5s ease;
      }
      .solar-fill  { background: #ffd56b; }
      .import-fill { background: #b49cff; }
      .export-fill { background: #7cb5ff; }
      .split-seg {
        height: 100%;
        transition: width 0.5s ease;
      }
      .seg-solar { background: #ffd56b; }
      .seg-batt  { background: #5be3d8; }
      .seg-grid  { background: #b49cff; }

      .col-meta {
        margin-top: clamp(2px, 0.6cqi, 5px);
        min-width: 0;
      }
      .meta-pair {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 6px;
        font-size: clamp(0.55rem, 1.75cqi, 0.72rem);
        line-height: 1.15;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
      }
      .meta-key {
        text-transform: uppercase;
        letter-spacing: 0.03em;
        opacity: 0.65;
        flex: 0 0 auto;
      }
      .meta-val {
        font-weight: 400;
        opacity: 0.92;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-variant-numeric: tabular-nums;
      }

      /* 24h Sparkline Tile inside each column */
      .stat-chart-wrap {
        margin-top: clamp(4px, 1cqi, 8px);
        background: rgba(0, 0, 0, 0.24);
        border-radius: 10px;
        padding: 5px 8px 4px;
        backdrop-filter: blur(4px);
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }
      .stat-chart {
        width: 100%;
        height: clamp(24px, 5.5cqi, 34px);
        position: relative;
      }
      .stat-chart-canvas {
        width: 100%;
        height: 100%;
        display: block;
      }
      .chart-scale {
        display: flex;
        justify-content: space-between;
        font-size: clamp(0.5rem, 1.55cqi, 0.65rem);
        font-weight: 500;
        opacity: 0.72;
        line-height: 1.1;
        font-variant-numeric: tabular-nums;
      }
      .chart-scale span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .stat-chart-empty {
        margin-top: 6px;
        height: 36px;
        border-radius: 10px;
        background: rgba(0, 0, 0, 0.18);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.65rem;
        opacity: 0.6;
      }

      /* Battery Control Chip (matches SimpleClimateCard .targets style) */
      .battery-chip {
        display: flex;
        align-items: center;
        gap: clamp(8px, 2cqi, 14px);
        background: rgba(0, 0, 0, 0.26);
        border-radius: 16px;
        padding: 7px clamp(10px, 2.8cqi, 14px);
        backdrop-filter: blur(4px);
        flex: 0 0 auto;
        min-width: 0;
      }
      .battery-chip.interactive {
        cursor: pointer;
      }
      .batt-left {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 0 0 auto;
      }
      .batt-icon {
        --mdc-icon-size: clamp(18px, 3.4cqi, 22px);
        width: clamp(18px, 3.4cqi, 22px);
        height: clamp(18px, 3.4cqi, 22px);
        flex: 0 0 auto;
      }
      .batt-soc-group {
        display: flex;
        flex-direction: column;
        line-height: 1.1;
      }
      .batt-soc {
        font-size: clamp(0.85rem, 2.8cqi, 1.1rem);
        font-weight: 400;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .batt-unit {
        font-size: 0.75em;
        opacity: 0.8;
        margin-left: 1px;
      }
      .batt-cap {
        font-size: clamp(0.52rem, 1.6cqi, 0.66rem);
        opacity: 0.68;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }

      .divider {
        width: 1px;
        height: 26px;
        flex: 0 0 auto;
        background: linear-gradient(
          to bottom,
          rgba(255, 255, 255, 0.04),
          rgba(255, 255, 255, 0.28) 30%,
          rgba(255, 255, 255, 0.28) 78%,
          rgba(255, 255, 255, 0.04)
        );
      }

      .batt-middle {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .batt-bar-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        font-size: clamp(0.58rem, 1.85cqi, 0.74rem);
        line-height: 1.1;
      }
      .batt-state-label {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .batt-eta {
        opacity: 0.78;
        font-weight: 400;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .batt-bar-track {
        width: 100%;
        height: 5px;
        background: rgba(255, 255, 255, 0.16);
        border-radius: 3px;
        overflow: hidden;
      }
      .batt-bar-fill {
        height: 100%;
        border-radius: 3px;
        transition: width 0.5s ease;
      }

      .batt-right {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        flex: 0 0 auto;
        line-height: 1.15;
      }
      .batt-power-label {
        font-size: clamp(0.5rem, 1.6cqi, 0.64rem);
        text-transform: uppercase;
        letter-spacing: 0.03em;
        opacity: 0.68;
        white-space: nowrap;
      }
      .batt-power-val {
        font-size: clamp(0.75rem, 2.3cqi, 0.95rem);
        font-weight: 400;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }

      .active-pulse {
        filter: drop-shadow(0 0 4px rgba(255, 213, 107, 0.55));
      }

      /* Small & Tiny Modes */
      ha-card.small .container {
        padding: 10px 14px;
        gap: 6px;
      }
      ha-card.tiny .container {
        padding: 8px 12px;
        justify-content: center;
      }
      ha-card.tiny .power-big {
        font-size: clamp(1rem, 5cqi, 1.35rem);
      }
    `,_t]}}customElements.get("slick-energy-flow-card")||customElements.define("slick-energy-flow-card",ir);class sr extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:{...this._config,...t.detail.value}},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return V``;return V`<ha-form .hass=${this.hass} .data=${this._config} .schema=${[{name:"title",label:"Titel",selector:{text:{}}},{name:"lite",label:"Lite-Modus (einfarbig, ohne Animationen – für schwache Wandtablets)",selector:{boolean:{}}},{name:"solar_entity",label:"Solar Leistung (W / kW)",selector:{entity:{domain:"sensor"}}},{name:"solar_today_energy_entity",label:"Solar Erzeugt heute (kWh, optional)",selector:{entity:{domain:"sensor"}}},{name:"solar_total_energy_entity",label:"Solar Gesamtzähler (optional, berechnet heute ab 0 Uhr)",selector:{entity:{domain:"sensor"}}},{name:"solar_expected_energy_entity",label:"Solar Prognose heute (kWh, optional)",selector:{entity:{domain:"sensor"}}},{name:"solar_remaining_energy_entity",label:"Solar Prognose Rest heute (kWh, optional)",selector:{entity:{domain:"sensor"}}},{name:"home_entity",label:"Haus Verbrauch (optional, sonst berechnet)",selector:{entity:{domain:"sensor"}}},{name:"grid_entity",label:"Netz Leistung kombiniert (+ Bezug / - Einspeisung)",selector:{entity:{domain:"sensor"}}},{name:"grid_import_entity",label:"Netz Bezug separat (optional, falls kein kombinierter Sensor)",selector:{entity:{domain:"sensor"}}},{name:"grid_export_entity",label:"Netz Einspeisung separat (optional)",selector:{entity:{domain:"sensor"}}},{name:"battery_entity",label:"Batterie Leistung (optional, + Entladen / - Laden)",selector:{entity:{domain:"sensor"}}},{name:"battery_soc_entity",label:"Batterie Ladestand % (optional)",selector:{entity:{domain:"sensor"}}},{name:"battery_capacity_entity",label:"Batterie Kapazität Sensor (Wh / kWh, optional)",selector:{entity:{domain:"sensor"}}},{name:"autarky_entity",label:"Autarkiegrad % (optional)",selector:{entity:{domain:"sensor"}}},{name:"self_consumption_entity",label:"Eigenverbrauch % (optional)",selector:{entity:{domain:"sensor"}}},{name:"inverted_grid",label:"Netz-Vorzeichen umkehren (aktivieren wenn + Einspeisung ist)",selector:{boolean:{}}},{name:"inverted_battery",label:"Batterie-Vorzeichen umkehren (aktivieren wenn + Laden ist)",selector:{boolean:{}}}]} .computeLabel=${t=>t.label} @value-changed=${this._valueChanged}></ha-form>`}}customElements.get("slick-energy-flow-card-editor")||customElements.define("slick-energy-flow-card-editor",sr),window.customCards=window.customCards||[],window.customCards.push({type:"slick-energy-flow-card",name:"Slick Energy Flow",preview:!0,description:"Modern energy flow visualization."});console.info("%c PERSON-CARD %c 0.3.0 ","color: white; background: #9c27b0; font-weight: 700;","color: #9c27b0; background: white; font-weight: 700;");class nr extends lt{constructor(){super(...arguments),this._entityIds=new Set}static get properties(){return{hass:{attribute:!1},config:{state:!0}}}static getConfigElement(){return document.createElement("slick-person-card-editor")}static getStubConfig(t){let e=[];return(null==t?void 0:t.states)&&(e=Object.keys(t.states).filter(t=>t.startsWith("person."))),{type:"custom:slick-person-card",people:e,layout:"wrap",align:"end",size:38,show_status_dot:!0}}getCardSize(){return 1}getGridOptions(){return{rows:1,columns:4,min_rows:1,min_columns:2}}getLayoutOptions(){return{grid_rows:1,grid_columns:2,grid_min_rows:1,grid_min_columns:1}}setConfig(t){if(!t)throw new Error("Invalid configuration");const e={layout:"wrap",align:"end",size:38,show_status_dot:!0,...t};if(!e.entity||e.people&&0!==e.people.length||(e.people=[e.entity]),e.layout&&!["wrap","horizontal"].includes(e.layout))throw new Error("layout must be wrap or horizontal");if(e.align&&!["start","center","end"].includes(e.align))throw new Error(`Invalid align: ${e.align}`);this.config=e,this._entityIds=ht(this.config)}shouldUpdate(t){return ut(t,this.hass,this._entityIds)}_openMoreInfo(t,e){null==e||e.stopPropagation(),this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_handleKeyDown(t,e){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._openMoreInfo(e,t))}_formatStateLabel(t){var e,i;if("function"==typeof(null===(e=this.hass)||void 0===e?void 0:e.localize)){const e=this.hass.localize(`component.person.entity_component._.state.${t}`);if(e)return e}const s=((null===(i=this.hass)||void 0===i?void 0:i.language)||navigator.language||"de").toLowerCase().startsWith("de");return"home"===t?s?"Zuhause":"Home":"not_home"===t?s?"Abwesend":"Away":t}render(){if(!this.config||!this.hass)return V``;const t=this.config.people||[];if(0===t.length)return V``;const e=Math.max(28,Math.min(64,Number(this.config.size)||38)),i="horizontal"===this.config.layout,s=this.config.align||"end",n=!1!==this.config.show_status_dot;return V`
      <div
        class="person-container ${i?"horizontal":"wrap"} align-${s}"
        style="--person-size: ${e}px;"
      >
        ${t.map(t=>{var e,i;const s=this.hass.states[t];if(!s)return V`
              <div class="person-badge away missing" title="${t}" aria-label="${t}">
                <span class="initials">?</span>
              </div>
            `;const o=s.state||"unknown",a="home"===o,r=!a&&!["not_home","away","unknown","unavailable"].includes(o),l=a?"home":r?"zone":"away",c=String((null===(e=s.attributes)||void 0===e?void 0:e.friendly_name)||t.replace(/^[^.]+\./,"")),d="string"==typeof(null===(i=s.attributes)||void 0===i?void 0:i.entity_picture)&&""!==s.attributes.entity_picture.trim()?s.attributes.entity_picture:null,h=`${c} · ${this._formatStateLabel(o)}`;return V`
            <div
              class="person-badge ${l}"
              role="button"
              tabindex="0"
              title="${h}"
              aria-label="${h}"
              @click=${e=>this._openMoreInfo(t,e)}
              @keydown=${e=>this._handleKeyDown(e,t)}
            >
              <div
                class="avatar ${d?"has-picture":"no-picture"}"
                style="${d?`background-image: url('${d}');`:""}"
              >
                ${d?"":V`<span class="initials">${function(t){const e=t.trim().split(/\s+/).filter(Boolean);return 0===e.length?"?":1===e.length?e[0].slice(0,2).toUpperCase():`${e[0][0]}${e[e.length-1][0]}`.toUpperCase()}(c)}</span>`}
              </div>

              ${n&&(a||r)?V`
                <span class="status-dot ${l}"></span>
              `:""}
            </div>
          `})}
      </div>
    `}}nr.styles=o`
    :host {
      display: block;
      height: 100%;
    }

    .person-container {
      display: flex;
      gap: 8px;
      align-items: center;
      height: 100%;
      box-sizing: border-box;
      padding: 6px 8px;
    }
    .person-container.wrap {
      flex-wrap: wrap;
      align-content: center;
    }
    .person-container.horizontal {
      flex-wrap: nowrap;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
    }
    .person-container.horizontal::-webkit-scrollbar {
      display: none;
    }

    .person-container.align-start {
      justify-content: flex-start;
    }
    .person-container.align-center {
      justify-content: center;
    }
    .person-container.align-end {
      justify-content: flex-end;
    }

    .person-badge {
      position: relative;
      width: var(--person-size, 38px);
      height: var(--person-size, 38px);
      border-radius: 50%;
      flex: 0 0 auto;
      cursor: pointer;
      box-sizing: border-box;
      transition: transform 0.18s ease, opacity 0.25s ease;
      user-select: none;
    }
    .person-badge.missing {
      cursor: default;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(31, 46, 59, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: rgba(255, 255, 255, 0.6);
    }
    .person-badge:focus-visible {
      outline: 2px solid rgba(255, 255, 255, 0.85);
      outline-offset: 2px;
    }
    .person-badge:hover {
      transform: scale(1.05);
    }
    .person-badge:active {
      transform: scale(0.94);
    }

    .avatar {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      box-sizing: border-box;
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border: 1.5px solid rgba(255, 255, 255, 0.24);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.28);
      transition: filter 0.3s ease, border-color 0.3s ease, opacity 0.3s ease;
    }

    .avatar.no-picture {
      background: linear-gradient(155deg, #2b4559 0%, #1a2a38 100%);
      color: rgba(255, 255, 255, 0.92);
    }

    .person-badge.home .avatar {
      filter: grayscale(0%);
      border-color: rgba(143, 227, 176, 0.65);
    }

    .person-badge.zone .avatar {
      filter: grayscale(35%) brightness(0.92);
      border-color: rgba(124, 181, 255, 0.55);
    }

    .person-badge.away .avatar {
      filter: grayscale(100%) brightness(0.76);
      border-color: rgba(255, 255, 255, 0.16);
      opacity: 0.78;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
    }

    .initials {
      font-size: calc(var(--person-size, 38px) * 0.36);
      font-weight: 500;
      letter-spacing: 0.02em;
      line-height: 1;
    }

    .status-dot {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      box-sizing: border-box;
      border: 2px solid #121820;
      pointer-events: none;
    }
    .status-dot.home {
      background: #8fe3b0;
    }
    .status-dot.zone {
      background: #7cb5ff;
    }
  `,customElements.get("slick-person-card")||customElements.define("slick-person-card",nr);class or extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){const e={...t};!e.entity||e.people&&0!==e.people.length||(e.people=[e.entity]),this._config=e}_valueChanged(t){if(!this._config||!this.hass)return;const e={...this._config,...t.detail.value};this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return V``;return V`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${[{name:"people",label:"Personen",selector:{entity:{domain:["person","device_tracker"],multiple:!0}}},{name:"layout",label:"Layout",selector:{select:{mode:"dropdown",options:[{value:"wrap",label:"Mehrzeilig (Wrap)"},{value:"horizontal",label:"Horizontal (Scroll)"}]}}},{name:"align",label:"Ausrichtung",selector:{select:{mode:"dropdown",options:[{value:"end",label:"Rechtsbündig (Standard)"},{value:"center",label:"Zentriert"},{value:"start",label:"Linksbündig"}]}}},{name:"size",label:"Größe (px)",selector:{number:{mode:"box",min:28,max:64}}},{name:"show_status_dot",label:"Status-Punkt anzeigen (Zuhause / Zone)",selector:{boolean:{}}}]}
        .computeLabel=${t=>t.label||t.name}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}customElements.get("slick-person-card-editor")||customElements.define("slick-person-card-editor",or),window.customCards=window.customCards||[],window.customCards.push({type:"slick-person-card",name:"Slick Person",preview:!0,description:"Compact circular person presence badges."}),window.customBadges=window.customBadges||[],window.customBadges.push({type:"slick-person-card",name:"Slick Person Badge",description:"Compact circular person presence badges.",preview:!0});console.info("%c VACUUM-CARD %c 0.2.0 ","color: white; background: #673ab7; font-weight: 700;","color: #673ab7; background: white; font-weight: 700;");class ar extends lt{constructor(){super(...arguments),this._tempTime=null,this._touchStartState=null,this._discoveredBatteryEntity=null,this._discoveredRoomEntity=null,this._deviceAreaName=null,this._discoveryAttempted=!1,this._swipeOffset=0,this._isSwiping=!1,this._swipeStartX=0,this._isTriggered=!1,this._isCompact=!1,this._isShort=!1,this._isTiny=!1,this._inputStartY=0,this._inputTargetString=null,this._isDragging=!1}static get properties(){return{hass:{attribute:!1},config:{state:!0},_tempTime:{state:!0},_discoveredBatteryEntity:{state:!0},_discoveredRoomEntity:{state:!0},_deviceAreaName:{state:!0},_swipeOffset:{state:!0},_isCompact:{state:!0},_isShort:{state:!0},_isTiny:{state:!0},_isTriggered:{state:!0}}}connectedCallback(){super.connectedCallback(),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const t=e.contentRect.width,i=e.contentRect.height;this._isCompact=t<300,this._isShort=i<180,this._isTiny=i<100}}),this._resizeObserver.observe(this)}disconnectedCallback(){this._resizeObserver&&this._resizeObserver.disconnect(),super.disconnectedCallback()}static getStubConfig(){return{type:"custom:slick-vacuum-card",entity:"vacuum.robotic_vacuum_cleaner",start_button_entity:"input_button.start_vacuum_eg",automation_entity:"automation.bodenreinigung_erdgeschoss",schedule_time_entity:"input_datetime.staubsauger_start"}}static getConfigElement(){return document.createElement("slick-vacuum-card-editor")}setConfig(t){if(!t)throw new Error("Invalid configuration");if(!t.entity)throw new Error("Entity is required");this.config&&this.config.entity!==t.entity&&(this._discoveredBatteryEntity=null,this._discoveredRoomEntity=null,this._deviceAreaName=null,this._discoveryAttempted=!1),this.config=t}shouldUpdate(t){return!(!this.config||!this.hass)}updated(t){var e;super.updated(t),this._discoveredBatteryEntity&&this._discoveredRoomEntity&&this._deviceAreaName||this._discoveryAttempted||!this.hass||!(null===(e=this.config)||void 0===e?void 0:e.entity)||(this._discoveryAttempted=!0,this._fetchRelatedEntities())}async _fetchRelatedEntities(){try{const t=await this.hass.callWS({type:"search/related",item_type:"entity",item_id:this.config.entity});if(!t||!t.device||0===t.device.length)return;const e=t.device[0];if(this.hass.devices&&this.hass.areas){const t=this.hass.devices[e];if(t&&t.area_id){const e=this.hass.areas[t.area_id];e&&e.name&&(this._deviceAreaName=e.name,console.debug("VacuumCard: Discovered device area",this._deviceAreaName))}}const i=await this.hass.callWS({type:"search/related",item_type:"device",item_id:e});if(!i||!i.entity)return;const s=i.entity;if(!this._discoveredBatteryEntity){const t=s.filter(t=>{const e=this.hass.states[t];return!!t.startsWith("sensor.")&&(!!e&&("battery"===e.attributes.device_class||!!t.includes("battery")))});if(t.length>0){const e=t.find(t=>"battery"===this.hass.states[t].attributes.device_class)||t[0];this._discoveredBatteryEntity=e,console.debug("VacuumCard: Discovered battery entity",e)}}if(!this._discoveredRoomEntity){const t=s.filter(t=>{const e=this.hass.states[t];if(!t.startsWith("sensor."))return!1;if(!e)return!1;const i=t.toLowerCase();return i.includes("room")||i.includes("raum")||i.includes("zone")||i.includes("aktueller_raum")});t.length>0&&(this._discoveredRoomEntity=t[0],console.debug("VacuumCard: Discovered room entity",this._discoveredRoomEntity))}}catch(t){console.warn("VacuumCard: Error discovering related entities",t)}}_getActionMode(){const t=this.hass.states[this.config.entity];return t?["cleaning","error","paused"].includes(t.state)?"return":"docked"===t.state?"start":"none":"none"}_checkAutomationButtonVisibility(){return!!this.config.automation_entity}_handleStartClean(t){t&&t.stopPropagation(),this.config.start_button_entity?this.hass.callService("input_button","press",{entity_id:this.config.start_button_entity}):this.hass.callService("vacuum","start",{entity_id:this.config.entity})}_handleReturnHome(t){t&&t.stopPropagation(),this.hass.callService("vacuum","return_to_base",{entity_id:this.config.entity})}_handleMoreInfo(t){if(t.composedPath().some(t=>t.classList&&t.classList.contains("actions")))return;const e=new CustomEvent("hass-more-info",{detail:{entityId:this.config.entity},bubbles:!0,composed:!0});this.dispatchEvent(e)}_handleToggleAutomation(t){t&&t.stopPropagation(),this.config.automation_entity&&this.hass.callService("automation","toggle",{entity_id:this.config.automation_entity})}_getDateTimeParts(){if(!this.config.schedule_time_entity)return null;const t=this.hass.states[this.config.schedule_time_entity];if(!t)return null;let{hour:e,minute:i}=t.attributes;if(void 0===e||void 0===i){const s=t.state.split(":");if(!(s.length>=2))return null;e=parseInt(s[0]),i=parseInt(s[1])}return{hour:e,minute:i}}_onInputStart(t,e){if(0!==t.button&&1!==t.buttons)return;t.currentTarget.setPointerCapture(t.pointerId),this._isDragging=!0,this._inputStartY=t.clientY,this._inputTargetString=e;const i=this._getDateTimeParts();i&&(this._touchStartState=i,this._tempTime={...i})}_onInputMove(t){if(!(this._isDragging&&this._inputTargetString&&this._touchStartState&&this._tempTime))return;t.preventDefault();const e=t.clientY,i=this._inputStartY-e,s=Math.round(i/15);if(0!==s)if("hour"===this._inputTargetString){let t=(this._touchStartState.hour+s)%24;t<0&&(t+=24),this._tempTime={...this._tempTime,hour:t}}else{let t=(this._touchStartState.minute+s)%60;t<0&&(t+=60),this._tempTime={...this._tempTime,minute:t}}}_onInputEnd(t){if(!this._isDragging)return;this._isDragging=!1;if(t.currentTarget.releasePointerCapture(t.pointerId),!this._inputTargetString||!this._tempTime)return void this._cleanupInput();const{hour:e,minute:i}=this._tempTime,s=`${e.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}:00`;this.hass.callService("input_datetime","set_datetime",{entity_id:this.config.schedule_time_entity,time:s}),this._cleanupInput()}_cleanupInput(){this._inputTargetString=null,this._tempTime=null,this._touchStartState=null}_onSwipeStart(t){if(0!==t.button&&1!==t.buttons)return;t.currentTarget.setPointerCapture(t.pointerId),this._isSwiping=!0,this._swipeStartX=t.clientX,this._swipeOffset=0}_onSwipeMove(t){if(!this._isSwiping)return;const e=t.currentTarget,i=e.parentElement;if(!i)return;const s=t.clientX-this._swipeStartX,n=i.clientWidth-e.clientWidth-8,o=Math.max(0,Math.min(s,n));this._swipeOffset=o}_onSwipeEnd(t){if(!this._isSwiping)return;this._isSwiping=!1;const e=t.currentTarget;e.releasePointerCapture(t.pointerId);const i=e.parentElement;if(i){const t=i.clientWidth-e.clientWidth-8;if(this._swipeOffset>.9*t&&!this._isTriggered){const t=this._getActionMode();this._isTriggered=!0,"start"===t?this._handleStartClean():"return"===t&&this._handleReturnHome(),navigator.vibrate&&navigator.vibrate(50),setTimeout(()=>{this._isTriggered=!1,this._swipeOffset=0},4e3)}}this._isTriggered||(this._swipeOffset=0)}_getStatusIcon(t){switch(t){case"cleaning":default:return"mdi:robot-vacuum";case"docked":return"mdi:robot-vacuum-off";case"returning":return"mdi:home-import-outline";case"error":return"mdi:alert-circle";case"paused":return"mdi:pause-circle";case"idle":return"mdi:robot-vacuum-variant"}}_getStatusLabel(t){switch(t){case"cleaning":return"Cleaning";case"docked":return"Docked";case"returning":return"Returning";case"error":return"Error";case"paused":return"Paused";case"idle":return"Idle";default:return t}}render(){var t;if(!this.config||!this.hass)return V``;const e=this.hass.states[this.config.entity];if(!e)return V`<div>Vacuum not found</div>`;const i=e.state,s=e.attributes;let n=null;if(this._discoveredBatteryEntity){const t=this.hass.states[this._discoveredBatteryEntity];t&&!isNaN(parseFloat(t.state))&&(n=Math.round(parseFloat(t.state)))}if(null===n){const t=void 0!==s.battery_level?s.battery_level:s.battery;if(void 0!==t){const e=parseFloat(t);isNaN(e)||(n=Math.round(e))}}let o="mdi:battery-unknown";null!==n&&(o=n>=90?"mdi:battery":n>=70?"mdi:battery-80":n>=50?"mdi:battery-50":n>=30?"mdi:battery-40":"mdi:battery-20");const a=this._getStatusLabel(i);let r=null;if(this._discoveredRoomEntity){const t=this.hass.states[this._discoveredRoomEntity];t&&t.state&&"unknown"!==t.state&&"unavailable"!==t.state&&(r=t.state)}!r&&this._deviceAreaName&&(r=this._deviceAreaName);const l=s.friendly_name||this.config.entity,c=[s.cleaned_area?`${s.cleaned_area} m²`:null,s.cleaning_time?`${s.cleaning_time} min`:null].filter(Boolean).join(" • ");let d="--",h="--";if(this._tempTime)d=this._tempTime.hour.toString().padStart(2,"0"),h=this._tempTime.minute.toString().padStart(2,"0");else{const t=this._getDateTimeParts();t&&(d=t.hour.toString().padStart(2,"0"),h=t.minute.toString().padStart(2,"0"))}const u=this.config.automation_entity?null===(t=this.hass.states[this.config.automation_entity])||void 0===t?void 0:t.state:"off";let p="rgba(55, 71, 79, 0.25)";["cleaning","returning"].includes(i)?p="rgba(33, 150, 243, 0.25)":"error"===i&&(p="rgba(244, 67, 54, 0.25)");let g="rgba(158, 158, 158, 0.25)";null!==n&&(g=n>=80?"rgba(76, 175, 80, 0.25)":n>=40?"rgba(255, 193, 7, 0.25)":"rgba(244, 67, 54, 0.25)");const m=getComputedStyle(document.body).getPropertyValue("--ha-card-background")||"#fff",f=this._getActionMode();return V`
      <div class="vacuum-card-container ${this._isTiny?"tiny":this._isShort?"short":""}" 
           style="background: linear-gradient(to bottom, ${p} 0%, ${g} 100%), ${m};"
           @click=${this._handleMoreInfo}>
        <div class="header">
          <div class="icon-container state-${i}">
            <ha-icon icon="${this._getStatusIcon(i)}"></ha-icon>
          </div>
          <div class="info">
             <div class="status">${l}</div>
             ${this._isShort?V`
                 <!-- Short Mode: Condensed Info -->
                 <div class="room" style="font-size: 0.9rem; opacity: 0.8;">
                    ${a} 
                    ${null!==n?V` • ${n}%`:""}
                 </div>
             `:V`
                 <div class="room">${a} ${r?V`${r}`:""}</div>
                 <div class="battery">
                   ${null!==n?V`<ha-icon icon="${o}"></ha-icon> ${n}%`:""} 
                   ${!r&&s.fan_speed?`• ${s.fan_speed}`:""}
                 </div>
                 ${c?V`<div class="stats">${c}</div>`:""}
             `}
          </div>
        </div>

        <div class="actions">
          ${"none"===f||this._isTriggered?"":this._isCompact?V`
            <div class="action-btn ${"start"===f?"start-btn":"return-btn"}" 
                 @click=${"start"===f?this._handleStartClean:this._handleReturnHome}>
                <ha-icon icon="${"start"===f?"mdi:play":"mdi:home-import-outline"}"></ha-icon>
            </div>
          `:V`
            <div class="swipe-slider ${"return"===f?"return-mode":""}">
               <div class="slide-track" style="opacity: ${Math.max(0,1-this._swipeOffset/150)}">
                   ${"start"===f?"Slide to Start":"Slide to Return"}
               </div>
               <div class="slide-handle"
                    style="transform: translateX(${this._swipeOffset}px); opacity: ${Math.max(.1,1-this._swipeOffset/250)}"
                    @pointerdown=${this._onSwipeStart}
                    @pointermove=${this._onSwipeMove}
                    @pointerup=${this._onSwipeEnd}
                    @pointercancel=${this._onSwipeEnd}>
                  <ha-icon icon="${"mdi:arrow-right"}"></ha-icon>
               </div>
             </div>
          `}
          
          ${this._isTriggered?V`
             <div class="swipe-slider triggered">
                 <div class="dots-loader">
                    <div class="dot"></div>
                    <div class="dot"></div>
                    <div class="dot"></div>
                 </div>
             </div>
          `:""}

          ${this.config.schedule_time_entity&&!this._isShort?V`
            <div class="time-picker">
              <div class="time-label">SCHEDULE</div>
              <div class="time-values">
                <div class="time-inputs">
                    <div class="time-column" 
                         @pointerdown=${t=>this._onInputStart(t,"hour")}
                         @pointermove=${t=>this._onInputMove(t)}
                         @pointerup=${t=>this._onInputEnd(t)}
                         @pointercancel=${t=>this._onInputEnd(t)}>
                      ${d}
                    </div>
                    <div class="time-sep">:</div>
                    <div class="time-column"
                         @pointerdown=${t=>this._onInputStart(t,"minute")}
                         @pointermove=${t=>this._onInputMove(t)}
                         @pointerup=${t=>this._onInputEnd(t)}
                         @pointercancel=${t=>this._onInputEnd(t)}>
                      ${h}
                    </div>
                </div>

                ${this._checkAutomationButtonVisibility()?V`
                    <div class="sparkle-btn ${"on"===u?"active":""}" 
                         @click=${this._handleToggleAutomation}>
                       <ha-icon icon="mdi:auto-fix"></ha-icon>
                    </div>
                 `:""}
              </div>
            </div>
          `:""}
        </div>
      </div>
    `}}ar.styles=o`
    :host {
      display: block;
      height: 100%;
      /* Host acts as a container but visual styles move to inner div for gradient control */
    }

    .vacuum-card-container {
      background: var(--ha-card-background, var(--card-background-color, #fff));
      box-shadow: var(--ha-card-box-shadow, 0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12));
      border-radius: var(--ha-card-border-radius, 12px);
      color: var(--primary-text-color);
      padding: clamp(12px, 3%, 20px);
      display: flex;
      flex-direction: column;
      gap: 8px;
      height: 100%;
      box-sizing: border-box;
      cursor: pointer;
      justify-content: space-between;
      overflow: hidden;
    }

    .vacuum-card-container.short {
        padding: 8px 12px;
        gap: 4px;
    }
    
    .vacuum-card-container.short .header {
        gap: 8px;
    }

    /* Tiny Mode (1-row) */
    .vacuum-card-container.tiny {
        flex-direction: row;
        align-items: center;
        padding: 8px 12px;
        gap: 12px;
    }

    .vacuum-card-container.tiny .header {
        gap: 12px;
        margin: 0;
        min-height: 0;
        flex: 1;
    }

    .vacuum-card-container.tiny .icon-container {
        width: 32px;
        height: 32px;
    }
    
    .vacuum-card-container.tiny .icon-container ha-icon {
        --mdc-icon-size: 18px;
    }

    .vacuum-card-container.tiny .info {
        display: flex;
        flex-direction: column;
        justify-content: center;
    }

    .vacuum-card-container.tiny .status {
        font-size: clamp(0.75rem, 2.5cqi, 0.9rem);
        line-height: 1.1;
    }
    
    .vacuum-card-container.tiny .room {
        font-size: clamp(0.6rem, 2cqi, 0.75rem);
        line-height: 1.1;
        opacity: 0.8;
    }

    .vacuum-card-container.tiny .actions {
        /* Allow expansion for slider, but minimal for button */
        flex: 1 0 auto;
        display: flex;
        justify-content: flex-end;
        margin-left: 12px;
        min-width: 0;
    }

    .vacuum-card-container.tiny .swipe-slider {
        height: 36px;
        font-size: clamp(0.7rem, 2cqi, 0.9rem);
    }

    .vacuum-card-container.tiny .action-btn {
        width: 32px; /* Small circle button */
        height: 32px;
        margin: 0;
        padding: 0;
        border-radius: 50%;
        flex: 0 0 32px; /* Rigid width */
    }

    .vacuum-card-container.short .action-btn {
        height: 32px;
        min-height: 32px;
    }

    .vacuum-card-container.short .icon-container {
        width: 36px;
        height: 36px;
    }
    
    .vacuum-card-container.short .status {
        font-size: clamp(0.8rem, 2.5cqi, 1rem);
    }
    
    .actions {
        cursor: default;
        flex-shrink: 0; /* Prevent crushing actions */
    }

    .header {
      display: flex;
      align-items: center;
      gap: 16px;
      min-height: 0;
      flex: 1;
    }

    .icon-container {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: rgba(var(--rgb-primary-text-color), 0.05);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--paper-item-icon-color, #44739e);
    }
    
    .icon-container ha-icon {
        --mdc-icon-size: 24px;
    }
    
    .icon-container.state-cleaning {
      background: rgba(var(--rgb-primary-color), 0.2);
      color: var(--primary-color);
      animation: pulse 2s infinite;
    }

    .icon-container.state-error {
      background: rgba(var(--error-color, #db4437), 0.2);
      color: var(--error-color, #db4437);
    }

    .info {
      flex: 1;
      min-width: 0; /* Crucial for text-overflow to work in flex child */
    }

    .status {
      font-size: clamp(0.9rem, 3cqi, 1.3rem);
      font-weight: 300;
      line-height: 1.4;
      white-space: nowrap; 
      overflow: hidden; 
      text-overflow: ellipsis;
    }

    .room {
      font-size: clamp(0.75rem, 2.5cqi, 1rem);
      font-weight: 300;
      opacity: 0.9;
      line-height: 1.2;
      white-space: nowrap; 
      overflow: hidden; 
      text-overflow: ellipsis;
    }

    .battery {
      font-size: clamp(0.7rem, 2cqi, 0.9rem);
      opacity: 0.7;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .stats {
      font-size: clamp(0.7rem, 2cqi, 0.9rem);
      opacity: 0.7;
      margin-top: 4px;
    }
    
    .battery ha-icon {
        --mdc-icon-size: 16px;
    }

    .actions {
      display: flex;
      gap: 12px;
      align-items: center;
      justify-content: space-between; /* Spread them out */
    }
    
    .action-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: rgba(var(--rgb-primary-text-color), 0.05);
      border-radius: 12px; /* Match others */
      padding: 0 16px;
      cursor: pointer;
      height: 50px; /* Match slider */
      transition: background 0.2s;
      margin-right: 8px;
      flex: 1;
    }

    .start-btn {
       color: var(--primary-text-color);
       background: rgba(var(--rgb-primary-text-color), 0.05); /* Glassy Grey */
       backdrop-filter: blur(5px);
       border: 1px solid rgba(255,255,255,0.1);
       box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    
    .start-btn:active {
       background: rgba(var(--rgb-primary-text-color), 0.1);
       box-shadow: inset 0 2px 4px rgba(0,0,0,0.1);
       transform: translateY(1px);
    }
    
    .return-btn {
       color: var(--primary-text-color);
       background: rgba(var(--rgb-primary-text-color), 0.05); /* Glassy Grey */
       backdrop-filter: blur(5px);
       border: 1px solid rgba(255,255,255,0.1);
       box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    
    .return-btn:active {
       background: rgba(var(--rgb-primary-text-color), 0.1);
       box-shadow: inset 0 2px 4px rgba(0,0,0,0.1);
       transform: translateY(1px);
    }

    .swipe-slider {
        position: relative;
        height: 50px;
        background: rgba(0,0,0,0.1); 
        box-shadow: inset 0 1px 3px rgba(0,0,0,0.15); /* Pressed in track */
        border-radius: 12px;
        overflow: hidden;
        flex: 1; 
        display: flex;
        align-items: center;
        backdrop-filter: blur(5px);
        margin-right: 8px; /* gap with time picker */
        transition: background 0.2s;
    }
    
    .swipe-slider.triggered {
        justify-content: center;
        opacity: 0.9;
    }
    
    .swipe-slider.return-mode {
        background: rgba(0,0,0,0.15); /* Slightly darker/visible for return */
        box-shadow: inset 0 1px 3px rgba(0,0,0,0.15);
    }
    
    /* Ensure handle override is removed or neutral so it matches default glass style */
    .swipe-slider.return-mode .slide-handle {
        /* No specific override needed if we use the same glass style */
    }

    .slide-track {
        width: 100%;
        text-align: center;
        color: var(--secondary-text-color);
        font-size: clamp(0.7rem, 2cqi, 0.9rem);
        font-weight: 300;
        letter-spacing: 0.5px;
        pointer-events: none;
        user-select: none;
        opacity: 0.8;
        padding-left: 42px; /* Offset for handle start pos */
        transition: opacity 0.1s;
    }

    .slide-handle {
        position: absolute;
        left: 4px;
        top: 4px;
        bottom: 4px;
        width: 42px;
        
        /* Glass Style */
        background: rgba(255, 255, 255, 0.15);
        backdrop-filter: blur(4px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--primary-text-color); 
        cursor: grab;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        touch-action: none; 
        z-index: 2;
    }
    
    .slide-handle:active {
        cursor: grabbing;
        background: rgba(255, 255, 255, 0.25);
        box-shadow: 0 1px 2px rgba(0,0,0,0.1);
    }
    
    .dots-loader {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        width: 100%;
        height: 100%;
    }
    
    .dot {
        width: 8px;
        height: 8px;
        background: var(--primary-text-color);
        border-radius: 50%;
        opacity: 0;
        animation: rush-in-out 1.5s infinite ease-in-out;
    }
    
    .dot:nth-child(2) { animation-delay: 0.2s; }
    .dot:nth-child(3) { animation-delay: 0.4s; }
    
    @keyframes rush-in-out {
        0% {
            opacity: 0;
            transform: translateX(-15px) scale(0.5);
        }
        20% {
            opacity: 1;
            transform: translateX(0) scale(1);
        }
        60% {
             opacity: 1;
             transform: translateX(5px) scale(1); /* Wait/Slow move */
        }
        100% {
            opacity: 0;
            transform: translateX(20px) scale(0.5);
        }
    }

    .time-picker {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: rgba(var(--rgb-primary-text-color), 0.15);
      border-radius: 12px;
      padding: 4px 8px; 
      user-select: none;
      backdrop-filter: blur(4px);
      min-width: 90px;
      height: 50px; /* Match slider height */
      box-sizing: border-box;
      margin-left: auto;
    }

    .time-label {
        font-size: clamp(0.45rem, 1.5cqi, 0.6rem);
        text-transform: uppercase;
        opacity: 0.8;
        margin-bottom: 2px;
        letter-spacing: 0.5px;
    }

    .time-values {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px; 
    }
    
    .time-inputs {
        display: flex;
        align-items: center;
        font-size: clamp(0.85rem, 2.5cqi, 1.1rem);
        font-weight: 400;
        line-height: 1;
    }

    .time-column {
      padding: 0 1px;
      cursor: ns-resize;
      min-width: 20px;
      text-align: center;
      touch-action: none;
    }

    .time-sep {
      padding-bottom: 3px;
      opacity: 0.5;
    }
    
    .sparkle-btn {
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        color: var(--disabled-text-color);
        cursor: pointer;
        opacity: 0.6;
        transition: all 0.2s;
        background: rgba(0,0,0,0.05);
    }
    
    .sparkle-btn.active {
        color: #FFD700; 
        opacity: 1;
        background: rgba(255, 215, 0, 0.15);
        box-shadow: 0 0 8px rgba(255, 215, 0, 0.3);
    }
    
    .sparkle-btn ha-icon {
        --mdc-icon-size: 16px;
    }

    @keyframes pulse {
      0% { box-shadow: 0 0 0 0 rgba(var(--rgb-primary-color), 0.4); }
      70% { box-shadow: 0 0 0 10px rgba(var(--rgb-primary-color), 0); }
      100% { box-shadow: 0 0 0 0 rgba(var(--rgb-primary-color), 0); }
    }
  `;class rr extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){const e={...this._config,...t.detail.value},i=new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0});this.dispatchEvent(i)}render(){if(!this.hass||!this._config)return V``;return V`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${[{name:"entity",label:"Vacuum Entity",selector:{entity:{domain:"vacuum"}}},{name:"start_button_entity",label:"Start Button",selector:{entity:{domain:"input_button"}}},{name:"automation_entity",label:"Automation",selector:{entity:{domain:"automation"}}},{name:"schedule_time_entity",label:"Schedule Time",selector:{entity:{domain:"input_datetime"}}}]}
        .computeLabel=${t=>t.label}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}customElements.get("slick-vacuum-card")||customElements.define("slick-vacuum-card",ar),customElements.get("slick-vacuum-card-editor")||customElements.define("slick-vacuum-card-editor",rr),window.customCards=window.customCards||[],window.customCards.push({type:"slick-vacuum-card",name:"Slick Vacuum Card",preview:!0,description:"A card for controlling a vacuum robot."});console.info("%c MOWER-CARD %c 0.2.0 ","color: white; background: #673ab7; font-weight: 700;","color: #673ab7; background: white; font-weight: 700;");class lr extends lt{constructor(){super(...arguments),this._tempTime=null,this._touchStartState=null,this._discoveredBatteryEntity=null,this._discoveredRoomEntity=null,this._deviceAreaName=null,this._discoveryAttempted=!1,this._swipeOffset=0,this._isSwiping=!1,this._swipeStartX=0,this._isTriggered=!1,this._isCompact=!1,this._isShort=!1,this._isTiny=!1,this._inputStartY=0,this._inputTargetString=null,this._isDragging=!1}static get properties(){return{hass:{attribute:!1},config:{state:!0},_tempTime:{state:!0},_discoveredBatteryEntity:{state:!0},_discoveredRoomEntity:{state:!0},_deviceAreaName:{state:!0},_swipeOffset:{state:!0},_isCompact:{state:!0},_isShort:{state:!0},_isTiny:{state:!0},_isTriggered:{state:!0}}}connectedCallback(){super.connectedCallback(),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const t=e.contentRect.width,i=e.contentRect.height;this._isCompact=t<300,this._isShort=i<200,this._isTiny=i<100}}),this._resizeObserver.observe(this)}disconnectedCallback(){this._resizeObserver&&this._resizeObserver.disconnect(),super.disconnectedCallback()}static getStubConfig(){return{type:"custom:slick-mower-card",entity:"lawn_mower.smart_mower",start_button_entity:"input_button.start_mowing",automation_entity:"automation.mowing_schedule",schedule_time_entity:"input_datetime.mower_start_time"}}static getConfigElement(){return document.createElement("slick-mower-card-editor")}setConfig(t){if(!t)throw new Error("Invalid configuration");if(!t.entity)throw new Error("Entity is required");this.config&&this.config.entity!==t.entity&&(this._discoveredBatteryEntity=null,this._discoveredRoomEntity=null,this._deviceAreaName=null,this._discoveryAttempted=!1),this.config=t}shouldUpdate(t){return!(!this.config||!this.hass)}updated(t){var e;super.updated(t),this._discoveredBatteryEntity&&this._discoveredRoomEntity&&this._deviceAreaName||this._discoveryAttempted||!this.hass||!(null===(e=this.config)||void 0===e?void 0:e.entity)||(this._discoveryAttempted=!0,this._fetchRelatedEntities())}async _fetchRelatedEntities(){try{const t=await this.hass.callWS({type:"search/related",item_type:"entity",item_id:this.config.entity});if(!t||!t.device||0===t.device.length)return;const e=t.device[0];if(this.hass.devices&&this.hass.areas){const t=this.hass.devices[e];if(t&&t.area_id){const e=this.hass.areas[t.area_id];e&&e.name&&(this._deviceAreaName=e.name,console.debug("MowerCard: Discovered device area",this._deviceAreaName))}}const i=await this.hass.callWS({type:"search/related",item_type:"device",item_id:e});if(!i||!i.entity)return;const s=i.entity;if(!this._discoveredBatteryEntity){const t=s.filter(t=>{const e=this.hass.states[t];return!!t.startsWith("sensor.")&&(!!e&&("battery"===e.attributes.device_class||!!t.includes("battery")))});if(t.length>0){const e=t.find(t=>"battery"===this.hass.states[t].attributes.device_class)||t[0];this._discoveredBatteryEntity=e,console.debug("MowerCard: Discovered battery entity",e)}}if(!this._discoveredRoomEntity){const t=s.filter(t=>{const e=this.hass.states[t];if(!t.startsWith("sensor."))return!1;if(!e)return!1;const i=t.toLowerCase();return i.includes("zone")||i.includes("lawn")||i.includes("rasen")||i.includes("area")});t.length>0&&(this._discoveredRoomEntity=t[0],console.debug("MowerCard: Discovered zone entity",this._discoveredRoomEntity))}}catch(t){console.warn("MowerCard: Error discovering related entities",t)}}_getActionMode(){const t=this.hass.states[this.config.entity];return t?["mowing","error","paused"].includes(t.state)?"return":"docked"===t.state||"idle"===t.state?"start":"none":"none"}_checkAutomationButtonVisibility(){return!!this.config.automation_entity}_handleStartMowing(t){t&&t.stopPropagation(),this.config.start_button_entity?this.hass.callService("input_button","press",{entity_id:this.config.start_button_entity}):this.config.entity.startsWith("lawn_mower.")?this.hass.callService("lawn_mower","start_mowing",{entity_id:this.config.entity}):this.hass.callService("vacuum","start",{entity_id:this.config.entity})}_handleReturnHome(t){t&&t.stopPropagation(),this.config.entity.startsWith("lawn_mower.")?this.hass.callService("lawn_mower","dock",{entity_id:this.config.entity}):this.hass.callService("vacuum","return_to_base",{entity_id:this.config.entity})}_handleMoreInfo(t){if(t.composedPath().some(t=>t.classList&&t.classList.contains("actions")))return;const e=new CustomEvent("hass-more-info",{detail:{entityId:this.config.entity},bubbles:!0,composed:!0});this.dispatchEvent(e)}_handleToggleAutomation(t){t&&t.stopPropagation(),this.config.automation_entity&&this.hass.callService("automation","toggle",{entity_id:this.config.automation_entity})}_getDateTimeParts(){if(!this.config.schedule_time_entity)return null;const t=this.hass.states[this.config.schedule_time_entity];if(!t)return null;let{hour:e,minute:i}=t.attributes;if(void 0===e||void 0===i){const s=t.state.split(":");if(!(s.length>=2))return null;e=parseInt(s[0]),i=parseInt(s[1])}return{hour:e,minute:i}}_onInputStart(t,e){if(0!==t.button&&1!==t.buttons)return;t.currentTarget.setPointerCapture(t.pointerId),this._isDragging=!0,this._inputStartY=t.clientY,this._inputTargetString=e;const i=this._getDateTimeParts();i&&(this._touchStartState=i,this._tempTime={...i})}_onInputMove(t){if(!(this._isDragging&&this._inputTargetString&&this._touchStartState&&this._tempTime))return;t.preventDefault();const e=t.clientY,i=this._inputStartY-e,s=Math.round(i/15);if(0!==s)if("hour"===this._inputTargetString){let t=(this._touchStartState.hour+s)%24;t<0&&(t+=24),this._tempTime={...this._tempTime,hour:t}}else{let t=(this._touchStartState.minute+s)%60;t<0&&(t+=60),this._tempTime={...this._tempTime,minute:t}}}_onInputEnd(t){if(!this._isDragging)return;this._isDragging=!1;if(t.currentTarget.releasePointerCapture(t.pointerId),!this._inputTargetString||!this._tempTime)return void this._cleanupInput();const{hour:e,minute:i}=this._tempTime,s=`${e.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}:00`;this.hass.callService("input_datetime","set_datetime",{entity_id:this.config.schedule_time_entity,time:s}),this._cleanupInput()}_cleanupInput(){this._inputTargetString=null,this._tempTime=null,this._touchStartState=null}_onSwipeStart(t){if(0!==t.button&&1!==t.buttons)return;t.currentTarget.setPointerCapture(t.pointerId),this._isSwiping=!0,this._swipeStartX=t.clientX,this._swipeOffset=0}_onSwipeMove(t){if(!this._isSwiping)return;const e=t.currentTarget,i=e.parentElement;if(!i)return;const s=t.clientX-this._swipeStartX,n=i.clientWidth-e.clientWidth-8,o=Math.max(0,Math.min(s,n));this._swipeOffset=o}_onSwipeEnd(t){if(!this._isSwiping)return;this._isSwiping=!1;const e=t.currentTarget;e.releasePointerCapture(t.pointerId);const i=e.parentElement;if(i){const t=i.clientWidth-e.clientWidth-8;if(this._swipeOffset>.9*t&&!this._isTriggered){const t=this._getActionMode();this._isTriggered=!0,"start"===t?this._handleStartMowing():"return"===t&&this._handleReturnHome(),navigator.vibrate&&navigator.vibrate(50),setTimeout(()=>{this._isTriggered=!1,this._swipeOffset=0},4e3)}}this._isTriggered||(this._swipeOffset=0)}_getStatusIcon(t){switch(t){case"mowing":default:return"mdi:robot-mower";case"docked":case"idle":return"mdi:robot-mower-outline";case"returning":return"mdi:home-import-outline";case"error":return"mdi:alert-circle";case"paused":return"mdi:pause-circle"}}_getStatusLabel(t){switch(t){case"mowing":return"Mowing";case"docked":return"Docked";case"returning":return"Returning";case"error":return"Error";case"paused":return"Paused";case"idle":return"Idle";default:return t}}render(){var t;if(!this.config||!this.hass)return V``;const e=this.hass.states[this.config.entity];if(!e)return V`<div>Mower not found</div>`;const i=e.state,s=e.attributes;let n=null;if(this._discoveredBatteryEntity){const t=this.hass.states[this._discoveredBatteryEntity];t&&!isNaN(parseFloat(t.state))&&(n=Math.round(parseFloat(t.state)))}if(null===n){const t=void 0!==s.battery_level?s.battery_level:s.battery;if(void 0!==t){const e=parseFloat(t);isNaN(e)||(n=Math.round(e))}}let o="mdi:battery-unknown";null!==n&&(o=n>=90?"mdi:battery":n>=70?"mdi:battery-80":n>=50?"mdi:battery-50":n>=30?"mdi:battery-40":"mdi:battery-20");const a=this._getStatusLabel(i);let r=null;if(this._discoveredRoomEntity){const t=this.hass.states[this._discoveredRoomEntity];t&&t.state&&"unknown"!==t.state&&"unavailable"!==t.state&&(r=t.state)}!r&&this._deviceAreaName&&(r=this._deviceAreaName);const l=s.friendly_name||this.config.entity,c=[s.mowed_area?`${s.mowed_area} m²`:null,s.mowing_time?`${s.mowing_time} min`:null].filter(Boolean).join(" • ");let d="--",h="--";if(this._tempTime)d=this._tempTime.hour.toString().padStart(2,"0"),h=this._tempTime.minute.toString().padStart(2,"0");else{const t=this._getDateTimeParts();t&&(d=t.hour.toString().padStart(2,"0"),h=t.minute.toString().padStart(2,"0"))}const u=this.config.automation_entity?null===(t=this.hass.states[this.config.automation_entity])||void 0===t?void 0:t.state:"off";let p="rgba(55, 71, 79, 0.25)";["mowing","returning"].includes(i)?p="rgba(76, 175, 80, 0.25)":"error"===i&&(p="rgba(244, 67, 54, 0.25)");let g="rgba(158, 158, 158, 0.25)";null!==n&&(g=n>=80?"rgba(76, 175, 80, 0.25)":n>=40?"rgba(255, 193, 7, 0.25)":"rgba(244, 67, 54, 0.25)");const m=getComputedStyle(document.body).getPropertyValue("--ha-card-background")||"#fff",f=this._getActionMode();return V`
      <div class="mower-card-container ${this._isTiny?"tiny":this._isShort?"short":""}" 
           style="background: linear-gradient(to bottom, ${p} 0%, ${g} 100%), ${m};"
           @click=${this._handleMoreInfo}>
        <div class="header">
          <div class="icon-container state-${i}">
            <ha-icon icon="${this._getStatusIcon(i)}"></ha-icon>
          </div>
          <div class="info">
             <div class="status">${l}</div>
             ${this._isShort?V`
                 <!-- Short Mode: Condensed Info -->
                 <div class="room" style="font-size: 0.9rem; opacity: 0.8;">
                    ${a} 
                    ${null!==n?V` • ${n}%`:""}
                 </div>
             `:V`
                 <div class="room">${a} ${r?V`${r}`:""}</div>
                 <div class="battery">
                   ${null!==n?V`<ha-icon icon="${o}"></ha-icon> ${n}%`:""} 
                   ${!r&&s.fan_speed?`• ${s.fan_speed}`:""}
                 </div>
                 ${c?V`<div class="stats">${c}</div>`:""}
             `}
          </div>
        </div>

        <div class="actions">
          ${"none"===f||this._isTriggered?"":this._isCompact?V`
            <div class="action-btn ${"start"===f?"start-btn":"return-btn"}" 
                 @click=${"start"===f?this._handleStartMowing:this._handleReturnHome}>
                <ha-icon icon="${"start"===f?"mdi:play":"mdi:home-import-outline"}"></ha-icon>
            </div>
          `:V`
            <div class="swipe-slider ${"return"===f?"return-mode":""}">
               <div class="slide-track" style="opacity: ${Math.max(0,1-this._swipeOffset/150)}">
                   ${"start"===f?"Slide to Mow":"Slide to Return"}
               </div>
               <div class="slide-handle"
                    style="transform: translateX(${this._swipeOffset}px); opacity: ${Math.max(.1,1-this._swipeOffset/250)}"
                    @pointerdown=${this._onSwipeStart}
                    @pointermove=${this._onSwipeMove}
                    @pointerup=${this._onSwipeEnd}
                    @pointercancel=${this._onSwipeEnd}>
                  <ha-icon icon="${"mdi:arrow-right"}"></ha-icon>
               </div>
             </div>
          `}
          
          ${this._isTriggered?V`
             <div class="swipe-slider triggered">
                 <div class="dots-loader">
                    <div class="dot"></div>
                    <div class="dot"></div>
                    <div class="dot"></div>
                 </div>
             </div>
          `:""}

          ${this.config.schedule_time_entity&&!this._isShort?V`
            <div class="time-picker">
              <div class="time-label">SCHEDULE</div>
              <div class="time-values">
                <div class="time-inputs">
                    <div class="time-column" 
                         @pointerdown=${t=>this._onInputStart(t,"hour")}
                         @pointermove=${t=>this._onInputMove(t)}
                         @pointerup=${t=>this._onInputEnd(t)}
                         @pointercancel=${t=>this._onInputEnd(t)}>
                      ${d}
                    </div>
                    <div class="time-sep">:</div>
                    <div class="time-column"
                         @pointerdown=${t=>this._onInputStart(t,"minute")}
                         @pointermove=${t=>this._onInputMove(t)}
                         @pointerup=${t=>this._onInputEnd(t)}
                         @pointercancel=${t=>this._onInputEnd(t)}>
                      ${h}
                    </div>
                </div>

                ${this._checkAutomationButtonVisibility()?V`
                    <div class="sparkle-btn ${"on"===u?"active":""}" 
                         @click=${this._handleToggleAutomation}>
                       <ha-icon icon="mdi:auto-fix"></ha-icon>
                    </div>
                 `:""}
              </div>
            </div>
          `:""}
        </div>
      </div>
    `}}lr.styles=o`
    :host {
      display: block;
      height: 100%;
      /* Host acts as a container but visual styles move to inner div for gradient control */
    }

    .mower-card-container {
      background: var(--ha-card-background, var(--card-background-color, #fff));
      box-shadow: var(--ha-card-box-shadow, 0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12));
      border-radius: var(--ha-card-border-radius, 12px);
      color: var(--primary-text-color);
      padding: clamp(12px, 3%, 20px);
      display: flex;
      flex-direction: column;
      gap: 8px; /* Reduced from 16px for better default fit */
      height: 100%;
      box-sizing: border-box;
      cursor: pointer;
      justify-content: space-between;
      overflow: hidden; /* Ensure content doesn't bleed */
    }

    .mower-card-container.short {
        padding: 8px 12px;
        gap: 4px;
    }
    
    .mower-card-container.short .header {
        gap: 8px;
    }

    /* Tiny Mode (1-row) */
    .mower-card-container.tiny {
        flex-direction: row;
        align-items: center;
        padding: 8px 12px;
        gap: 12px;
    }

    .mower-card-container.tiny .header {
        gap: 12px;
        margin: 0;
        min-height: 0;
        flex: 1;
    }

    .mower-card-container.tiny .icon-container {
        width: 32px;
        height: 32px;
    }
    
    .mower-card-container.tiny .icon-container ha-icon {
        --mdc-icon-size: 18px;
    }

    .mower-card-container.tiny .info {
        display: flex;
        flex-direction: column;
        justify-content: center;
    }

    .mower-card-container.tiny .status {
        font-size: clamp(0.75rem, 2.5cqi, 0.9rem);
        line-height: 1.1;
    }

    .mower-card-container.tiny .room {
        font-size: clamp(0.6rem, 2cqi, 0.75rem);
        line-height: 1.1;
        opacity: 0.8;
    }
    
    .mower-card-container.tiny .actions {
        /* Allow expansion for slider, but minimal for button */
        flex: 1 0 auto;
        display: flex;
        justify-content: flex-end;
        margin-left: 12px;
        min-width: 0;
    }

    .mower-card-container.tiny .swipe-slider {
        height: 36px;
        font-size: clamp(0.7rem, 2cqi, 0.9rem);
    }

    .mower-card-container.tiny .action-btn {
        width: 32px; /* Small circle button */
        height: 32px;
        margin: 0;
        padding: 0;
        border-radius: 50%;
        flex: 0 0 32px; /* Rigid width */
    }

    .mower-card-container.short .action-btn {
        height: 32px;
        min-height: 32px;
    }

    .mower-card-container.short .icon-container {
        width: 36px;
        height: 36px;
    }
    
    .mower-card-container.short .status {
        font-size: clamp(0.8rem, 2.5cqi, 1rem);
    }
    
    .actions {
        cursor: default;
        flex-shrink: 0; /* Prevent crushing actions */
    }

    .header {
      display: flex;
      align-items: center;
      gap: 16px;
      min-height: 0; /* Allow shrinking */
      flex: 1;
    }

    .icon-container {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: rgba(var(--rgb-primary-text-color), 0.05);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--paper-item-icon-color, #4CAF50); /* Green for mower default */
    }
    
    .icon-container ha-icon {
        --mdc-icon-size: 24px;
    }
    
    .icon-container.state-mowing {
      background: rgba(76, 175, 80, 0.2); /* Green */
      color: #4CAF50;
      animation: pulse 2s infinite;
    }

    .icon-container.state-error {
      background: rgba(var(--error-color, #db4437), 0.2);
      color: var(--error-color, #db4437);
    }

    .info {
      flex: 1;
      min-width: 0; 
    }

    .status {
      font-size: clamp(0.9rem, 3cqi, 1.3rem);
      font-weight: 300;
      line-height: 1.4;
      white-space: nowrap; 
      overflow: hidden; 
      text-overflow: ellipsis;
    }

    .room {
      font-size: clamp(0.75rem, 2.5cqi, 1rem);
      font-weight: 300;
      opacity: 0.9;
      line-height: 1.2;
      white-space: nowrap; 
      overflow: hidden; 
      text-overflow: ellipsis;
    }

    .battery {
      font-size: clamp(0.7rem, 2cqi, 0.9rem);
      opacity: 0.7;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .stats {
      font-size: clamp(0.7rem, 2cqi, 0.9rem);
      opacity: 0.7;
      margin-top: 4px;
    }
    
    .battery ha-icon {
        --mdc-icon-size: 16px;
    }

    .actions {
      display: flex;
      gap: 12px;
      align-items: center;
      justify-content: space-between; /* Spread them out */
    }
    
    .action-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: rgba(var(--rgb-primary-text-color), 0.05);
      border-radius: 12px; /* Match others */
      padding: 0 16px;
      cursor: pointer;
      height: 50px; /* Match slider */
      transition: background 0.2s;
      margin-right: 8px;
      flex: 1;
    }

    .start-btn {
       color: var(--primary-text-color);
       background: rgba(var(--rgb-primary-text-color), 0.05); /* Glassy Grey */
       backdrop-filter: blur(5px);
       border: 1px solid rgba(255,255,255,0.1);
       box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    
    .start-btn:active {
       background: rgba(var(--rgb-primary-text-color), 0.1);
       box-shadow: inset 0 2px 4px rgba(0,0,0,0.1);
       transform: translateY(1px);
    }
    
    .return-btn {
       color: var(--primary-text-color);
       background: rgba(var(--rgb-primary-text-color), 0.05); /* Glassy Grey */
       backdrop-filter: blur(5px);
       border: 1px solid rgba(255,255,255,0.1);
       box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    
    .return-btn:active {
       background: rgba(var(--rgb-primary-text-color), 0.1);
       box-shadow: inset 0 2px 4px rgba(0,0,0,0.1);
       transform: translateY(1px);
    }

    .swipe-slider {
        position: relative;
        height: 50px;
        background: rgba(0,0,0,0.1); 
        box-shadow: inset 0 1px 3px rgba(0,0,0,0.15); /* Pressed in track */
        border-radius: 12px;
        overflow: hidden;
        flex: 1; 
        display: flex;
        align-items: center;
        backdrop-filter: blur(5px);
        margin-right: 8px; /* gap with time picker */
        transition: background 0.2s;
    }
    
    .swipe-slider.triggered {
        justify-content: center;
        opacity: 0.9;
    }
    
    .swipe-slider.return-mode {
        background: rgba(0,0,0,0.15); /* Slightly darker/visible for return */
        box-shadow: inset 0 1px 3px rgba(0,0,0,0.15);
    }
    
    /* Ensure handle override is removed or neutral so it matches default glass style */
    .swipe-slider.return-mode .slide-handle {
        /* No specific override needed if we use the same glass style */
    }

    .slide-track {
        width: 100%;
        text-align: center;
        color: var(--secondary-text-color);
        font-size: clamp(0.7rem, 2cqi, 0.9rem);
        font-weight: 300;
        letter-spacing: 0.5px;
        pointer-events: none;
        user-select: none;
        opacity: 0.8;
        padding-left: 42px; /* Offset for handle start pos */
        transition: opacity 0.1s;
    }

    .slide-handle {
        position: absolute;
        left: 4px;
        top: 4px;
        bottom: 4px;
        width: 42px;
        
        /* Glass Style */
        background: rgba(255, 255, 255, 0.15);
        backdrop-filter: blur(4px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--primary-text-color); 
        cursor: grab;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        touch-action: none; 
        z-index: 2;
    }
    
    .slide-handle:active {
        cursor: grabbing;
        background: rgba(255, 255, 255, 0.25);
        box-shadow: 0 1px 2px rgba(0,0,0,0.1);
    }
    
    .dots-loader {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        width: 100%;
        height: 100%;
    }
    
    .dot {
        width: 8px;
        height: 8px;
        background: var(--primary-text-color);
        border-radius: 50%;
        opacity: 0;
        animation: rush-in-out 1.5s infinite ease-in-out;
    }
    
    .dot:nth-child(2) { animation-delay: 0.2s; }
    .dot:nth-child(3) { animation-delay: 0.4s; }
    
    @keyframes rush-in-out {
        0% {
            opacity: 0;
            transform: translateX(-15px) scale(0.5);
        }
        20% {
            opacity: 1;
            transform: translateX(0) scale(1);
        }
        60% {
             opacity: 1;
             transform: translateX(5px) scale(1); /* Wait/Slow move */
        }
        100% {
            opacity: 0;
            transform: translateX(20px) scale(0.5);
        }
    }

    .time-picker {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: rgba(var(--rgb-primary-text-color), 0.15);
      border-radius: 12px;
      padding: 4px 8px; 
      user-select: none;
      backdrop-filter: blur(4px);
      min-width: 90px;
      height: 50px; /* Match slider height */
      box-sizing: border-box;
      margin-left: auto;
    }

    .time-label {
        font-size: clamp(0.45rem, 1.5cqi, 0.6rem);
        text-transform: uppercase;
        opacity: 0.8;
        margin-bottom: 2px;
        letter-spacing: 0.5px;
    }

    .time-values {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px; 
    }
    
    .time-inputs {
        display: flex;
        align-items: center;
        font-size: clamp(0.85rem, 2.5cqi, 1.1rem);
        font-weight: 400;
        line-height: 1;
    }

    .time-column {
      padding: 0 1px;
      cursor: ns-resize;
      min-width: 20px;
      text-align: center;
      touch-action: none;
    }

    .time-sep {
      padding-bottom: 3px;
      opacity: 0.5;
    }
    
    .sparkle-btn {
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        color: var(--disabled-text-color);
        cursor: pointer;
        opacity: 0.6;
        transition: all 0.2s;
        background: rgba(0,0,0,0.05);
    }
    
    .sparkle-btn.active {
        color: #FFD700; 
        opacity: 1;
        background: rgba(255, 215, 0, 0.15);
        box-shadow: 0 0 8px rgba(255, 215, 0, 0.3);
    }
    
    .sparkle-btn ha-icon {
        --mdc-icon-size: 16px;
    }

    @keyframes pulse {
      0% { box-shadow: 0 0 0 0 rgba(76, 175, 80, 0.4); } 
      70% { box-shadow: 0 0 0 10px rgba(76, 175, 80, 0); }
      100% { box-shadow: 0 0 0 0 rgba(76, 175, 80, 0); }
    }
  `;class cr extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){const e={...this._config,...t.detail.value},i=new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0});this.dispatchEvent(i)}render(){if(!this.hass||!this._config)return V``;return V`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${[{name:"entity",label:"Mower Entity",selector:{entity:{domain:["lawn_mower","vacuum"]}}},{name:"start_button_entity",label:"Start Button",selector:{entity:{domain:"input_button"}}},{name:"automation_entity",label:"Automation",selector:{entity:{domain:"automation"}}},{name:"schedule_time_entity",label:"Schedule Time",selector:{entity:{domain:"input_datetime"}}}]}
        .computeLabel=${t=>t.label}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}customElements.get("slick-mower-card")||customElements.define("slick-mower-card",lr),customElements.get("slick-mower-card-editor")||customElements.define("slick-mower-card-editor",cr),window.customCards=window.customCards||[],window.customCards.push({type:"slick-mower-card",name:"Slick Mower Card",preview:!0,description:"A card for controlling a lawn mower."});const dr=new Map,hr=new Map;function ur(t,e,i){const s=t/255,n=e/255,o=i/255,a=Math.max(s,n,o),r=Math.min(s,n,o),l=a-r,c=(a+r)/2;if(0===l)return[0,0,c,0];let d=0;return d=a===s?((n-o)/l+(n<o?6:0))/6:a===n?((o-s)/l+2)/6:((s-n)/l+4)/6,[360*d,c>.5?l/(2-a-r):l/(a+r),c,l]}function pr(t,e){const i=Math.abs(t-e)%360;return i>180?360-i:i}function gr(t,e,i,s){const[n,o]=ur(t,e,i),a=Math.round(n),r=o<.1;let l=(a+24)%360,c=o;if(s){const[t,e]=ur(s[0],s[1],s[2]);l=Math.round(t),c=e}const d=r?10:Math.round(Math.min(52,Math.max(24,100*o*.72))),h=r?12:Math.round(Math.min(76,Math.max(38,100*o*.98))),u=r?10:Math.round(Math.min(68,Math.max(30,100*c*.9))),p=r?8:Math.round(Math.min(80,Math.max(44,100*o*1.05))),g=r?8:Math.round(Math.min(60,Math.max(28,100*o*.85))),m=r?12:Math.round(Math.min(78,Math.max(42,100*o))),f=r?14:Math.round(Math.min(86,Math.max(54,100*o*1.08)));return{surface:`hsl(${a}, ${d}%, 21%)`,primaryGlow:`hsla(${a}, ${h}%, 44%, 0.65)`,secondaryGlow:`hsla(${l}, ${u}%, 38%, 0.55)`,accent:`hsl(${a}, ${f}%, 68%)`,iconBg:`hsl(${a}, ${p}%, 44%)`,pillBg:`hsla(${a}, ${g}%, 19%, 0.88)`,pillBorder:`hsla(${a}, ${m}%, 60%, 0.54)`,dotColor:`hsl(${a}, ${f}%, 72%)`}}function mr(t,e){var i;if(!t)return null;if(dr.has(t))return null!==(i=dr.get(t))&&void 0!==i?i:null;const s=hr.get(t);if(s)return s.add(e),null;const n=new Set([e]);hr.set(t,n);const o=new Image;t.startsWith("/")||t.startsWith("data:")||(o.crossOrigin="anonymous");const a=e=>{const i=hr.get(t);if(hr.delete(t),dr.size>=24){const t=dr.keys().next().value;void 0!==t&&dr.delete(t)}dr.set(t,e),e&&i&&i.forEach(t=>t())};return o.onload=()=>{try{a(function(t){const e=24,i=document.createElement("canvas");i.width=e,i.height=e;const s=i.getContext("2d",{willReadFrequently:!0});if(!s)return null;s.drawImage(t,0,0,e,e);const n=s.getImageData(0,0,e,e).data,o=24,a=Array.from({length:o},()=>({weight:0,count:0,r:0,g:0,b:0,hueSum:0}));let r=0,l=0,c=0,d=0;for(let t=0;t<n.length;t+=4){if(n[t+3]<128)continue;const e=n[t],i=n[t+1],s=n[t+2];r+=e,l+=i,c+=s,d+=1;const[h,,u,p]=ur(e,i,s);if(u<.11||u>.88||p<.08)continue;const g=1-1.1*Math.abs(u-.48),m=(.35+1.9*p)*Math.max(.25,g),f=a[Math.floor(h%360/360*o)%o];f.weight+=m,f.count+=1,f.r+=e*m,f.g+=i*m,f.b+=s*m,f.hueSum+=h*m}let h=-1,u=0;for(let t=0;t<o;t++){const e=a[(t+o-1)%o],i=a[t],s=a[(t+1)%o],n=i.weight+.45*e.weight+.45*s.weight;i.count>0&&n>u&&(u=n,h=t)}if(h>=0){const t=a[h],e=Math.round(t.r/t.weight),i=Math.round(t.g/t.weight),s=Math.round(t.b/t.weight),n=t.hueSum/t.weight;let r=null;for(let t=0;t<o;t++){const e=a[t];e.count<4||e.weight<=0||pr(n,e.hueSum/e.weight)>=45&&(!r||e.weight>r.weight)&&(r=e)}return gr(e,i,s,r?[Math.round(r.r/r.weight),Math.round(r.g/r.weight),Math.round(r.b/r.weight)]:void 0)}return d>0?gr(Math.round(r/d),Math.round(l/d),Math.round(c/d)):null}(o))}catch{a(null)}},o.onerror=()=>a(null),o.src=t,null}console.info("%c NOTIFICATION-BADGE-CARD %c 0.4.1 ","color: white; background: #e91e63; font-weight: 700;","color: #e91e63; background: white; font-weight: 700;");const fr={neutral:void 0,good:"#8fe3b0",warn:"#ffd56b",bad:"#ff8a7a",accent:"#7cb5ff"};function br(t,e){const i=function(t){const e=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t.trim());if(e)return{y:Number(e[1]),m:Number(e[2])-1,d:Number(e[3])};const i=new Date(t);return Number.isNaN(i.getTime())?null:{y:i.getFullYear(),m:i.getMonth(),d:i.getDate()}}(t);if(!i)return null;const s=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate()),n=Date.UTC(i.y,i.m,i.d);return Math.round((n-s)/864e5)}function _r(t,e){var i;const s=String((null===(i=null==e?void 0:e.attributes)||void 0===i?void 0:i.friendly_name)||t.replace(/^[^.]+\./,"").replace(/_/g," ")).trim();if(!s)return"";const n=s.split(/\s*[-–·:]\s*/)[0].trim();return n.length>14?`${n.slice(0,13)}…`:n}class vr extends lt{constructor(){super(...arguments),this._entityIds=new Set,this._dayTick=0,this._artTick=0,this._onVisibilityChange=()=>{var t,e;document.hidden?this._clearMidnightTimer():this.isConnected&&(null===(e=null===(t=this.config)||void 0===t?void 0:t.calendars)||void 0===e?void 0:e.length)&&(this._dayTick+=1,this._scheduleMidnightRefresh())}}static get properties(){return{hass:{attribute:!1},config:{state:!0},_dayTick:{state:!0},_artTick:{state:!0}}}static getConfigElement(){return document.createElement("slick-notification-badge-card-editor")}static getStubConfig(){return{type:"custom:slick-notification-badge-card",calendars:[],entities:[],align:"end",size:38,show_status:!0}}getCardSize(){return 1}getGridOptions(){return{rows:1,columns:6,min_rows:1,min_columns:2}}getLayoutOptions(){return{grid_rows:1,grid_columns:2,grid_min_rows:1,grid_min_columns:1}}setConfig(t){if(!t)throw new Error("Invalid configuration");const e={align:"end",size:38,show_status:!0,...t};if(e.align&&!["start","center","end"].includes(e.align))throw new Error(`Invalid align: ${e.align}`);this.config=e,vt(this,e),this._entityIds=ht(this.config),this._scheduleMidnightRefresh()}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibilityChange),this._scheduleMidnightRefresh()}disconnectedCallback(){document.removeEventListener("visibilitychange",this._onVisibilityChange),this._clearMidnightTimer(),super.disconnectedCallback()}shouldUpdate(t){return ut(t,this.hass,this._entityIds)}_clearMidnightTimer(){void 0!==this._midnightTimer&&(window.clearTimeout(this._midnightTimer),this._midnightTimer=void 0)}_scheduleMidnightRefresh(){var t,e;if(this._clearMidnightTimer(),!this.isConnected||document.hidden||!(null===(e=null===(t=this.config)||void 0===t?void 0:t.calendars)||void 0===e?void 0:e.length))return;const i=new Date,s=new Date(i.getFullYear(),i.getMonth(),i.getDate()+1,0,0,15,0),n=Math.max(1e3,s.getTime()-i.getTime());this._midnightTimer=window.setTimeout(()=>{this._dayTick+=1,this._scheduleMidnightRefresh()},n)}_handleEntityTap(t,e,i){null==i||i.stopPropagation(),e?this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:t,tap_action:e},action:"tap"},bubbles:!0,composed:!0})):this.hass.callService("homeassistant","turn_off",{entity_id:t})}_handleCalendarTap(t,e){null==e||e.stopPropagation(),this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_handleBadgeKeyDown(t,e){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),"calendar"===e.kind?this._handleCalendarTap(e.entity,t):this._handleEntityTap(e.entity,e.tapAction,t))}_resolveDoorLockStatus(t,e,i){const s="on"===(null==t?void 0:t.state)||"open"===(null==e?void 0:e.state),n=t&&"unknown"!==t.state&&"unavailable"!==t.state,o=null==e?void 0:e.state;return s?{statusText:i?"Offen":"Open",tone:"bad",bgOverride:"#cf3c32"}:"jammed"===o?{statusText:i?"Blockiert":"Jammed",tone:"bad",bgOverride:"#cf3c32"}:"unlocking"===o||"locking"===o?{statusText:"locking"===o?i?"Sperrt…":"Locking…":i?"Öffnet…":"Unlocking…",tone:"warn"}:"unlocked"===o?{statusText:n?i?"Zu · Entriegelt":"Closed · Unlocked":i?"Entriegelt":"Unlocked",tone:"warn",bgOverride:"#c77d24"}:"locked"===o?{statusText:i?"Gesperrt":"Locked",tone:"good"}:n?{statusText:i?"Geschlossen":"Closed",tone:"good"}:{statusText:i?"Unbekannt":"Unknown",tone:"neutral"}}_ensureArtColor(t){return mr(t,()=>{this.isConnected&&(this._artTick+=1)})}_resolveEntityMeta(t,e,i,s){var n,o,a,r,l,c,d;const h=t.entity.split(".")[0],u=t.color||"#ff9f2e",p=t.inactive_color||"rgba(42, 58, 74, 0.72)",g=i?u:p,m=t.door_entity?this.hass.states[t.door_entity]:"binary_sensor"===h&&"door"===(null===(n=e.attributes)||void 0===n?void 0:n.device_class)?e:void 0,f=t.lock_entity?this.hass.states[t.lock_entity]:"lock"===h?e:void 0;if(m||f){const i=this._resolveDoorLockStatus(m,f,s);return{topLabel:t.label||("event"===h?s?"Haustür":"Front door":_r(t.entity,f||m||e)),statusText:i.statusText,tone:i.tone,iconBg:i.bgOverride||t.color||u}}const b=t.status_entity?this.hass.states[t.status_entity]:e,_=(t.status_entity||t.entity).split(".")[0],v=(null==b?void 0:b.state)||"unknown";if("media_player"===_){const e=t.label||(s?"Musik":"Media"),i="string"==typeof(null===(o=null==b?void 0:b.attributes)||void 0===o?void 0:o.media_title)?b.attributes.media_title.trim():"";if("playing"===v){const n="string"==typeof(null===(a=null==b?void 0:b.attributes)||void 0===a?void 0:a.entity_picture_local)&&b.attributes.entity_picture_local.trim()||"string"==typeof(null===(r=null==b?void 0:b.attributes)||void 0===r?void 0:r.entity_picture)&&b.attributes.entity_picture.trim()||"",o=!1!==t.use_art_colors&&n?this._ensureArtColor(n):null;return{topLabel:e,statusText:i||(s?"Spielt":"Playing"),tone:"good",iconBg:(null==o?void 0:o.iconBg)||u,pillBg:null==o?void 0:o.pillBg,pillBorder:null==o?void 0:o.pillBorder,dotColorOverride:null==o?void 0:o.dotColor}}return"paused"===v?{topLabel:e,statusText:s?"Pausiert":"Paused",tone:"neutral",iconBg:"#8e98a4",pillBg:"rgba(116, 126, 138, 0.38)",pillBorder:"rgba(210, 220, 232, 0.44)",dotColorOverride:"#cfd8e3"}:{topLabel:e,statusText:"off"===v?s?"Aus":"Off":s?"Bereit":"Idle",tone:"neutral",iconBg:"#343a42",pillBg:"rgba(34, 38, 44, 0.72)",pillBorder:"rgba(255, 255, 255, 0.12)"}}if("event"===_){const e=t.label||(s?"Klingel":"Doorbell"),i=new Date(v);if(!Number.isNaN(i.getTime())){const n=Math.floor((Date.now()-i.getTime())/6e4),o=i.toLocaleTimeString(this.hass.language||"de-DE",{hour:"2-digit",minute:"2-digit"});return{topLabel:e,statusText:n<2?s?"Klingelt!":"Ringing!":o,tone:n<2?"warn":"accent",iconBg:t.color||u}}return{topLabel:e,statusText:"Live",tone:"accent",iconBg:t.color||u}}if("input_boolean"===_||"switch"===_){const n=t.entity.includes("mail")||t.entity.includes("post")||"mdi:mailbox"===t.icon;return{topLabel:t.label||(n?s?"Post":"Mail":_r(t.entity,e)),statusText:i?n?s?"Neue Post":"New mail":s?"Aktiv":"On":s?"Aus":"Off",tone:i?"warn":"neutral",iconBg:g}}if("binary_sensor"===_){const n=String((null===(l=null==b?void 0:b.attributes)||void 0===l?void 0:l.device_class)||"");let o;return o="window"===n||"opening"===n||"garage_door"===n?i?s?"Offen":"Open":s?"Zu":"Closed":"motion"===n||"occupancy"===n||"presence"===n?i?s?"Erkannt":"Detected":s?"Frei":"Clear":i?s?"Aktiv":"On":s?"OK":"Off",{topLabel:t.label||_r(t.entity,e),statusText:o,tone:i?"warn":"good",iconBg:g}}const y=null===(c=null==b?void 0:b.attributes)||void 0===c?void 0:c.unit_of_measurement,x="function"==typeof(null===(d=this.hass)||void 0===d?void 0:d.localize)?this.hass.localize(`component.${_}.entity_component._.state.${v}`):"",w=y?`${v} ${y}`:x||(i?s?"Aktiv":"Active":v);return{topLabel:t.label||_r(t.entity,e),statusText:w,tone:i?"accent":"neutral",iconBg:g}}render(){var t,e,i,s,n,o,a,r,l,c;if(!this.config||!this.hass)return V``;const d=new Date,h=(this.hass.language||navigator.language||"de").toLowerCase().startsWith("de"),u=!1!==this.config.show_status,p=[],g=[];if(Array.isArray(this.config.calendars))for(const o of this.config.calendars){const a=this.hass.states[o.entity];if(!a)continue;const r=null===(t=a.attributes)||void 0===t?void 0:t.start_time;if("string"!=typeof r||!r)continue;let l=br(r,d);if(null===l)continue;if(l<0&&"string"==typeof(null===(e=a.attributes)||void 0===e?void 0:e.end_time)){const t=new Date(a.attributes.end_time).getTime();Number.isFinite(t)&&t>d.getTime()&&(l=0)}const c=null!==(i=o.days)&&void 0!==i?i:7;if(l>=0&&l<=c){const t=String((null===(s=a.attributes)||void 0===s?void 0:s.message)||"").trim(),e=t.toLowerCase();let i=o.color||"var(--primary-color, #2c6c82)";if(Array.isArray(o.rules))for(const t of o.rules)if((null==t?void 0:t.pattern)&&e.includes(String(t.pattern).toLowerCase())){i=t.color;break}const r=0===l?h?"Heute":"Today":1===l?h?"Morgen":"Tomorrow":h?`in ${l}T`:`in ${l}d`,c=o.label||("mdi:trash-can"===o.icon?h?"Müll":"Trash":_r(o.entity,a)),d=t?0===l?t:`${t} · ${l}${h?"T":"d"}`:r;p.push({kind:"calendar",entity:o.entity,icon:o.icon||"mdi:calendar",topLabel:c,statusText:d,countLabel:0===l?"":String(l),iconBg:i,dotColor:void 0,tone:"accent",active:!0,showPill:null!==(n=o.show_status)&&void 0!==n?n:u,title:`${t||c} (${r})`,entityPicture:null})}}if(Array.isArray(this.config.entities))for(const t of this.config.entities){const e=this.hass.states[t.entity];if(!e)continue;const i=(null!==(o=t.active_states)&&void 0!==o?o:["on","active","home"]).includes(e.state);if(i||t.always_show){const s=null===(a=e.attributes)||void 0===a?void 0:a.entity_picture,n=i&&!1!==t.show_picture&&"string"==typeof s&&""!==s.trim(),o=this._resolveEntityMeta(t,e,i,h);g.push({kind:"entity",entity:t.entity,tapAction:t.tap_action,icon:t.icon||(null===(r=e.attributes)||void 0===r?void 0:r.icon)||"mdi:alert-circle",topLabel:o.topLabel,statusText:o.statusText,countLabel:"",iconBg:o.iconBg,pillBg:o.pillBg,pillBorder:o.pillBorder,dotColor:null!==(l=o.dotColorOverride)&&void 0!==l?l:fr[o.tone],tone:o.tone,active:i||"neutral"!==o.tone||Boolean(o.dotColorOverride),showPill:null!==(c=t.show_status)&&void 0!==c?c:u,title:`${o.topLabel}: ${o.statusText}`,entityPicture:n?s:null})}}const m=[...g,...p];if(0===m.length)return V``;const f=Math.max(30,Math.min(64,Number(this.config.size)||38)),b=Math.max(24,f-8),_=Math.round(.62*b),v=Math.round(.54*f),y=this.config.align||"end";return V`
      <div
        class="badge-container align-${y}"
        style="--badge-size: ${f}px; --badge-disc-size: ${b}px; --badge-icon-size: ${_}px; --circle-icon-size: ${v}px;"
      >
        ${m.map(t=>t.showPill?V`
          <div
            class="badge pill ${t.kind} tone-${t.tone} ${t.active?"active":"inactive"}"
            style="${t.pillBg?`background: ${t.pillBg};`:""}${t.pillBorder?`border-color: ${t.pillBorder};`:""}"
            role="button"
            tabindex="0"
            title="${t.title}"
            aria-label="${t.title}"
            @click=${e=>"calendar"===t.kind?this._handleCalendarTap(t.entity,e):this._handleEntityTap(t.entity,t.tapAction,e)}
            @keydown=${e=>this._handleBadgeKeyDown(e,t)}
          >
            <div class="icon-disc ${t.entityPicture?"has-picture":""}" style="background: ${t.iconBg};">
              ${t.entityPicture?V`
                <div class="badge-icon-img" style="background-image: url('${t.entityPicture}')"></div>
              `:V`
                <ha-icon icon="${t.icon}"></ha-icon>
              `}
            </div>
            <div class="pill-text">
              ${t.topLabel?V`<span class="pill-top">${t.topLabel}</span>`:""}
              <span class="pill-status">
                ${t.dotColor?V`<span class="status-dot" style="background: ${t.dotColor};"></span>`:""}
                <span class="pill-status-val">${t.statusText}</span>
              </span>
            </div>
          </div>
        `:V`
          <div
            class="badge circle ${t.kind} tone-${t.tone} ${t.active?"active":"inactive"} ${t.entityPicture?"has-picture":""}"
            style="background: ${t.iconBg};"
            role="button"
            tabindex="0"
            title="${t.title}"
            aria-label="${t.title}"
            @click=${e=>"calendar"===t.kind?this._handleCalendarTap(t.entity,e):this._handleEntityTap(t.entity,t.tapAction,e)}
            @keydown=${e=>this._handleBadgeKeyDown(e,t)}
          >
            ${t.entityPicture?V`
              <div class="badge-icon-img" style="background-image: url('${t.entityPicture}')"></div>
            `:V`
              <ha-icon icon="${t.icon}"></ha-icon>
            `}
            ${t.countLabel?V`<div class="badge-label">${t.countLabel}</div>`:""}
            ${t.dotColor&&!t.countLabel?V`<span class="circle-dot" style="background: ${t.dotColor};"></span>`:""}
          </div>
        `)}
      </div>
    `}}vr.styles=[o`
    :host {
      display: block;
      height: 100%;
    }

    .badge-container {
      display: flex;
      flex-wrap: nowrap;
      gap: 8px;
      align-items: center;
      padding: 4px 6px;
      height: 100%;
      box-sizing: border-box;
      overflow: visible;
    }
    .badge-container.align-start {
      justify-content: flex-start;
    }
    .badge-container.align-center {
      justify-content: center;
    }
    .badge-container.align-end {
      justify-content: flex-end;
    }

    /* Shared interactive badge base */
    .badge {
      position: relative;
      display: inline-flex;
      align-items: center;
      color: #ffffff;
      cursor: pointer;
      flex: 0 0 auto;
      box-sizing: border-box;
      user-select: none;
      transition: transform 0.16s ease, filter 0.16s ease, border-color 0.3s ease, background-color 0.3s ease;
    }
    .badge:focus-visible {
      outline: 2px solid rgba(255, 255, 255, 0.85);
      outline-offset: 2px;
    }
    .badge:hover {
      filter: brightness(1.08);
    }
    .badge:active {
      transform: scale(0.95);
    }

    /* --- STATUS PILL MODE (Default) --- */
    .badge.pill {
      height: var(--badge-size, 38px);
      border-radius: 999px;
      padding: 3px 11px 3px 3px;
      gap: 8px;
      background: rgba(20, 30, 42, 0.78);
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.12);
      max-width: 175px;
    }
    .badge.pill.tone-good {
      border-color: rgba(143, 227, 176, 0.34);
    }
    .badge.pill.tone-warn {
      background: rgba(54, 41, 24, 0.86);
      border-color: rgba(255, 213, 107, 0.48);
    }
    .badge.pill.tone-bad {
      background: rgba(74, 28, 32, 0.9);
      border-color: rgba(255, 138, 122, 0.62);
      box-shadow: 0 2px 10px rgba(207, 60, 50, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.16);
    }
    .badge.pill.inactive {
      background: rgba(20, 28, 38, 0.58);
      border-color: rgba(255, 255, 255, 0.11);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
    }

    .icon-disc {
      width: var(--badge-disc-size, 30px);
      height: var(--badge-disc-size, 30px);
      border-radius: 50%;
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      border: 1px solid rgba(255, 255, 255, 0.2);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22);
      overflow: hidden;
    }
    .badge.pill.inactive .icon-disc {
      border-color: rgba(255, 255, 255, 0.12);
      color: rgba(255, 255, 255, 0.72);
    }

    .pill-text {
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-width: 0;
      line-height: 1;
      gap: 1px;
    }
    .pill-top {
      font-size: 0.56rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.64);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      line-height: 1.28;
    }
    .pill-status {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-width: 0;
      font-size: 0.74rem;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.96);
      line-height: 1.1;
      font-variant-numeric: tabular-nums;
    }
    .badge.pill.inactive .pill-status {
      color: rgba(255, 255, 255, 0.76);
    }
    .pill-status-val {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .status-dot {
      flex: 0 0 auto;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      box-shadow: 0 0 0 1.5px rgba(0, 0, 0, 0.28);
    }

    /* --- ICON-ONLY CIRCLE MODE (show_status: false) --- */
    .badge.circle {
      width: var(--badge-size, 38px);
      height: var(--badge-size, 38px);
      border-radius: 50%;
      justify-content: center;
      border: 1px solid rgba(255, 255, 255, 0.22);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.22);
    }
    .badge.circle.inactive {
      border-color: rgba(255, 255, 255, 0.14);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
      color: rgba(255, 255, 255, 0.68);
    }
    .badge.circle.has-picture {
      padding: 0;
      overflow: hidden;
    }

    .badge-icon-img {
      width: 100%;
      height: 100%;
      background-size: cover;
      background-position: center;
      border-radius: 50%;
    }

    .badge-label {
      position: absolute;
      top: -3px;
      right: -3px;
      background: #ffffff;
      color: #17212e;
      font-size: 0.66rem;
      font-weight: 700;
      line-height: 1;
      min-width: 16px;
      height: 16px;
      border-radius: 999px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 4px;
      box-sizing: border-box;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
      font-variant-numeric: tabular-nums;
      z-index: 5;
      pointer-events: none;
    }

    .circle-dot {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      box-sizing: border-box;
      border: 2px solid #121820;
      pointer-events: none;
    }

    /* Dead-center <ha-icon> regardless of HA default inline-block / line-height */
    .icon-disc ha-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: var(--badge-icon-size, 18px);
      width: var(--badge-icon-size, 18px);
      height: var(--badge-icon-size, 18px);
      line-height: 0;
      color: currentColor;
      filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.25));
    }
    .badge.circle ha-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: var(--circle-icon-size, 20px);
      width: var(--circle-icon-size, 20px);
      height: var(--circle-icon-size, 20px);
      line-height: 0;
      color: currentColor;
      filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.25));
    }
  `,_t,o`
    :host([lite]) .badge,
    :host([lite]) .badge * {
      box-shadow: none !important;
    }
  `];class yr extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){if(!this._config)return;const e={...this._config,...t.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return V``;return V`
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <ha-form
          .hass=${this.hass}
          .data=${this._config}
          .schema=${[{name:"lite",label:"Lite-Modus (einfarbig, ohne Animationen – für schwache Wandtablets)",selector:{boolean:{}}},{name:"show_status",label:"Status-Text im Badge anzeigen (Pill-Modus)",selector:{boolean:{}}},{name:"align",label:"Ausrichtung",selector:{select:{mode:"dropdown",options:[{value:"end",label:"Rechtsbündig (Standard)"},{value:"center",label:"Zentriert"},{value:"start",label:"Linksbündig"}]}}},{name:"size",label:"Badge-Höhe (px)",selector:{number:{mode:"box",min:30,max:64}}}]}
          .computeLabel=${t=>t.label||t.name}
          @value-changed=${this._valueChanged}
        ></ha-form>
        <p style="margin: 0; font-size: 0.85em; opacity: 0.72;">
          Kalender-Regeln, Entitäts-Listen sowie kombinierte Tür-/Schloss-Entitäten (<code>lock_entity</code>, <code>door_entity</code>) lassen sich im YAML-Editor konfigurieren.
        </p>
      </div>
    `}}customElements.get("slick-notification-badge-card")||customElements.define("slick-notification-badge-card",vr),customElements.get("slick-notification-badge-card-editor")||customElements.define("slick-notification-badge-card-editor",yr),window.customCards=window.customCards||[],window.customCards.push({type:"slick-notification-badge-card",name:"Slick Notification Badge",preview:!0,description:"Displays compact header status pills for calendar events, door/lock status, and active entities."}),window.customBadges=window.customBadges||[],window.customBadges.push({type:"slick-notification-badge-card",name:"Slick Notification Badge",preview:!0,description:"Displays compact header status pills for calendar events, door/lock status, and active entities."});class xr extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){const e={...this._config,...t.detail.value},i=new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0});this.dispatchEvent(i)}render(){if(!this.hass||!this._config)return V``;return V`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${[{name:"entity",label:"Light Entity",selector:{entity:{domain:"light"}}},{name:"name",label:"Name (Optional)",selector:{text:{}}},{name:"covers",label:"Covers",selector:{entity:{domain:"cover",multiple:!0}}},{name:"layout",label:"Layout Mode",selector:{select:{mode:"dropdown",options:[{value:"auto",label:"Auto (Responsive)"},{value:"compact",label:"Compact"},{value:"small",label:"Small"},{value:"medium",label:"Medium"},{value:"large",label:"Large"}]}}}]}
        .computeLabel=${t=>t.label}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}customElements.get("slick-light-control-card-editor")||customElements.define("slick-light-control-card-editor",xr);console.info("%c SLICK-LIGHT-CONTROL-CARD %c 0.2.0 ","color: white; background: #FFC107; font-weight: 700;","color: #FFC107; background: white; font-weight: 700;");class wr extends lt{constructor(){super(...arguments),this._computed={mode:"vertical",showCovers:!1,visibleCovers:0,supports2D:!1},this._interacting=!1,this._resizeObserver=null,this._cursorPos={x:0,y:0},this._activeSlider=null,this._pointerStartX=0,this._pointerStartY=0,this._longPressTimer=null,this._clickTimer=null,this._pendingPointerId=null,this._handleTouchMove=t=>{(this._interacting||this._activeSlider)&&t.cancelable&&t.preventDefault()},this._lastClick=0}static get properties(){return{hass:{attribute:!1},config:{state:!0},_interacting:{state:!0},_cursorPos:{state:!0},_computed:{state:!0}}}connectedCallback(){super.connectedCallback(),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const{width:t,height:i}=e.contentRect;this._updateLayout(t,i)}}),this._resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=null)}firstUpdated(t){var e;super.firstUpdated(t);const i=null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector("ha-card");i&&i.addEventListener("touchmove",this._handleTouchMove,{passive:!1})}_updateLayout(t,e){var i,s;const n=wr.SIZES,o=((null===(i=this.config)||void 0===i?void 0:i.covers)||[]).length;if((null===(s=this.config)||void 0===s?void 0:s.layout)&&"auto"!==this.config.layout){const t={compact:"compact",small:"vertical",medium:"horizontal",large:"vertical"}[this.config.layout]||"vertical";return void(this._computed={mode:t,showCovers:"compact"!==t&&o>0,visibleCovers:"compact"===t?0:o,supports2D:"compact"!==t})}const a=t-2*n.PAD_H,r=e-2*n.PAD_V,l=n.ICON;if(r<l)return void(this._computed={mode:"compact",showCovers:!1,visibleCovers:0,supports2D:!1});const c=r-l-n.CONTENT_GAP-n.COVER_SECTION_PAD,d=c>=n.COVER_ROW_H?Math.floor((c+n.COVER_GAP)/(n.COVER_ROW_H+n.COVER_GAP)):0,h=a-n.COVER_ICON_W,u=a-(n.ICON+n.HEADER_GAP+n.HEADER_MIN_W)-12-n.COVER_ICON_W,p=r,g=u>=n.SLIDER_MIN_W&&p>=n.COVER_ROW_H?Math.floor((p+n.COVER_GAP)/(n.COVER_ROW_H+n.COVER_GAP)):0;if(0===o)return void(this._computed={mode:"vertical",showCovers:!1,visibleCovers:0,supports2D:r>=l+40});const m=Math.min(o,d),f=Math.min(o,g);if(0===m&&0===f)return void(this._computed={mode:"vertical",showCovers:!1,visibleCovers:0,supports2D:r>=l+40});let b,_;m>=f&&h>=n.SLIDER_MIN_W?(b="vertical",_=m):f>m||u>h?(b="horizontal",_=f):(b="vertical",_=m),this._computed={mode:b,showCovers:_>0,visibleCovers:_,supports2D:"vertical"!==b||r>=l+40}}static getConfigElement(){return document.createElement("slick-light-control-card-editor")}static getStubConfig(){return{type:"custom:slick-light-control-card",entity:"light.example_light",name:"Living Room",covers:[]}}setConfig(t){if(!t.entity)throw new Error("You need to define an entity (light)");this.config=t}shouldUpdate(t){if(t.has("config"))return!0;const e=t.get("hass");if(!e)return!0;if(e.states[this.config.entity]!==this.hass.states[this.config.entity])return!0;if(this.config.covers)for(const t of this.config.covers)if(e.states[t]!==this.hass.states[t])return!0;return!1}_toggleLight(t){t&&t.stopPropagation(),this.hass.callService("light","toggle",{entity_id:this.config.entity})}_handlePointerDown(t){var e,i,s;const n=t.composedPath();for(const t of n)if((null===(e=t.classList)||void 0===e?void 0:e.contains("control-btn"))||(null===(i=t.classList)||void 0===i?void 0:i.contains("icon-container"))||(null===(s=t.classList)||void 0===s?void 0:s.contains("slider-control")))return;const o=Date.now();if(o-this._lastClick<300&&(this._clickTimer&&(clearTimeout(this._clickTimer),this._clickTimer=null),"compact"===this._computed.mode&&this.config.covers&&this.config.covers.length>0))return this._openMoreInfo(this.config.covers[0]),this._longPressTimer&&clearTimeout(this._longPressTimer),void(this._pendingPointerId=null);this._lastClick=o,this._pointerStartX=t.clientX,this._pointerStartY=t.clientY,this._pendingPointerId=t.pointerId,this._longPressTimer=window.setTimeout(()=>{this._startInteraction()},500)}_openMoreInfo(t){const e=new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0});this.dispatchEvent(e)}_startInteraction(){var t;if(this._longPressTimer=null,!this._computed.supports2D)return this._openMoreInfo(this.config.entity),void(this._pendingPointerId=null);const e=null===(t=this.shadowRoot)||void 0===t?void 0:t.querySelector("ha-card");if(e){const t=e.getBoundingClientRect();this._cursorPos={x:this._pointerStartX-t.left,y:this._pointerStartY-t.top}}if(this._interacting=!0,navigator.vibrate&&navigator.vibrate(50),e&&null!==this._pendingPointerId)try{e.setPointerCapture(this._pendingPointerId)}catch(t){}}_handlePointerUp(t){var e;if(this._activeSlider){const{entityId:e,type:i,currentVal:s}=this._activeSlider;this._activeSlider=null;const n=t.target;if(n&&n.releasePointerCapture)try{n.releasePointerCapture(t.pointerId)}catch(t){}return"position"===i?this.hass.callService("cover","set_cover_position",{entity_id:e,position:s}):this.hass.callService("cover","set_cover_tilt_position",{entity_id:e,tilt_position:s}),void this.requestUpdate()}if(this._longPressTimer)return clearTimeout(this._longPressTimer),this._longPressTimer=null,"pointerup"===t.type&&(this._clickTimer&&clearTimeout(this._clickTimer),this._clickTimer=window.setTimeout(()=>{this._toggleLight(),this._clickTimer=null},250)),void(this._pendingPointerId=null);if(!this._interacting)return;this._interacting=!1,this._pendingPointerId=null;const i=null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector("ha-card");if(i){if(i.releasePointerCapture)try{i.releasePointerCapture(t.pointerId)}catch(t){}"pointerup"===t.type&&this._applyLightState(t,i)}}_handlePointerMove(t){var e;if(this._activeSlider)return void this._handleSliderMove(t);if(this._longPressTimer){return void(Math.sqrt(Math.pow(t.clientX-this._pointerStartX,2)+Math.pow(t.clientY-this._pointerStartY,2))>5&&(clearTimeout(this._longPressTimer),this._longPressTimer=null,this._pendingPointerId=null))}if(!this._interacting)return;t.preventDefault(),t.stopPropagation();const i=null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector("ha-card");if(i){const e=i.getBoundingClientRect();this._cursorPos={x:t.clientX-e.left,y:t.clientY-e.top}}}_handleSliderDown(t,e,i,s){t.stopPropagation();const n=t.currentTarget;this._activeSlider={entityId:e,type:i,startX:t.clientX,startVal:s,currentVal:s},n.setPointerCapture(t.pointerId)}_handleSliderMove(t){if(!this._activeSlider)return;const e=t.target.closest(".slider-control");e&&this._processSliderMove(t,e)}_processSliderMove(t,e){const i=e.getBoundingClientRect(),{startX:s,startVal:n}=this._activeSlider,o=(t.clientX-s)/i.width*100;let a=Math.max(0,Math.min(100,Math.round(n+o)));a<5&&(a=0),a>95&&(a=100),this._activeSlider.currentVal=a,this.requestUpdate()}_applyLightState(t,e){const i=e.getBoundingClientRect(),s=Math.max(0,Math.min(1,(t.clientX-i.left)/i.width)),n=Math.max(0,Math.min(1,(t.clientY-i.top)/i.height)),o=this.hass.states[this.config.entity];if(!o)return;let a=Math.round(100*(1-n));a>90&&(a=100),a<15&&(a=0);const r=o.attributes.min_mireds||153,l=o.attributes.max_mireds||500,c=Math.round(r+s*(l-r));if(0===a)return void this.hass.callService("light","turn_off",{entity_id:this.config.entity});const d={entity_id:this.config.entity,brightness_pct:a};o.attributes.min_mireds&&(d.color_temp=c),this.hass.callService("light","turn_on",d)}render(){const t=this.hass.states[this.config.entity];if(!t)return V`<ha-card class="not-found">Entity not found: ${this.config.entity}</ha-card>`;const e="on"===t.state,i=t.attributes.brightness?Math.round(t.attributes.brightness/255*100):0,s=t.attributes.min_mireds||153,n=t.attributes.max_mireds||500,o=t.attributes.color_temp||Math.round((s+n)/2),a=this.config.covers||[];let r="background: linear-gradient(135deg, #2c3e50 0%, #000000 100%);";if(this._interacting)r="background: linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 100%), linear-gradient(to right, rgb(166, 209, 255) 0%, rgb(255, 160, 0) 100%);";else if(e){const e=(o-s)/(n-s);if(t.attributes.rgb_color){const[e,i,s]=t.attributes.rgb_color;r=`background: linear-gradient(135deg, rgba(${e},${i},${s},0.8) 0%, rgba(${e},${i},${s},0.4) 100%);`}else{const t=200+55*e,i=220-20*e,s=255-105*e;r=`background: linear-gradient(135deg, rgb(${t},${i},${s}) 0%, rgb(${Math.round(.6*t)},${Math.round(.6*i)},${Math.round(.6*s)}) 100%);`}}const{mode:l,showCovers:c,visibleCovers:d}=this._computed;return V`
      <ha-card 
        class="mode-${l}"
        style="${r}"
        @pointerdown=${this._handlePointerDown}
        @pointerup=${this._handlePointerUp}
        @pointercancel=${this._handlePointerUp}
        @pointermove=${this._handlePointerMove}
      >
        <div class="layout mode-${l}">
            <div class="content" style="opacity: ${this._interacting?"0":"1"}; transition: opacity 0.15s">
                <!-- HEADER (always visible) -->
                <div class="header">
                    <div class="icon-container" @click=${this._toggleLight}>
                        <ha-icon icon="${t.attributes.icon||(e?"mdi:lightbulb-on":"mdi:lightbulb")}"></ha-icon>
                    </div>
                    <div class="info">
                        <span class="name">${this.config.name||t.attributes.friendly_name}</span>
                        <span class="state">${e?`${i}%`:"Off"}</span>
                    </div>
                </div>

                <!-- COVERS (shown only if computed layout says they fit) -->
                ${c?V`
                    <div class="covers-section" @pointerdown=${t=>t.stopPropagation()}>
                        ${a.slice(0,d).map(t=>this._renderCover(t))}
                    </div>
                `:""}
            </div>
        </div>

        <!-- 2D INTERACTION CURSOR -->
        <div class="cursor" 
             style="
                opacity: ${this._interacting?"1":"0"};
                transform: translate(${this._cursorPos.x-20}px, ${this._cursorPos.y-20}px);
             "
        ></div>
      </ha-card>
    `}_renderCover(t){const e=this.hass.states[t];if(!e)return V``;const i=!(128&~e.attributes.supported_features);let s="number"==typeof e.attributes.current_position?e.attributes.current_position:0,n="number"==typeof e.attributes.current_tilt_position?e.attributes.current_tilt_position:0;this._activeSlider&&this._activeSlider.entityId===t&&("position"===this._activeSlider.type?s=this._activeSlider.currentVal:"tilt"===this._activeSlider.type&&(n=this._activeSlider.currentVal));return V`
        <div class="cover-row" @contextmenu=${e=>{this._computed.supports2D||(e.preventDefault(),this._openMoreInfo(t))}}>
            <div class="cover-info">
                <ha-icon icon="${e.attributes.icon||"mdi:window-shutter"}"></ha-icon>
            </div>
            <div class="cover-sliders">
                <!-- Position Slider -->
                <div class="slider-control" 
                     @pointerdown=${e=>this._handleSliderDown(e,t,"position",s)}
                >
                     <div class="slider-fill" style="width: calc((100% - 50px) * ${s/100} + 46px)"></div>
                     <div class="slider-handle" style="left: calc((100% - 42px - 8px) * ${s/100} + 4px)"></div>
                     <div class="slider-label">${s}%</div>
                </div>

                <!-- Tilt Slider -->
                ${i?V`
                <div class="slider-control" 
                     @pointerdown=${e=>this._handleSliderDown(e,t,"tilt",n)}
                >
                     <div class="slider-fill" style="width: calc((100% - 50px) * ${n/100} + 46px)"></div>
                     <div class="slider-handle" style="left: calc((100% - 42px - 8px) * ${n/100} + 4px)"></div>
                     <div class="slider-label">Tilt: ${n}%</div>
                </div>
                `:""}
            </div>
        </div>
      `}static get styles(){return o`
      /* ═══════════════════════════════════════════
         BASE
         ═══════════════════════════════════════════ */
      :host {
        display: block;
        height: 100%;
      }

      ha-card {
        color: white;
        overflow: hidden;
        transition: background 0.1s linear;
        border: none;
        user-select: none;
        position: relative;
        cursor: grab;
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        height: 100%;
      }
      ha-card:active { cursor: grabbing; }
      ha-card.mode-compact { cursor: pointer; }

      /* ═══════════════════════════════════════════
         LAYOUT CONTAINER
         Two modes: vertical (column) or horizontal (row)
         ═══════════════════════════════════════════ */
      .layout {
        padding: 12px; /* SIZES.PAD_V / SIZES.PAD_H */
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
      }
      .layout.mode-horizontal {
        flex-direction: row;
        align-items: stretch;
        gap: 12px;
      }

      /* ═══════════════════════════════════════════
         CONTENT WRAPPER
         ═══════════════════════════════════════════ */
      .content {
        display: flex;
        flex-direction: column;
        height: 100%;
        gap: 8px; /* SIZES.CONTENT_GAP */
        pointer-events: none;
        flex: 1;
        min-height: 0;
        text-shadow: 0 1px 3px rgba(0,0,0,0.6);
      }

      /* ── Vertical: header at bottom when no covers (HA tile style) ── */
      .mode-vertical .content {
        justify-content: flex-end;
      }
      /* ── Vertical: header top + covers bottom when covers present ── */
      .mode-vertical .content:has(.covers-section) {
        justify-content: space-between;
      }

      /* ── Compact (1-row): vertically center, keep left-aligned ── */
      .mode-compact .content {
        justify-content: center;
      }

      /* ── Horizontal: side-by-side ── */
      .mode-horizontal .content {
        flex-direction: row;
        gap: 12px;
        justify-content: flex-start;
        align-items: stretch;
      }

      .content > * {
        pointer-events: auto;
      }

      /* ═══════════════════════════════════════════
         HEADER
         ═══════════════════════════════════════════ */
      .header {
        display: flex;
        align-items: center;
        gap: 12px; /* SIZES.HEADER_GAP */
        flex: 0 0 auto;
        text-shadow: 0 1px 3px rgba(0,0,0,0.6);
      }
      .mode-horizontal .header {
        align-self: center; /* Vertically center in horizontal mode */
        min-width: 120px; /* SIZES.HEADER_MIN_W */
        width: auto;
      }

      .icon-container {
        flex: 0 0 40px; /* SIZES.ICON — never shrink, never grow */
        width: 40px;
        height: 40px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background 0.2s;
      }
      .icon-container:hover {
        background: rgba(255, 255, 255, 0.3);
      }

      .info {
        flex: 1;
        display: flex;
        flex-direction: column;
        min-width: 0; /* Allow text truncation */
      }
      .name {
        font-weight: 400;
        font-size: clamp(0.85rem, 3cqi, 1.1rem);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .state {
        opacity: 0.8;
        font-size: clamp(0.7rem, 2.5cqi, 0.9rem);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* ═══════════════════════════════════════════
         COVERS SECTION
         ═══════════════════════════════════════════ */
      .covers-section {
        display: flex;
        flex-direction: column;
        gap: 8px; /* SIZES.COVER_GAP */
        background: rgba(0, 0, 0, 0.2);
        backdrop-filter: blur(10px);
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        padding: 12px; /* SIZES.COVER_SECTION_PAD / 2 each side */
        margin: 0 -10px -5px; /* Bleed to edges */
      }

      /* Horizontal mode: covers float on the right side */
      .mode-horizontal .covers-section {
        border-top: none;
        margin: 0;
        background: none;
        backdrop-filter: none;
        padding: 0;
        flex: 1;
        align-self: flex-end; /* Pin to bottom */
        justify-content: flex-end;
      }

      .cover-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .cover-info {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        flex: 0 0 32px;
      }
      .cover-sliders {
        flex: 1;
        display: flex;
        flex-direction: row;
        gap: 8px;
        min-width: 0;
      }

      /* ═══════════════════════════════════════════
         SLIDERS
         ═══════════════════════════════════════════ */
      .slider-control {
        position: relative;
        height: 42px; /* SIZES.COVER_ROW_H */
        border-radius: 12px;
        background: rgba(0, 0, 0, 0.3);
        box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.15);
        cursor: pointer;
        touch-action: none;
        flex: 1;
        display: flex;
        align-items: center;
        overflow: hidden;
        min-width: 80px;
      }
      .slider-control:active {
        cursor: grabbing;
      }
      .slider-fill {
        position: absolute;
        top: 0; left: 0; bottom: 0;
        background: linear-gradient(
          to right,
          rgba(255, 255, 255, 0.25) calc(100% - 34px),
          rgba(255, 255, 255, 0) 100%
        );
        border-radius: 12px 0 0 12px;
        pointer-events: none;
      }
      .slider-handle {
        position: absolute;
        top: 4px;
        bottom: 4px;
        width: 34px;
        background: rgba(255, 255, 255, 0.15);
        backdrop-filter: blur(4px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        pointer-events: none;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .slider-label {
        position: absolute;
        left: 0; right: 0;
        text-align: center;
        font-size: clamp(0.6rem, 2cqi, 0.75rem);
        font-weight: 400;
        color: rgba(255, 255, 255, 0.8);
        pointer-events: none;
        z-index: 3;
        text-shadow: 0 1px 2px black;
        white-space: nowrap;
        overflow: hidden;
      }

      /* ═══════════════════════════════════════════
         2D CURSOR
         ═══════════════════════════════════════════ */
      .cursor {
        position: absolute;
        top: 0;
        left: 0;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.8);
        background: rgba(255, 255, 255, 0.2);
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
        pointer-events: none;
        transition: opacity 0.2s;
        will-change: transform;
        z-index: 10;
      }
    `}}wr.SIZES={ICON:40,HEADER_GAP:12,HEADER_MIN_W:120,COVER_ROW_H:42,COVER_ICON_W:40,COVER_GAP:8,COVER_SECTION_PAD:24,CONTENT_GAP:8,PAD_H:12,PAD_V:12,SLIDER_MIN_W:100},customElements.get("slick-light-control-card")||customElements.define("slick-light-control-card",wr),window.customCards=window.customCards||[],window.customCards.push({type:"slick-light-control-card",name:"Slick Light Control",description:"A card to control lights (brightness, color temp) and associated covers.",preview:!0});console.info("%c MEDIA-PLAYER-CARD %c 0.4.0 ","color: white; background: #1db954; font-weight: 700;","color: #1db954; background: white; font-weight: 700;");const kr=1,$r=2,Mr=4,Sr=8,Cr=16,Er=32,Tr=128,Ar=256,Pr=1024,zr=2048,Ir=4096,Or=16384,Dr=32768,Fr=131072,Rr=262144,Lr=new Set(["media-source://ai_task","media-source://camera","media-source://image","media-source://image_upload","media-source://tts","media-source://unifiprotect"]),Nr={playlists:"Playlists",radio:"Radio",albums:"Alben",artists:"Künstler",tracks:"Titel",podcasts:"Podcasts",audiobooks:"Hörbücher"},Br={playlists:"mdi:playlist-music",radio:"mdi:radio",albums:"mdi:album",artists:"mdi:account-music",tracks:"mdi:music-note",podcasts:"mdi:podcast",audiobooks:"mdi:book-music"};function Hr(t,e){return`radial-gradient(78% 68% at 12% 10%, ${t} 0%, transparent 72%), radial-gradient(66% 58% at 92% 92%, ${e} 0%, transparent 70%), linear-gradient(180deg, rgba(0,0,0,0.04), rgba(0,0,0,0.24))`}const Wr={base:"#19332b",bgImage:Hr("rgba(36, 122, 91, 0.55)","rgba(32, 89, 99, 0.36)"),accent:"#6be3a8",dotColor:"#8fe3b0"},Vr={base:"#363e48",bgImage:Hr("rgba(110, 124, 140, 0.38)","rgba(72, 82, 94, 0.28)"),accent:"#cfd8e3",dotColor:"#cfd8e3"},qr={base:"#1b2128",bgImage:Hr("rgba(54, 66, 80, 0.30)","rgba(34, 43, 54, 0.22)"),accent:"#7c8b9c",dotColor:"rgba(255, 255, 255, 0.42)"};function jr(t){return{base:t.surface,bgImage:Hr(t.primaryGlow,t.secondaryGlow),accent:t.accent,dotColor:t.dotColor}}function Gr(t){if(!Number.isFinite(t)||t<0)return"0:00";const e=Math.floor(t),i=Math.floor(e/3600),s=Math.floor(e%3600/60),n=e%60;return i>0?`${i}:${String(s).padStart(2,"0")}:${String(n).padStart(2,"0")}`:`${s}:${String(n).padStart(2,"0")}`}function Ur(t,e,i){return Math.min(i,Math.max(e,t))}class Kr extends lt{constructor(){super(...arguments),this._selectedEntity="",this._entityIds=new Set,this._artTick=0,this._lastArtPalette=null,this._sourceMenuOpen=!1,this._browseOpen=!1,this._browseLoading=!1,this._browseError="",this._browseCategories=[],this._browseStack=[],this._browseActiveTabId="",this._browseFilter="",this._browseRequestToken=0,this._isVisible=!0,this._width=0,this._height=0,this._progressFillEl=null,this._elapsedEl=null,this._remainingEl=null,this._volFillEl=null,this._volPctEl=null,this._scrubbing=!1,this._draggingVolume=!1,this._localVolume=0,this._volumeLockUntil=0,this._lastVolumeSentAt=0,this._onVisibilityChange=()=>{document.hidden||!this._isVisible?this._stopProgressTimer():this.isConnected&&(this._syncProgressDom(),this._scheduleProgressTick())}}static get properties(){return{hass:{attribute:!1},config:{state:!0},_selectedEntity:{state:!0},_artTick:{state:!0},_sourceMenuOpen:{state:!0},_browseOpen:{state:!0},_browseLoading:{state:!0},_browseError:{state:!0},_browseCategories:{state:!0},_browseStack:{state:!0},_browseActiveTabId:{state:!0},_browseFilter:{state:!0},_width:{state:!0},_height:{state:!0}}}static getConfigElement(){return document.createElement("slick-media-player-card-editor")}static getStubConfig(t){let e="";if(null==t?void 0:t.states){const i=Object.keys(t.states).filter(t=>t.startsWith("media_player."));e=i.find(e=>"playing"===t.states[e].state)||i.find(e=>"unavailable"!==t.states[e].state)||i[0]||""}return{type:"custom:slick-media-player-card",entity:e,use_art_colors:!0,show_progress:!0,show_volume:!0,show_controls:!0,show_source:!0}}getCardSize(){return 4}getGridOptions(){return{rows:4,columns:12,min_rows:2,min_columns:4}}getLayoutOptions(){return{grid_rows:4,grid_columns:4,grid_min_rows:2,grid_min_columns:2}}setConfig(t){var e;if(!t||!t.entity&&!(Array.isArray(t.entities)&&t.entities.length>0))throw new Error("You need to define a media_player entity");const i=t.entity||(null===(e=t.entities)||void 0===e?void 0:e[0])||"",s={use_art_colors:!0,show_progress:!0,show_volume:!0,show_controls:!0,show_source:!0,...t,entity:i},n=this._playerListFromConfig(s);this._selectedEntity&&n.includes(this._selectedEntity)||(this._selectedEntity=i),this.config=s,vt(this,s),this._entityIds=ht(this.config)}_playerListFromConfig(t){const e=new Set;if(t.entity&&e.add(t.entity),Array.isArray(t.entities))for(const i of t.entities)"string"==typeof i&&i.includes(".")&&e.add(i);return[...e]}_activeEntityId(){var t;return this._selectedEntity||(null===(t=this.config)||void 0===t?void 0:t.entity)||""}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibilityChange),"undefined"!=typeof IntersectionObserver&&(this._intersectionObserver=new IntersectionObserver(t=>{const e=t.some(t=>t.isIntersecting&&t.intersectionRatio>0);e!==this._isVisible&&(this._isVisible=e,e?(this._syncProgressDom(),this._scheduleProgressTick()):this._stopProgressTimer())},{threshold:.01}),this._intersectionObserver.observe(this)),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const t=Math.round(e.contentRect.width),i=Math.round(e.contentRect.height);if(t<=0||i<=0)continue;const s=this._layoutMode(this._width,this._height),n=this._layoutMode(t,i);(0===this._width||s!==n||Math.abs(t-this._width)>=28)&&(this._width=t,this._height=i)}}),this._resizeObserver.observe(this)}disconnectedCallback(){var t,e;document.removeEventListener("visibilitychange",this._onVisibilityChange),this._stopProgressTimer(),null===(t=this._intersectionObserver)||void 0===t||t.disconnect(),this._intersectionObserver=void 0,null===(e=this._resizeObserver)||void 0===e||e.disconnect(),this._resizeObserver=void 0,super.disconnectedCallback()}shouldUpdate(t){return ut(t,this.hass,this._entityIds)}updated(){this._progressFillEl=this.renderRoot.querySelector("#progress-fill"),this._elapsedEl=this.renderRoot.querySelector("#time-elapsed"),this._remainingEl=this.renderRoot.querySelector("#time-remaining"),this._volFillEl=this.renderRoot.querySelector("#vol-fill"),this._volPctEl=this.renderRoot.querySelector("#vol-pct"),this._syncProgressDom(),this._syncVolumeDomFromHass(),this._scheduleProgressTick()}_layoutMode(t,e){return e>0&&(e<115||t<210)?"tiny":e>0&&e<200&&!this._browseOpen?"small":"large"}_computeCurrentPosition(t){if(!(null==t?void 0:t.attributes))return{pos:0,duration:0};const e=Number(t.attributes.media_duration);if(!Number.isFinite(e)||e<=0)return{pos:0,duration:0};const i=Number(t.attributes.media_position);let s=Number.isFinite(i)?i:0;if("playing"===t.state&&"string"==typeof t.attributes.media_position_updated_at){const e=Date.parse(t.attributes.media_position_updated_at);Number.isFinite(e)&&(s+=Math.max(0,(Date.now()-e)/1e3))}return{pos:Ur(s,0,e),duration:e}}_applyProgressDom(t,e){const i=e>0?Ur(t/e,0,1):0;this._progressFillEl&&(this._progressFillEl.style.transform=`scaleX(${i.toFixed(4)})`),this._elapsedEl&&(this._elapsedEl.textContent=Gr(t)),this._remainingEl&&(this._remainingEl.textContent=`-${Gr(Math.max(0,e-t))}`)}_syncProgressDom(){var t,e;if(this._scrubbing)return;const i=null===(e=null===(t=this.hass)||void 0===t?void 0:t.states)||void 0===e?void 0:e[this._activeEntityId()],{pos:s,duration:n}=this._computeCurrentPosition(i);n>0&&this._applyProgressDom(s,n)}_stopProgressTimer(){void 0!==this._progressTimer&&(window.clearTimeout(this._progressTimer),this._progressTimer=void 0)}_scheduleProgressTick(){var t,e,i,s;if(this._stopProgressTimer(),!this.isConnected||document.hidden||!this._isVisible||this._scrubbing||!1===(null===(t=this.config)||void 0===t?void 0:t.show_progress))return;const n=null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[this._activeEntityId()];if(!n||"playing"!==n.state)return;const o=Number(null===(s=n.attributes)||void 0===s?void 0:s.media_duration);if(!Number.isFinite(o)||o<=0)return;const a=1e3-Date.now()%1e3+25;this._progressTimer=window.setTimeout(()=>{this._syncProgressDom(),this._scheduleProgressTick()},Math.max(100,a))}_resolveArtworkUrl(t){var e,i;const s=null===(e=null==t?void 0:t.attributes)||void 0===e?void 0:e.entity_picture_local;if("string"==typeof s&&""!==s.trim())return s.trim();const n=null===(i=null==t?void 0:t.attributes)||void 0===i?void 0:i.entity_picture;return"string"==typeof n&&""!==n.trim()?n.trim():""}_resolveSurface(t,e){if("playing"===t||"buffering"===t){const t=!1!==this.config.use_art_colors&&Boolean(e),i=t?mr(e,()=>{this.isConnected&&(this._artTick+=1)}):null;return i?(this._lastArtPalette=i,jr(i)):t&&this._lastArtPalette?jr(this._lastArtPalette):Wr}return"paused"===t?Vr:qr}async _browseMedia(t,e){const i=this._activeEntityId();if(!this.hass||"function"!=typeof this.hass.callWS||!i)return null;const s={type:"media_player/browse_media",entity_id:i};return void 0!==t&&void 0!==e&&(s.media_content_id=t,s.media_content_type=e),this.hass.callWS(s)}_filterAudioCategories(t){const e=t.filter(t=>!Lr.has(t.media_content_id));return e.length>0?e:t}_localizeCategoryTitle(t,e){return e&&Nr[t.media_content_id]?Nr[t.media_content_id]:t.title}async _toggleBrowse(t){if(null==t||t.stopPropagation(),this._sourceMenuOpen=!1,this._browseOpen)return this._browseOpen=!1,void(this._browseFilter="");if(this._browseOpen=!0,this._browseFilter="",this._browseError="",this._browseCategories.length>0&&this._browseStack.length>0)return;const e=++this._browseRequestToken;this._browseLoading=!0;try{const t=await this._browseMedia();if(e!==this._browseRequestToken)return;const i=this._filterAudioCategories((null==t?void 0:t.children)||[]);this._browseCategories=i;const s=i.find(t=>"playlists"===t.media_content_id||/playlist/i.test(t.title))||i.find(t=>t.can_expand)||null;if(s){this._browseActiveTabId=s.media_content_id;const i=await this._browseMedia(s.media_content_id,s.media_content_type);if(e!==this._browseRequestToken)return;this._browseStack=i?[i]:[t]}else t&&(this._browseStack=[t])}catch(t){e===this._browseRequestToken&&(this._browseError=String((null==t?void 0:t.message)||"Bibliothek konnte nicht geladen werden"))}finally{e===this._browseRequestToken&&(this._browseLoading=!1)}}async _openBrowseCategory(t,e){null==e||e.stopPropagation();const i=++this._browseRequestToken;this._browseActiveTabId=t.media_content_id,this._browseFilter="",this._browseError="",this._browseLoading=!0;try{const e=await this._browseMedia(t.media_content_id,t.media_content_type);if(i!==this._browseRequestToken)return;e&&(this._browseStack=[e])}catch(t){i===this._browseRequestToken&&(this._browseError=String((null==t?void 0:t.message)||"Laden fehlgeschlagen"))}finally{i===this._browseRequestToken&&(this._browseLoading=!1)}}async _expandBrowseItem(t,e){null==e||e.stopPropagation();const i=++this._browseRequestToken;this._browseFilter="",this._browseError="",this._browseLoading=!0;try{const e=await this._browseMedia(t.media_content_id,t.media_content_type);if(i!==this._browseRequestToken)return;e&&(this._browseStack=[...this._browseStack,e])}catch(t){i===this._browseRequestToken&&(this._browseError=String((null==t?void 0:t.message)||"Ordner konnte nicht geöffnet werden"))}finally{i===this._browseRequestToken&&(this._browseLoading=!1)}}_browseBack(t){null==t||t.stopPropagation(),this._browseFilter="",this._browseStack.length>1&&(this._browseStack=this._browseStack.slice(0,-1))}_playBrowseItem(t,e){null==e||e.stopPropagation(),this._callMediaService("play_media",{media_content_id:t.media_content_id,media_content_type:t.media_content_type}),this._browseOpen=!1}_callMediaService(t,e={},i){null==i||i.stopPropagation();const s=this._activeEntityId();this.hass&&s&&this.hass.callService("media_player",t,{entity_id:s,...e})}_openMoreInfo(t,e){null==e||e.stopPropagation();const i=t||this._activeEntityId();i&&this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:i}}))}_handleKeyDown(t,e){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),e())}_togglePlayPause(t,e){var i;null==e||e.stopPropagation();const s=Number(null===(i=t.attributes)||void 0===i?void 0:i.supported_features)||0;"playing"===t.state?s&kr?this._callMediaService("media_pause"):s&Ir?this._callMediaService("media_stop"):this._callMediaService("media_play_pause"):s&Or?this._callMediaService("media_play"):this._callMediaService("media_play_pause")}_cycleRepeat(t,e){var i;null==e||e.stopPropagation();const s=String((null===(i=t.attributes)||void 0===i?void 0:i.repeat)||"off"),n="off"===s?"all":"all"===s?"one":"off";this._callMediaService("repeat_set",{repeat:n})}_toggleShuffle(t,e){var i;null==e||e.stopPropagation();const s=Boolean(null===(i=t.attributes)||void 0===i?void 0:i.shuffle);this._callMediaService("shuffle_set",{shuffle:!s})}_togglePower(t,e){null==e||e.stopPropagation();const i="off"===t.state||"standby"===t.state;this._callMediaService(i?"turn_on":"turn_off")}_selectSource(t,e){e.stopPropagation(),this._sourceMenuOpen=!1,this._callMediaService("select_source",{source:t})}_toggleGroupMember(t,e,i){var s;i.stopPropagation();const n=this._activeEntityId();if(!n||t===n)return;(Array.isArray(null===(s=e.attributes)||void 0===s?void 0:s.group_members)?e.attributes.group_members:[]).includes(t)?this.hass.callService("media_player","unjoin",{entity_id:t}):this.hass.callService("media_player","join",{entity_id:n,group_members:[t]})}_runPreset(t,e){if(e.stopPropagation(),this.hass){if(t.service){const[e,i]=t.service.split(".");return void(e&&i&&this.hass.callService(e,i,{entity_id:this._activeEntityId(),...t.service_data||{}}))}t.media_content_id&&this._callMediaService("play_media",{media_content_id:t.media_content_id,media_content_type:t.media_content_type||"music"})}}_ratioFromPointer(t,e){const i=e.getBoundingClientRect();return i.width<=0?0:Ur((t.clientX-i.left)/i.width,0,1)}_onProgressDown(t,e,i){var s;if(!e||i<=0)return;t.stopPropagation();const n=t.currentTarget;null===(s=n.setPointerCapture)||void 0===s||s.call(n,t.pointerId),this._scrubbing=!0,this._stopProgressTimer();const o=this._ratioFromPointer(t,n);this._applyProgressDom(o*i,i)}_onProgressMove(t,e){if(!this._scrubbing||e<=0)return;t.stopPropagation();const i=t.currentTarget,s=this._ratioFromPointer(t,i);this._applyProgressDom(s*e,e)}_onProgressUp(t,e){var i;if(!this._scrubbing)return;t.stopPropagation();const s=t.currentTarget,n=this._ratioFromPointer(t,s);if(null===(i=s.releasePointerCapture)||void 0===i||i.call(s,t.pointerId),this._scrubbing=!1,e>0){const t=n*e;this._applyProgressDom(t,e),this._callMediaService("media_seek",{seek_position:Math.round(10*t)/10})}this._scheduleProgressTick()}_applyVolumeDom(t){const e=Ur(t,0,1);this._volFillEl&&(this._volFillEl.style.transform=`scaleX(${e.toFixed(4)})`),this._volPctEl&&(this._volPctEl.textContent=`${Math.round(100*e)}%`)}_syncVolumeDomFromHass(){var t,e,i;if(this._draggingVolume||Date.now()<this._volumeLockUntil)return;const s=null===(e=null===(t=this.hass)||void 0===t?void 0:t.states)||void 0===e?void 0:e[this._activeEntityId()],n="number"==typeof(null===(i=null==s?void 0:s.attributes)||void 0===i?void 0:i.volume_level)?Ur(s.attributes.volume_level,0,1):0;this._localVolume=n,this._applyVolumeDom(n)}_onVolumeDown(t){var e;t.stopPropagation();const i=t.currentTarget;null===(e=i.setPointerCapture)||void 0===e||e.call(i,t.pointerId);const s=this._ratioFromPointer(t,i);this._draggingVolume=!0,this._localVolume=s,this._applyVolumeDom(s)}_onVolumeMove(t){if(!this._draggingVolume)return;t.stopPropagation();const e=t.currentTarget,i=this._ratioFromPointer(t,e);this._localVolume=i,this._applyVolumeDom(i),this._sendVolumeThrottled(i,!1)}_onVolumeUp(t){var e;if(!this._draggingVolume)return;t.stopPropagation();const i=t.currentTarget,s=this._ratioFromPointer(t,i);null===(e=i.releasePointerCapture)||void 0===e||e.call(i,t.pointerId),this._draggingVolume=!1,this._localVolume=s,this._volumeLockUntil=Date.now()+900,this._applyVolumeDom(s),this._sendVolumeThrottled(s,!0)}_stepVolume(t,e,i){var s,n,o,a;if(i.stopPropagation(),!e)return void this._callMediaService(t>0?"volume_up":"volume_down");const r=Date.now()<this._volumeLockUntil?this._localVolume:"number"==typeof(null===(a=null===(o=null===(n=null===(s=this.hass)||void 0===s?void 0:s.states)||void 0===n?void 0:n[this._activeEntityId()])||void 0===o?void 0:o.attributes)||void 0===a?void 0:a.volume_level)?this.hass.states[this._activeEntityId()].attributes.volume_level:this._localVolume,l=Ur(Math.round(20*(r+t))/20,0,1);this._localVolume=l,this._volumeLockUntil=Date.now()+900,this._applyVolumeDom(l),this._sendVolumeThrottled(l,!0)}_sendVolumeThrottled(t,e){const i=Date.now();!e&&i-this._lastVolumeSentAt<280||(this._lastVolumeSentAt=i,this._callMediaService("volume_set",{volume_level:Math.round(100*Ur(t,0,1))/100}))}_stateLabel(t,e){switch(t){case"playing":return e?"Spielt":"Playing";case"paused":return e?"Pausiert":"Paused";case"buffering":return e?"Lädt…":"Buffering…";case"off":return e?"Aus":"Off";case"standby":return"Standby";case"unavailable":return e?"Nicht verfügbar":"Unavailable";default:return e?"Bereit":"Idle"}}_volumeIcon(t,e){return e||t<=.001?"mdi:volume-off":t<.35?"mdi:volume-low":t<.7?"mdi:volume-medium":"mdi:volume-high"}_renderLibraryDrawer(t){const e=this._browseStack[this._browseStack.length-1],i=(null==e?void 0:e.children)||[],s=this._browseFilter.trim().toLowerCase(),n=(s?i.filter(t=>t.title.toLowerCase().includes(s)):i).slice(0,40);return V`
      <div class="library-drawer" @click=${t=>t.stopPropagation()}>
        ${this._browseCategories.length>0?V`
          <div class="lib-tabs">
            ${this._browseCategories.slice(0,7).map(e=>V`
              <button
                type="button"
                class="lib-tab ${this._browseActiveTabId===e.media_content_id?"active":""}"
                @click=${t=>this._openBrowseCategory(e,t)}
              >
                <ha-icon icon="${Br[e.media_content_id]||"mdi:music-box-multiple"}"></ha-icon>
                <span>${this._localizeCategoryTitle(e,t)}</span>
              </button>
            `)}
          </div>
        `:""}

        ${this._browseStack.length>1||i.length>8?V`
          <div class="lib-bar">
            ${this._browseStack.length>1?V`
              <button type="button" class="lib-back" @click=${t=>this._browseBack(t)}>
                <ha-icon icon="mdi:chevron-left"></ha-icon>
                <span>${(null==e?void 0:e.title)||(t?"Zurück":"Back")}</span>
              </button>
            `:""}
            ${i.length>8?V`
              <input
                type="search"
                class="lib-search"
                placeholder="${t?"Filtern…":"Filter…"}"
                .value=${this._browseFilter}
                @input=${t=>{this._browseFilter=t.target.value}}
              />
            `:""}
          </div>
        `:""}

        <div class="lib-list">
          ${this._browseLoading?V`
            <div class="lib-empty">${t?"Lade Bibliothek…":"Loading library…"}</div>
          `:this._browseError?V`
            <div class="lib-empty">${this._browseError}</div>
          `:0===n.length?V`
            <div class="lib-empty">${t?"Keine Einträge gefunden":"No items found"}</div>
          `:n.map(e=>V`
            <div
              class="lib-item"
              role="button"
              tabindex="0"
              @click=${t=>e.can_play?this._playBrowseItem(e,t):this._expandBrowseItem(e,t)}
              @keydown=${t=>this._handleKeyDown(t,()=>e.can_play?this._playBrowseItem(e):this._expandBrowseItem(e))}
            >
              <div class="lib-thumb">
                ${e.thumbnail?V`
                  <img src="${e.thumbnail}" alt="" loading="lazy" />
                `:V`
                  <ha-icon icon="${e.can_play?"mdi:playlist-play":"mdi:folder-music"}"></ha-icon>
                `}
              </div>
              <span class="lib-item-title">${e.title}</span>
              ${e.can_play?V`
                <button
                  type="button"
                  class="lib-action-btn play-mini"
                  title="${t?"Abspielen":"Play"}"
                  @click=${t=>this._playBrowseItem(e,t)}
                >
                  <ha-icon icon="mdi:play"></ha-icon>
                </button>
              `:""}
              ${e.can_expand?V`
                <button
                  type="button"
                  class="lib-action-btn"
                  title="${t?"Öffnen":"Open"}"
                  @click=${t=>this._expandBrowseItem(e,t)}
                >
                  <ha-icon icon="mdi:chevron-right"></ha-icon>
                </button>
              `:""}
            </div>
          `)}
        </div>
      </div>
    `}render(){var t,e,i,s,n,o,a,r,l,c,d,h,u;if(!this.config||!this.hass)return V``;const p=this._activeEntityId(),g=p?this.hass.states[p]:void 0,m=(this.hass.language||navigator.language||"de").toLowerCase().startsWith("de"),f=(null==g?void 0:g.state)||"unavailable",b="playing"===f,_="paused"===f,v=b||_||"buffering"===f,y=Number(null===(t=null==g?void 0:g.attributes)||void 0===t?void 0:t.supported_features)||0,x=this._resolveArtworkUrl(g),w=this._resolveSurface(f,x),k=this._playerListFromConfig(this.config),$=this.config.name||String((null===(e=null==g?void 0:g.attributes)||void 0===e?void 0:e.friendly_name)||p.replace(/^media_player\./,"").replace(/_/g," ")),M="string"==typeof(null===(i=null==g?void 0:g.attributes)||void 0===i?void 0:i.media_title)?g.attributes.media_title.trim():"",S="string"==typeof(null===(s=null==g?void 0:g.attributes)||void 0===s?void 0:s.media_artist)?g.attributes.media_artist.trim():"",C="string"==typeof(null===(n=null==g?void 0:g.attributes)||void 0===n?void 0:n.media_album_name)?g.attributes.media_album_name.trim():"",E="string"==typeof(null===(o=null==g?void 0:g.attributes)||void 0===o?void 0:o.source)?g.attributes.source.trim():"string"==typeof(null===(a=null==g?void 0:g.attributes)||void 0===a?void 0:a.app_name)?g.attributes.app_name.trim():"",T=Array.isArray(null===(r=null==g?void 0:g.attributes)||void 0===r?void 0:r.source_list)?g.attributes.source_list.filter(t=>"string"==typeof t&&""!==t.trim()):[],{pos:A,duration:P}=this._computeCurrentPosition(g),z=P>0?Ur(A/P,0,1):0,I=Boolean(y&$r)&&P>0,O=Boolean(y&Cr),D=Boolean(y&Er),F=Boolean(y&(Or|kr|Ir)),R=Boolean(y&Dr),L=Boolean(y&Rr),N=Boolean(y&Mr),B=Boolean(y&Pr),H=Boolean(y&Sr),W=Boolean(y&(Tr|Ar)),q=Boolean(y&Fr)&&"function"==typeof this.hass.callWS,j=Boolean(y&zr)&&T.length>0,G="number"==typeof(null===(l=null==g?void 0:g.attributes)||void 0===l?void 0:l.volume_level)?Ur(g.attributes.volume_level,0,1):0,U=this._draggingVolume||Date.now()<this._volumeLockUntil?this._localVolume:G,K=Boolean(null===(c=null==g?void 0:g.attributes)||void 0===c?void 0:c.is_volume_muted),Y=Boolean(null===(d=null==g?void 0:g.attributes)||void 0===d?void 0:d.shuffle),X=String((null===(h=null==g?void 0:g.attributes)||void 0===h?void 0:h.repeat)||"off"),Z=this._layoutMode(this._width,this._height),Q="tiny"===Z,J="small"===Z,tt=!1!==this.config.show_progress&&P>0&&!Q,et=!1!==this.config.show_controls&&!Q,it=!1!==this.config.show_volume&&(N||B)&&!Q,st=!1!==this.config.show_source&&(Boolean(E)||j),nt=(this.config.group_entities||[]).filter(t=>t!==p&&Boolean(this.hass.states[t])),ot=Array.isArray(null===(u=null==g?void 0:g.attributes)||void 0===u?void 0:u.group_members)?g.attributes.group_members:[],at=Array.isArray(this.config.presets)?this.config.presets:[],rt=!Q&&!J&&(nt.length>0||at.length>0),lt=M||(v?$:this._stateLabel(f,m)),ct=M?[S,Q||J?"":C].filter(Boolean).join(" · "):v?"":$;return V`
      <ha-card
        class="media-card ${Z} state-${b?"playing":_?"paused":"inactive"}"
        style="--media-accent: ${w.accent}; background-color: ${w.base}; background-image: ${this.config.lite?"none":w.bgImage};"
      >
        <div class="container">
          <!-- TOP HEADER BAR -->
          ${Q?"":V`
            <div class="header">
              <div class="header-left">
                ${k.length>1?V`
                  <div class="player-switcher">
                    ${k.map(t=>{var e;const i=this.hass.states[t],s="playing"===(null==i?void 0:i.state),n=String((null===(e=null==i?void 0:i.attributes)||void 0===e?void 0:e.friendly_name)||t.replace(/^media_player\./,""));return V`
                        <button
                          type="button"
                          class="player-pill ${t===p?"selected":""}"
                          @click=${e=>{e.stopPropagation(),this._selectedEntity=t,this._sourceMenuOpen=!1,this._browseCategories=[],this._browseStack=[],this._browseOpen=!1}}
                        >
                          ${s?V`<span class="mini-live-dot"></span>`:""}
                          <span>${n}</span>
                        </button>
                      `})}
                  </div>
                `:V`
                  <div
                    class="title interactive"
                    role="button"
                    tabindex="0"
                    @click=${t=>this._openMoreInfo(p,t)}
                    @keydown=${t=>this._handleKeyDown(t,()=>this._openMoreInfo(p))}
                  >
                    ${$}
                  </div>
                `}
              </div>

              <div class="header-right">
                ${q?V`
                  <button
                    type="button"
                    class="metric-pill browse-pill ${this._browseOpen?"active":""}"
                    title="${m?"Playlists & Bibliothek":"Playlists & Library"}"
                    @click=${t=>this._toggleBrowse(t)}
                  >
                    <ha-icon icon="${this._browseOpen?"mdi:close":"mdi:playlist-music"}"></ha-icon>
                    <span>${this._browseOpen?m?"Schließen":"Close":"Playlists"}</span>
                  </button>
                `:""}

                ${st&&!this._browseOpen&&(E||j)?V`
                  <button
                    type="button"
                    class="metric-pill ${j?"clickable":""}"
                    title="${m?"Quelle wählen":"Select source"}"
                    @click=${t=>{t.stopPropagation(),j&&(this._sourceMenuOpen=!this._sourceMenuOpen)}}
                  >
                    <ha-icon icon="mdi:cast-audio"></ha-icon>
                    <span>${E||(m?"Quelle":"Source")}</span>
                  </button>
                `:""}

                <div class="media-status">
                  <span class="dot" style="background: ${w.dotColor};"></span>
                  <span>${this._stateLabel(f,m)}</span>
                </div>

                ${W?V`
                  <button
                    type="button"
                    class="icon-btn power-btn ${"off"===f?"is-off":""}"
                    title="${"off"===f?m?"Einschalten":"Turn on":m?"Ausschalten":"Turn off"}"
                    aria-label="${"off"===f?"Turn on":"Turn off"}"
                    @click=${t=>g&&this._togglePower(g,t)}
                  >
                    <ha-icon icon="mdi:power"></ha-icon>
                  </button>
                `:""}
              </div>
            </div>
          `}

          <!-- SOURCE PICKER OVERLAY -->
          ${this._sourceMenuOpen&&j?V`
            <div class="source-drawer" @click=${t=>t.stopPropagation()}>
              ${T.map(t=>V`
                <button
                  type="button"
                  class="source-chip ${t===E?"active":""}"
                  @click=${e=>this._selectSource(t,e)}
                >
                  ${t}
                </button>
              `)}
            </div>
          `:""}

          <!-- HERO NOW-PLAYING ROW -->
          <div class="hero">
            <div
              class="artwork ${x?"has-art":"no-art"}"
              role="button"
              tabindex="0"
              aria-label="${lt}"
              @click=${t=>this._openMoreInfo(p,t)}
              @keydown=${t=>this._handleKeyDown(t,()=>this._openMoreInfo(p))}
            >
              ${x?V`
                <img class="artwork-img" src="${x}" alt="" loading="lazy" />
              `:V`
                <ha-icon icon="mdi:music-note" class="artwork-placeholder"></ha-icon>
              `}
            </div>

            <div
              class="track-info"
              role="button"
              tabindex="0"
              @click=${t=>this._openMoreInfo(p,t)}
              @keydown=${t=>this._handleKeyDown(t,()=>this._openMoreInfo(p))}
            >
              <div class="track-title">${lt}</div>
              ${ct?V`<div class="track-sub">${ct}</div>`:""}
            </div>

            ${Q&&g&&F?V`
              <div class="tiny-actions">
                <button
                  type="button"
                  class="play-btn tiny-play ${b?"is-playing":""}"
                  aria-label="${b?"Pause":"Play"}"
                  @click=${t=>this._togglePlayPause(g,t)}
                >
                  <ha-icon icon="${b?"mdi:pause":"mdi:play"}"></ha-icon>
                </button>
                ${D?V`
                  <button
                    type="button"
                    class="icon-btn"
                    aria-label="Next"
                    @click=${t=>this._callMediaService("media_next_track",{},t)}
                  >
                    <ha-icon icon="mdi:skip-next"></ha-icon>
                  </button>
                `:""}
              </div>
            `:""}
          </div>

          <!-- LAZY-LOADED PLAYLISTS & LIBRARY DRAWER -->
          ${this._browseOpen?this._renderLibraryDrawer(m):""}

          <!-- LIVE SEEKABLE PROGRESS BAR (GPU transform: scaleX) -->
          ${tt&&!this._browseOpen?V`
            <div class="progress-wrap">
              <div
                class="progress-track ${I?"seekable":""}"
                @pointerdown=${t=>this._onProgressDown(t,I,P)}
                @pointermove=${t=>this._onProgressMove(t,P)}
                @pointerup=${t=>this._onProgressUp(t,P)}
                @pointercancel=${t=>this._onProgressUp(t,P)}
              >
                <div class="progress-rail">
                  <div
                    class="progress-fill"
                    id="progress-fill"
                    style="transform: scaleX(${z.toFixed(4)});"
                  ></div>
                </div>
              </div>
              <div class="progress-times">
                <span id="time-elapsed">${Gr(A)}</span>
                <span id="time-remaining">-${Gr(Math.max(0,P-A))}</span>
              </div>
            </div>
          `:""}

          <!-- GLASS CONTROL DECK (Transport + High-Visibility Touch Volume Bar) -->
          ${(et||it)&&g?V`
            <div class="control-deck ${J?"compact":""}">
              ${et?V`
                <div class="transport-row">
                  ${R&&!J?V`
                    <button
                      type="button"
                      class="icon-btn sub-btn ${Y?"is-active":""}"
                      title="Shuffle"
                      aria-label="Shuffle"
                      @click=${t=>this._toggleShuffle(g,t)}
                    >
                      <ha-icon icon="${Y?"mdi:shuffle-variant":"mdi:shuffle-disabled"}"></ha-icon>
                    </button>
                  `:""}

                  ${O?V`
                    <button
                      type="button"
                      class="icon-btn"
                      title="${m?"Zurück":"Previous"}"
                      aria-label="Previous"
                      @click=${t=>this._callMediaService("media_previous_track",{},t)}
                    >
                      <ha-icon icon="mdi:skip-previous"></ha-icon>
                    </button>
                  `:""}

                  ${F?V`
                    <button
                      type="button"
                      class="play-btn ${b?"is-playing":""}"
                      title="${b?"Pause":"Play"}"
                      aria-label="${b?"Pause":"Play"}"
                      @click=${t=>this._togglePlayPause(g,t)}
                    >
                      <ha-icon icon="${b?"mdi:pause":"mdi:play"}"></ha-icon>
                    </button>
                  `:""}

                  ${D?V`
                    <button
                      type="button"
                      class="icon-btn"
                      title="${m?"Weiter":"Next"}"
                      aria-label="Next"
                      @click=${t=>this._callMediaService("media_next_track",{},t)}
                    >
                      <ha-icon icon="mdi:skip-next"></ha-icon>
                    </button>
                  `:""}

                  ${L&&!J?V`
                    <button
                      type="button"
                      class="icon-btn sub-btn ${"off"!==X?"is-active":""}"
                      title="Repeat"
                      aria-label="Repeat"
                      @click=${t=>this._cycleRepeat(g,t)}
                    >
                      <ha-icon icon="${"one"===X?"mdi:repeat-once":"all"===X?"mdi:repeat":"mdi:repeat-off"}"></ha-icon>
                    </button>
                  `:""}
                </div>
              `:""}

              ${et&&it?V`<div class="deck-divider"></div>`:""}

              ${it?V`
                <div class="volume-row">
                  <button
                    type="button"
                    class="vol-step-btn ${K?"is-muted":""}"
                    title="${K?m?"Ton an":"Unmute":m?"Stumm":"Mute"}"
                    aria-label="Mute"
                    @click=${t=>H&&this._callMediaService("volume_mute",{is_volume_muted:!K},t)}
                  >
                    <ha-icon icon="${this._volumeIcon(U,K)}"></ha-icon>
                  </button>

                  <button
                    type="button"
                    class="vol-step-btn"
                    title="${m?"Leiser (-5 %)":"Volume down"}"
                    aria-label="Volume down"
                    @click=${t=>this._stepVolume(-.05,N,t)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>

                  ${N?V`
                    <div
                      class="vol-bar ${K?"muted":""}"
                      role="slider"
                      aria-label="Volume"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-valuenow="${Math.round(100*U)}"
                      @pointerdown=${t=>this._onVolumeDown(t)}
                      @pointermove=${t=>this._onVolumeMove(t)}
                      @pointerup=${t=>this._onVolumeUp(t)}
                      @pointercancel=${t=>this._onVolumeUp(t)}
                    >
                      <div
                        class="vol-bar-fill"
                        id="vol-fill"
                        style="transform: scaleX(${U.toFixed(4)});"
                      ></div>
                      <span class="vol-bar-pct" id="vol-pct">${Math.round(100*U)}%</span>
                    </div>
                  `:V`<div class="vol-spacer"></div>`}

                  <button
                    type="button"
                    class="vol-step-btn"
                    title="${m?"Lauter (+5 %)":"Volume up"}"
                    aria-label="Volume up"
                    @click=${t=>this._stepVolume(.05,N,t)}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                  </button>
                </div>
              `:""}
            </div>
          `:""}

          <!-- OPTIONAL FOOTER: SPEAKER GROUPS & QUICK PRESETS -->
          ${rt&&!this._browseOpen&&g?V`
            <div class="extras-row">
              ${nt.map(t=>{var e;const i=this.hass.states[t],s=String((null===(e=null==i?void 0:i.attributes)||void 0===e?void 0:e.friendly_name)||t.replace(/^media_player\./,"")),n=ot.includes(t);return V`
                  <button
                    type="button"
                    class="extra-chip ${n?"joined":""}"
                    @click=${e=>this._toggleGroupMember(t,g,e)}
                  >
                    <ha-icon icon="${n?"mdi:speaker-multiple":"mdi:speaker"}"></ha-icon>
                    <span>${s}</span>
                  </button>
                `})}
              ${at.map(t=>V`
                <button
                  type="button"
                  class="extra-chip preset-chip"
                  @click=${e=>this._runPreset(t,e)}
                >
                  ${t.icon?V`<ha-icon icon="${t.icon}"></ha-icon>`:""}
                  <span>${t.name}</span>
                </button>
              `)}
            </div>
          `:""}
        </div>
      </ha-card>
    `}static get styles(){return[o`
      :host {
        display: block;
        width: 100%;
        height: 100%;
        isolation: isolate;
      }

      /* Single-layer static gradient background (zero mask-image / GPU compositing overhead) */
      ha-card.media-card {
        display: block;
        width: 100%;
        height: 100%;
        position: relative;
        overflow: hidden;
        box-sizing: border-box;
        color: #ffffff;
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: var(--ha-card-box-shadow, none);
        border: none;
        container-type: inline-size;
      }

      .container {
        position: relative;
        height: 100%;
        padding: clamp(10px, 3.4cqi, 16px);
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: clamp(6px, 1.8cqi, 10px);
        min-height: 0;
        overflow: hidden;
      }

      ha-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        flex: 0 0 auto;
      }

      /* Header */
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex: 0 0 auto;
        min-width: 0;
      }
      .header-left {
        min-width: 0;
        flex: 1 1 auto;
      }
      .title {
        font-size: clamp(0.78rem, 3.2cqi, 1rem);
        font-weight: 500;
        opacity: 0.92;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .title.interactive {
        cursor: pointer;
      }
      .player-switcher {
        display: flex;
        align-items: center;
        gap: 5px;
        overflow-x: auto;
        scrollbar-width: none;
      }
      .player-switcher::-webkit-scrollbar { display: none; }
      .player-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 9px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(0, 0, 0, 0.22);
        color: rgba(255, 255, 255, 0.72);
        font-family: inherit;
        font-size: clamp(0.6rem, 2cqi, 0.74rem);
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
      }
      .player-pill.selected {
        background: rgba(255, 255, 255, 0.16);
        border-color: rgba(255, 255, 255, 0.34);
        color: #ffffff;
      }
      .mini-live-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--media-accent, #8fe3b0);
      }

      .header-right {
        display: flex;
        align-items: center;
        gap: 6px;
        flex: 0 0 auto;
      }
      .metric-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 9px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(0, 0, 0, 0.26);
        color: rgba(255, 255, 255, 0.9);
        font-family: inherit;
        font-size: clamp(0.6rem, 2.1cqi, 0.74rem);
        font-weight: 500;
        white-space: nowrap;
        max-width: 118px;
      }
      .metric-pill span {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .metric-pill.clickable,
      .metric-pill.browse-pill {
        cursor: pointer;
      }
      .metric-pill.browse-pill.active {
        background: var(--media-accent, #8fe3b0);
        color: #101820;
        border-color: transparent;
      }
      .metric-pill ha-icon {
        --mdc-icon-size: 14px;
        width: 14px;
        height: 14px;
      }
      .media-status {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: clamp(0.64rem, 2.2cqi, 0.8rem);
        font-weight: 500;
        white-space: nowrap;
      }
      .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.22);
        flex: 0 0 auto;
      }

      /* Source Drawer */
      .source-drawer {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        padding: 8px;
        border-radius: 12px;
        background: rgba(0, 0, 0, 0.34);
        border: 1px solid rgba(255, 255, 255, 0.14);
        max-height: 88px;
        overflow-y: auto;
      }
      .source-chip {
        padding: 4px 10px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.08);
        color: rgba(255, 255, 255, 0.88);
        font-family: inherit;
        font-size: 0.72rem;
        cursor: pointer;
      }
      .source-chip.active {
        background: var(--media-accent, #8fe3b0);
        color: #101820;
        border-color: transparent;
        font-weight: 600;
      }

      /* Hero Row */
      .hero {
        display: flex;
        align-items: center;
        gap: clamp(10px, 3cqi, 14px);
        flex: 1 1 auto;
        min-height: 46px;
        min-width: 0;
        overflow: hidden;
      }
      .artwork {
        position: relative;
        height: 100%;
        max-height: clamp(46px, 15cqi, 68px);
        width: auto;
        aspect-ratio: 1 / 1;
        border-radius: 12px;
        flex: 0 0 auto;
        overflow: hidden;
        cursor: pointer;
        background: rgba(0, 0, 0, 0.28);
        border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.32);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .artwork-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .artwork-placeholder {
        --mdc-icon-size: 26px;
        width: 26px;
        height: 26px;
        opacity: 0.55;
      }

      .track-info {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 3px;
        cursor: pointer;
      }
      .track-title {
        font-size: clamp(0.95rem, 4.1cqi, 1.32rem);
        font-weight: 400;
        line-height: 1.2;
        letter-spacing: -0.015em;
        color: rgba(255, 255, 255, 0.98);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .track-sub {
        font-size: clamp(0.7rem, 2.5cqi, 0.86rem);
        font-weight: 300;
        color: rgba(255, 255, 255, 0.78);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* Built-in Playlists / Library Drawer */
      .library-drawer {
        display: flex;
        flex-direction: column;
        gap: 6px;
        background: rgba(0, 0, 0, 0.28);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 14px;
        padding: 8px;
        flex: 1 1 auto;
        min-height: 140px;
        max-height: 260px;
        overflow: hidden;
      }
      .lib-tabs {
        display: flex;
        gap: 5px;
        overflow-x: auto;
        scrollbar-width: none;
        flex: 0 0 auto;
      }
      .lib-tabs::-webkit-scrollbar { display: none; }
      .lib-tab {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 5px 10px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.06);
        color: rgba(255, 255, 255, 0.78);
        font-family: inherit;
        font-size: 0.72rem;
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        flex: 0 0 auto;
      }
      .lib-tab.active {
        background: var(--media-accent, #8fe3b0);
        color: #101820;
        border-color: transparent;
      }
      .lib-tab ha-icon {
        --mdc-icon-size: 14px;
        width: 14px;
        height: 14px;
      }
      .lib-bar {
        display: flex;
        align-items: center;
        gap: 6px;
        flex: 0 0 auto;
      }
      .lib-back {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: 4px 8px 4px 4px;
        border-radius: 8px;
        border: none;
        background: rgba(255, 255, 255, 0.1);
        color: #ffffff;
        font-family: inherit;
        font-size: 0.72rem;
        font-weight: 500;
        cursor: pointer;
        max-width: 55%;
      }
      .lib-back span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .lib-back ha-icon {
        --mdc-icon-size: 16px;
        width: 16px;
        height: 16px;
      }
      .lib-search {
        flex: 1 1 auto;
        min-width: 0;
        padding: 5px 9px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(0, 0, 0, 0.28);
        color: #ffffff;
        font-family: inherit;
        font-size: 0.76rem;
        outline: none;
      }
      .lib-search::placeholder {
        color: rgba(255, 255, 255, 0.48);
      }
      .lib-list {
        display: flex;
        flex-direction: column;
        gap: 3px;
        overflow-y: auto;
        flex: 1 1 auto;
        min-height: 0;
        scrollbar-width: thin;
        scrollbar-color: rgba(255, 255, 255, 0.22) transparent;
      }
      .lib-list::-webkit-scrollbar {
        width: 4px;
      }
      .lib-list::-webkit-scrollbar-track {
        background: transparent;
      }
      .lib-list::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.22);
        border-radius: 2px;
      }
      .lib-item {
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 5px 6px;
        border-radius: 10px;
        cursor: pointer;
        background: rgba(255, 255, 255, 0.04);
      }
      .lib-item:active {
        background: rgba(255, 255, 255, 0.14);
      }
      .lib-thumb {
        width: 34px;
        height: 34px;
        border-radius: 7px;
        overflow: hidden;
        flex: 0 0 auto;
        background: rgba(255, 255, 255, 0.08);
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(255, 255, 255, 0.65);
      }
      .lib-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .lib-thumb ha-icon {
        --mdc-icon-size: 18px;
        width: 18px;
        height: 18px;
      }
      .lib-item-title {
        flex: 1 1 auto;
        min-width: 0;
        font-size: 0.8rem;
        font-weight: 400;
        color: rgba(255, 255, 255, 0.94);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .lib-action-btn {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: none;
        background: rgba(255, 255, 255, 0.08);
        color: rgba(255, 255, 255, 0.9);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex: 0 0 auto;
        padding: 0;
      }
      .lib-action-btn.play-mini {
        background: var(--media-accent, #8fe3b0);
        color: #101820;
      }
      .lib-action-btn ha-icon {
        --mdc-icon-size: 17px;
        width: 17px;
        height: 17px;
      }
      .lib-empty {
        text-align: center;
        font-size: 0.78rem;
        opacity: 0.68;
        padding: 18px 8px;
      }

      /* Live Seekable Progress Bar (GPU scaleX, zero reflow) */
      .progress-wrap {
        display: flex;
        flex-direction: column;
        gap: 3px;
        flex: 0 0 auto;
      }
      .progress-track {
        position: relative;
        height: 14px;
        display: flex;
        align-items: center;
        touch-action: none;
      }
      .progress-track.seekable {
        cursor: pointer;
      }
      .progress-rail {
        width: 100%;
        height: 5px;
        border-radius: 3px;
        background: rgba(255, 255, 255, 0.16);
        overflow: hidden;
      }
      .progress-fill {
        width: 100%;
        height: 100%;
        background: var(--media-accent, #8fe3b0);
        transform-origin: left center;
      }
      .progress-times {
        display: flex;
        justify-content: space-between;
        font-size: clamp(0.58rem, 2cqi, 0.7rem);
        font-weight: 400;
        opacity: 0.72;
        font-variant-numeric: tabular-nums;
        line-height: 1;
      }

      /* Glass Control Deck */
      .control-deck {
        display: flex;
        flex-direction: column;
        gap: 7px;
        background: rgba(0, 0, 0, 0.24);
        border-radius: 15px;
        padding: 8px clamp(10px, 3cqi, 14px);
        flex: 0 0 auto;
      }
      .control-deck.compact {
        flex-direction: row;
        align-items: center;
        gap: 8px;
        padding: 6px 10px;
        border-radius: 14px;
      }

      .transport-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
      }
      .control-deck.compact .transport-row {
        flex: 0 0 auto;
        gap: 3px;
      }

      .deck-divider {
        width: 100%;
        height: 1px;
        background: linear-gradient(
          to right,
          rgba(255, 255, 255, 0.03),
          rgba(255, 255, 255, 0.2) 25%,
          rgba(255, 255, 255, 0.2) 75%,
          rgba(255, 255, 255, 0.03)
        );
      }
      .control-deck.compact .deck-divider {
        width: 1px;
        height: 28px;
        background: linear-gradient(
          to bottom,
          rgba(255, 255, 255, 0.03),
          rgba(255, 255, 255, 0.22) 25%,
          rgba(255, 255, 255, 0.22) 75%,
          rgba(255, 255, 255, 0.03)
        );
      }

      .icon-btn {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: none;
        background: transparent;
        color: rgba(255, 255, 255, 0.9);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
      }
      .icon-btn:active {
        background: rgba(255, 255, 255, 0.16);
      }
      .icon-btn ha-icon {
        --mdc-icon-size: 22px;
        width: 22px;
        height: 22px;
      }
      .icon-btn.sub-btn {
        color: rgba(255, 255, 255, 0.56);
      }
      .icon-btn.sub-btn ha-icon {
        --mdc-icon-size: 18px;
        width: 18px;
        height: 18px;
      }
      .icon-btn.sub-btn.is-active {
        color: var(--media-accent, #8fe3b0);
      }
      .icon-btn.power-btn {
        width: 26px;
        height: 26px;
        background: rgba(0, 0, 0, 0.24);
      }
      .icon-btn.power-btn ha-icon {
        --mdc-icon-size: 15px;
        width: 15px;
        height: 15px;
      }
      .icon-btn.power-btn.is-off {
        color: rgba(255, 255, 255, 0.45);
      }

      .play-btn {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(255, 255, 255, 0.16);
        color: #ffffff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
        box-shadow: 0 3px 8px rgba(0, 0, 0, 0.26);
      }
      .play-btn.is-playing {
        background: var(--media-accent, #8fe3b0);
        color: #101820;
        border-color: transparent;
      }
      .play-btn ha-icon {
        --mdc-icon-size: 23px;
        width: 23px;
        height: 23px;
      }
      .control-deck.compact .play-btn {
        width: 36px;
        height: 36px;
      }

      /* Wall-Tablet High-Visibility Touch Volume Bar (iOS Control Center style) */
      .volume-row {
        display: flex;
        align-items: center;
        gap: 6px;
        flex: 1 1 auto;
        min-width: 0;
      }
      .vol-step-btn {
        width: 32px;
        height: 32px;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.08);
        color: rgba(255, 255, 255, 0.9);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex: 0 0 auto;
        padding: 0;
      }
      .vol-step-btn:active {
        background: rgba(255, 255, 255, 0.2);
      }
      .vol-step-btn.is-muted {
        color: #ff8a7a;
        border-color: rgba(255, 138, 122, 0.4);
      }
      .vol-step-btn ha-icon {
        --mdc-icon-size: 18px;
        width: 18px;
        height: 18px;
      }

      .vol-bar {
        position: relative;
        flex: 1 1 auto;
        min-width: 64px;
        height: 32px;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.12);
        border: 1px solid rgba(255, 255, 255, 0.12);
        overflow: hidden;
        cursor: pointer;
        touch-action: none;
        display: flex;
        align-items: center;
        justify-content: center;
        user-select: none;
      }
      .vol-bar-fill {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        background: var(--media-accent, #8fe3b0);
        opacity: 0.78;
        transform-origin: left center;
        pointer-events: none;
      }
      .vol-bar.muted .vol-bar-fill {
        background: rgba(255, 255, 255, 0.3);
        opacity: 0.45;
      }
      .vol-bar-pct {
        position: relative;
        z-index: 1;
        padding: 1px 8px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.3);
        font-size: 0.78rem;
        font-weight: 600;
        color: #ffffff;
        font-variant-numeric: tabular-nums;
        pointer-events: none;
      }
      .vol-spacer {
        flex: 1 1 auto;
      }

      /* Extras Footer (Speaker Groups & Presets) */
      .extras-row {
        display: flex;
        flex-wrap: nowrap;
        gap: 6px;
        overflow-x: auto;
        scrollbar-width: none;
        flex: 0 0 auto;
      }
      .extras-row::-webkit-scrollbar { display: none; }
      .extra-chip {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 4px 10px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(0, 0, 0, 0.24);
        color: rgba(255, 255, 255, 0.84);
        font-family: inherit;
        font-size: clamp(0.6rem, 2cqi, 0.72rem);
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        flex: 0 0 auto;
      }
      .extra-chip.joined {
        background: rgba(255, 255, 255, 0.18);
        border-color: var(--media-accent, #8fe3b0);
        color: #ffffff;
      }
      .extra-chip ha-icon {
        --mdc-icon-size: 14px;
        width: 14px;
        height: 14px;
      }

      /* Small & Tiny Modes */
      ha-card.small .container {
        padding: 10px 14px;
        gap: 6px;
      }
      ha-card.small .artwork {
        max-height: 46px;
        border-radius: 10px;
      }
      ha-card.small .track-title {
        font-size: clamp(0.9rem, 4cqi, 1.12rem);
      }

      ha-card.tiny .container {
        padding: 8px 12px;
        justify-content: center;
      }
      ha-card.tiny .artwork {
        max-height: 44px;
        border-radius: 10px;
      }
      ha-card.tiny .track-title {
        font-size: 0.92rem;
      }
      ha-card.tiny .track-sub {
        font-size: 0.72rem;
      }
      .tiny-actions {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        flex: 0 0 auto;
      }
      .play-btn.tiny-play {
        width: 34px;
        height: 34px;
      }
      .play-btn.tiny-play ha-icon {
        --mdc-icon-size: 19px;
        width: 19px;
        height: 19px;
      }
    `,_t]}}customElements.get("slick-media-player-card")||customElements.define("slick-media-player-card",Kr);class Yr extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){if(!this._config||!this.hass)return;const e={...this._config,...t.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return V``;return V`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${[{name:"entity",label:"Media-Player Entität",selector:{entity:{domain:"media_player"}}},{name:"name",label:"Titel (optional)",selector:{text:{}}},{name:"lite",label:"Lite-Modus (einfarbig, ohne Animationen – für schwache Wandtablets)",selector:{boolean:{}}},{name:"entities",label:"Weitere Player zum Umschalten (optional)",selector:{entity:{domain:"media_player",multiple:!0}}},{name:"group_entities",label:"Lautsprecher-Gruppe (optional)",selector:{entity:{domain:"media_player",multiple:!0}}},{name:"use_art_colors",label:"Farben aus Album-Cover ableiten",selector:{boolean:{}}},{name:"show_progress",label:"Fortschrittsbalken anzeigen",selector:{boolean:{}}},{name:"show_controls",label:"Wiedergabe-Steuerung anzeigen",selector:{boolean:{}}},{name:"show_volume",label:"Lautstärkeregler anzeigen",selector:{boolean:{}}},{name:"show_source",label:"Quellen-Auswahl anzeigen",selector:{boolean:{}}}]}
        .computeLabel=${t=>t.label||t.name}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}customElements.get("slick-media-player-card-editor")||customElements.define("slick-media-player-card-editor",Yr),window.customCards=window.customCards||[],window.customCards.push({type:"slick-media-player-card",name:"Slick Media Player",preview:!0,description:"Lightweight Slick media player card with album-art colors, playlists browser, and fast touch volume bar."}),console.info("%c Lovelace Slick Screen Cards %c 0.2.0 ","color: white; background: #607d8b; font-weight: 700;","color: #607d8b; background: white; font-weight: 700;");
//# sourceMappingURL=slick-screen-cards.js.map
