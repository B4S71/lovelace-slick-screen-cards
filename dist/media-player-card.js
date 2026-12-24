/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let o=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const r=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new o(s,t,i)},n=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:a,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:p}=Object,u=globalThis,b=u.trustedTypes,g=b?b.emptyScript:"",m=u.reactiveElementPolyfillSupport,_=(t,e)=>t,f={toAttribute(t,e){switch(e){case Boolean:t=t?g:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!a(t,e),y={attribute:!0,type:String,converter:f,reflect:!1,useDefault:!1,hasChanged:v};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=y){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:o}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const r=s?.call(this);o?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??y}static _$Ei(){if(this.hasOwnProperty(_("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(_("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),o=t.litNonce;void 0!==o&&s.setAttribute("nonce",o),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:f).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:f;this._$Em=s;const r=o.fromAttribute(e,t.type);this[s]=r??this._$Ej?.get(s)??r,this._$Em=null}}requestUpdate(t,e,i,s=!1,o){if(void 0!==t){const r=this.constructor;if(!1===s&&(o=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??v)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:o},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==o||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[_("elementProperties")]=new Map,w[_("finalized")]=new Map,m?.({ReactiveElement:w}),(u.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const $=globalThis,x=t=>t,k=$.trustedTypes,A=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,P="?"+E,M=`<${P}>`,C=document,T=()=>C.createComment(""),O=t=>null===t||"object"!=typeof t&&"function"!=typeof t,R=Array.isArray,I="[ \t\n\f\r]",z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,L=/-->/g,V=/>/g,D=RegExp(`>|${I}(?:([^\\s"'>=/]+)(${I}*=${I}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),U=/'/g,B=/"/g,N=/^(?:script|style|textarea|title)$/i,F=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),H=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),j=new WeakMap,W=C.createTreeWalker(C,129);function G(t,e){if(!R(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(e):e}const K=(t,e)=>{const i=t.length-1,s=[];let o,r=2===e?"<svg>":3===e?"<math>":"",n=z;for(let e=0;e<i;e++){const i=t[e];let a,l,c=-1,d=0;for(;d<i.length&&(n.lastIndex=d,l=n.exec(i),null!==l);)d=n.lastIndex,n===z?"!--"===l[1]?n=L:void 0!==l[1]?n=V:void 0!==l[2]?(N.test(l[2])&&(o=RegExp("</"+l[2],"g")),n=D):void 0!==l[3]&&(n=D):n===D?">"===l[0]?(n=o??z,c=-1):void 0===l[1]?c=-2:(c=n.lastIndex-l[2].length,a=l[1],n=void 0===l[3]?D:'"'===l[3]?B:U):n===B||n===U?n=D:n===L||n===V?n=z:(n=D,o=void 0);const h=n===D&&t[e+1].startsWith("/>")?" ":"";r+=n===z?i+M:c>=0?(s.push(a),i.slice(0,c)+S+i.slice(c)+E+h):i+E+(-2===c?e:h)}return[G(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class X{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let o=0,r=0;const n=t.length-1,a=this.parts,[l,c]=K(t,e);if(this.el=X.createElement(l,i),W.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=W.nextNode())&&a.length<n;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(S)){const e=c[r++],i=s.getAttribute(t).split(E),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:o,name:n[2],strings:i,ctor:"."===n[1]?tt:"?"===n[1]?et:"@"===n[1]?it:J}),s.removeAttribute(t)}else t.startsWith(E)&&(a.push({type:6,index:o}),s.removeAttribute(t));if(N.test(s.tagName)){const t=s.textContent.split(E),e=t.length-1;if(e>0){s.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],T()),W.nextNode(),a.push({type:2,index:++o});s.append(t[e],T())}}}else if(8===s.nodeType)if(s.data===P)a.push({type:2,index:o});else{let t=-1;for(;-1!==(t=s.data.indexOf(E,t+1));)a.push({type:7,index:o}),t+=E.length-1}o++}}static createElement(t,e){const i=C.createElement("template");return i.innerHTML=t,i}}function Y(t,e,i=t,s){if(e===H)return e;let o=void 0!==s?i._$Co?.[s]:i._$Cl;const r=O(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(t),o._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=o:i._$Cl=o),void 0!==o&&(e=Y(t,o._$AS(t,e.values),o,s)),e}class Z{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??C).importNode(e,!0);W.currentNode=s;let o=W.nextNode(),r=0,n=0,a=i[0];for(;void 0!==a;){if(r===a.index){let e;2===a.type?e=new Q(o,o.nextSibling,this,t):1===a.type?e=new a.ctor(o,a.name,a.strings,this,t):6===a.type&&(e=new st(o,this,t)),this._$AV.push(e),a=i[++n]}r!==a?.index&&(o=W.nextNode(),r++)}return W.currentNode=C,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Y(this,t,e),O(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==H&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>R(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&O(this._$AH)?this._$AA.nextSibling.data=t:this.T(C.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=X.createElement(G(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Z(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=j.get(t.strings);return void 0===e&&j.set(t.strings,e=new X(t)),e}k(t){R(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const o of t)s===e.length?e.push(i=new Q(this.O(T()),this.O(T()),this,this.options)):i=e[s],i._$AI(o),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class J{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,o){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(t,e=this,i,s){const o=this.strings;let r=!1;if(void 0===o)t=Y(this,t,e,0),r=!O(t)||t!==this._$AH&&t!==H,r&&(this._$AH=t);else{const s=t;let n,a;for(t=o[0],n=0;n<o.length-1;n++)a=Y(this,s[i+n],e,n),a===H&&(a=this._$AH[n]),r||=!O(a)||a!==this._$AH[n],a===q?t=q:t!==q&&(t+=(a??"")+o[n+1]),this._$AH[n]=a}r&&!s&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends J{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class et extends J{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class it extends J{constructor(t,e,i,s,o){super(t,e,i,s,o),this.type=5}_$AI(t,e=this){if((t=Y(this,t,e,0)??q)===H)return;const i=this._$AH,s=t===q&&i!==q||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==q&&(i===q||s);s&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class st{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Y(this,t)}}const ot=$.litHtmlPolyfillSupport;ot?.(X,Q),($.litHtmlVersions??=[]).push("3.3.2");const rt=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class nt extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let o=s._$litPart$;if(void 0===o){const t=i?.renderBefore??null;s._$litPart$=o=new Q(e.insertBefore(T(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return H}}nt._$litElement$=!0,nt.finalized=!0,rt.litElementHydrateSupport?.({LitElement:nt});const at=rt.litElementPolyfillSupport;at?.({LitElement:nt}),(rt.litElementVersions??=[]).push("4.2.2");const lt=r`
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
`;const ct=/^[a-z_]+\.[a-z0-9_]+$/;function dt(t,e=new Set){return"string"==typeof t?ct.test(t)&&e.add(t):Array.isArray(t)?t.forEach(t=>dt(t,e)):t&&"object"==typeof t&&Object.values(t).forEach(t=>dt(t,e)),e}const ht=new Map,pt=new Map;function ut(t,e,i){const s=t/255,o=e/255,r=i/255,n=Math.max(s,o,r),a=Math.min(s,o,r),l=n-a,c=(n+a)/2;if(0===l)return[0,0,c,0];let d=0;return d=n===s?((o-r)/l+(o<r?6:0))/6:n===o?((r-s)/l+2)/6:((s-o)/l+4)/6,[360*d,c>.5?l/(2-n-a):l/(n+a),c,l]}function bt(t,e){const i=Math.abs(t-e)%360;return i>180?360-i:i}function gt(t,e,i,s){const[o,r]=ut(t,e,i),n=Math.round(o),a=r<.1;let l=(n+24)%360,c=r;if(s){const[t,e]=ut(s[0],s[1],s[2]);l=Math.round(t),c=e}const d=a?10:Math.round(Math.min(52,Math.max(24,100*r*.72))),h=a?12:Math.round(Math.min(76,Math.max(38,100*r*.98))),p=a?10:Math.round(Math.min(68,Math.max(30,100*c*.9))),u=a?8:Math.round(Math.min(80,Math.max(44,100*r*1.05))),b=a?8:Math.round(Math.min(60,Math.max(28,100*r*.85))),g=a?12:Math.round(Math.min(78,Math.max(42,100*r))),m=a?14:Math.round(Math.min(86,Math.max(54,100*r*1.08)));return{surface:`hsl(${n}, ${d}%, 21%)`,primaryGlow:`hsla(${n}, ${h}%, 44%, 0.65)`,secondaryGlow:`hsla(${l}, ${p}%, 38%, 0.55)`,accent:`hsl(${n}, ${m}%, 68%)`,iconBg:`hsl(${n}, ${u}%, 44%)`,pillBg:`hsla(${n}, ${b}%, 19%, 0.88)`,pillBorder:`hsla(${n}, ${g}%, 60%, 0.54)`,dotColor:`hsl(${n}, ${m}%, 72%)`}}function mt(t,e){var i;if(!t)return null;if(ht.has(t))return null!==(i=ht.get(t))&&void 0!==i?i:null;const s=pt.get(t);if(s)return s.add(e),null;const o=new Set([e]);pt.set(t,o);const r=new Image;t.startsWith("/")||t.startsWith("data:")||(r.crossOrigin="anonymous");const n=e=>{const i=pt.get(t);if(pt.delete(t),ht.size>=24){const t=ht.keys().next().value;void 0!==t&&ht.delete(t)}ht.set(t,e),e&&i&&i.forEach(t=>t())};return r.onload=()=>{try{n(function(t){const e=24,i=document.createElement("canvas");i.width=e,i.height=e;const s=i.getContext("2d",{willReadFrequently:!0});if(!s)return null;s.drawImage(t,0,0,e,e);const o=s.getImageData(0,0,e,e).data,r=24,n=Array.from({length:r},()=>({weight:0,count:0,r:0,g:0,b:0,hueSum:0}));let a=0,l=0,c=0,d=0;for(let t=0;t<o.length;t+=4){if(o[t+3]<128)continue;const e=o[t],i=o[t+1],s=o[t+2];a+=e,l+=i,c+=s,d+=1;const[h,,p,u]=ut(e,i,s);if(p<.11||p>.88||u<.08)continue;const b=1-1.1*Math.abs(p-.48),g=(.35+1.9*u)*Math.max(.25,b),m=n[Math.floor(h%360/360*r)%r];m.weight+=g,m.count+=1,m.r+=e*g,m.g+=i*g,m.b+=s*g,m.hueSum+=h*g}let h=-1,p=0;for(let t=0;t<r;t++){const e=n[(t+r-1)%r],i=n[t],s=n[(t+1)%r],o=i.weight+.45*e.weight+.45*s.weight;i.count>0&&o>p&&(p=o,h=t)}if(h>=0){const t=n[h],e=Math.round(t.r/t.weight),i=Math.round(t.g/t.weight),s=Math.round(t.b/t.weight),o=t.hueSum/t.weight;let a=null;for(let t=0;t<r;t++){const e=n[t];e.count<4||e.weight<=0||bt(o,e.hueSum/e.weight)>=45&&(!a||e.weight>a.weight)&&(a=e)}return gt(e,i,s,a?[Math.round(a.r/a.weight),Math.round(a.g/a.weight),Math.round(a.b/a.weight)]:void 0)}return d>0?gt(Math.round(a/d),Math.round(l/d),Math.round(c/d)):null}(r))}catch{n(null)}},r.onerror=()=>n(null),r.src=t,null}console.info("%c MEDIA-PLAYER-CARD %c 0.4.0 ","color: white; background: #1db954; font-weight: 700;","color: #1db954; background: white; font-weight: 700;");const _t=1,ft=2,vt=4,yt=8,wt=16,$t=32,xt=128,kt=256,At=1024,St=2048,Et=4096,Pt=16384,Mt=32768,Ct=131072,Tt=262144,Ot=new Set(["media-source://ai_task","media-source://camera","media-source://image","media-source://image_upload","media-source://tts","media-source://unifiprotect"]),Rt={playlists:"Playlists",radio:"Radio",albums:"Alben",artists:"Künstler",tracks:"Titel",podcasts:"Podcasts",audiobooks:"Hörbücher"},It={playlists:"mdi:playlist-music",radio:"mdi:radio",albums:"mdi:album",artists:"mdi:account-music",tracks:"mdi:music-note",podcasts:"mdi:podcast",audiobooks:"mdi:book-music"};function zt(t,e){return`radial-gradient(78% 68% at 12% 10%, ${t} 0%, transparent 72%), radial-gradient(66% 58% at 92% 92%, ${e} 0%, transparent 70%), linear-gradient(180deg, rgba(0,0,0,0.04), rgba(0,0,0,0.24))`}const Lt={base:"#19332b",bgImage:zt("rgba(36, 122, 91, 0.55)","rgba(32, 89, 99, 0.36)"),accent:"#6be3a8",dotColor:"#8fe3b0"},Vt={base:"#363e48",bgImage:zt("rgba(110, 124, 140, 0.38)","rgba(72, 82, 94, 0.28)"),accent:"#cfd8e3",dotColor:"#cfd8e3"},Dt={base:"#1b2128",bgImage:zt("rgba(54, 66, 80, 0.30)","rgba(34, 43, 54, 0.22)"),accent:"#7c8b9c",dotColor:"rgba(255, 255, 255, 0.42)"};function Ut(t){return{base:t.surface,bgImage:zt(t.primaryGlow,t.secondaryGlow),accent:t.accent,dotColor:t.dotColor}}function Bt(t){if(!Number.isFinite(t)||t<0)return"0:00";const e=Math.floor(t),i=Math.floor(e/3600),s=Math.floor(e%3600/60),o=e%60;return i>0?`${i}:${String(s).padStart(2,"0")}:${String(o).padStart(2,"0")}`:`${s}:${String(o).padStart(2,"0")}`}function Nt(t,e,i){return Math.min(i,Math.max(e,t))}class Ft extends nt{constructor(){super(...arguments),this._selectedEntity="",this._entityIds=new Set,this._artTick=0,this._lastArtPalette=null,this._sourceMenuOpen=!1,this._browseOpen=!1,this._browseLoading=!1,this._browseError="",this._browseCategories=[],this._browseStack=[],this._browseActiveTabId="",this._browseFilter="",this._browseRequestToken=0,this._isVisible=!0,this._width=0,this._height=0,this._progressFillEl=null,this._elapsedEl=null,this._remainingEl=null,this._volFillEl=null,this._volPctEl=null,this._scrubbing=!1,this._draggingVolume=!1,this._localVolume=0,this._volumeLockUntil=0,this._lastVolumeSentAt=0,this._onVisibilityChange=()=>{document.hidden||!this._isVisible?this._stopProgressTimer():this.isConnected&&(this._syncProgressDom(),this._scheduleProgressTick())}}static get properties(){return{hass:{attribute:!1},config:{state:!0},_selectedEntity:{state:!0},_artTick:{state:!0},_sourceMenuOpen:{state:!0},_browseOpen:{state:!0},_browseLoading:{state:!0},_browseError:{state:!0},_browseCategories:{state:!0},_browseStack:{state:!0},_browseActiveTabId:{state:!0},_browseFilter:{state:!0},_width:{state:!0},_height:{state:!0}}}static getConfigElement(){return document.createElement("slick-media-player-card-editor")}static getStubConfig(t){let e="";if(null==t?void 0:t.states){const i=Object.keys(t.states).filter(t=>t.startsWith("media_player."));e=i.find(e=>"playing"===t.states[e].state)||i.find(e=>"unavailable"!==t.states[e].state)||i[0]||""}return{type:"custom:slick-media-player-card",entity:e,use_art_colors:!0,show_progress:!0,show_volume:!0,show_controls:!0,show_source:!0}}getCardSize(){return 4}getGridOptions(){return{rows:4,columns:12,min_rows:2,min_columns:4}}getLayoutOptions(){return{grid_rows:4,grid_columns:4,grid_min_rows:2,grid_min_columns:2}}setConfig(t){var e;if(!t||!t.entity&&!(Array.isArray(t.entities)&&t.entities.length>0))throw new Error("You need to define a media_player entity");const i=t.entity||(null===(e=t.entities)||void 0===e?void 0:e[0])||"",s={use_art_colors:!0,show_progress:!0,show_volume:!0,show_controls:!0,show_source:!0,...t,entity:i},o=this._playerListFromConfig(s);this._selectedEntity&&o.includes(this._selectedEntity)||(this._selectedEntity=i),this.config=s,function(t,e){t.toggleAttribute("lite",!0===e.lite)}(this,s),this._entityIds=dt(this.config)}_playerListFromConfig(t){const e=new Set;if(t.entity&&e.add(t.entity),Array.isArray(t.entities))for(const i of t.entities)"string"==typeof i&&i.includes(".")&&e.add(i);return[...e]}_activeEntityId(){var t;return this._selectedEntity||(null===(t=this.config)||void 0===t?void 0:t.entity)||""}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibilityChange),"undefined"!=typeof IntersectionObserver&&(this._intersectionObserver=new IntersectionObserver(t=>{const e=t.some(t=>t.isIntersecting&&t.intersectionRatio>0);e!==this._isVisible&&(this._isVisible=e,e?(this._syncProgressDom(),this._scheduleProgressTick()):this._stopProgressTimer())},{threshold:.01}),this._intersectionObserver.observe(this)),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const t=Math.round(e.contentRect.width),i=Math.round(e.contentRect.height);if(t<=0||i<=0)continue;const s=this._layoutMode(this._width,this._height),o=this._layoutMode(t,i);(0===this._width||s!==o||Math.abs(t-this._width)>=28)&&(this._width=t,this._height=i)}}),this._resizeObserver.observe(this)}disconnectedCallback(){var t,e;document.removeEventListener("visibilitychange",this._onVisibilityChange),this._stopProgressTimer(),null===(t=this._intersectionObserver)||void 0===t||t.disconnect(),this._intersectionObserver=void 0,null===(e=this._resizeObserver)||void 0===e||e.disconnect(),this._resizeObserver=void 0,super.disconnectedCallback()}shouldUpdate(t){return function(t,e,i){if(1!==t.size||!t.has("hass"))return!0;const s=t.get("hass");if(!s||!e)return!0;if(s.localize!==e.localize||s.themes!==e.themes)return!0;for(const t of i)if(s.states[t]!==e.states[t])return!0;return!1}(t,this.hass,this._entityIds)}updated(){this._progressFillEl=this.renderRoot.querySelector("#progress-fill"),this._elapsedEl=this.renderRoot.querySelector("#time-elapsed"),this._remainingEl=this.renderRoot.querySelector("#time-remaining"),this._volFillEl=this.renderRoot.querySelector("#vol-fill"),this._volPctEl=this.renderRoot.querySelector("#vol-pct"),this._syncProgressDom(),this._syncVolumeDomFromHass(),this._scheduleProgressTick()}_layoutMode(t,e){return e>0&&(e<115||t<210)?"tiny":e>0&&e<200&&!this._browseOpen?"small":"large"}_computeCurrentPosition(t){if(!(null==t?void 0:t.attributes))return{pos:0,duration:0};const e=Number(t.attributes.media_duration);if(!Number.isFinite(e)||e<=0)return{pos:0,duration:0};const i=Number(t.attributes.media_position);let s=Number.isFinite(i)?i:0;if("playing"===t.state&&"string"==typeof t.attributes.media_position_updated_at){const e=Date.parse(t.attributes.media_position_updated_at);Number.isFinite(e)&&(s+=Math.max(0,(Date.now()-e)/1e3))}return{pos:Nt(s,0,e),duration:e}}_applyProgressDom(t,e){const i=e>0?Nt(t/e,0,1):0;this._progressFillEl&&(this._progressFillEl.style.transform=`scaleX(${i.toFixed(4)})`),this._elapsedEl&&(this._elapsedEl.textContent=Bt(t)),this._remainingEl&&(this._remainingEl.textContent=`-${Bt(Math.max(0,e-t))}`)}_syncProgressDom(){var t,e;if(this._scrubbing)return;const i=null===(e=null===(t=this.hass)||void 0===t?void 0:t.states)||void 0===e?void 0:e[this._activeEntityId()],{pos:s,duration:o}=this._computeCurrentPosition(i);o>0&&this._applyProgressDom(s,o)}_stopProgressTimer(){void 0!==this._progressTimer&&(window.clearTimeout(this._progressTimer),this._progressTimer=void 0)}_scheduleProgressTick(){var t,e,i,s;if(this._stopProgressTimer(),!this.isConnected||document.hidden||!this._isVisible||this._scrubbing||!1===(null===(t=this.config)||void 0===t?void 0:t.show_progress))return;const o=null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[this._activeEntityId()];if(!o||"playing"!==o.state)return;const r=Number(null===(s=o.attributes)||void 0===s?void 0:s.media_duration);if(!Number.isFinite(r)||r<=0)return;const n=1e3-Date.now()%1e3+25;this._progressTimer=window.setTimeout(()=>{this._syncProgressDom(),this._scheduleProgressTick()},Math.max(100,n))}_resolveArtworkUrl(t){var e,i;const s=null===(e=null==t?void 0:t.attributes)||void 0===e?void 0:e.entity_picture_local;if("string"==typeof s&&""!==s.trim())return s.trim();const o=null===(i=null==t?void 0:t.attributes)||void 0===i?void 0:i.entity_picture;return"string"==typeof o&&""!==o.trim()?o.trim():""}_resolveSurface(t,e){if("playing"===t||"buffering"===t){const t=!1!==this.config.use_art_colors&&Boolean(e),i=t?mt(e,()=>{this.isConnected&&(this._artTick+=1)}):null;return i?(this._lastArtPalette=i,Ut(i)):t&&this._lastArtPalette?Ut(this._lastArtPalette):Lt}return"paused"===t?Vt:Dt}async _browseMedia(t,e){const i=this._activeEntityId();if(!this.hass||"function"!=typeof this.hass.callWS||!i)return null;const s={type:"media_player/browse_media",entity_id:i};return void 0!==t&&void 0!==e&&(s.media_content_id=t,s.media_content_type=e),this.hass.callWS(s)}_filterAudioCategories(t){const e=t.filter(t=>!Ot.has(t.media_content_id));return e.length>0?e:t}_localizeCategoryTitle(t,e){return e&&Rt[t.media_content_id]?Rt[t.media_content_id]:t.title}async _toggleBrowse(t){if(null==t||t.stopPropagation(),this._sourceMenuOpen=!1,this._browseOpen)return this._browseOpen=!1,void(this._browseFilter="");if(this._browseOpen=!0,this._browseFilter="",this._browseError="",this._browseCategories.length>0&&this._browseStack.length>0)return;const e=++this._browseRequestToken;this._browseLoading=!0;try{const t=await this._browseMedia();if(e!==this._browseRequestToken)return;const i=this._filterAudioCategories((null==t?void 0:t.children)||[]);this._browseCategories=i;const s=i.find(t=>"playlists"===t.media_content_id||/playlist/i.test(t.title))||i.find(t=>t.can_expand)||null;if(s){this._browseActiveTabId=s.media_content_id;const i=await this._browseMedia(s.media_content_id,s.media_content_type);if(e!==this._browseRequestToken)return;this._browseStack=i?[i]:[t]}else t&&(this._browseStack=[t])}catch(t){e===this._browseRequestToken&&(this._browseError=String((null==t?void 0:t.message)||"Bibliothek konnte nicht geladen werden"))}finally{e===this._browseRequestToken&&(this._browseLoading=!1)}}async _openBrowseCategory(t,e){null==e||e.stopPropagation();const i=++this._browseRequestToken;this._browseActiveTabId=t.media_content_id,this._browseFilter="",this._browseError="",this._browseLoading=!0;try{const e=await this._browseMedia(t.media_content_id,t.media_content_type);if(i!==this._browseRequestToken)return;e&&(this._browseStack=[e])}catch(t){i===this._browseRequestToken&&(this._browseError=String((null==t?void 0:t.message)||"Laden fehlgeschlagen"))}finally{i===this._browseRequestToken&&(this._browseLoading=!1)}}async _expandBrowseItem(t,e){null==e||e.stopPropagation();const i=++this._browseRequestToken;this._browseFilter="",this._browseError="",this._browseLoading=!0;try{const e=await this._browseMedia(t.media_content_id,t.media_content_type);if(i!==this._browseRequestToken)return;e&&(this._browseStack=[...this._browseStack,e])}catch(t){i===this._browseRequestToken&&(this._browseError=String((null==t?void 0:t.message)||"Ordner konnte nicht geöffnet werden"))}finally{i===this._browseRequestToken&&(this._browseLoading=!1)}}_browseBack(t){null==t||t.stopPropagation(),this._browseFilter="",this._browseStack.length>1&&(this._browseStack=this._browseStack.slice(0,-1))}_playBrowseItem(t,e){null==e||e.stopPropagation(),this._callMediaService("play_media",{media_content_id:t.media_content_id,media_content_type:t.media_content_type}),this._browseOpen=!1}_callMediaService(t,e={},i){null==i||i.stopPropagation();const s=this._activeEntityId();this.hass&&s&&this.hass.callService("media_player",t,{entity_id:s,...e})}_openMoreInfo(t,e){null==e||e.stopPropagation();const i=t||this._activeEntityId();i&&this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:i}}))}_handleKeyDown(t,e){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),e())}_togglePlayPause(t,e){var i;null==e||e.stopPropagation();const s=Number(null===(i=t.attributes)||void 0===i?void 0:i.supported_features)||0;"playing"===t.state?s&_t?this._callMediaService("media_pause"):s&Et?this._callMediaService("media_stop"):this._callMediaService("media_play_pause"):s&Pt?this._callMediaService("media_play"):this._callMediaService("media_play_pause")}_cycleRepeat(t,e){var i;null==e||e.stopPropagation();const s=String((null===(i=t.attributes)||void 0===i?void 0:i.repeat)||"off"),o="off"===s?"all":"all"===s?"one":"off";this._callMediaService("repeat_set",{repeat:o})}_toggleShuffle(t,e){var i;null==e||e.stopPropagation();const s=Boolean(null===(i=t.attributes)||void 0===i?void 0:i.shuffle);this._callMediaService("shuffle_set",{shuffle:!s})}_togglePower(t,e){null==e||e.stopPropagation();const i="off"===t.state||"standby"===t.state;this._callMediaService(i?"turn_on":"turn_off")}_selectSource(t,e){e.stopPropagation(),this._sourceMenuOpen=!1,this._callMediaService("select_source",{source:t})}_toggleGroupMember(t,e,i){var s;i.stopPropagation();const o=this._activeEntityId();if(!o||t===o)return;(Array.isArray(null===(s=e.attributes)||void 0===s?void 0:s.group_members)?e.attributes.group_members:[]).includes(t)?this.hass.callService("media_player","unjoin",{entity_id:t}):this.hass.callService("media_player","join",{entity_id:o,group_members:[t]})}_runPreset(t,e){if(e.stopPropagation(),this.hass){if(t.service){const[e,i]=t.service.split(".");return void(e&&i&&this.hass.callService(e,i,{entity_id:this._activeEntityId(),...t.service_data||{}}))}t.media_content_id&&this._callMediaService("play_media",{media_content_id:t.media_content_id,media_content_type:t.media_content_type||"music"})}}_ratioFromPointer(t,e){const i=e.getBoundingClientRect();return i.width<=0?0:Nt((t.clientX-i.left)/i.width,0,1)}_onProgressDown(t,e,i){var s;if(!e||i<=0)return;t.stopPropagation();const o=t.currentTarget;null===(s=o.setPointerCapture)||void 0===s||s.call(o,t.pointerId),this._scrubbing=!0,this._stopProgressTimer();const r=this._ratioFromPointer(t,o);this._applyProgressDom(r*i,i)}_onProgressMove(t,e){if(!this._scrubbing||e<=0)return;t.stopPropagation();const i=t.currentTarget,s=this._ratioFromPointer(t,i);this._applyProgressDom(s*e,e)}_onProgressUp(t,e){var i;if(!this._scrubbing)return;t.stopPropagation();const s=t.currentTarget,o=this._ratioFromPointer(t,s);if(null===(i=s.releasePointerCapture)||void 0===i||i.call(s,t.pointerId),this._scrubbing=!1,e>0){const t=o*e;this._applyProgressDom(t,e),this._callMediaService("media_seek",{seek_position:Math.round(10*t)/10})}this._scheduleProgressTick()}_applyVolumeDom(t){const e=Nt(t,0,1);this._volFillEl&&(this._volFillEl.style.transform=`scaleX(${e.toFixed(4)})`),this._volPctEl&&(this._volPctEl.textContent=`${Math.round(100*e)}%`)}_syncVolumeDomFromHass(){var t,e,i;if(this._draggingVolume||Date.now()<this._volumeLockUntil)return;const s=null===(e=null===(t=this.hass)||void 0===t?void 0:t.states)||void 0===e?void 0:e[this._activeEntityId()],o="number"==typeof(null===(i=null==s?void 0:s.attributes)||void 0===i?void 0:i.volume_level)?Nt(s.attributes.volume_level,0,1):0;this._localVolume=o,this._applyVolumeDom(o)}_onVolumeDown(t){var e;t.stopPropagation();const i=t.currentTarget;null===(e=i.setPointerCapture)||void 0===e||e.call(i,t.pointerId);const s=this._ratioFromPointer(t,i);this._draggingVolume=!0,this._localVolume=s,this._applyVolumeDom(s)}_onVolumeMove(t){if(!this._draggingVolume)return;t.stopPropagation();const e=t.currentTarget,i=this._ratioFromPointer(t,e);this._localVolume=i,this._applyVolumeDom(i),this._sendVolumeThrottled(i,!1)}_onVolumeUp(t){var e;if(!this._draggingVolume)return;t.stopPropagation();const i=t.currentTarget,s=this._ratioFromPointer(t,i);null===(e=i.releasePointerCapture)||void 0===e||e.call(i,t.pointerId),this._draggingVolume=!1,this._localVolume=s,this._volumeLockUntil=Date.now()+900,this._applyVolumeDom(s),this._sendVolumeThrottled(s,!0)}_stepVolume(t,e,i){var s,o,r,n;if(i.stopPropagation(),!e)return void this._callMediaService(t>0?"volume_up":"volume_down");const a=Date.now()<this._volumeLockUntil?this._localVolume:"number"==typeof(null===(n=null===(r=null===(o=null===(s=this.hass)||void 0===s?void 0:s.states)||void 0===o?void 0:o[this._activeEntityId()])||void 0===r?void 0:r.attributes)||void 0===n?void 0:n.volume_level)?this.hass.states[this._activeEntityId()].attributes.volume_level:this._localVolume,l=Nt(Math.round(20*(a+t))/20,0,1);this._localVolume=l,this._volumeLockUntil=Date.now()+900,this._applyVolumeDom(l),this._sendVolumeThrottled(l,!0)}_sendVolumeThrottled(t,e){const i=Date.now();!e&&i-this._lastVolumeSentAt<280||(this._lastVolumeSentAt=i,this._callMediaService("volume_set",{volume_level:Math.round(100*Nt(t,0,1))/100}))}_stateLabel(t,e){switch(t){case"playing":return e?"Spielt":"Playing";case"paused":return e?"Pausiert":"Paused";case"buffering":return e?"Lädt…":"Buffering…";case"off":return e?"Aus":"Off";case"standby":return"Standby";case"unavailable":return e?"Nicht verfügbar":"Unavailable";default:return e?"Bereit":"Idle"}}_volumeIcon(t,e){return e||t<=.001?"mdi:volume-off":t<.35?"mdi:volume-low":t<.7?"mdi:volume-medium":"mdi:volume-high"}_renderLibraryDrawer(t){const e=this._browseStack[this._browseStack.length-1],i=(null==e?void 0:e.children)||[],s=this._browseFilter.trim().toLowerCase(),o=(s?i.filter(t=>t.title.toLowerCase().includes(s)):i).slice(0,40);return F`
      <div class="library-drawer" @click=${t=>t.stopPropagation()}>
        ${this._browseCategories.length>0?F`
          <div class="lib-tabs">
            ${this._browseCategories.slice(0,7).map(e=>F`
              <button
                type="button"
                class="lib-tab ${this._browseActiveTabId===e.media_content_id?"active":""}"
                @click=${t=>this._openBrowseCategory(e,t)}
              >
                <ha-icon icon="${It[e.media_content_id]||"mdi:music-box-multiple"}"></ha-icon>
                <span>${this._localizeCategoryTitle(e,t)}</span>
              </button>
            `)}
          </div>
        `:""}

        ${this._browseStack.length>1||i.length>8?F`
          <div class="lib-bar">
            ${this._browseStack.length>1?F`
              <button type="button" class="lib-back" @click=${t=>this._browseBack(t)}>
                <ha-icon icon="mdi:chevron-left"></ha-icon>
                <span>${(null==e?void 0:e.title)||(t?"Zurück":"Back")}</span>
              </button>
            `:""}
            ${i.length>8?F`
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
          ${this._browseLoading?F`
            <div class="lib-empty">${t?"Lade Bibliothek…":"Loading library…"}</div>
          `:this._browseError?F`
            <div class="lib-empty">${this._browseError}</div>
          `:0===o.length?F`
            <div class="lib-empty">${t?"Keine Einträge gefunden":"No items found"}</div>
          `:o.map(e=>F`
            <div
              class="lib-item"
              role="button"
              tabindex="0"
              @click=${t=>e.can_play?this._playBrowseItem(e,t):this._expandBrowseItem(e,t)}
              @keydown=${t=>this._handleKeyDown(t,()=>e.can_play?this._playBrowseItem(e):this._expandBrowseItem(e))}
            >
              <div class="lib-thumb">
                ${e.thumbnail?F`
                  <img src="${e.thumbnail}" alt="" loading="lazy" />
                `:F`
                  <ha-icon icon="${e.can_play?"mdi:playlist-play":"mdi:folder-music"}"></ha-icon>
                `}
              </div>
              <span class="lib-item-title">${e.title}</span>
              ${e.can_play?F`
                <button
                  type="button"
                  class="lib-action-btn play-mini"
                  title="${t?"Abspielen":"Play"}"
                  @click=${t=>this._playBrowseItem(e,t)}
                >
                  <ha-icon icon="mdi:play"></ha-icon>
                </button>
              `:""}
              ${e.can_expand?F`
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
    `}render(){var t,e,i,s,o,r,n,a,l,c,d,h,p;if(!this.config||!this.hass)return F``;const u=this._activeEntityId(),b=u?this.hass.states[u]:void 0,g=(this.hass.language||navigator.language||"de").toLowerCase().startsWith("de"),m=(null==b?void 0:b.state)||"unavailable",_="playing"===m,f="paused"===m,v=_||f||"buffering"===m,y=Number(null===(t=null==b?void 0:b.attributes)||void 0===t?void 0:t.supported_features)||0,w=this._resolveArtworkUrl(b),$=this._resolveSurface(m,w),x=this._playerListFromConfig(this.config),k=this.config.name||String((null===(e=null==b?void 0:b.attributes)||void 0===e?void 0:e.friendly_name)||u.replace(/^media_player\./,"").replace(/_/g," ")),A="string"==typeof(null===(i=null==b?void 0:b.attributes)||void 0===i?void 0:i.media_title)?b.attributes.media_title.trim():"",S="string"==typeof(null===(s=null==b?void 0:b.attributes)||void 0===s?void 0:s.media_artist)?b.attributes.media_artist.trim():"",E="string"==typeof(null===(o=null==b?void 0:b.attributes)||void 0===o?void 0:o.media_album_name)?b.attributes.media_album_name.trim():"",P="string"==typeof(null===(r=null==b?void 0:b.attributes)||void 0===r?void 0:r.source)?b.attributes.source.trim():"string"==typeof(null===(n=null==b?void 0:b.attributes)||void 0===n?void 0:n.app_name)?b.attributes.app_name.trim():"",M=Array.isArray(null===(a=null==b?void 0:b.attributes)||void 0===a?void 0:a.source_list)?b.attributes.source_list.filter(t=>"string"==typeof t&&""!==t.trim()):[],{pos:C,duration:T}=this._computeCurrentPosition(b),O=T>0?Nt(C/T,0,1):0,R=Boolean(y&ft)&&T>0,I=Boolean(y&wt),z=Boolean(y&$t),L=Boolean(y&(Pt|_t|Et)),V=Boolean(y&Mt),D=Boolean(y&Tt),U=Boolean(y&vt),B=Boolean(y&At),N=Boolean(y&yt),H=Boolean(y&(xt|kt)),q=Boolean(y&Ct)&&"function"==typeof this.hass.callWS,j=Boolean(y&St)&&M.length>0,W="number"==typeof(null===(l=null==b?void 0:b.attributes)||void 0===l?void 0:l.volume_level)?Nt(b.attributes.volume_level,0,1):0,G=this._draggingVolume||Date.now()<this._volumeLockUntil?this._localVolume:W,K=Boolean(null===(c=null==b?void 0:b.attributes)||void 0===c?void 0:c.is_volume_muted),X=Boolean(null===(d=null==b?void 0:b.attributes)||void 0===d?void 0:d.shuffle),Y=String((null===(h=null==b?void 0:b.attributes)||void 0===h?void 0:h.repeat)||"off"),Z=this._layoutMode(this._width,this._height),Q="tiny"===Z,J="small"===Z,tt=!1!==this.config.show_progress&&T>0&&!Q,et=!1!==this.config.show_controls&&!Q,it=!1!==this.config.show_volume&&(U||B)&&!Q,st=!1!==this.config.show_source&&(Boolean(P)||j),ot=(this.config.group_entities||[]).filter(t=>t!==u&&Boolean(this.hass.states[t])),rt=Array.isArray(null===(p=null==b?void 0:b.attributes)||void 0===p?void 0:p.group_members)?b.attributes.group_members:[],nt=Array.isArray(this.config.presets)?this.config.presets:[],at=!Q&&!J&&(ot.length>0||nt.length>0),lt=A||(v?k:this._stateLabel(m,g)),ct=A?[S,Q||J?"":E].filter(Boolean).join(" · "):v?"":k;return F`
      <ha-card
        class="media-card ${Z} state-${_?"playing":f?"paused":"inactive"}"
        style="--media-accent: ${$.accent}; background-color: ${$.base}; background-image: ${this.config.lite?"none":$.bgImage};"
      >
        <div class="container">
          <!-- TOP HEADER BAR -->
          ${Q?"":F`
            <div class="header">
              <div class="header-left">
                ${x.length>1?F`
                  <div class="player-switcher">
                    ${x.map(t=>{var e;const i=this.hass.states[t],s="playing"===(null==i?void 0:i.state),o=String((null===(e=null==i?void 0:i.attributes)||void 0===e?void 0:e.friendly_name)||t.replace(/^media_player\./,""));return F`
                        <button
                          type="button"
                          class="player-pill ${t===u?"selected":""}"
                          @click=${e=>{e.stopPropagation(),this._selectedEntity=t,this._sourceMenuOpen=!1,this._browseCategories=[],this._browseStack=[],this._browseOpen=!1}}
                        >
                          ${s?F`<span class="mini-live-dot"></span>`:""}
                          <span>${o}</span>
                        </button>
                      `})}
                  </div>
                `:F`
                  <div
                    class="title interactive"
                    role="button"
                    tabindex="0"
                    @click=${t=>this._openMoreInfo(u,t)}
                    @keydown=${t=>this._handleKeyDown(t,()=>this._openMoreInfo(u))}
                  >
                    ${k}
                  </div>
                `}
              </div>

              <div class="header-right">
                ${q?F`
                  <button
                    type="button"
                    class="metric-pill browse-pill ${this._browseOpen?"active":""}"
                    title="${g?"Playlists & Bibliothek":"Playlists & Library"}"
                    @click=${t=>this._toggleBrowse(t)}
                  >
                    <ha-icon icon="${this._browseOpen?"mdi:close":"mdi:playlist-music"}"></ha-icon>
                    <span>${this._browseOpen?g?"Schließen":"Close":"Playlists"}</span>
                  </button>
                `:""}

                ${st&&!this._browseOpen&&(P||j)?F`
                  <button
                    type="button"
                    class="metric-pill ${j?"clickable":""}"
                    title="${g?"Quelle wählen":"Select source"}"
                    @click=${t=>{t.stopPropagation(),j&&(this._sourceMenuOpen=!this._sourceMenuOpen)}}
                  >
                    <ha-icon icon="mdi:cast-audio"></ha-icon>
                    <span>${P||(g?"Quelle":"Source")}</span>
                  </button>
                `:""}

                <div class="media-status">
                  <span class="dot" style="background: ${$.dotColor};"></span>
                  <span>${this._stateLabel(m,g)}</span>
                </div>

                ${H?F`
                  <button
                    type="button"
                    class="icon-btn power-btn ${"off"===m?"is-off":""}"
                    title="${"off"===m?g?"Einschalten":"Turn on":g?"Ausschalten":"Turn off"}"
                    aria-label="${"off"===m?"Turn on":"Turn off"}"
                    @click=${t=>b&&this._togglePower(b,t)}
                  >
                    <ha-icon icon="mdi:power"></ha-icon>
                  </button>
                `:""}
              </div>
            </div>
          `}

          <!-- SOURCE PICKER OVERLAY -->
          ${this._sourceMenuOpen&&j?F`
            <div class="source-drawer" @click=${t=>t.stopPropagation()}>
              ${M.map(t=>F`
                <button
                  type="button"
                  class="source-chip ${t===P?"active":""}"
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
              class="artwork ${w?"has-art":"no-art"}"
              role="button"
              tabindex="0"
              aria-label="${lt}"
              @click=${t=>this._openMoreInfo(u,t)}
              @keydown=${t=>this._handleKeyDown(t,()=>this._openMoreInfo(u))}
            >
              ${w?F`
                <img class="artwork-img" src="${w}" alt="" loading="lazy" />
              `:F`
                <ha-icon icon="mdi:music-note" class="artwork-placeholder"></ha-icon>
              `}
            </div>

            <div
              class="track-info"
              role="button"
              tabindex="0"
              @click=${t=>this._openMoreInfo(u,t)}
              @keydown=${t=>this._handleKeyDown(t,()=>this._openMoreInfo(u))}
            >
              <div class="track-title">${lt}</div>
              ${ct?F`<div class="track-sub">${ct}</div>`:""}
            </div>

            ${Q&&b&&L?F`
              <div class="tiny-actions">
                <button
                  type="button"
                  class="play-btn tiny-play ${_?"is-playing":""}"
                  aria-label="${_?"Pause":"Play"}"
                  @click=${t=>this._togglePlayPause(b,t)}
                >
                  <ha-icon icon="${_?"mdi:pause":"mdi:play"}"></ha-icon>
                </button>
                ${z?F`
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
          ${this._browseOpen?this._renderLibraryDrawer(g):""}

          <!-- LIVE SEEKABLE PROGRESS BAR (GPU transform: scaleX) -->
          ${tt&&!this._browseOpen?F`
            <div class="progress-wrap">
              <div
                class="progress-track ${R?"seekable":""}"
                @pointerdown=${t=>this._onProgressDown(t,R,T)}
                @pointermove=${t=>this._onProgressMove(t,T)}
                @pointerup=${t=>this._onProgressUp(t,T)}
                @pointercancel=${t=>this._onProgressUp(t,T)}
              >
                <div class="progress-rail">
                  <div
                    class="progress-fill"
                    id="progress-fill"
                    style="transform: scaleX(${O.toFixed(4)});"
                  ></div>
                </div>
              </div>
              <div class="progress-times">
                <span id="time-elapsed">${Bt(C)}</span>
                <span id="time-remaining">-${Bt(Math.max(0,T-C))}</span>
              </div>
            </div>
          `:""}

          <!-- GLASS CONTROL DECK (Transport + High-Visibility Touch Volume Bar) -->
          ${(et||it)&&b?F`
            <div class="control-deck ${J?"compact":""}">
              ${et?F`
                <div class="transport-row">
                  ${V&&!J?F`
                    <button
                      type="button"
                      class="icon-btn sub-btn ${X?"is-active":""}"
                      title="Shuffle"
                      aria-label="Shuffle"
                      @click=${t=>this._toggleShuffle(b,t)}
                    >
                      <ha-icon icon="${X?"mdi:shuffle-variant":"mdi:shuffle-disabled"}"></ha-icon>
                    </button>
                  `:""}

                  ${I?F`
                    <button
                      type="button"
                      class="icon-btn"
                      title="${g?"Zurück":"Previous"}"
                      aria-label="Previous"
                      @click=${t=>this._callMediaService("media_previous_track",{},t)}
                    >
                      <ha-icon icon="mdi:skip-previous"></ha-icon>
                    </button>
                  `:""}

                  ${L?F`
                    <button
                      type="button"
                      class="play-btn ${_?"is-playing":""}"
                      title="${_?"Pause":"Play"}"
                      aria-label="${_?"Pause":"Play"}"
                      @click=${t=>this._togglePlayPause(b,t)}
                    >
                      <ha-icon icon="${_?"mdi:pause":"mdi:play"}"></ha-icon>
                    </button>
                  `:""}

                  ${z?F`
                    <button
                      type="button"
                      class="icon-btn"
                      title="${g?"Weiter":"Next"}"
                      aria-label="Next"
                      @click=${t=>this._callMediaService("media_next_track",{},t)}
                    >
                      <ha-icon icon="mdi:skip-next"></ha-icon>
                    </button>
                  `:""}

                  ${D&&!J?F`
                    <button
                      type="button"
                      class="icon-btn sub-btn ${"off"!==Y?"is-active":""}"
                      title="Repeat"
                      aria-label="Repeat"
                      @click=${t=>this._cycleRepeat(b,t)}
                    >
                      <ha-icon icon="${"one"===Y?"mdi:repeat-once":"all"===Y?"mdi:repeat":"mdi:repeat-off"}"></ha-icon>
                    </button>
                  `:""}
                </div>
              `:""}

              ${et&&it?F`<div class="deck-divider"></div>`:""}

              ${it?F`
                <div class="volume-row">
                  <button
                    type="button"
                    class="vol-step-btn ${K?"is-muted":""}"
                    title="${K?g?"Ton an":"Unmute":g?"Stumm":"Mute"}"
                    aria-label="Mute"
                    @click=${t=>N&&this._callMediaService("volume_mute",{is_volume_muted:!K},t)}
                  >
                    <ha-icon icon="${this._volumeIcon(G,K)}"></ha-icon>
                  </button>

                  <button
                    type="button"
                    class="vol-step-btn"
                    title="${g?"Leiser (-5 %)":"Volume down"}"
                    aria-label="Volume down"
                    @click=${t=>this._stepVolume(-.05,U,t)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>

                  ${U?F`
                    <div
                      class="vol-bar ${K?"muted":""}"
                      role="slider"
                      aria-label="Volume"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-valuenow="${Math.round(100*G)}"
                      @pointerdown=${t=>this._onVolumeDown(t)}
                      @pointermove=${t=>this._onVolumeMove(t)}
                      @pointerup=${t=>this._onVolumeUp(t)}
                      @pointercancel=${t=>this._onVolumeUp(t)}
                    >
                      <div
                        class="vol-bar-fill"
                        id="vol-fill"
                        style="transform: scaleX(${G.toFixed(4)});"
                      ></div>
                      <span class="vol-bar-pct" id="vol-pct">${Math.round(100*G)}%</span>
                    </div>
                  `:F`<div class="vol-spacer"></div>`}

                  <button
                    type="button"
                    class="vol-step-btn"
                    title="${g?"Lauter (+5 %)":"Volume up"}"
                    aria-label="Volume up"
                    @click=${t=>this._stepVolume(.05,U,t)}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                  </button>
                </div>
              `:""}
            </div>
          `:""}

          <!-- OPTIONAL FOOTER: SPEAKER GROUPS & QUICK PRESETS -->
          ${at&&!this._browseOpen&&b?F`
            <div class="extras-row">
              ${ot.map(t=>{var e;const i=this.hass.states[t],s=String((null===(e=null==i?void 0:i.attributes)||void 0===e?void 0:e.friendly_name)||t.replace(/^media_player\./,"")),o=rt.includes(t);return F`
                  <button
                    type="button"
                    class="extra-chip ${o?"joined":""}"
                    @click=${e=>this._toggleGroupMember(t,b,e)}
                  >
                    <ha-icon icon="${o?"mdi:speaker-multiple":"mdi:speaker"}"></ha-icon>
                    <span>${s}</span>
                  </button>
                `})}
              ${nt.map(t=>F`
                <button
                  type="button"
                  class="extra-chip preset-chip"
                  @click=${e=>this._runPreset(t,e)}
                >
                  ${t.icon?F`<ha-icon icon="${t.icon}"></ha-icon>`:""}
                  <span>${t.name}</span>
                </button>
              `)}
            </div>
          `:""}
        </div>
      </ha-card>
    `}static get styles(){return[r`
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
    `,lt]}}customElements.get("slick-media-player-card")||customElements.define("slick-media-player-card",Ft);class Ht extends nt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){if(!this._config||!this.hass)return;const e={...this._config,...t.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return F``;return F`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${[{name:"entity",label:"Media-Player Entität",selector:{entity:{domain:"media_player"}}},{name:"name",label:"Titel (optional)",selector:{text:{}}},{name:"lite",label:"Lite-Modus (einfarbig, ohne Animationen – für schwache Wandtablets)",selector:{boolean:{}}},{name:"entities",label:"Weitere Player zum Umschalten (optional)",selector:{entity:{domain:"media_player",multiple:!0}}},{name:"group_entities",label:"Lautsprecher-Gruppe (optional)",selector:{entity:{domain:"media_player",multiple:!0}}},{name:"use_art_colors",label:"Farben aus Album-Cover ableiten",selector:{boolean:{}}},{name:"show_progress",label:"Fortschrittsbalken anzeigen",selector:{boolean:{}}},{name:"show_controls",label:"Wiedergabe-Steuerung anzeigen",selector:{boolean:{}}},{name:"show_volume",label:"Lautstärkeregler anzeigen",selector:{boolean:{}}},{name:"show_source",label:"Quellen-Auswahl anzeigen",selector:{boolean:{}}}]}
        .computeLabel=${t=>t.label||t.name}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}customElements.get("slick-media-player-card-editor")||customElements.define("slick-media-player-card-editor",Ht),window.customCards=window.customCards||[],window.customCards.push({type:"slick-media-player-card",name:"Slick Media Player",preview:!0,description:"Lightweight Slick media player card with album-art colors, playlists browser, and fast touch volume bar."});export{Ft as MediaPlayerCard};
//# sourceMappingURL=media-player-card.js.map
