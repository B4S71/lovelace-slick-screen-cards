/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let n=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const o=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new n("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:r,defineProperty:a,getOwnPropertyDescriptor:l,getOwnPropertyNames:c,getOwnPropertySymbols:d,getPrototypeOf:h}=Object,u=globalThis,p=u.trustedTypes,g=p?p.emptyScript:"",f=u.reactiveElementPolyfillSupport,b=(t,e)=>t,m={toAttribute(t,e){switch(e){case Boolean:t=t?g:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},_=(t,e)=>!r(t,e),v={attribute:!0,type:String,converter:m,reflect:!1,useDefault:!1,hasChanged:_};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=v){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&a(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:n}=l(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);n?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??v}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const t=h(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const t=this.properties,e=[...c(t),...d(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(o(t))}else void 0!==t&&e.push(o(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),n=t.litNonce;void 0!==n&&s.setAttribute("nonce",n),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:m).toAttribute(e,i.type);this._$Em=t,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:m;this._$Em=s;const o=n.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,n){if(void 0!==t){const o=this.constructor;if(!1===s&&(n=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??_)(n,e)||i.useDefault&&i.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:n},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==n||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[b("elementProperties")]=new Map,$[b("finalized")]=new Map,f?.({ReactiveElement:$}),(u.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const y=globalThis,x=t=>t,w=y.trustedTypes,A=w?w.createPolicy("lit-html",{createHTML:t=>t}):void 0,E="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,k="?"+C,S=`<${k}>`,T=document,P=()=>T.createComment(""),M=t=>null===t||"object"!=typeof t&&"function"!=typeof t,O=Array.isArray,z="[ \t\n\f\r]",L=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,N=/-->/g,U=/>/g,D=RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),R=/'/g,B=/"/g,H=/^(?:script|style|textarea|title)$/i,j=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),I=Symbol.for("lit-noChange"),V=Symbol.for("lit-nothing"),K=new WeakMap,W=T.createTreeWalker(T,129);function F(t,e){if(!O(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(e):e}const q=(t,e)=>{const i=t.length-1,s=[];let n,o=2===e?"<svg>":3===e?"<math>":"",r=L;for(let e=0;e<i;e++){const i=t[e];let a,l,c=-1,d=0;for(;d<i.length&&(r.lastIndex=d,l=r.exec(i),null!==l);)d=r.lastIndex,r===L?"!--"===l[1]?r=N:void 0!==l[1]?r=U:void 0!==l[2]?(H.test(l[2])&&(n=RegExp("</"+l[2],"g")),r=D):void 0!==l[3]&&(r=D):r===D?">"===l[0]?(r=n??L,c=-1):void 0===l[1]?c=-2:(c=r.lastIndex-l[2].length,a=l[1],r=void 0===l[3]?D:'"'===l[3]?B:R):r===B||r===R?r=D:r===N||r===U?r=L:(r=D,n=void 0);const h=r===D&&t[e+1].startsWith("/>")?" ":"";o+=r===L?i+S:c>=0?(s.push(a),i.slice(0,c)+E+i.slice(c)+C+h):i+C+(-2===c?e:h)}return[F(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class Y{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,o=0;const r=t.length-1,a=this.parts,[l,c]=q(t,e);if(this.el=Y.createElement(l,i),W.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=W.nextNode())&&a.length<r;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(E)){const e=c[o++],i=s.getAttribute(t).split(C),r=/([.?@])?(.*)/.exec(e);a.push({type:1,index:n,name:r[2],strings:i,ctor:"."===r[1]?X:"?"===r[1]?tt:"@"===r[1]?et:Q}),s.removeAttribute(t)}else t.startsWith(C)&&(a.push({type:6,index:n}),s.removeAttribute(t));if(H.test(s.tagName)){const t=s.textContent.split(C),e=t.length-1;if(e>0){s.textContent=w?w.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],P()),W.nextNode(),a.push({type:2,index:++n});s.append(t[e],P())}}}else if(8===s.nodeType)if(s.data===k)a.push({type:2,index:n});else{let t=-1;for(;-1!==(t=s.data.indexOf(C,t+1));)a.push({type:7,index:n}),t+=C.length-1}n++}}static createElement(t,e){const i=T.createElement("template");return i.innerHTML=t,i}}function Z(t,e,i=t,s){if(e===I)return e;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const o=M(e)?void 0:e._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),void 0===o?n=void 0:(n=new o(t),n._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(e=Z(t,n._$AS(t,e.values),n,s)),e}class G{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??T).importNode(e,!0);W.currentNode=s;let n=W.nextNode(),o=0,r=0,a=i[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new J(n,n.nextSibling,this,t):1===a.type?e=new a.ctor(n,a.name,a.strings,this,t):6===a.type&&(e=new it(n,this,t)),this._$AV.push(e),a=i[++r]}o!==a?.index&&(n=W.nextNode(),o++)}return W.currentNode=T,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class J{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=V,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),M(t)?t===V||null==t||""===t?(this._$AH!==V&&this._$AR(),this._$AH=V):t!==this._$AH&&t!==I&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>O(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==V&&M(this._$AH)?this._$AA.nextSibling.data=t:this.T(T.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Y.createElement(F(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new G(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=K.get(t.strings);return void 0===e&&K.set(t.strings,e=new Y(t)),e}k(t){O(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const n of t)s===e.length?e.push(i=new J(this.O(P()),this.O(P()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class Q{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=V,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=V}_$AI(t,e=this,i,s){const n=this.strings;let o=!1;if(void 0===n)t=Z(this,t,e,0),o=!M(t)||t!==this._$AH&&t!==I,o&&(this._$AH=t);else{const s=t;let r,a;for(t=n[0],r=0;r<n.length-1;r++)a=Z(this,s[i+r],e,r),a===I&&(a=this._$AH[r]),o||=!M(a)||a!==this._$AH[r],a===V?t=V:t!==V&&(t+=(a??"")+n[r+1]),this._$AH[r]=a}o&&!s&&this.j(t)}j(t){t===V?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class X extends Q{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===V?void 0:t}}class tt extends Q{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==V)}}class et extends Q{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??V)===I)return;const i=this._$AH,s=t===V&&i!==V||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==V&&(i===V||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class it{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const st=y.litHtmlPolyfillSupport;st?.(Y,J),(y.litHtmlVersions??=[]).push("3.3.2");const nt=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class ot extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let n=s._$litPart$;if(void 0===n){const t=i?.renderBefore??null;s._$litPart$=n=new J(e.insertBefore(P(),t),t,void 0,i??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}}ot._$litElement$=!0,ot.finalized=!0,nt.litElementHydrateSupport?.({LitElement:ot});const rt=nt.litElementPolyfillSupport;rt?.({LitElement:ot}),(nt.litElementVersions??=[]).push("4.2.2");const at=/^[a-z_]+\.[a-z0-9_]+$/;function lt(t,e=new Set){return"string"==typeof t?at.test(t)&&e.add(t):Array.isArray(t)?t.forEach(t=>lt(t,e)):t&&"object"==typeof t&&Object.values(t).forEach(t=>lt(t,e)),e}console.info("%c NOTIFICATION-BADGE-CARD %c 0.4.0 ","color: white; background: #e91e63; font-weight: 700;","color: #e91e63; background: white; font-weight: 700;");const ct={neutral:void 0,good:"#8fe3b0",warn:"#ffd56b",bad:"#ff8a7a",accent:"#7cb5ff"};function dt(t,e){const i=function(t){const e=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t.trim());if(e)return{y:Number(e[1]),m:Number(e[2])-1,d:Number(e[3])};const i=new Date(t);return Number.isNaN(i.getTime())?null:{y:i.getFullYear(),m:i.getMonth(),d:i.getDate()}}(t);if(!i)return null;const s=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate()),n=Date.UTC(i.y,i.m,i.d);return Math.round((n-s)/864e5)}function ht(t,e){var i;const s=String((null===(i=null==e?void 0:e.attributes)||void 0===i?void 0:i.friendly_name)||t.replace(/^[^.]+\./,"").replace(/_/g," ")).trim();if(!s)return"";const n=s.split(/\s*[-–·:]\s*/)[0].trim();return n.length>14?`${n.slice(0,13)}…`:n}class ut extends ot{constructor(){super(...arguments),this._entityIds=new Set,this._dayTick=0,this._onVisibilityChange=()=>{var t,e;document.hidden?this._clearMidnightTimer():this.isConnected&&(null===(e=null===(t=this.config)||void 0===t?void 0:t.calendars)||void 0===e?void 0:e.length)&&(this._dayTick+=1,this._scheduleMidnightRefresh())}}static get properties(){return{hass:{attribute:!1},config:{state:!0},_dayTick:{state:!0}}}static getConfigElement(){return document.createElement("slick-notification-badge-card-editor")}static getStubConfig(){return{type:"custom:slick-notification-badge-card",calendars:[],entities:[],align:"end",size:38,show_status:!0}}getCardSize(){return 1}getGridOptions(){return{rows:1,columns:6,min_rows:1,min_columns:2}}getLayoutOptions(){return{grid_rows:1,grid_columns:2,grid_min_rows:1,grid_min_columns:1}}setConfig(t){if(!t)throw new Error("Invalid configuration");const e={align:"end",size:38,show_status:!0,...t};if(e.align&&!["start","center","end"].includes(e.align))throw new Error(`Invalid align: ${e.align}`);this.config=e,this._entityIds=lt(this.config),this._scheduleMidnightRefresh()}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibilityChange),this._scheduleMidnightRefresh()}disconnectedCallback(){document.removeEventListener("visibilitychange",this._onVisibilityChange),this._clearMidnightTimer(),super.disconnectedCallback()}shouldUpdate(t){return function(t,e,i){if(1!==t.size||!t.has("hass"))return!0;const s=t.get("hass");if(!s||!e)return!0;if(s.localize!==e.localize||s.themes!==e.themes)return!0;for(const t of i)if(s.states[t]!==e.states[t])return!0;return!1}(t,this.hass,this._entityIds)}_clearMidnightTimer(){void 0!==this._midnightTimer&&(window.clearTimeout(this._midnightTimer),this._midnightTimer=void 0)}_scheduleMidnightRefresh(){var t,e;if(this._clearMidnightTimer(),!this.isConnected||document.hidden||!(null===(e=null===(t=this.config)||void 0===t?void 0:t.calendars)||void 0===e?void 0:e.length))return;const i=new Date,s=new Date(i.getFullYear(),i.getMonth(),i.getDate()+1,0,0,15,0),n=Math.max(1e3,s.getTime()-i.getTime());this._midnightTimer=window.setTimeout(()=>{this._dayTick+=1,this._scheduleMidnightRefresh()},n)}_handleEntityTap(t,e,i){null==i||i.stopPropagation(),e?this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:t,tap_action:e},action:"tap"},bubbles:!0,composed:!0})):this.hass.callService("homeassistant","turn_off",{entity_id:t})}_handleCalendarTap(t,e){null==e||e.stopPropagation(),this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_handleBadgeKeyDown(t,e){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),"calendar"===e.kind?this._handleCalendarTap(e.entity,t):this._handleEntityTap(e.entity,e.tapAction,t))}_resolveDoorLockStatus(t,e,i){const s="on"===(null==t?void 0:t.state)||"open"===(null==e?void 0:e.state),n=t&&"unknown"!==t.state&&"unavailable"!==t.state,o=null==e?void 0:e.state;return s?{statusText:i?"Offen":"Open",tone:"bad",bgOverride:"#cf3c32"}:"jammed"===o?{statusText:i?"Blockiert":"Jammed",tone:"bad",bgOverride:"#cf3c32"}:"unlocking"===o||"locking"===o?{statusText:"locking"===o?i?"Sperrt…":"Locking…":i?"Öffnet…":"Unlocking…",tone:"warn"}:"unlocked"===o?{statusText:n?i?"Zu · Entriegelt":"Closed · Unlocked":i?"Entriegelt":"Unlocked",tone:"warn",bgOverride:"#c77d24"}:"locked"===o?{statusText:i?"Gesperrt":"Locked",tone:"good"}:n?{statusText:i?"Geschlossen":"Closed",tone:"good"}:{statusText:i?"Unbekannt":"Unknown",tone:"neutral"}}_resolveEntityMeta(t,e,i,s){var n,o,r,a,l;const c=t.entity.split(".")[0],d=t.color||"#ff9f2e",h=t.inactive_color||"rgba(42, 58, 74, 0.72)",u=i?d:h,p=t.door_entity?this.hass.states[t.door_entity]:"binary_sensor"===c&&"door"===(null===(n=e.attributes)||void 0===n?void 0:n.device_class)?e:void 0,g=t.lock_entity?this.hass.states[t.lock_entity]:"lock"===c?e:void 0;if(p||g){const i=this._resolveDoorLockStatus(p,g,s);return{topLabel:t.label||("event"===c?s?"Haustür":"Front door":ht(t.entity,g||p||e)),statusText:i.statusText,tone:i.tone,iconBg:i.bgOverride||t.color||d}}const f=t.status_entity?this.hass.states[t.status_entity]:e,b=(t.status_entity||t.entity).split(".")[0],m=(null==f?void 0:f.state)||"unknown";if("media_player"===b){const e=t.label||(s?"Musik":"Media"),i="string"==typeof(null===(o=null==f?void 0:f.attributes)||void 0===o?void 0:o.media_title)?f.attributes.media_title.trim():"";return"playing"===m?{topLabel:e,statusText:i||(s?"Spielt":"Playing"),tone:"good",iconBg:d}:"paused"===m?{topLabel:e,statusText:i||(s?"Pausiert":"Paused"),tone:"warn",iconBg:u}:{topLabel:e,statusText:"off"===m?s?"Aus":"Off":s?"Bereit":"Idle",tone:"neutral",iconBg:u}}if("event"===b){const e=t.label||(s?"Klingel":"Doorbell"),i=new Date(m);if(!Number.isNaN(i.getTime())){const n=Math.floor((Date.now()-i.getTime())/6e4),o=i.toLocaleTimeString(this.hass.language||"de-DE",{hour:"2-digit",minute:"2-digit"});return{topLabel:e,statusText:n<2?s?"Klingelt!":"Ringing!":o,tone:n<2?"warn":"accent",iconBg:t.color||d}}return{topLabel:e,statusText:"Live",tone:"accent",iconBg:t.color||d}}if("input_boolean"===b||"switch"===b){const n=t.entity.includes("mail")||t.entity.includes("post")||"mdi:mailbox"===t.icon;return{topLabel:t.label||(n?s?"Post":"Mail":ht(t.entity,e)),statusText:i?n?s?"Neue Post":"New mail":s?"Aktiv":"On":s?"Aus":"Off",tone:i?"warn":"neutral",iconBg:u}}if("binary_sensor"===b){const n=String((null===(r=null==f?void 0:f.attributes)||void 0===r?void 0:r.device_class)||"");let o;return o="window"===n||"opening"===n||"garage_door"===n?i?s?"Offen":"Open":s?"Zu":"Closed":"motion"===n||"occupancy"===n||"presence"===n?i?s?"Erkannt":"Detected":s?"Frei":"Clear":i?s?"Aktiv":"On":s?"OK":"Off",{topLabel:t.label||ht(t.entity,e),statusText:o,tone:i?"warn":"good",iconBg:u}}const _=null===(a=null==f?void 0:f.attributes)||void 0===a?void 0:a.unit_of_measurement,v="function"==typeof(null===(l=this.hass)||void 0===l?void 0:l.localize)?this.hass.localize(`component.${b}.entity_component._.state.${m}`):"",$=_?`${m} ${_}`:v||(i?s?"Aktiv":"Active":m);return{topLabel:t.label||ht(t.entity,e),statusText:$,tone:i?"accent":"neutral",iconBg:u}}render(){var t,e,i,s,n,o,r,a,l;if(!this.config||!this.hass)return j``;const c=new Date,d=(this.hass.language||navigator.language||"de").toLowerCase().startsWith("de"),h=!1!==this.config.show_status,u=[],p=[];if(Array.isArray(this.config.calendars))for(const o of this.config.calendars){const r=this.hass.states[o.entity];if(!r)continue;const a=null===(t=r.attributes)||void 0===t?void 0:t.start_time;if("string"!=typeof a||!a)continue;let l=dt(a,c);if(null===l)continue;if(l<0&&"string"==typeof(null===(e=r.attributes)||void 0===e?void 0:e.end_time)){const t=new Date(r.attributes.end_time).getTime();Number.isFinite(t)&&t>c.getTime()&&(l=0)}const p=null!==(i=o.days)&&void 0!==i?i:7;if(l>=0&&l<=p){const t=String((null===(s=r.attributes)||void 0===s?void 0:s.message)||"").trim(),e=t.toLowerCase();let i=o.color||"var(--primary-color, #2c6c82)";if(Array.isArray(o.rules))for(const t of o.rules)if((null==t?void 0:t.pattern)&&e.includes(String(t.pattern).toLowerCase())){i=t.color;break}const a=0===l?d?"Heute":"Today":1===l?d?"Morgen":"Tomorrow":d?`in ${l}T`:`in ${l}d`,c=o.label||("mdi:trash-can"===o.icon?d?"Müll":"Trash":ht(o.entity,r)),p=t?0===l?t:`${t} · ${l}${d?"T":"d"}`:a;u.push({kind:"calendar",entity:o.entity,icon:o.icon||"mdi:calendar",topLabel:c,statusText:p,countLabel:0===l?"":String(l),iconBg:i,dotColor:void 0,tone:"accent",active:!0,showPill:null!==(n=o.show_status)&&void 0!==n?n:h,title:`${t||c} (${a})`,entityPicture:null})}}if(Array.isArray(this.config.entities))for(const t of this.config.entities){const e=this.hass.states[t.entity];if(!e)continue;const i=(null!==(o=t.active_states)&&void 0!==o?o:["on","active","home"]).includes(e.state);if(i||t.always_show){const s=null===(r=e.attributes)||void 0===r?void 0:r.entity_picture,n=i&&!1!==t.show_picture&&"string"==typeof s&&""!==s.trim(),o=this._resolveEntityMeta(t,e,i,d);p.push({kind:"entity",entity:t.entity,tapAction:t.tap_action,icon:t.icon||(null===(a=e.attributes)||void 0===a?void 0:a.icon)||"mdi:alert-circle",topLabel:o.topLabel,statusText:o.statusText,countLabel:"",iconBg:o.iconBg,dotColor:ct[o.tone],tone:o.tone,active:i||"neutral"!==o.tone,showPill:null!==(l=t.show_status)&&void 0!==l?l:h,title:`${o.topLabel}: ${o.statusText}`,entityPicture:n?s:null})}}const g=[...p,...u];if(0===g.length)return j``;const f=Math.max(30,Math.min(64,Number(this.config.size)||38)),b=Math.max(24,f-8),m=Math.round(.62*b),_=Math.round(.54*f),v=this.config.align||"end";return j`
      <div
        class="badge-container align-${v}"
        style="--badge-size: ${f}px; --badge-disc-size: ${b}px; --badge-icon-size: ${m}px; --circle-icon-size: ${_}px;"
      >
        ${g.map(t=>t.showPill?j`
          <div
            class="badge pill ${t.kind} tone-${t.tone} ${t.active?"active":"inactive"}"
            role="button"
            tabindex="0"
            title="${t.title}"
            aria-label="${t.title}"
            @click=${e=>"calendar"===t.kind?this._handleCalendarTap(t.entity,e):this._handleEntityTap(t.entity,t.tapAction,e)}
            @keydown=${e=>this._handleBadgeKeyDown(e,t)}
          >
            <div class="icon-disc ${t.entityPicture?"has-picture":""}" style="background: ${t.iconBg};">
              ${t.entityPicture?j`
                <div class="badge-icon-img" style="background-image: url('${t.entityPicture}')"></div>
              `:j`
                <ha-icon icon="${t.icon}"></ha-icon>
              `}
            </div>
            <div class="pill-text">
              ${t.topLabel?j`<span class="pill-top">${t.topLabel}</span>`:""}
              <span class="pill-status">
                ${t.dotColor?j`<span class="status-dot" style="background: ${t.dotColor};"></span>`:""}
                <span class="pill-status-val">${t.statusText}</span>
              </span>
            </div>
          </div>
        `:j`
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
            ${t.entityPicture?j`
              <div class="badge-icon-img" style="background-image: url('${t.entityPicture}')"></div>
            `:j`
              <ha-icon icon="${t.icon}"></ha-icon>
            `}
            ${t.countLabel?j`<div class="badge-label">${t.countLabel}</div>`:""}
            ${t.dotColor&&!t.countLabel?j`<span class="circle-dot" style="background: ${t.dotColor};"></span>`:""}
          </div>
        `)}
      </div>
    `}}ut.styles=((t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new n(s,t,i)})`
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
  `;class pt extends ot{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){if(!this._config)return;const e={...this._config,...t.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return j``;return j`
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <ha-form
          .hass=${this.hass}
          .data=${this._config}
          .schema=${[{name:"show_status",label:"Status-Text im Badge anzeigen (Pill-Modus)",selector:{boolean:{}}},{name:"align",label:"Ausrichtung",selector:{select:{mode:"dropdown",options:[{value:"end",label:"Rechtsbündig (Standard)"},{value:"center",label:"Zentriert"},{value:"start",label:"Linksbündig"}]}}},{name:"size",label:"Badge-Höhe (px)",selector:{number:{mode:"box",min:30,max:64}}}]}
          .computeLabel=${t=>t.label||t.name}
          @value-changed=${this._valueChanged}
        ></ha-form>
        <p style="margin: 0; font-size: 0.85em; opacity: 0.72;">
          Kalender-Regeln, Entitäts-Listen sowie kombinierte Tür-/Schloss-Entitäten (<code>lock_entity</code>, <code>door_entity</code>) lassen sich im YAML-Editor konfigurieren.
        </p>
      </div>
    `}}customElements.get("slick-notification-badge-card")||customElements.define("slick-notification-badge-card",ut),customElements.get("slick-notification-badge-card-editor")||customElements.define("slick-notification-badge-card-editor",pt),window.customCards=window.customCards||[],window.customCards.push({type:"slick-notification-badge-card",name:"Slick Notification Badge",preview:!0,description:"Displays compact header status pills for calendar events, door/lock status, and active entities."}),window.customBadges=window.customBadges||[],window.customBadges.push({type:"slick-notification-badge-card",name:"Slick Notification Badge",preview:!0,description:"Displays compact header status pills for calendar events, door/lock status, and active entities."});export{ut as NotificationBadgeCard,pt as NotificationBadgeCardEditor};
//# sourceMappingURL=notification-badge-card.js.map
