/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),n=new WeakMap;let s=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=n.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&n.set(i,t))}return t}toString(){return this.cssText}};const o=(t,...e)=>{const n=1===t.length?t[0]:e.reduce((e,i,n)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[n+1],t[0]);return new s(n,t,i)},r=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new s("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:a,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:u}=Object,p=globalThis,g=p.trustedTypes,f=g?g.emptyScript:"",b=p.reactiveElementPolyfillSupport,m=(t,e)=>t,_={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!a(t,e),$={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:v};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let y=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(t,i,e);void 0!==n&&l(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){const{get:n,set:s}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:n,set(e){const o=n?.call(this);s?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(m("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(m("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(m("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,n)=>{if(e)i.adoptedStyleSheets=n.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of n){const n=document.createElement("style"),s=t.litNonce;void 0!==s&&n.setAttribute("nonce",s),n.textContent=e.cssText,i.appendChild(n)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(void 0!==n&&!0===i.reflect){const s=(void 0!==i.converter?.toAttribute?i.converter:_).toAttribute(e,i.type);this._$Em=t,null==s?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(t,e){const i=this.constructor,n=i._$Eh.get(t);if(void 0!==n&&this._$Em!==n){const t=i.getPropertyOptions(n),s="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:_;this._$Em=n;const o=s.fromAttribute(e,t.type);this[n]=o??this._$Ej?.get(n)??o,this._$Em=null}}requestUpdate(t,e,i,n=!1,s){if(void 0!==t){const o=this.constructor;if(!1===n&&(s=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??v)(s,e)||i.useDefault&&i.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:s},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==s||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===n&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,n=this[e];!0!==t||this._$AL.has(e)||void 0===n||this.C(e,void 0,i,n)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[m("elementProperties")]=new Map,y[m("finalized")]=new Map,b?.({ReactiveElement:y}),(p.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const w=globalThis,x=t=>t,A=w.trustedTypes,E=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,C="$lit$",k=`lit$${Math.random().toFixed(9).slice(2)}$`,M="?"+k,S=`<${M}>`,T=document,P=()=>T.createComment(""),O=t=>null===t||"object"!=typeof t&&"function"!=typeof t,B=Array.isArray,z="[ \t\n\f\r]",L=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,N=/-->/g,U=/>/g,D=RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),R=/'/g,H=/"/g,I=/^(?:script|style|textarea|title)$/i,j=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),W=Symbol.for("lit-noChange"),V=Symbol.for("lit-nothing"),F=new WeakMap,K=T.createTreeWalker(T,129);function q(t,e){if(!B(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(e):e}const G=(t,e)=>{const i=t.length-1,n=[];let s,o=2===e?"<svg>":3===e?"<math>":"",r=L;for(let e=0;e<i;e++){const i=t[e];let a,l,c=-1,d=0;for(;d<i.length&&(r.lastIndex=d,l=r.exec(i),null!==l);)d=r.lastIndex,r===L?"!--"===l[1]?r=N:void 0!==l[1]?r=U:void 0!==l[2]?(I.test(l[2])&&(s=RegExp("</"+l[2],"g")),r=D):void 0!==l[3]&&(r=D):r===D?">"===l[0]?(r=s??L,c=-1):void 0===l[1]?c=-2:(c=r.lastIndex-l[2].length,a=l[1],r=void 0===l[3]?D:'"'===l[3]?H:R):r===H||r===R?r=D:r===N||r===U?r=L:(r=D,s=void 0);const h=r===D&&t[e+1].startsWith("/>")?" ":"";o+=r===L?i+S:c>=0?(n.push(a),i.slice(0,c)+C+i.slice(c)+k+h):i+k+(-2===c?e:h)}return[q(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),n]};class Y{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let s=0,o=0;const r=t.length-1,a=this.parts,[l,c]=G(t,e);if(this.el=Y.createElement(l,i),K.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(n=K.nextNode())&&a.length<r;){if(1===n.nodeType){if(n.hasAttributes())for(const t of n.getAttributeNames())if(t.endsWith(C)){const e=c[o++],i=n.getAttribute(t).split(k),r=/([.?@])?(.*)/.exec(e);a.push({type:1,index:s,name:r[2],strings:i,ctor:"."===r[1]?tt:"?"===r[1]?et:"@"===r[1]?it:X}),n.removeAttribute(t)}else t.startsWith(k)&&(a.push({type:6,index:s}),n.removeAttribute(t));if(I.test(n.tagName)){const t=n.textContent.split(k),e=t.length-1;if(e>0){n.textContent=A?A.emptyScript:"";for(let i=0;i<e;i++)n.append(t[i],P()),K.nextNode(),a.push({type:2,index:++s});n.append(t[e],P())}}}else if(8===n.nodeType)if(n.data===M)a.push({type:2,index:s});else{let t=-1;for(;-1!==(t=n.data.indexOf(k,t+1));)a.push({type:7,index:s}),t+=k.length-1}s++}}static createElement(t,e){const i=T.createElement("template");return i.innerHTML=t,i}}function Z(t,e,i=t,n){if(e===W)return e;let s=void 0!==n?i._$Co?.[n]:i._$Cl;const o=O(e)?void 0:e._$litDirective$;return s?.constructor!==o&&(s?._$AO?.(!1),void 0===o?s=void 0:(s=new o(t),s._$AT(t,i,n)),void 0!==n?(i._$Co??=[])[n]=s:i._$Cl=s),void 0!==s&&(e=Z(t,s._$AS(t,e.values),s,n)),e}class J{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??T).importNode(e,!0);K.currentNode=n;let s=K.nextNode(),o=0,r=0,a=i[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new Q(s,s.nextSibling,this,t):1===a.type?e=new a.ctor(s,a.name,a.strings,this,t):6===a.type&&(e=new nt(s,this,t)),this._$AV.push(e),a=i[++r]}o!==a?.index&&(s=K.nextNode(),o++)}return K.currentNode=T,n}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=V,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),O(t)?t===V||null==t||""===t?(this._$AH!==V&&this._$AR(),this._$AH=V):t!==this._$AH&&t!==W&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>B(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==V&&O(this._$AH)?this._$AA.nextSibling.data=t:this.T(T.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,n="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Y.createElement(q(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{const t=new J(n,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=F.get(t.strings);return void 0===e&&F.set(t.strings,e=new Y(t)),e}k(t){B(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,n=0;for(const s of t)n===e.length?e.push(i=new Q(this.O(P()),this.O(P()),this,this.options)):i=e[n],i._$AI(s),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class X{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,s){this.type=1,this._$AH=V,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=s,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=V}_$AI(t,e=this,i,n){const s=this.strings;let o=!1;if(void 0===s)t=Z(this,t,e,0),o=!O(t)||t!==this._$AH&&t!==W,o&&(this._$AH=t);else{const n=t;let r,a;for(t=s[0],r=0;r<s.length-1;r++)a=Z(this,n[i+r],e,r),a===W&&(a=this._$AH[r]),o||=!O(a)||a!==this._$AH[r],a===V?t=V:t!==V&&(t+=(a??"")+s[r+1]),this._$AH[r]=a}o&&!n&&this.j(t)}j(t){t===V?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends X{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===V?void 0:t}}class et extends X{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==V)}}class it extends X{constructor(t,e,i,n,s){super(t,e,i,n,s),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??V)===W)return;const i=this._$AH,n=t===V&&i!==V||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,s=t!==V&&(i===V||n);n&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const st=w.litHtmlPolyfillSupport;st?.(Y,Q),(w.litHtmlVersions??=[]).push("3.3.2");const ot=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class rt extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const n=i?.renderBefore??e;let s=n._$litPart$;if(void 0===s){const t=i?.renderBefore??null;n._$litPart$=s=new Q(e.insertBefore(P(),t),t,void 0,i??{})}return s._$AI(t),s})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}}rt._$litElement$=!0,rt.finalized=!0,ot.litElementHydrateSupport?.({LitElement:rt});const at=ot.litElementPolyfillSupport;at?.({LitElement:rt}),(ot.litElementVersions??=[]).push("4.2.2");const lt=o`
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
`;const ct=/^[a-z_]+\.[a-z0-9_]+$/;function dt(t,e=new Set){return"string"==typeof t?ct.test(t)&&e.add(t):Array.isArray(t)?t.forEach(t=>dt(t,e)):t&&"object"==typeof t&&Object.values(t).forEach(t=>dt(t,e)),e}const ht=new Map,ut=new Map;function pt(t,e,i){const n=t/255,s=e/255,o=i/255,r=Math.max(n,s,o),a=Math.min(n,s,o),l=r-a,c=(r+a)/2;if(0===l)return[0,0,c,0];let d=0;return d=r===n?((s-o)/l+(s<o?6:0))/6:r===s?((o-n)/l+2)/6:((n-s)/l+4)/6,[360*d,c>.5?l/(2-r-a):l/(r+a),c,l]}function gt(t,e){const i=Math.abs(t-e)%360;return i>180?360-i:i}function ft(t,e,i,n){const[s,o]=pt(t,e,i),r=Math.round(s),a=o<.1;let l=(r+24)%360,c=o;if(n){const[t,e]=pt(n[0],n[1],n[2]);l=Math.round(t),c=e}const d=a?10:Math.round(Math.min(52,Math.max(24,100*o*.72))),h=a?12:Math.round(Math.min(76,Math.max(38,100*o*.98))),u=a?10:Math.round(Math.min(68,Math.max(30,100*c*.9))),p=a?8:Math.round(Math.min(80,Math.max(44,100*o*1.05))),g=a?8:Math.round(Math.min(60,Math.max(28,100*o*.85))),f=a?12:Math.round(Math.min(78,Math.max(42,100*o))),b=a?14:Math.round(Math.min(86,Math.max(54,100*o*1.08)));return{surface:`hsl(${r}, ${d}%, 21%)`,primaryGlow:`hsla(${r}, ${h}%, 44%, 0.65)`,secondaryGlow:`hsla(${l}, ${u}%, 38%, 0.55)`,accent:`hsl(${r}, ${b}%, 68%)`,iconBg:`hsl(${r}, ${p}%, 44%)`,pillBg:`hsla(${r}, ${g}%, 19%, 0.88)`,pillBorder:`hsla(${r}, ${f}%, 60%, 0.54)`,dotColor:`hsl(${r}, ${b}%, 72%)`}}function bt(t,e){var i;if(!t)return null;if(ht.has(t))return null!==(i=ht.get(t))&&void 0!==i?i:null;const n=ut.get(t);if(n)return n.add(e),null;const s=new Set([e]);ut.set(t,s);const o=new Image;t.startsWith("/")||t.startsWith("data:")||(o.crossOrigin="anonymous");const r=e=>{const i=ut.get(t);if(ut.delete(t),ht.size>=24){const t=ht.keys().next().value;void 0!==t&&ht.delete(t)}ht.set(t,e),e&&i&&i.forEach(t=>t())};return o.onload=()=>{try{r(function(t){const e=24,i=document.createElement("canvas");i.width=e,i.height=e;const n=i.getContext("2d",{willReadFrequently:!0});if(!n)return null;n.drawImage(t,0,0,e,e);const s=n.getImageData(0,0,e,e).data,o=24,r=Array.from({length:o},()=>({weight:0,count:0,r:0,g:0,b:0,hueSum:0}));let a=0,l=0,c=0,d=0;for(let t=0;t<s.length;t+=4){if(s[t+3]<128)continue;const e=s[t],i=s[t+1],n=s[t+2];a+=e,l+=i,c+=n,d+=1;const[h,,u,p]=pt(e,i,n);if(u<.11||u>.88||p<.08)continue;const g=1-1.1*Math.abs(u-.48),f=(.35+1.9*p)*Math.max(.25,g),b=r[Math.floor(h%360/360*o)%o];b.weight+=f,b.count+=1,b.r+=e*f,b.g+=i*f,b.b+=n*f,b.hueSum+=h*f}let h=-1,u=0;for(let t=0;t<o;t++){const e=r[(t+o-1)%o],i=r[t],n=r[(t+1)%o],s=i.weight+.45*e.weight+.45*n.weight;i.count>0&&s>u&&(u=s,h=t)}if(h>=0){const t=r[h],e=Math.round(t.r/t.weight),i=Math.round(t.g/t.weight),n=Math.round(t.b/t.weight),s=t.hueSum/t.weight;let a=null;for(let t=0;t<o;t++){const e=r[t];e.count<4||e.weight<=0||gt(s,e.hueSum/e.weight)>=45&&(!a||e.weight>a.weight)&&(a=e)}return ft(e,i,n,a?[Math.round(a.r/a.weight),Math.round(a.g/a.weight),Math.round(a.b/a.weight)]:void 0)}return d>0?ft(Math.round(a/d),Math.round(l/d),Math.round(c/d)):null}(o))}catch{r(null)}},o.onerror=()=>r(null),o.src=t,null}console.info("%c NOTIFICATION-BADGE-CARD %c 0.4.1 ","color: white; background: #e91e63; font-weight: 700;","color: #e91e63; background: white; font-weight: 700;");const mt={neutral:void 0,good:"#8fe3b0",warn:"#ffd56b",bad:"#ff8a7a",accent:"#7cb5ff"};function _t(t,e){const i=function(t){const e=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t.trim());if(e)return{y:Number(e[1]),m:Number(e[2])-1,d:Number(e[3])};const i=new Date(t);return Number.isNaN(i.getTime())?null:{y:i.getFullYear(),m:i.getMonth(),d:i.getDate()}}(t);if(!i)return null;const n=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate()),s=Date.UTC(i.y,i.m,i.d);return Math.round((s-n)/864e5)}function vt(t,e){var i;const n=String((null===(i=null==e?void 0:e.attributes)||void 0===i?void 0:i.friendly_name)||t.replace(/^[^.]+\./,"").replace(/_/g," ")).trim();if(!n)return"";const s=n.split(/\s*[-–·:]\s*/)[0].trim();return s.length>14?`${s.slice(0,13)}…`:s}class $t extends rt{constructor(){super(...arguments),this._entityIds=new Set,this._dayTick=0,this._artTick=0,this._onVisibilityChange=()=>{var t,e;document.hidden?this._clearMidnightTimer():this.isConnected&&(null===(e=null===(t=this.config)||void 0===t?void 0:t.calendars)||void 0===e?void 0:e.length)&&(this._dayTick+=1,this._scheduleMidnightRefresh())}}static get properties(){return{hass:{attribute:!1},config:{state:!0},_dayTick:{state:!0},_artTick:{state:!0}}}static getConfigElement(){return document.createElement("slick-notification-badge-card-editor")}static getStubConfig(){return{type:"custom:slick-notification-badge-card",calendars:[],entities:[],align:"end",size:38,show_status:!0}}getCardSize(){return 1}getGridOptions(){return{rows:1,columns:6,min_rows:1,min_columns:2}}getLayoutOptions(){return{grid_rows:1,grid_columns:2,grid_min_rows:1,grid_min_columns:1}}setConfig(t){if(!t)throw new Error("Invalid configuration");const e={align:"end",size:38,show_status:!0,...t};if(e.align&&!["start","center","end"].includes(e.align))throw new Error(`Invalid align: ${e.align}`);this.config=e,function(t,e){t.toggleAttribute("lite",!0===e.lite)}(this,e),this._entityIds=dt(this.config),this._scheduleMidnightRefresh()}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibilityChange),this._scheduleMidnightRefresh()}disconnectedCallback(){document.removeEventListener("visibilitychange",this._onVisibilityChange),this._clearMidnightTimer(),super.disconnectedCallback()}shouldUpdate(t){return function(t,e,i){if(1!==t.size||!t.has("hass"))return!0;const n=t.get("hass");if(!n||!e)return!0;if(n.localize!==e.localize||n.themes!==e.themes)return!0;for(const t of i)if(n.states[t]!==e.states[t])return!0;return!1}(t,this.hass,this._entityIds)}_clearMidnightTimer(){void 0!==this._midnightTimer&&(window.clearTimeout(this._midnightTimer),this._midnightTimer=void 0)}_scheduleMidnightRefresh(){var t,e;if(this._clearMidnightTimer(),!this.isConnected||document.hidden||!(null===(e=null===(t=this.config)||void 0===t?void 0:t.calendars)||void 0===e?void 0:e.length))return;const i=new Date,n=new Date(i.getFullYear(),i.getMonth(),i.getDate()+1,0,0,15,0),s=Math.max(1e3,n.getTime()-i.getTime());this._midnightTimer=window.setTimeout(()=>{this._dayTick+=1,this._scheduleMidnightRefresh()},s)}_handleEntityTap(t,e,i){null==i||i.stopPropagation(),e?this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:t,tap_action:e},action:"tap"},bubbles:!0,composed:!0})):this.hass.callService("homeassistant","turn_off",{entity_id:t})}_handleCalendarTap(t,e){null==e||e.stopPropagation(),this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_handleBadgeKeyDown(t,e){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),"calendar"===e.kind?this._handleCalendarTap(e.entity,t):this._handleEntityTap(e.entity,e.tapAction,t))}_resolveDoorLockStatus(t,e,i){const n="on"===(null==t?void 0:t.state)||"open"===(null==e?void 0:e.state),s=t&&"unknown"!==t.state&&"unavailable"!==t.state,o=null==e?void 0:e.state;return n?{statusText:i?"Offen":"Open",tone:"bad",bgOverride:"#cf3c32"}:"jammed"===o?{statusText:i?"Blockiert":"Jammed",tone:"bad",bgOverride:"#cf3c32"}:"unlocking"===o||"locking"===o?{statusText:"locking"===o?i?"Sperrt…":"Locking…":i?"Öffnet…":"Unlocking…",tone:"warn"}:"unlocked"===o?{statusText:s?i?"Zu · Entriegelt":"Closed · Unlocked":i?"Entriegelt":"Unlocked",tone:"warn",bgOverride:"#c77d24"}:"locked"===o?{statusText:i?"Gesperrt":"Locked",tone:"good"}:s?{statusText:i?"Geschlossen":"Closed",tone:"good"}:{statusText:i?"Unbekannt":"Unknown",tone:"neutral"}}_ensureArtColor(t){return bt(t,()=>{this.isConnected&&(this._artTick+=1)})}_resolveEntityMeta(t,e,i,n){var s,o,r,a,l,c,d;const h=t.entity.split(".")[0],u=t.color||"#ff9f2e",p=t.inactive_color||"rgba(42, 58, 74, 0.72)",g=i?u:p,f=t.door_entity?this.hass.states[t.door_entity]:"binary_sensor"===h&&"door"===(null===(s=e.attributes)||void 0===s?void 0:s.device_class)?e:void 0,b=t.lock_entity?this.hass.states[t.lock_entity]:"lock"===h?e:void 0;if(f||b){const i=this._resolveDoorLockStatus(f,b,n);return{topLabel:t.label||("event"===h?n?"Haustür":"Front door":vt(t.entity,b||f||e)),statusText:i.statusText,tone:i.tone,iconBg:i.bgOverride||t.color||u}}const m=t.status_entity?this.hass.states[t.status_entity]:e,_=(t.status_entity||t.entity).split(".")[0],v=(null==m?void 0:m.state)||"unknown";if("media_player"===_){const e=t.label||(n?"Musik":"Media"),i="string"==typeof(null===(o=null==m?void 0:m.attributes)||void 0===o?void 0:o.media_title)?m.attributes.media_title.trim():"";if("playing"===v){const s="string"==typeof(null===(r=null==m?void 0:m.attributes)||void 0===r?void 0:r.entity_picture_local)&&m.attributes.entity_picture_local.trim()||"string"==typeof(null===(a=null==m?void 0:m.attributes)||void 0===a?void 0:a.entity_picture)&&m.attributes.entity_picture.trim()||"",o=!1!==t.use_art_colors&&s?this._ensureArtColor(s):null;return{topLabel:e,statusText:i||(n?"Spielt":"Playing"),tone:"good",iconBg:(null==o?void 0:o.iconBg)||u,pillBg:null==o?void 0:o.pillBg,pillBorder:null==o?void 0:o.pillBorder,dotColorOverride:null==o?void 0:o.dotColor}}return"paused"===v?{topLabel:e,statusText:n?"Pausiert":"Paused",tone:"neutral",iconBg:"#8e98a4",pillBg:"rgba(116, 126, 138, 0.38)",pillBorder:"rgba(210, 220, 232, 0.44)",dotColorOverride:"#cfd8e3"}:{topLabel:e,statusText:"off"===v?n?"Aus":"Off":n?"Bereit":"Idle",tone:"neutral",iconBg:"#343a42",pillBg:"rgba(34, 38, 44, 0.72)",pillBorder:"rgba(255, 255, 255, 0.12)"}}if("event"===_){const e=t.label||(n?"Klingel":"Doorbell"),i=new Date(v);if(!Number.isNaN(i.getTime())){const s=Math.floor((Date.now()-i.getTime())/6e4),o=i.toLocaleTimeString(this.hass.language||"de-DE",{hour:"2-digit",minute:"2-digit"});return{topLabel:e,statusText:s<2?n?"Klingelt!":"Ringing!":o,tone:s<2?"warn":"accent",iconBg:t.color||u}}return{topLabel:e,statusText:"Live",tone:"accent",iconBg:t.color||u}}if("input_boolean"===_||"switch"===_){const s=t.entity.includes("mail")||t.entity.includes("post")||"mdi:mailbox"===t.icon;return{topLabel:t.label||(s?n?"Post":"Mail":vt(t.entity,e)),statusText:i?s?n?"Neue Post":"New mail":n?"Aktiv":"On":n?"Aus":"Off",tone:i?"warn":"neutral",iconBg:g}}if("binary_sensor"===_){const s=String((null===(l=null==m?void 0:m.attributes)||void 0===l?void 0:l.device_class)||"");let o;return o="window"===s||"opening"===s||"garage_door"===s?i?n?"Offen":"Open":n?"Zu":"Closed":"motion"===s||"occupancy"===s||"presence"===s?i?n?"Erkannt":"Detected":n?"Frei":"Clear":i?n?"Aktiv":"On":n?"OK":"Off",{topLabel:t.label||vt(t.entity,e),statusText:o,tone:i?"warn":"good",iconBg:g}}const $=null===(c=null==m?void 0:m.attributes)||void 0===c?void 0:c.unit_of_measurement,y="function"==typeof(null===(d=this.hass)||void 0===d?void 0:d.localize)?this.hass.localize(`component.${_}.entity_component._.state.${v}`):"",w=$?`${v} ${$}`:y||(i?n?"Aktiv":"Active":v);return{topLabel:t.label||vt(t.entity,e),statusText:w,tone:i?"accent":"neutral",iconBg:g}}render(){var t,e,i,n,s,o,r,a,l,c;if(!this.config||!this.hass)return j``;const d=new Date,h=(this.hass.language||navigator.language||"de").toLowerCase().startsWith("de"),u=!1!==this.config.show_status,p=[],g=[];if(Array.isArray(this.config.calendars))for(const o of this.config.calendars){const r=this.hass.states[o.entity];if(!r)continue;const a=null===(t=r.attributes)||void 0===t?void 0:t.start_time;if("string"!=typeof a||!a)continue;let l=_t(a,d);if(null===l)continue;if(l<0&&"string"==typeof(null===(e=r.attributes)||void 0===e?void 0:e.end_time)){const t=new Date(r.attributes.end_time).getTime();Number.isFinite(t)&&t>d.getTime()&&(l=0)}const c=null!==(i=o.days)&&void 0!==i?i:7;if(l>=0&&l<=c){const t=String((null===(n=r.attributes)||void 0===n?void 0:n.message)||"").trim(),e=t.toLowerCase();let i=o.color||"var(--primary-color, #2c6c82)";if(Array.isArray(o.rules))for(const t of o.rules)if((null==t?void 0:t.pattern)&&e.includes(String(t.pattern).toLowerCase())){i=t.color;break}const a=0===l?h?"Heute":"Today":1===l?h?"Morgen":"Tomorrow":h?`in ${l}T`:`in ${l}d`,c=o.label||("mdi:trash-can"===o.icon?h?"Müll":"Trash":vt(o.entity,r)),d=t?0===l?t:`${t} · ${l}${h?"T":"d"}`:a;p.push({kind:"calendar",entity:o.entity,icon:o.icon||"mdi:calendar",topLabel:c,statusText:d,countLabel:0===l?"":String(l),iconBg:i,dotColor:void 0,tone:"accent",active:!0,showPill:null!==(s=o.show_status)&&void 0!==s?s:u,title:`${t||c} (${a})`,entityPicture:null})}}if(Array.isArray(this.config.entities))for(const t of this.config.entities){const e=this.hass.states[t.entity];if(!e)continue;const i=(null!==(o=t.active_states)&&void 0!==o?o:["on","active","home"]).includes(e.state);if(i||t.always_show){const n=null===(r=e.attributes)||void 0===r?void 0:r.entity_picture,s=i&&!1!==t.show_picture&&"string"==typeof n&&""!==n.trim(),o=this._resolveEntityMeta(t,e,i,h);g.push({kind:"entity",entity:t.entity,tapAction:t.tap_action,icon:t.icon||(null===(a=e.attributes)||void 0===a?void 0:a.icon)||"mdi:alert-circle",topLabel:o.topLabel,statusText:o.statusText,countLabel:"",iconBg:o.iconBg,pillBg:o.pillBg,pillBorder:o.pillBorder,dotColor:null!==(l=o.dotColorOverride)&&void 0!==l?l:mt[o.tone],tone:o.tone,active:i||"neutral"!==o.tone||Boolean(o.dotColorOverride),showPill:null!==(c=t.show_status)&&void 0!==c?c:u,title:`${o.topLabel}: ${o.statusText}`,entityPicture:s?n:null})}}const f=[...g,...p];if(0===f.length)return j``;const b=Math.max(30,Math.min(64,Number(this.config.size)||38)),m=Math.max(24,b-8),_=Math.round(.62*m),v=Math.round(.54*b),$=this.config.align||"end";return j`
      <div
        class="badge-container align-${$}"
        style="--badge-size: ${b}px; --badge-disc-size: ${m}px; --badge-icon-size: ${_}px; --circle-icon-size: ${v}px;"
      >
        ${f.map(t=>t.showPill?j`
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
    `}}$t.styles=[o`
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
  `,lt,o`
    :host([lite]) .badge,
    :host([lite]) .badge * {
      box-shadow: none !important;
    }
  `];class yt extends rt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){if(!this._config)return;const e={...this._config,...t.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return j``;return j`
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
    `}}customElements.get("slick-notification-badge-card")||customElements.define("slick-notification-badge-card",$t),customElements.get("slick-notification-badge-card-editor")||customElements.define("slick-notification-badge-card-editor",yt),window.customCards=window.customCards||[],window.customCards.push({type:"slick-notification-badge-card",name:"Slick Notification Badge",preview:!0,description:"Displays compact header status pills for calendar events, door/lock status, and active entities."}),window.customBadges=window.customBadges||[],window.customBadges.push({type:"slick-notification-badge-card",name:"Slick Notification Badge",preview:!0,description:"Displays compact header status pills for calendar events, door/lock status, and active entities."});export{$t as NotificationBadgeCard,yt as NotificationBadgeCardEditor};
//# sourceMappingURL=notification-badge-card.js.map
