/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let n=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const o=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new n(s,t,i)},a=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new n("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:r,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:h,getOwnPropertySymbols:d,getPrototypeOf:u}=Object,p=globalThis,g=p.trustedTypes,f=g?g.emptyScript:"",m=p.reactiveElementPolyfillSupport,b=(t,e)=>t,_={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!r(t,e),y={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:v};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=y){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:n}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);n?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??y}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const t=this.properties,e=[...h(t),...d(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),n=t.litNonce;void 0!==n&&s.setAttribute("nonce",n),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:_).toAttribute(e,i.type);this._$Em=t,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:_;this._$Em=s;const o=n.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,n){if(void 0!==t){const o=this.constructor;if(!1===s&&(n=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??v)(n,e)||i.useDefault&&i.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:n},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==n||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[b("elementProperties")]=new Map,x[b("finalized")]=new Map,m?.({ReactiveElement:x}),(p.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const w=globalThis,k=t=>t,$=w.trustedTypes,S=$?$.createPolicy("lit-html",{createHTML:t=>t}):void 0,M="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+C,T=`<${E}>`,A=document,P=()=>A.createComment(""),I=t=>null===t||"object"!=typeof t&&"function"!=typeof t,D=Array.isArray,z="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,R=/-->/g,F=/>/g,L=RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),N=/'/g,H=/"/g,B=/^(?:script|style|textarea|title)$/i,W=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),V=W(1),q=W(2),j=Symbol.for("lit-noChange"),G=Symbol.for("lit-nothing"),U=new WeakMap,K=A.createTreeWalker(A,129);function Y(t,e){if(!D(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const X=(t,e)=>{const i=t.length-1,s=[];let n,o=2===e?"<svg>":3===e?"<math>":"",a=O;for(let e=0;e<i;e++){const i=t[e];let r,l,c=-1,h=0;for(;h<i.length&&(a.lastIndex=h,l=a.exec(i),null!==l);)h=a.lastIndex,a===O?"!--"===l[1]?a=R:void 0!==l[1]?a=F:void 0!==l[2]?(B.test(l[2])&&(n=RegExp("</"+l[2],"g")),a=L):void 0!==l[3]&&(a=L):a===L?">"===l[0]?(a=n??O,c=-1):void 0===l[1]?c=-2:(c=a.lastIndex-l[2].length,r=l[1],a=void 0===l[3]?L:'"'===l[3]?H:N):a===H||a===N?a=L:a===R||a===F?a=O:(a=L,n=void 0);const d=a===L&&t[e+1].startsWith("/>")?" ":"";o+=a===O?i+T:c>=0?(s.push(r),i.slice(0,c)+M+i.slice(c)+C+d):i+C+(-2===c?e:d)}return[Y(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class Z{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,o=0;const a=t.length-1,r=this.parts,[l,c]=X(t,e);if(this.el=Z.createElement(l,i),K.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=K.nextNode())&&r.length<a;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(M)){const e=c[o++],i=s.getAttribute(t).split(C),a=/([.?@])?(.*)/.exec(e);r.push({type:1,index:n,name:a[2],strings:i,ctor:"."===a[1]?it:"?"===a[1]?st:"@"===a[1]?nt:et}),s.removeAttribute(t)}else t.startsWith(C)&&(r.push({type:6,index:n}),s.removeAttribute(t));if(B.test(s.tagName)){const t=s.textContent.split(C),e=t.length-1;if(e>0){s.textContent=$?$.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],P()),K.nextNode(),r.push({type:2,index:++n});s.append(t[e],P())}}}else if(8===s.nodeType)if(s.data===E)r.push({type:2,index:n});else{let t=-1;for(;-1!==(t=s.data.indexOf(C,t+1));)r.push({type:7,index:n}),t+=C.length-1}n++}}static createElement(t,e){const i=A.createElement("template");return i.innerHTML=t,i}}function Q(t,e,i=t,s){if(e===j)return e;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const o=I(e)?void 0:e._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),void 0===o?n=void 0:(n=new o(t),n._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(e=Q(t,n._$AS(t,e.values),n,s)),e}class J{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??A).importNode(e,!0);K.currentNode=s;let n=K.nextNode(),o=0,a=0,r=i[0];for(;void 0!==r;){if(o===r.index){let e;2===r.type?e=new tt(n,n.nextSibling,this,t):1===r.type?e=new r.ctor(n,r.name,r.strings,this,t):6===r.type&&(e=new ot(n,this,t)),this._$AV.push(e),r=i[++a]}o!==r?.index&&(n=K.nextNode(),o++)}return K.currentNode=A,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class tt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=G,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Q(this,t,e),I(t)?t===G||null==t||""===t?(this._$AH!==G&&this._$AR(),this._$AH=G):t!==this._$AH&&t!==j&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>D(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==G&&I(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Z.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new J(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=U.get(t.strings);return void 0===e&&U.set(t.strings,e=new Z(t)),e}k(t){D(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const n of t)s===e.length?e.push(i=new tt(this.O(P()),this.O(P()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=k(t).nextSibling;k(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class et{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=G,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=G}_$AI(t,e=this,i,s){const n=this.strings;let o=!1;if(void 0===n)t=Q(this,t,e,0),o=!I(t)||t!==this._$AH&&t!==j,o&&(this._$AH=t);else{const s=t;let a,r;for(t=n[0],a=0;a<n.length-1;a++)r=Q(this,s[i+a],e,a),r===j&&(r=this._$AH[a]),o||=!I(r)||r!==this._$AH[a],r===G?t=G:t!==G&&(t+=(r??"")+n[a+1]),this._$AH[a]=r}o&&!s&&this.j(t)}j(t){t===G?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===G?void 0:t}}class st extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==G)}}class nt extends et{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??G)===j)return;const i=this._$AH,s=t===G&&i!==G||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==G&&(i===G||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class ot{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}}const at=w.litHtmlPolyfillSupport;at?.(Z,tt),(w.litHtmlVersions??=[]).push("3.3.2");const rt=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class lt extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let n=s._$litPart$;if(void 0===n){const t=i?.renderBefore??null;s._$litPart$=n=new tt(e.insertBefore(P(),t),t,void 0,i??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}}lt._$litElement$=!0,lt.finalized=!0,rt.litElementHydrateSupport?.({LitElement:lt});const ct=rt.litElementPolyfillSupport;ct?.({LitElement:lt}),(rt.litElementVersions??=[]).push("4.2.2");console.info("%c WIND-COMPASS-CARD %c 0.2.0 ","color: white; background: #607d8b; font-weight: 700;","color: #607d8b; background: white; font-weight: 700;");class ht extends HTMLElement{constructor(){super(),this._bucketSize=5,this._bucketCount=72,this._warnMultiplier=.9,this._historyData=[],this._lastHistoryFetch=0,this._avgDeg=0,this._instDeg=0,this._currentUnit="",this._maxSpeed=30,this._currentGust=0,this._limitRaffstore=0,this._limitRollo=0,this.attachShadow({mode:"open"})}static getConfigElement(){return document.createElement("slick-wind-compass-editor")}static getStubConfig(){return{type:"custom:slick-wind-compass-card",direction_entity:"",speed_entity:"",max_speed:60}}set hass(t){this._hass=t,this._updateCard()}setConfig(t){if(!t)throw new Error("Invalid configuration");const e={bucket_size:5,warn_multiplier:.9,max_speed:30,simple_mode:!1,...t};if(e.bucket_size&&"number"!=typeof e.bucket_size)throw new Error("bucket_size must be a number");if(e.max_speed&&"number"!=typeof e.max_speed)throw new Error("max_speed must be a number");this.config=e,this.config.simple_mode?this.classList.add("simple-mode"):this.classList.remove("simple-mode"),this._recalcBuckets()}_recalcBuckets(){let t=void 0!==this.config.bucket_size?Number(this.config.bucket_size):5;for((isNaN(t)||t<1)&&(t=5),t>90&&(t=90);360%t!=0;)t++;this._bucketSize!==t&&(this._bucketSize=t,this._bucketCount=Math.floor(360/this._bucketSize),this._historyData=new Array(this._bucketCount).fill(null).map(()=>({duration:0,totalSpeed:0})),this._lastHistoryFetch=0)}connectedCallback(){this.shadowRoot||this.attachShadow({mode:"open"}),!this.shadowRoot||this.shadowRoot.innerHTML&&""!==this.shadowRoot.innerHTML.trim()||this._render(),this.shadowRoot&&(this.content=this.shadowRoot.querySelector(".container"),this.content&&(this._resizeObserver=new ResizeObserver(()=>{this._updateDimensions(),this._updateVisuals()}),this._resizeObserver.observe(this.content)))}disconnectedCallback(){var t;null===(t=this._resizeObserver)||void 0===t||t.disconnect()}_render(){this.shadowRoot&&(this.shadowRoot.innerHTML='\n      <style>\n        :host {\n          display: block;\n          width: 100%;\n          height: 100%;\n          font-weight: 200;\n          background: var(--ha-card-background, var(--card-background-color, white));\n          border-radius: var(--ha-card-border-radius, 12px);\n          box-shadow: var(--ha-card-box-shadow, none);\n          overflow: hidden;\n          box-sizing: border-box;\n          position: relative;\n          isolation: isolate;\n        }\n        \n        ha-card {\n          display: none;\n        }\n\n        .container {\n          padding: clamp(12px, 4%, 24px);\n          display: flex;\n          flex-direction: column;\n          gap: clamp(8px, 3%, 20px);\n          height: 100%;\n          box-sizing: border-box;\n          overflow: hidden;\n        }\n\n        /* --- COMPASS AREA --- */\n        .compass-container {\n          position: relative;\n          width: 100%;\n          flex: 1 1 auto;\n          min-height: 40px;\n          background: transparent;\n          border-radius: 12px;\n          \n          /* Apple Fade-Out Effect Left/Right */\n          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);\n          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);\n          \n          touch-action: pan-y;\n          isolation: isolate; \n          z-index: 0;\n        }\n\n        .compass-tape {\n          position: absolute;\n          top: 0;\n          left: 50%; /* Zentriert */\n          height: 100%;\n          display: flex;\n          align-items: center;\n          /* Smooth Animation für das Band */\n          transition: transform 0.6s cubic-bezier(0.25, 0.1, 0.25, 1.0);\n          will-change: transform;\n          z-index: 1;\n        }\n\n        /* Historien-Balken */\n        .hist-bar {\n          position: absolute;\n          bottom: 0;\n          border-radius: 4px;\n          pointer-events: none;\n          transform: none; \n          border: none;\n          box-sizing: border-box; \n          background: none; \n          transition: height 0.4s cubic-bezier(0.25, 0.1, 0.25, 1.0);\n          overflow: hidden;\n          opacity: 0.9;\n        }\n\n        .hist-fill {\n          position: absolute;\n          top: 0; left: 0; right: 0; bottom: 0;\n          transition: opacity 0.3s ease, background 0.3s ease;\n        }\n\n        .compass-tick {\n          position: absolute;\n          top: 42px; /* Adjusted to sit below labels */\n          width: 1px;\n          border-radius: 0.5px;\n          background: var(--primary-text-color);\n          opacity: 0.2;\n          z-index: 2;\n        }\n\n        .compass-label {\n          position: absolute;\n          top: 12px;\n          transform: translateX(-50%);\n          color: var(--primary-text-color);\n          font-weight: 200;\n          font-size: clamp(14px, 4cqmax, 20px);\n          letter-spacing: 0.5px;\n          z-index: 3;\n          line-height: 1;\n        }\n\n        /* FLOATING MARKER (Modern Arrow) */\n        .compass-marker {\n          position: absolute;\n          left: 50%; \n          top: 0px; \n          width: 2px;\n          height: 12px;\n          background: var(--error-color, #ff3b30);\n          border-radius: 1px;\n          \n          transform: translateX(-50%); \n          z-index: 20; \n          filter: drop-shadow(0 0 4px rgba(255, 59, 48, 0.4));\n          transition: transform 0.6s cubic-bezier(0.25, 0.1, 0.25, 1.0);\n          will-change: transform;\n        }\n        \n        /* Arrowhead */\n        .compass-marker::after {\n          content: \'\';\n          position: absolute;\n          bottom: -5px;\n          left: 50%;\n          transform: translateX(-50%);\n          width: 0; \n          height: 0; \n          border-left: 5px solid transparent;\n          border-right: 5px solid transparent;\n          border-top: 6px solid var(--error-color, #ff3b30);\n        }\n\n        /* CENTER DOT - Zeigt Durchschnitt (Mitte des Fensters) */\n        .compass-center-dot {\n           position: absolute;\n           left: 50%;\n           bottom: 0;\n           width: 2px; \n           height: 12px; \n           background: var(--primary-text-color);\n           border-radius: 2px;\n           transform: translateX(-50%);\n           opacity: 0.3;\n           z-index: 4;\n        }\n\n        /* --- SPEED BAR AREA --- */\n        .speed-container {\n          display: flex;\n          flex-direction: column;\n          gap: 8px;\n          flex: 0 0 auto;\n        }\n\n        .speed-bar-bg {\n          position: relative;\n          width: 100%;\n          height: 12px;\n          background: var(--secondary-background-color, rgba(0,0,0,0.05));\n          border-radius: 6px;\n          overflow: visible; \n          isolation: isolate;\n        }\n\n        .speed-bar-gust {\n          position: absolute;\n          top: 0; left: 0; bottom: 0;\n          background: var(--accent-color, var(--primary-color, #2196F3));\n          opacity: 0.2;\n          width: 0%;\n          transition: width 0.6s cubic-bezier(0.25, 0.1, 0.25, 1.0);\n          z-index: 1;\n          border-radius: 6px;\n        }\n\n        .speed-bar-fill {\n          position: absolute;\n          top: 0; left: 0; bottom: 0;\n          background: var(--accent-color, var(--primary-color, #2196F3));\n          width: 0%;\n          transition: width 0.6s cubic-bezier(0.25, 0.1, 0.25, 1.0);\n          box-shadow: 0 0 10px var(--accent-color, transparent); \n          z-index: 2;\n          border-radius: 6px;\n        }\n\n        .limit-marker {\n          position: absolute;\n          top: -2px; \n          bottom: -2px; \n          width: 2px;\n          background-color: var(--primary-text-color);\n          z-index: 10;\n          box-shadow: 0 1px 3px rgba(0,0,0,0.3);\n          border-radius: 1px;\n          display: none; \n          pointer-events: none;\n          opacity: 0.8;\n        }\n\n        .speed-text {\n          display: flex;\n          justify-content: flex-end;\n          align-items: baseline;\n          gap: 4px;\n          color: var(--primary-text-color);\n          text-shadow: var(--text-shadow, none);\n        }\n\n        .speed-text .value {\n          font-size: clamp(1.8rem, 10cqmax, 4rem);\n          font-weight: 100;\n          letter-spacing: -1px;\n          line-height: 1;\n        }\n\n        .speed-text .unit {\n          font-size: clamp(0.85rem, 3cqmax, 1.25rem);\n          color: var(--secondary-text-color);\n          font-weight: 200;\n        }\n\n        .speed-text .gust-info {\n          margin-left: 8px;\n          font-size: clamp(10px, 3cqmax, 14px);\n          color: var(--secondary-text-color);\n          opacity: 0.8;\n        }\n\n        /* --- SIMPLE MODE --- */\n        :host(.simple-mode) {\n          /* Restore card background and shadow to match other cards */\n          overflow: hidden; \n        }\n\n        :host(.simple-mode) .container {\n           padding: 0;\n           padding-top: 12px;\n           height: 100%;\n           position: relative;\n        }\n\n        :host(.simple-mode) .compass-container {\n           flex: 1 1 auto;\n           min-height: 30px;\n           margin-top: 50px;\n           -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);\n           mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);\n        }\n\n        :host(.simple-mode) .compass-tick {\n           top: 42px; /* Pushed down */\n        }\n        \n        :host(.simple-mode) .compass-label {\n           top: 20px; /* Pushed down to clear marker */\n           font-size: clamp(12px, 3cqmax, 16px);\n        }\n\n        :host(.simple-mode) .compass-marker {\n           top: 0px; /* At the top edge of compass container */\n        }\n\n        :host(.simple-mode) .speed-container {\n           position: absolute;\n           top: 16px;\n           left: 16px;\n           width: auto;\n           height: auto;\n           display: block;\n           z-index: 10;\n        }\n        \n        :host(.simple-mode) .speed-bar-bg {\n           display: none;\n        }\n\n        :host(.simple-mode) .speed-text {\n           display: flex;\n           flex-direction: row;\n           align-items: baseline;\n           justify-content: flex-start;\n           color: var(--primary-text-color);\n           text-shadow: 0 1px 4px rgba(0,0,0,0.5); /* Always shadow for readability over possible map/picture */\n        }\n\n        :host(.simple-mode) .speed-text .value {\n           font-size: 2.8rem; /* Smaller than full mode */\n        }\n        \n        :host(.simple-mode) .speed-text .gust-info {\n           margin-left: 6px;\n           font-size: clamp(10px, 3cqmax, 14px);\n           opacity: 0.9;\n        }\n\n        /* ALERT MODE (Red Background) */\n        :host(.simple-mode.alert-state) {\n           background: linear-gradient(135deg, rgba(255,59,48,0.8), rgba(200,30,30,0.9)) !important;\n           border-radius: var(--ha-card-border-radius, 12px);\n           box-shadow: 0 4px 20px rgba(255, 59, 48, 0.4);\n        }\n        \n        :host(.simple-mode.alert-state) .speed-text,\n        :host(.simple-mode.alert-state) .compass-label {\n           color: white !important;\n        }\n        \n        :host(.simple-mode.alert-state) .compass-tick {\n           background: white !important;\n           opacity: 0.4;\n        }\n      </style>\n\n      <div class="container">\n        <div class="compass-container" id="container">\n          <div class="compass-center-dot"></div>\n          <div class="compass-marker" id="marker"></div>\n          <div class="compass-tape" id="tape"></div>\n        </div>\n\n        <div class="speed-container">\n          <div class="speed-bar-bg">\n            <div class="speed-bar-gust" id="gust-bar"></div>\n            <div class="speed-bar-fill" id="speed-bar"></div>\n            <div class="limit-marker" id="limit-raffstore" title="Raffstore Limit"></div>\n            <div class="limit-marker" id="limit-rollo" title="Rollo Limit"></div>\n          </div>\n          <div class="speed-text" id="speed-text">--</div>\n        </div>\n      </div>\n    ')}_updateCard(){if(!this.config)return;const t=this.config.direction_entity,e=this.config.instant_direction_entity||t,i=this.config.speed_entity,s=this.config.gust_entity,n=this.config.raffstore_limit_entity,o=this.config.rollo_limit_entity;this._maxSpeed=this.config.max_speed||30,this._warnMultiplier=void 0!==this.config.warn_multiplier?Number(this.config.warn_multiplier):.9,this._recalcBuckets();const a=this._hass,r=null==a?void 0:a.states[t],l=null==a?void 0:a.states[e],c=null==a?void 0:a.states[i],h=s&&a?a.states[s]:null;r&&!isNaN(parseFloat(r.state))&&(this._avgDeg=parseFloat(r.state)),l&&!isNaN(parseFloat(l.state))?this._instDeg=parseFloat(l.state):this._instDeg=this._avgDeg,c&&!isNaN(parseFloat(c.state))?(this._currentSpeed=parseFloat(c.state),this._currentUnit=c.attributes.unit_of_measurement||"km/h"):(this._currentSpeed=0,this._currentUnit="km/h"),h&&!isNaN(parseFloat(h.state))?this._currentGust=parseFloat(h.state):this._currentGust=0,this._limitRaffstore=0,this._limitRollo=0,a&&n&&a.states[n]&&(this._limitRaffstore=parseFloat(a.states[n].state)||0),a&&o&&a.states[o]&&(this._limitRollo=parseFloat(a.states[o].state)||0);const d=Date.now();d-this._lastHistoryFetch>3e5&&a&&(this._lastHistoryFetch=d,this._fetchHistory(t,i)),this._updateVisuals()}async _fetchHistory(t,e){if(!this._hass)return;const i=new Date,s=new Date(i.getTime()-864e5);try{const n=[t,e].join(","),o=await this._hass.callApi("GET",`history/period/${s.toISOString()}?filter_entity_id=${n}&end_time=${i.toISOString()}&minimal_response`);if(o&&2===o.length){const i=o.find(e=>e.length>0&&e[0].entity_id===t),s=o.find(t=>t.length>0&&t[0].entity_id===e);i&&s&&this._processHistoryData(i,s)}}catch(t){console.error("WindCompass: History fetch failed",t)}}_processHistoryData(t,e){const i=new Array(this._bucketCount).fill(null).map(()=>({duration:0,totalSpeed:0}));let s=0;for(let n=0;n<t.length-1;n++){const o=parseFloat(t[n].state);if(isNaN(o))continue;const a=new Date(t[n].last_changed).getTime(),r=(new Date(t[n+1].last_changed).getTime()-a)/1e3/60;for(;s<e.length-1&&new Date(e[s+1].last_changed).getTime()<=a;)s++;const l=parseFloat(e[s].state)||0,c=Math.floor(o%360/360*this._bucketCount);c>=0&&c<this._bucketCount&&(i[c].duration+=r,i[c].totalSpeed+=l*r)}this._historyData=i,this._updateDimensions(),this._updateVisuals()}_updateDimensions(){if(!this.shadowRoot)return;const t=this.shadowRoot.querySelector("#container");if(!t)return;const e=t.offsetWidth;0!==e&&(this._pxPerDeg=e/360,this._buildTape())}_buildTape(){if(!this.shadowRoot||!this._pxPerDeg)return;const t=this.shadowRoot.querySelector("#tape");if(!t)return;t.innerHTML="";let e=0,i=0;this._historyData.forEach(t=>{if(t.duration>0){t.duration>e&&(e=t.duration);const s=t.totalSpeed/t.duration;s>i&&(i=s)}}),0===e&&(e=1),0===i&&(i=1);const s=[this._limitRaffstore,this._limitRollo].filter(t=>t>0),n=s.length>0?Math.min(...s):null,o=n?n*this._warnMultiplier:null,a=this._bucketSize*this._pxPerDeg,r=Math.max(1,a-2);for(let s=-180;s<=540;s+=this._bucketSize){const n=s*this._pxPerDeg,a=(s%360+360)%360,l=Math.floor(a/this._bucketSize);if(l>=0&&l<this._bucketCount){const s=this._historyData[l];if(s&&s.duration>0){const a=s.totalSpeed/s.duration,l=null!==o&&a>=o,c=l?"var(--error-color, #ff3b30)":"var(--accent-color, var(--primary-color))",h=document.createElement("div");h.className="hist-bar";const d=a/i*100;h.style.height=.6*d+"%",h.style.left=`${n+1}px`,h.style.width=`${r}px`;const u=document.createElement("div");if(u.className="hist-fill",u.style.background=c,l)u.style.opacity="1.0";else{const t=s.duration/e;u.style.opacity=(.4+.6*t).toString()}h.appendChild(u),t.appendChild(h)}}let c=!1;const h=document.createElement("div");if(h.className="compass-tick",h.style.left=`${n}px`,a%90==0){const e=document.createElement("div");e.className="compass-label";const i={0:"N",90:"O",180:"S",270:"W"};e.textContent=i[a]||"",e.style.left=`${n}px`,t.appendChild(e),c=!1}else a%45==0?(h.style.height="10px",h.style.opacity="0.4",c=!0):a%15==0&&(h.style.height="6px",h.style.opacity="0.2",c=!0);c&&t.appendChild(h)}}_interpolateColor(t,e,i){const s=t=>{const e=t.replace("#","");return parseInt(3===e.length?e.split("").map(t=>t+t).join(""):e,16)},n=s(t)>>16&255,o=s(t)>>8&255,a=255&s(t),r=s(e)>>16&255,l=s(e)>>8&255,c=255&s(e);return`rgb(${Math.round(n+(r-n)*i)}, ${Math.round(o+(l-o)*i)}, ${Math.round(a+(c-a)*i)})`}_updateVisuals(){var t,e;if(!this.shadowRoot||void 0===this._avgDeg||!this._pxPerDeg)return;if(!this.config)return;const i=this.shadowRoot.querySelector("#tape");i&&(i.style.transform=`translateX(-${this._avgDeg*this._pxPerDeg}px)`);const s=this.shadowRoot.querySelector("#marker");if(s&&void 0!==this._instDeg){const t=(this._instDeg-this._avgDeg+540)%360-180;s.style.transform=`translateX(calc(-50% + ${t*this._pxPerDeg}px))`}const n=this.shadowRoot.querySelector("#speed-bar"),o=this.shadowRoot.querySelector("#gust-bar"),a=this.shadowRoot.querySelector("#speed-text"),r=this.shadowRoot.querySelector("#limit-raffstore"),l=this.shadowRoot.querySelector("#limit-rollo");if(void 0!==this._currentSpeed){if(this.config.simple_mode){const t=[this._limitRaffstore,this._limitRollo].filter(t=>t>0),e=t.length>0?Math.min(...t):null;if(e&&this._currentSpeed>=e?this.classList.add("alert-state"):this.classList.remove("alert-state"),a){let t=`\n                <span class="value">${Math.round(this._currentSpeed||0)}</span>\n                <span class="unit">${this._currentUnit}</span>\n             `;this._currentGust>0&&(t+=`<span class="gust-info">(${Math.round(this._currentGust)})</span>`),a.innerHTML=t}}let i=this._currentSpeed/this._maxSpeed*100;i>100&&(i=100),!this.config.simple_mode&&n&&(n.style.width=`${i}%`);const s=!0===(null===(e=null===(t=this._hass)||void 0===t?void 0:t.themes)||void 0===e?void 0:e.darkMode),c=i/100;let h,d;s?(h="#1c1c1e",d="#3a3a3c"):(h="#e0e0e0",d="#ffffff");const u="#37474f",p="#607d8b",g=this._interpolateColor(h,u,c),f=this._interpolateColor(d,p,c);this.style.background=`linear-gradient(180deg, ${g} 0%, ${f} 100%)`,s||c>.5?(this.style.color="white",this.style.setProperty("--primary-text-color","white"),this.style.setProperty("--secondary-text-color","rgba(255,255,255,0.7)"),this.style.setProperty("--secondary-background-color","rgba(255,255,255,0.15)"),this.style.setProperty("--ha-card-box-shadow","none"),this.style.setProperty("--text-shadow","0 1px 4px rgba(0,0,0,0.5)")):(this.style.color="#212121",this.style.setProperty("--primary-text-color","#212121"),this.style.setProperty("--secondary-text-color","#757575"),this.style.setProperty("--secondary-background-color","rgba(0,0,0,0.1)"),this.style.removeProperty("--text-shadow"));let m=this._currentGust/this._maxSpeed*100;if(m>100&&(m=100),o&&(o.style.width=`${m}%`),!this.config.simple_mode&&a){let t=`\n                <span class="value">${Math.round(this._currentSpeed||0)}</span>\n                <span class="unit">${this._currentUnit}</span>\n            `;this._currentGust>0&&(t+=`<span class="gust-info">(Max ${Math.round(this._currentGust)})</span>`),a.innerHTML=t}if(r)if(this._limitRaffstore>0){let t=this._limitRaffstore/this._maxSpeed*100;t>100&&(t=100),r.style.left=`${t}%`,r.style.display="block"}else r.style.display="none";if(l)if(this._limitRollo>0){let t=this._limitRollo/this._maxSpeed*100;t>100&&(t=100),l.style.left=`${t}%`,l.style.display="block"}else l.style.display="none"}}getCardSize(){return 3}}customElements.get("slick-wind-compass-card")||customElements.define("slick-wind-compass-card",ht);class dt extends lt{static get properties(){return{hass:{},_config:{}}}setConfig(t){this._config=t}_valueChanged(t){if(!this._config||!this.hass)return;const e={...this._config,...t.detail.value},i=new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0});this.dispatchEvent(i)}render(){if(!this.hass||!this._config)return V``;return V`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${[{name:"direction_entity",label:"Direction Entity",selector:{entity:{domain:"sensor"}}},{name:"speed_entity",label:"Speed Entity",selector:{entity:{domain:"sensor"}}},{name:"gust_entity",label:"Gust Entity (Optional)",selector:{entity:{domain:"sensor"}}},{name:"instant_direction_entity",label:"Instant Dir (opt)",selector:{entity:{domain:"sensor"}}},{name:"max_speed",label:"Max Speed",selector:{number:{mode:"box",min:0}}},{name:"simple_mode",label:"Simple Mode",selector:{boolean:{}}},{name:"raffstore_limit_entity",label:"Raffstore Limit (opt)",selector:{entity:{domain:"sensor"}}},{name:"rollo_limit_entity",label:"Rollo Limit (opt)",selector:{entity:{domain:"sensor"}}}]}
        .computeLabel=${t=>t.label}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}customElements.get("slick-wind-compass-editor")||customElements.define("slick-wind-compass-editor",dt),window.customCards=window.customCards||[],window.customCards.push({type:"slick-wind-compass-card",name:"Slick Wind Compass",preview:!0,description:"Apple-style wind direction compass with speed indicator"});const ut=/^[a-z_]+\.[a-z0-9_]+$/;function pt(t,e=new Set){return"string"==typeof t?ut.test(t)&&e.add(t):Array.isArray(t)?t.forEach(t=>pt(t,e)):t&&"object"==typeof t&&Object.values(t).forEach(t=>pt(t,e)),e}function gt(t,e,i){if(1!==t.size||!t.has("hass"))return!0;const s=t.get("hass");if(!s||!e)return!0;if(s.localize!==e.localize||s.themes!==e.themes)return!0;for(const t of i)if(s.states[t]!==e.states[t])return!0;return!1}console.info("%c MINI-WEATHER-CARD %c 0.3.0 ","color: white; background: #2980b9; font-weight: 700;","color: #2980b9; background: white; font-weight: 700;");const ft={sunny:"mdi:weather-sunny","clear-night":"mdi:weather-night",partlycloudy:"mdi:weather-partly-cloudy",cloudy:"mdi:weather-cloudy",rainy:"mdi:weather-rainy",pouring:"mdi:weather-pouring",fog:"mdi:weather-fog",hail:"mdi:weather-hail",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant",exceptional:"mdi:alert-circle-outline"},mt={sunny:"Sonnig","clear-night":"Klar",partlycloudy:"Teilw. bewölkt",cloudy:"Bewölkt",rainy:"Regen",pouring:"Starkregen",fog:"Nebel",hail:"Hagel",snowy:"Schnee","snowy-rainy":"Schneeregen",lightning:"Gewitter","lightning-rainy":"Gewitter & Regen",windy:"Windig","windy-variant":"Stürmisch",exceptional:"Unwetter"},bt={sunny:"Sunny","clear-night":"Clear",partlycloudy:"Partly cloudy",cloudy:"Cloudy",rainy:"Rainy",pouring:"Pouring",fog:"Fog",hail:"Hail",snowy:"Snowy","snowy-rainy":"Sleet",lightning:"Lightning","lightning-rainy":"Thunderstorm",windy:"Windy","windy-variant":"Windy",exceptional:"Exceptional"},_t={clear:"#ffd56b",cloudy:"#b6c9d9",rain:"#7cb5ff",storm:"#b49cff",snow:"#7ce8ff",fog:"#cfd8dc"};class vt extends lt{constructor(){super(...arguments),this._forecast=null,this._forecastKey="",this._activeMode="daily",this._cardHeight=0,this._cardWidth=0,this._forecastRequestToken=0,this._entityIds=new Set,this._lastValidValues=new Map,this._lastTimeOfDay="day",this._onVisibilityChange=()=>{document.hidden?this._clearPollTimer():this.isConnected&&!this._forecastUnsub&&this.hass&&this.config&&this._setupForecastFeed()}}static get properties(){return{hass:{attribute:!1},config:{state:!0},_forecast:{state:!0},_activeMode:{state:!0},_cardWidth:{state:!0},_cardHeight:{state:!0}}}static getConfigElement(){return document.createElement("slick-minimal-weather-card-editor")}static getStubConfig(t){let e="";if(null==t?void 0:t.states){const i=Object.keys(t.states).filter(t=>t.startsWith("weather."));i.length>0&&(e=i[0])}return{type:"custom:slick-minimal-weather-card",entity:e,title:"Wetter",mode:"daily",show_forecast:!0,show_details:!0}}getCardSize(){return 3}getGridOptions(){return{rows:4,columns:12,min_rows:2,min_columns:3}}getLayoutOptions(){return{grid_rows:4,grid_columns:6,grid_min_rows:2,grid_min_columns:3}}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibilityChange),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const t=Math.round(e.contentRect.width),i=Math.round(e.contentRect.height);if(t<=0||i<=0)continue;const s=this._layoutMode(this._cardWidth,this._cardHeight),n=this._layoutMode(t,i);(0===this._cardWidth||s!==n||Math.abs(t-this._cardWidth)>=14||Math.abs(i-this._cardHeight)>=8)&&(this._cardWidth=t,this._cardHeight=i)}}),this._resizeObserver.observe(this),this.hass&&this.config&&this._setupForecastFeed()}disconnectedCallback(){var t;document.removeEventListener("visibilitychange",this._onVisibilityChange),null===(t=this._resizeObserver)||void 0===t||t.disconnect(),this._resizeObserver=void 0,this._teardownForecastFeed(),super.disconnectedCallback()}setConfig(t){if(!t)throw new Error("Invalid configuration");const e={title:"Wetter",mode:"daily",sun_entity:"sun.sun",show_forecast:!0,show_details:!0,...t};if(e.mode&&!["daily","hourly"].includes(e.mode))throw new Error(`Invalid mode: ${e.mode}. Expected 'daily' or 'hourly'.`);const i=!this.config||this.config.mode!==e.mode,s=!this.config||this.config.entity!==e.entity;this.config=e,i&&(this._activeMode=e.mode||"daily"),this._entityIds=pt(this.config),this.config.sun_entity&&this._entityIds.add(this.config.sun_entity),(s||i)&&(this._forecast=null,this._forecastKey="",this.isConnected&&this.hass&&this._setupForecastFeed())}shouldUpdate(t){var e;if(!gt(t,this.hass,this._entityIds))return!1;if(1===t.size&&t.has("hass")){const i=t.get("hass");if(i&&this.hass&&i.localize===this.hass.localize&&i.themes===this.hass.themes){const t=(null===(e=this.config)||void 0===e?void 0:e.sun_entity)||"sun.sun";let s=!1;for(const e of this._entityIds)if(e!==t&&i.states[e]!==this.hass.states[e]){s=!0;break}if(!s){if(this._resolveTimeOfDay()===this._lastTimeOfDay)return!1}}}return!0}updated(t){super.updated(t),this._lastTimeOfDay=this._resolveTimeOfDay();if((t.has("hass")&&!t.get("hass")||t.has("config")||t.has("_activeMode"))&&this.isConnected&&this.hass&&this.config){const t=`${this.config.entity||""}:${this._activeMode}`;this._forecastKey!==t&&this._setupForecastFeed()}}_clearPollTimer(){void 0!==this._forecastInterval&&(window.clearInterval(this._forecastInterval),this._forecastInterval=void 0)}_teardownForecastFeed(){if(this._clearPollTimer(),this._forecastUnsub){try{this._forecastUnsub()}catch{}this._forecastUnsub=void 0}}async _setupForecastFeed(){var t,e,i;this._teardownForecastFeed();const s=null===(t=this.config)||void 0===t?void 0:t.entity,n=this._activeMode||"daily",o=`${s||""}:${n}`;if(this._forecastKey=o,!this.hass||!s||!1===(null===(e=this.config)||void 0===e?void 0:e.show_forecast))return void(this._forecast=[]);if(!this.hass.states[s])return void(this._forecast=[]);const a=++this._forecastRequestToken,r=null===(i=this.hass.connection)||void 0===i?void 0:i.subscribeMessage;if("function"==typeof r)try{const t=await r.call(this.hass.connection,t=>{if(a!==this._forecastRequestToken)return;const e=this._normalizeForecast(null==t?void 0:t.forecast);(e.length>0||null===this._forecast)&&(this._forecast=e)},{type:"weather/subscribe_forecast",forecast_type:n,entity_id:s});if(a!==this._forecastRequestToken)return void("function"==typeof t&&t());if("function"==typeof t)return void(this._forecastUnsub=t)}catch{}await this._fetchForecastOnce(s,n,a),a===this._forecastRequestToken&&this.isConnected&&!document.hidden&&(this._clearPollTimer(),this._forecastInterval=window.setInterval(()=>{var t;!document.hidden&&(null===(t=this.config)||void 0===t?void 0:t.entity)&&this._fetchForecastOnce(this.config.entity,this._activeMode,this._forecastRequestToken)},9e5))}async _fetchForecastOnce(t,e,i){var s;if(!this.hass)return;const n=this.hass.states[t],o="daily"===e?this._normalizeForecast(null===(s=null==n?void 0:n.attributes)||void 0===s?void 0:s.forecast):[];if("function"==typeof this.hass.callWS)try{const s=await this.hass.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:e},target:{entity_id:t},return_response:!0});if(i!==this._forecastRequestToken)return;const n=this._normalizeForecast(this._extractForecastResponse(s,t));if(n.length>0)return void(this._forecast=n)}catch{}if("function"==typeof this.hass.callApi)try{const s=await this.hass.callApi("POST","services/weather/get_forecasts?return_response",{entity_id:t,type:e});if(i!==this._forecastRequestToken)return;const n=this._normalizeForecast(this._extractForecastResponse(s,t));return void(this._forecast=n.length>0?n:o)}catch(t){console.error("MiniWeatherCard: Forecast fetch failed",t)}i===this._forecastRequestToken&&(this._forecast=o)}_toOptionalNumber(t){if("number"==typeof t&&Number.isFinite(t))return t;if("string"==typeof t&&""!==t.trim()){const e=Number(t);if(Number.isFinite(e))return e}}_normalizeForecast(t){if(!Array.isArray(t))return[];const e=[];for(const i of t){if(!i||"object"!=typeof i)continue;const t=i,s="string"==typeof t.datetime?t.datetime:null;if(!s)continue;const n={datetime:s,condition:"string"==typeof t.condition?t.condition:""},o=this._toOptionalNumber(t.temperature),a=this._toOptionalNumber(t.temp_max),r=this._toOptionalNumber(t.templow),l=this._toOptionalNumber(t.temp_min),c=this._toOptionalNumber(t.precipitation),h=this._toOptionalNumber(t.precipitation_probability),d=this._toOptionalNumber(t.wind_speed),u=this._toOptionalNumber(t.humidity);void 0!==o&&(n.temperature=o),void 0!==a&&(n.temp_max=a),void 0!==r&&(n.templow=r),void 0!==l&&(n.temp_min=l),void 0!==c&&(n.precipitation=c),void 0!==h&&(n.precipitation_probability=h),void 0!==d&&(n.wind_speed=d),void 0!==u&&(n.humidity=u),e.push(n)}return e}_extractForecastResponse(t,e){var i,s,n,o,a,r,l,c;if(null===(s=null===(i=null==t?void 0:t.response)||void 0===i?void 0:i[e])||void 0===s?void 0:s.forecast)return t.response[e].forecast;if(null===(o=null===(n=null==t?void 0:t.service_response)||void 0===n?void 0:n[e])||void 0===o?void 0:o.forecast)return t.service_response[e].forecast;if(null===(a=null==t?void 0:t[e])||void 0===a?void 0:a.forecast)return t[e].forecast;if(Array.isArray(t))for(const i of t){if(null===(l=null===(r=null==i?void 0:i.service_response)||void 0===r?void 0:r[e])||void 0===l?void 0:l.forecast)return i.service_response[e].forecast;if(null===(c=null==i?void 0:i[e])||void 0===c?void 0:c.forecast)return i[e].forecast}return[]}_layoutMode(t,e){return e>0&&(e<120||t<185)?"tiny":e>0&&e<200?"small":"large"}_getNumericSensorOrFallback(t,e,i){var s,n;if(t&&(null===(n=null===(s=this.hass)||void 0===s?void 0:s.states)||void 0===n?void 0:n[t])){const e=this._toOptionalNumber(this.hass.states[t].state);if(void 0!==e)return this._lastValidValues.set(i,e),e}const o=this._toOptionalNumber(e);return void 0!==o?(this._lastValidValues.set(i,o),o):this._lastValidValues.get(i)}_getCurrentTemperature(){var t,e,i,s,n;const o=(null===(t=this.config)||void 0===t?void 0:t.entity)?null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[this.config.entity]:void 0;return this._getNumericSensorOrFallback(null===(s=this.config)||void 0===s?void 0:s.temp_sensor,null===(n=null==o?void 0:o.attributes)||void 0===n?void 0:n.temperature,"temp")}_isFahrenheit(){var t,e,i,s,n,o,a,r,l,c,h,d;const u=(null===(t=this.config)||void 0===t?void 0:t.entity)?null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[this.config.entity]:void 0,p=null===(s=null==u?void 0:u.attributes)||void 0===s?void 0:s.temperature_unit,g=(null===(n=this.config)||void 0===n?void 0:n.temp_sensor)?null===(l=null===(r=null===(a=null===(o=this.hass)||void 0===o?void 0:o.states)||void 0===a?void 0:a[this.config.temp_sensor])||void 0===r?void 0:r.attributes)||void 0===l?void 0:l.unit_of_measurement:void 0,f=null===(d=null===(h=null===(c=this.hass)||void 0===c?void 0:c.config)||void 0===h?void 0:h.unit_system)||void 0===d?void 0:d.temperature;return String(g||p||f||"°C").toUpperCase().includes("F")}_toCelsius(t){if(void 0!==t)return this._isFahrenheit()?5*(t-32)/9:t}_resolveTimeOfDay(){var t,e,i;const s=(null===(t=this.config)||void 0===t?void 0:t.sun_entity)||"sun.sun",n=null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[s];return(null==n?void 0:n.attributes)&&"number"==typeof n.attributes.elevation?(o=n.attributes.elevation,a=Boolean(n.attributes.rising),o<-10?"night":o<2?a?"dawn":"dusk":o<18?a?"morning":"afternoon":"day"):"day";var o,a}_getIcon(t){return ft[t]||"mdi:weather-cloudy"}_localizeCondition(t){var e,i;if(!t)return"";if("function"==typeof(null===(e=this.hass)||void 0===e?void 0:e.localize)){const e=this.hass.localize(`component.weather.entity_component._.state.${t}`);if(e)return e}return(((null===(i=this.hass)||void 0===i?void 0:i.language)||navigator.language||"de").toLowerCase().startsWith("de")?mt:bt)[t]||t}_getForecastBounds(t){var e,i;let s=1/0,n=-1/0;for(const o of t){const t=null!==(e=o.temperature)&&void 0!==e?e:o.temp_max,a=null!==(i=o.templow)&&void 0!==i?i:o.temp_min;void 0!==a&&a<s&&(s=a),void 0!==t&&t>n&&(n=t),void 0===a&&void 0!==t&&t<s&&(s=t)}return Number.isFinite(s)||(s=0),Number.isFinite(n)||(n=s+1),n<=s&&(n=s+1),{min:s,max:n}}_getBarScaleStyles(t,e,i,s){const n=Math.max(s-i,.5),o=this._isFahrenheit()?5:-15,a=(this._isFahrenheit()?95:35)-o,r=Math.min(t,e),l=Math.max(t,e),c=Math.min(Math.max((r-i)/n*100,0),100),h=Math.min(Math.max((l-i)/n*100,c),100),d=Math.min(Math.max((r-o)/a*100,0),100),u=Math.min(Math.max((l-o)/a*100,d),100),p=Math.max(u-d,4),g=100/p*100,f=d/p*100;return{windowStyle:`left:${c.toFixed(2)}%;right:${(100-h).toFixed(2)}%`,scaleStyle:`width:${g.toFixed(1)}%;left:-${f.toFixed(1)}%`}}_isSameLocalDay(t,e){return t.getFullYear()===e.getFullYear()&&t.getMonth()===e.getMonth()&&t.getDate()===e.getDate()}_formatDayLabel(t,e){var i,s;if(Number.isNaN(t.getTime()))return"";const n=((null===(i=this.hass)||void 0===i?void 0:i.language)||navigator.language||"de").toLowerCase();return this._isSameLocalDay(t,e)?n.startsWith("de")?"Heute":"Today":t.toLocaleDateString((null===(s=this.hass)||void 0===s?void 0:s.language)||navigator.language||"de-DE",{weekday:"short"}).replace(/\.$/,"")}_openMoreInfo(t,e){var i;null==e||e.stopPropagation();const s=t||(null===(i=this.config)||void 0===i?void 0:i.entity);s&&this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:s}}))}_handleKeyDown(t,e){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._openMoreInfo(e,t))}_toggleMode(t){t.stopPropagation(),this._activeMode="daily"===this._activeMode?"hourly":"daily"}_computeMaxForecastRows(t){if(!1===this.config.show_forecast||"tiny"===t)return 0;if("number"==typeof this.config.forecast_rows&&this.config.forecast_rows>=0)return Math.floor(this.config.forecast_rows);if(this._cardHeight<=0)return 5;const e="small"===t?88:122,i=this._cardHeight-e;if(i<34)return 0;const s="small"===t?24:26;return Math.max(0,Math.min(8,Math.floor((i-12)/s)))}_renderRow(t,e,i,s,n,o,a){var r,l,c;const h=new Date(t.datetime),d="hourly"===this._activeMode,u=(null===(r=this.hass)||void 0===r?void 0:r.language)||navigator.language||"de-DE",p=Number.isNaN(h.getTime())?"":d?h.toLocaleTimeString(u,{hour:"2-digit",minute:"2-digit"}):this._formatDayLabel(h,a),g=!d&&0===e&&!Number.isNaN(h.getTime())&&this._isSameLocalDay(h,a),f=null!==(l=t.temperature)&&void 0!==l?l:t.temp_max,m=null!==(c=t.templow)&&void 0!==c?c:t.temp_min,b=t.precipitation_probability,_=o&&void 0!==b&&b>=10;if(d){if(void 0===f)return V``;const e=Math.min(Math.max((f-i)/Math.max(s-i,.5)*100,6),100),n=this._getBarScaleStyles(i,f,i,s);return V`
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
            <span class="val-high">${Math.round(f)}°</span>
          </div>
        </div>
      `}if(void 0===f&&void 0===m)return V``;const v=null!=m?m:f,y=null!=f?f:m,x=this._getBarScaleStyles(v,y,i,s),w=Math.max(s-i,.5),k=g&&void 0!==n?Math.min(Math.max((n-i)/w*100,2),98):void 0;return V`
      <div class="forecast-row daily-row ${g?"is-today":""} ${o?"with-rain":""}">
        <span class="day-name">${p}</span>
        <span class="icon-small"><ha-icon icon="${this._getIcon(t.condition)}"></ha-icon></span>
        ${o?V`
          <span class="rain-prob">${_?`${Math.round(b)}%`:""}</span>
        `:""}
        <div class="bars">
          <span class="val-low">${void 0!==m?`${Math.round(m)}°`:"--"}</span>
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
    `}render(){var t,e,i,s,n,o,a,r;if(!this.config||!this.hass)return V``;const l=this.config.entity?this.hass.states[this.config.entity]:void 0,c=(null==l?void 0:l.state)&&"unknown"!==l.state&&"unavailable"!==l.state?l.state:"",h=function(t){switch(t){case"lightning":case"lightning-rainy":case"exceptional":return"storm";case"rainy":case"pouring":return"rain";case"snowy":case"snowy-rainy":case"hail":return"snow";case"fog":return"fog";case"cloudy":case"windy":case"windy-variant":return"cloudy";default:return"clear"}}(c),d=this._resolveTimeOfDay(),u=this._getCurrentTemperature(),p=function(t,e,i){const s={night:{base:"#182334",sky:"#2d4b7d",skyOp:.72},dawn:{base:"#2b3047",sky:"#c46b3b",skyOp:.78},morning:{base:"#1e4a6e",sky:"#308bc2",skyOp:.74},day:{base:"#1d527c",sky:"#3692cc",skyOp:.76},afternoon:{base:"#244b6d",sky:"#bf7939",skyOp:.7},dusk:{base:"#2c2946",sky:"#a84d5e",skyOp:.76}};let n=s[t].base,o=s[t].sky,a=s[t].skyOp,r="transparent",l=0;return"cloudy"===e?(n="night"===t?"#1c2630":"#31414e",o="night"===t?"#2e4154":"#4e677a",a=.62):"fog"===e?(n="night"===t?"#202930":"#37444c",o="#5c6f7a",a=.58):"rain"===e?(n="night"===t?"#17232f":"#223747",o="#2a5a78",a=.68,r="#237299",l=.62):"storm"===e?(n="#23243b",o="#5a409c",a=.74,r="#3b4a8c",l=.65):"snow"===e&&(n="night"===t?"#1a2938":"#263f54",o="#488db0",a=.68,r="#5aa8c9",l=.52),void 0!==i&&Number.isFinite(i)&&(i<=0&&0===l?(r="#3e8fb5",l=.45):i>=28&&"clear"===e&&(r="#b5562b",l=.52)),{base:n,skyGlow:o,skyOpacity:a,accentGlow:r,accentOpacity:l}}(d,h,this._toCelsius(u)),g=this._layoutMode(this._cardWidth,this._cardHeight),f="tiny"===g,m="small"===g,b=!1!==this.config.show_details&&!f&&(0===this._cardWidth||this._cardWidth>=230),_=this._getNumericSensorOrFallback(this.config.humidity_sensor,null===(t=null==l?void 0:l.attributes)||void 0===t?void 0:t.humidity,"humidity"),v=this._getNumericSensorOrFallback(this.config.wind_sensor,null===(e=null==l?void 0:l.attributes)||void 0===e?void 0:e.wind_speed,"wind"),y=this.config.wind_sensor&&(null===(s=null===(i=this.hass.states[this.config.wind_sensor])||void 0===i?void 0:i.attributes)||void 0===s?void 0:s.unit_of_measurement)||(null===(n=null==l?void 0:l.attributes)||void 0===n?void 0:n.wind_speed_unit)||"km/h",x=this._forecast||[],w=this._computeMaxForecastRows(g),k=w>0?x.slice(0,w):[],$=!1!==this.config.show_forecast&&w>0,S=this._getForecastBounds(k.length?k:x);let M,C;if(x.length>0)if("daily"===this._activeMode){const t=x[0];M=null!==(o=t.temperature)&&void 0!==o?o:t.temp_max,C=null!==(a=t.templow)&&void 0!==a?a:t.temp_min}else{const t=x.slice(0,8),e=this._getForecastBounds(t);M=e.max,C=e.min}const E=void 0!==this.config.title?this.config.title:(null===(r=null==l?void 0:l.attributes)||void 0===r?void 0:r.friendly_name)||"Wetter",T=this._localizeCondition(c),A=_t[h],P=void 0!==u?`${Math.round(u)}`:"--",I=(0===this._cardWidth||this._cardWidth>=240)&&k.some(t=>{var e;return(null!==(e=t.precipitation_probability)&&void 0!==e?e:0)>=10}),D=new Date,z=(this.hass.language||navigator.language||"de").toLowerCase().startsWith("de");return V`
      <ha-card
        class="weather-card ${g}"
        role="button"
        tabindex="0"
        aria-label="${E||"Wetter"}"
        @click=${t=>this._openMoreInfo(this.config.entity,t)}
        @keydown=${t=>this._handleKeyDown(t,this.config.entity)}
      >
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

        <div class="container">
          ${f||!E&&!b?"":V`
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
                    title="${"daily"===this._activeMode?z?"Auf stündlich wechseln":"Switch to hourly":z?"Auf täglich wechseln":"Switch to daily"}"
                    @click=${t=>this._toggleMode(t)}
                  >
                    ${"daily"===this._activeMode?z?"Tage":"Daily":"24h"}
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

              ${f?"":V`
                <div class="hero-status">
                  ${T?V`
                    <div class="condition-line">
                      <span class="dot" style="background: ${A};"></span>
                      <span class="condition-text">${T}</span>
                    </div>
                  `:""}
                  ${void 0!==M||void 0!==C?V`
                    <div class="hl-line">
                      ${void 0!==C?V`<span>↓ ${Math.round(C)}°</span>`:""}
                      ${void 0!==M?V`<span>↑ ${Math.round(M)}°</span>`:""}
                    </div>
                  `:""}
                </div>
              `}
            </div>

            <div class="hero-right">
              <ha-icon icon="${this._getIcon(c)}" class="main-icon"></ha-icon>
              ${!f||void 0===M&&void 0===C?"":V`
                <div class="hl-compact">
                  ${void 0!==C?`${Math.round(C)}°/`:""}${void 0!==M?`${Math.round(M)}°`:""}
                </div>
              `}
            </div>
          </div>

          ${$?V`
            <div class="forecast-panel ${m?"compact":""}">
              ${null===this._forecast?V`
                <div class="loading">${z?"Lade Vorhersage…":"Loading forecast…"}</div>
              `:0===k.length?V`
                <div class="loading">${z?"Keine Vorhersage":"No forecast"}</div>
              `:k.map((t,e)=>this._renderRow(t,e,S.min,S.max,u,I,D))}
            </div>
          `:""}
        </div>
      </ha-card>
    `}static get styles(){return o`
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
    `}}customElements.get("slick-minimal-weather-card")||customElements.define("slick-minimal-weather-card",vt);class yt extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){if(!this._config)return;const e={...this._config,...t.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return V``;return V`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${[{name:"entity",label:"Wetter-Entität",selector:{entity:{domain:"weather"}}},{name:"title",label:"Titel",selector:{text:{}}},{name:"mode",label:"Vorhersage-Modus",selector:{select:{mode:"dropdown",options:[{value:"daily",label:"Täglich"},{value:"hourly",label:"Stündlich"}]}}},{name:"show_forecast",label:"Vorhersage anzeigen",selector:{boolean:{}}},{name:"show_details",label:"Details (Luftfeuchte / Wind) anzeigen",selector:{boolean:{}}},{name:"temp_sensor",label:"Temperatur-Override (Sensor, optional)",selector:{entity:{domain:"sensor"}}},{name:"humidity_sensor",label:"Luftfeuchte-Override (Sensor, optional)",selector:{entity:{domain:"sensor"}}},{name:"wind_sensor",label:"Wind-Override (Sensor, optional)",selector:{entity:{domain:"sensor"}}},{name:"sun_entity",label:"Sonnen-Entität (für Tageszeit-Farben)",selector:{entity:{domain:"sun"}}}]}
        .computeLabel=${t=>t.label||t.name}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}customElements.get("slick-minimal-weather-card-editor")||customElements.define("slick-minimal-weather-card-editor",yt),window.customCards=window.customCards||[],window.customCards.push({type:"slick-minimal-weather-card",name:"Slick Minimal Weather",preview:!0,description:"Minimalist weather card with ambient sun/weather surfaces and daily/hourly forecast."});console.info("%c SQUIRCLE-CLOCK-CARD %c 0.3.0 ","color: white; background: #795548; font-weight: 700;","color: #795548; background: white; font-weight: 700;");const xt={day:{surface:"#213544",primaryGlow:"#2c6c82",secondaryGlow:"#2b5968"},dawn:{surface:"#2d2d42",primaryGlow:"#995838",secondaryGlow:"#3b4f78"},dusk:{surface:"#2b2940",primaryGlow:"#8f4b52",secondaryGlow:"#36446e"},night:{surface:"#17212e",primaryGlow:"#283d63",secondaryGlow:"#1f364d"},neutral:{surface:"#1f2e3b",primaryGlow:"#2c5670",secondaryGlow:"#264459"}},wt=[{name:"display_mode",label:"Anzeigemodus",selector:{select:{mode:"dropdown",options:[{value:"digital",label:"Digital (Hybrid)"},{value:"analog",label:"Analog (Klassisch)"}]}}},{name:"font_style",label:"Schriftart",selector:{select:{mode:"dropdown",options:[{value:"standard",label:"Standard (Apple)"},{value:"thin",label:"Modern & Dünn (iOS)"},{value:"retro",label:"Retro Bahnhof (DIN-Style)"}]}}},{name:"surface_style",label:"Oberfläche",selector:{select:{mode:"dropdown",options:[{value:"slick",label:"Slick Ambient (wie Klima & Energie)"},{value:"theme",label:"Home Assistant Theme"}]}}},{name:"time_format",label:"Zeitformat (Digital)",selector:{select:{mode:"dropdown",options:[{value:"24h",label:"24 Stunden"},{value:"12h",label:"12 Stunden (AM/PM)"}]}}},{name:"show_seconds",label:"Sekunden anzeigen",selector:{boolean:{}}},{name:"show_date",label:"Datum anzeigen",selector:{boolean:{}}},{name:"show_ticks",label:"Skala / Ticks am Rand anzeigen",selector:{boolean:{}}},{name:"smooth_seconds",label:"Fließender Sekundenzeiger (nur Analog, etwas mehr CPU)",selector:{boolean:{}}},{name:"timezone",label:"Zeitzone (optional, z. B. Europe/Vienna)",selector:{text:{}}},{name:"timezone_entity",label:"Zeitzonen-Entität (optional)",selector:{entity:{}}},{name:"sun_entity",label:"Sonnen-Entität für Tag/Nacht-Ton (optional)",selector:{entity:{domain:"sun"}}}];class kt extends lt{constructor(){super(...arguments),this._width=0,this._height=0,this._borderRadius=16,this._entityIds=new Set,this._lastAmbientPhase="neutral",this._hourHand=null,this._minuteHand=null,this._secondHandGroup=null,this._timeDisplay=null,this._ampmDisplay=null,this._dateDisplay=null,this._ticks=[],this._timeFormatterKey="",this._dateFormatterKey="",this._lastMinKey="",this._lastDayKey="",this._lastSecond=-1,this._lastHourAngle=-999,this._lastMinAngle=-999,this._lastSecAngle=-999,this._onVisibilityChange=()=>{document.hidden?this._stopClock():(this._tickNow(!0),this._scheduleNextTick(!1))}}static get properties(){return{hass:{attribute:!1},config:{state:!0},_width:{state:!0},_height:{state:!0}}}static getConfigElement(){return document.createElement("slick-squircle-clock-editor")}static getStubConfig(){return{type:"custom:slick-squircle-clock-card",display_mode:"digital",font_style:"standard",surface_style:"slick",show_seconds:!0,show_date:!0,show_ticks:!0}}getCardSize(){return 2}getLayoutOptions(){return{grid_rows:2,grid_columns:2,grid_min_rows:1,grid_min_columns:1}}setConfig(t){if(!t)throw new Error("Invalid configuration");const e={display_mode:"digital",font_style:"standard",surface_style:"slick",time_format:"24h",show_seconds:!0,show_date:!0,show_ticks:!0,smooth_seconds:!1,sun_entity:"sun.sun",...t};if(e.display_mode&&!["analog","digital"].includes(e.display_mode))throw new Error(`Invalid display_mode: ${e.display_mode}`);if(e.font_style&&!["standard","thin","retro"].includes(e.font_style))throw new Error(`Invalid font_style: ${e.font_style}`);if(e.surface_style&&!["slick","theme"].includes(e.surface_style))throw new Error(`Invalid surface_style: ${e.surface_style}`);if(e.time_format&&!["24h","12h"].includes(e.time_format))throw new Error(`Invalid time_format: ${e.time_format}`);this.config=e,this._entityIds=pt(this.config),"theme"!==this.config.surface_style&&this.config.sun_entity&&this._entityIds.add(this.config.sun_entity),this._resetTickCache(),this._scheduleNextTick(!0)}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibilityChange),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const t=Math.round(e.contentRect.width),i=Math.round(e.contentRect.height);t<=0||i<=0||(Math.abs(t-this._width)>=2||Math.abs(i-this._height)>=2)&&(this._width=t,this._height=i,this._measureBorderRadius(t,i))}}),this._resizeObserver.observe(this),document.hidden||this._scheduleNextTick(!0)}disconnectedCallback(){var t;this._stopClock(),document.removeEventListener("visibilitychange",this._onVisibilityChange),null===(t=this._resizeObserver)||void 0===t||t.disconnect(),this._resizeObserver=void 0,super.disconnectedCallback()}shouldUpdate(t){if(!gt(t,this.hass,this._entityIds))return!1;if(1===t.size&&t.has("hass")){const e=t.get("hass");if(e&&this.hass&&e.localize===this.hass.localize&&e.themes===this.hass.themes){const t=this._resolveTimezone(),e=this._computeAmbientPhase(),i=t!==this._lastTimezoneValue,s=e!==this._lastAmbientPhase;if(!i&&!s)return!1}}return!0}updated(t){if(super.updated(t),0===this._width||0===this._height){const t=this.getBoundingClientRect();t.width>0&&t.height>0&&(this._width=Math.round(t.width),this._height=Math.round(t.height),this._measureBorderRadius(this._width,this._height))}this._lastTimezoneValue=this._resolveTimezone(),this._lastAmbientPhase=this._computeAmbientPhase(),this._cacheDomRefs(),this._resetTickCache(),this._tickNow(!0),t.has("config")&&!document.hidden&&this._scheduleNextTick(!1)}_measureBorderRadius(t,e){const i=Math.min(t,e),s=this.renderRoot.querySelector("ha-card"),n=window.getComputedStyle(s||this).borderTopLeftRadius||"";let o=parseFloat(n);n.includes("%")&&Number.isFinite(o)&&(o=i*o/100),this._borderRadius=Number.isFinite(o)&&o>0?Math.min(o,i/2):Math.min(20,.14*i)}_cacheDomRefs(){var t,e;const i=this.renderRoot;if(this._hourHand=i.querySelector("#hour-hand"),this._minuteHand=i.querySelector("#minute-hand"),this._secondHandGroup=i.querySelector("#second-hand-group"),this._timeDisplay=i.querySelector("#time-display"),this._ampmDisplay=i.querySelector("#ampm-display"),this._dateDisplay=i.querySelector("#date-display"),this._ticks=[],"digital"===(null===(t=this.config)||void 0===t?void 0:t.display_mode)&&!1!==(null===(e=this.config)||void 0===e?void 0:e.show_ticks))for(let t=0;t<60;t++)this._ticks.push(i.querySelector(`#tick-${t}`))}_resetTickCache(){this._lastMinKey="",this._lastDayKey="",this._lastSecond=-1,this._lastHourAngle=-999,this._lastMinAngle=-999,this._lastSecAngle=-999}_resolveTimezone(){var t,e,i,s;let n=(null===(e=null===(t=this.config)||void 0===t?void 0:t.timezone)||void 0===e?void 0:e.trim())||void 0;if((null===(i=this.config)||void 0===i?void 0:i.timezone_entity)&&this.hass){const t=this.hass.states[this.config.timezone_entity],e=null===(s=null==t?void 0:t.state)||void 0===s?void 0:s.trim();e&&"unknown"!==e&&"unavailable"!==e&&(n=e)}return n}_formatTimezoneBadge(t){if(!t)return"";const e=t.split("/");return(e[e.length-1]||t).replace(/_/g," ")}_resolveLocale(){var t,e;return(null===(t=this.hass)||void 0===t?void 0:t.language)||(null===(e=this.hass)||void 0===e?void 0:e.selectedLanguage)||navigator.language||"de-DE"}_computeAmbientPhase(){var t,e,i,s;if("theme"===(null===(t=this.config)||void 0===t?void 0:t.surface_style))return"neutral";const n=null===(e=this.config)||void 0===e?void 0:e.sun_entity;if(!n||!(null===(s=null===(i=this.hass)||void 0===i?void 0:i.states)||void 0===s?void 0:s[n]))return"neutral";const o=this.hass.states[n].attributes,a="number"==typeof(null==o?void 0:o.elevation)?o.elevation:void 0;return void 0===a?"neutral":function(t,e){return t<-8?"night":t<6?e?"dawn":"dusk":"day"}(a,Boolean(null==o?void 0:o.rising))}_getTimeParts(t,e){const i=e||"__local__";if(this._timeFormatterKey!==i||!this._timeFormatter){this._timeFormatterKey=i;try{this._timeFormatter=new Intl.DateTimeFormat("en-US",{...e?{timeZone:e}:{},year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{this._timeFormatter=new Intl.DateTimeFormat("en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}}const s=this._timeFormatter.formatToParts(t);let n="",o="",a="",r=t.getHours(),l=t.getMinutes(),c=t.getSeconds();for(const t of s)switch(t.type){case"year":n=t.value;break;case"month":o=t.value;break;case"day":a=t.value;break;case"hour":r=Number(t.value)%24;break;case"minute":l=Number(t.value);break;case"second":c=Number(t.value)}return{hours24:r,minutes:l,seconds:c,ms:t.getMilliseconds(),dayKey:`${n}-${o}-${a}`}}_formatDateText(t,e,i){const s=this._resolveLocale(),n=`${s}|${e||"__local__"}|${i?"c":"f"}`;if(this._dateFormatterKey!==n||!this._dateFormatter){this._dateFormatterKey=n;const t=i?{weekday:"short",day:"numeric"}:{weekday:"short",day:"numeric",month:"short"};try{this._dateFormatter=new Intl.DateTimeFormat(s,{...t,...e?{timeZone:e}:{}})}catch{this._dateFormatter=new Intl.DateTimeFormat(s,t)}}return this._dateFormatter.format(t)}_stopClock(){void 0!==this._tickTimeout&&(window.clearTimeout(this._tickTimeout),this._tickTimeout=void 0)}_scheduleNextTick(t){var e,i,s;if(this._stopClock(),!this.isConnected||document.hidden)return;t&&this._tickNow(!1);const n=Date.now(),o=!1!==(null===(e=this.config)||void 0===e?void 0:e.show_seconds);let a;a="analog"===(null===(i=this.config)||void 0===i?void 0:i.display_mode)&&o&&Boolean(null===(s=this.config)||void 0===s?void 0:s.smooth_seconds)?100-n%100:o?1e3-n%1e3+15:6e4-n%6e4+40,this._tickTimeout=window.setTimeout(()=>{this._tickNow(!1),this._scheduleNextTick(!1)},Math.max(25,a))}_tickNow(t){if(!this.config)return;const e=new Date,i=this._resolveTimezone(),s=this._getTimeParts(e,i);"analog"===this.config.display_mode?this._updateAnalog(s,e,i,t):this._updateDigital(s,e,i,t)}_updateAnalog(t,e,i,s){const n=(this._width||220)/2,o=(this._height||220)/2,a=!1!==this.config.show_seconds,r=a&&Boolean(this.config.smooth_seconds)?t.seconds+t.ms/1e3:t.seconds,l=t.minutes+r/60,c=t.hours24%12+l/60,h=Math.round(6*r*10)/10,d=Math.round(6*l*10)/10,u=Math.round(30*c*10)/10;this._secondHandGroup&&a&&(s||h!==this._lastSecAngle)&&(this._secondHandGroup.setAttribute("transform",`rotate(${h} ${n} ${o})`),this._lastSecAngle=h),this._minuteHand&&(s||d!==this._lastMinAngle)&&(this._minuteHand.setAttribute("transform",`rotate(${d} ${n} ${o})`),this._lastMinAngle=d),this._hourHand&&(s||u!==this._lastHourAngle)&&(this._hourHand.setAttribute("transform",`rotate(${u} ${n} ${o})`),this._lastHourAngle=u),this._dateDisplay&&(s||this._lastDayKey!==t.dayKey)&&(this._dateDisplay.textContent=this._formatDateText(e,i,!0),this._lastDayKey=t.dayKey)}_updateDigital(t,e,i,s){var n,o,a,r,l,c;const h=`${t.hours24}:${t.minutes}`;if(this._timeDisplay&&(s||this._lastMinKey!==h)){const e="12h"===this.config.time_format,i=e?t.hours24%12||12:t.hours24,s=e?String(i):String(i).padStart(2,"0"),n=String(t.minutes).padStart(2,"0");this._timeDisplay.textContent=`${s}:${n}`,this._ampmDisplay&&e&&(this._ampmDisplay.textContent=t.hours24>=12?"PM":"AM"),this._lastMinKey=h}if(this._dateDisplay&&(s||this._lastDayKey!==t.dayKey)){const s=Math.min(this._width||220,this._height||220);this._dateDisplay.textContent=this._formatDateText(e,i,s<165),this._lastDayKey=t.dayKey}if(!1!==this.config.show_seconds&&60===this._ticks.length&&(s||this._lastSecond!==t.seconds)){const e=this._lastSecond;e>=0&&(null===(n=this._ticks[e])||void 0===n||n.classList.remove("active-tick"),null===(o=this._ticks[(e+59)%60])||void 0===o||o.classList.remove("trail-1"),null===(a=this._ticks[(e+58)%60])||void 0===a||a.classList.remove("trail-2"));const i=t.seconds%60;null===(r=this._ticks[i])||void 0===r||r.classList.add("active-tick"),null===(l=this._ticks[(i+59)%60])||void 0===l||l.classList.add("trail-1"),null===(c=this._ticks[(i+58)%60])||void 0===c||c.classList.add("trail-2"),this._lastSecond=i}}_getPointOnRoundedRect(t,e,i,s,n){const o=(t-90)*(Math.PI/180),a=Math.cos(o),r=Math.sin(o),l=Math.abs(a),c=Math.abs(r),h=Math.max(.5,(e-2*n)/2),d=Math.max(.5,(i-2*n)/2),u=Math.min(Math.max(0,s-n),h,d),p=l>1e-9?h/l:1/0,g=c>1e-9?d/c:1/0,f=Math.min(p,g);let m=a*f,b=r*f;const _=Math.max(0,h-u),v=Math.max(0,d-u);if(Math.abs(m)>_&&Math.abs(b)>v){const t=Math.abs(m)-_,e=Math.abs(b)-v,i=Math.hypot(t,e);i>1e-9&&(m=(_+t/i*u)*Math.sign(m),b=(v+e/i*u)*Math.sign(b))}return{x:e/2+m,y:i/2+b}}_renderTicks(t,e,i,s,n){if(!1===this.config.show_ticks)return q``;const o="retro"===this.config.font_style,a="thin"===this.config.font_style,r=Math.max(5,Math.round(.032*s)),l=n?Math.max(9,Math.round(.068*s)):Math.max(7,Math.round(.048*s)),c=n?Math.max(5,Math.round(.036*s)):Math.max(4,Math.round(.028*s)),h=[];for(let s=0;s<60;s++){const d=s%5==0,u=6*s,p=this._getPointOnRoundedRect(u,t,e,i,r),g=this._getPointOnRoundedRect(u,t,e,i,r+(d?l:c));let f=d?n?2.6:2.1:1.3;o&&(f=d?4:1.8),a&&(f=d?1.8:1.1);const m=d?"tick hour-tick":"tick minute-tick";h.push(q`
        <line
          id="${n?`atick-${s}`:`tick-${s}`}"
          class="${m}"
          x1="${g.x.toFixed(2)}"
          y1="${g.y.toFixed(2)}"
          x2="${p.x.toFixed(2)}"
          y2="${p.y.toFixed(2)}"
          stroke-width="${f}"
        />
      `)}return h}_renderAnalogDial(t,e,i,s){const n=t/2,o=e/2,a="retro"===this.config.font_style,r="thin"===this.config.font_style,l=s>=115,c=!1!==this.config.show_seconds,h=!1!==this.config.show_date&&s>=150,d=Math.max(24,.195*s),u=this._getPointOnRoundedRect(0,t,e,i,d),p=this._getPointOnRoundedRect(90,t,e,i,d),g=this._getPointOnRoundedRect(180,t,e,i,d),f=this._getPointOnRoundedRect(270,t,e,i,d),m=Math.max(11,Math.min(22,.092*s)),b=.255*s,_=.365*s,v=.405*s,y=.085*s,x=Math.max(3,Math.min(6.5,s*(a?.032:r?.018:.026))),w=Math.max(2.2,Math.min(4.8,s*(a?.023:r?.014:.019))),k=Math.max(3,Math.min(5,.02*s));return V`
      <svg class="clock-svg" viewBox="0 0 ${t} ${e}" aria-hidden="true">
        ${this._renderTicks(t,e,i,s,!0)}

        ${l?q`
          <text class="analog-num" style="font-size: ${m}px" x="${u.x.toFixed(1)}" y="${u.y.toFixed(1)}">12</text>
          <text class="analog-num" style="font-size: ${m}px" x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}">3</text>
          ${h?"":q`
            <text class="analog-num" style="font-size: ${m}px" x="${g.x.toFixed(1)}" y="${g.y.toFixed(1)}">6</text>
          `}
          <text class="analog-num" style="font-size: ${m}px" x="${f.x.toFixed(1)}" y="${f.y.toFixed(1)}">9</text>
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

      ${h?V`
        <div class="analog-date-pill" id="date-display" style="font-size: ${Math.max(9.5,Math.min(13,.056*s))}px"></div>
      `:""}
    `}_renderDigitalDial(t,e,i,s){const n=!1!==this.config.show_date&&s>=84,o="12h"===this.config.time_format,a=this._resolveTimezone(),r=this._formatTimezoneBadge(a),l=t>1.45*e?Math.min(.44*e,.24*t):s*(o?.235:.26),c=Math.max(10,Math.min(16,.072*s));return V`
      ${!1!==this.config.show_ticks?V`
        <svg class="clock-svg" viewBox="0 0 ${t} ${e}" aria-hidden="true">
          ${this._renderTicks(t,e,i,s,!1)}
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
    `}render(){if(!this.config)return V``;const t=this._width||220,e=this._height||220,i=Math.min(t,e),s=this._borderRadius||Math.min(20,.14*i),n="analog"===this.config.display_mode,o="theme"!==this.config.surface_style,a=this.config.font_style||"standard",r=this._computeAmbientPhase(),l=xt[r];return V`
      <ha-card class="clock-card ${o?"surface-slick":"surface-theme"} font-${a}">
        ${o?V`
          <div class="bg-layer" style="background-color: ${l.surface};">
            <div class="glow glow-primary" style="background-color: ${l.primaryGlow};"></div>
            <div class="glow glow-secondary" style="background-color: ${l.secondaryGlow};"></div>
          </div>
        `:""}

        <div class="content-layer">
          ${n?this._renderAnalogDial(t,e,s,i):this._renderDigitalDial(t,e,s,i)}
        </div>
      </ha-card>
    `}static get styles(){return o`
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
    `}}class $t extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){if(!this._config||!this.hass)return;const e={...this._config,...t.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){return this.hass&&this._config?V`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${wt}
        .computeLabel=${t=>t.label||t.name}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:V``}}
/*!
 * @kurkle/color v0.3.4
 * https://github.com/kurkle/color#readme
 * (c) 2024 Jukka Kurkela
 * Released under the MIT License
 */
function St(t){return t+.5|0}customElements.get("slick-squircle-clock-card")||customElements.define("slick-squircle-clock-card",kt),customElements.get("slick-squircle-clock-editor")||customElements.define("slick-squircle-clock-editor",$t),window.customCards=window.customCards||[],window.customCards.push({type:"slick-squircle-clock-card",name:"Slick Squircle Clock",preview:!0,description:"A customizable clock card with analog and digital modes."});const Mt=(t,e,i)=>Math.max(Math.min(t,i),e);function Ct(t){return Mt(St(2.55*t),0,255)}function Et(t){return Mt(St(255*t),0,255)}function Tt(t){return Mt(St(t/2.55)/100,0,1)}function At(t){return Mt(St(100*t),0,100)}const Pt={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,A:10,B:11,C:12,D:13,E:14,F:15,a:10,b:11,c:12,d:13,e:14,f:15},It=[..."0123456789ABCDEF"],Dt=t=>It[15&t],zt=t=>It[(240&t)>>4]+It[15&t],Ot=t=>(240&t)>>4==(15&t);function Rt(t){var e=(t=>Ot(t.r)&&Ot(t.g)&&Ot(t.b)&&Ot(t.a))(t)?Dt:zt;return t?"#"+e(t.r)+e(t.g)+e(t.b)+((t,e)=>t<255?e(t):"")(t.a,e):void 0}const Ft=/^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;function Lt(t,e,i){const s=e*Math.min(i,1-i),n=(e,n=(e+t/30)%12)=>i-s*Math.max(Math.min(n-3,9-n,1),-1);return[n(0),n(8),n(4)]}function Nt(t,e,i){const s=(s,n=(s+t/60)%6)=>i-i*e*Math.max(Math.min(n,4-n,1),0);return[s(5),s(3),s(1)]}function Ht(t,e,i){const s=Lt(t,1,.5);let n;for(e+i>1&&(n=1/(e+i),e*=n,i*=n),n=0;n<3;n++)s[n]*=1-e-i,s[n]+=e;return s}function Bt(t){const e=t.r/255,i=t.g/255,s=t.b/255,n=Math.max(e,i,s),o=Math.min(e,i,s),a=(n+o)/2;let r,l,c;return n!==o&&(c=n-o,l=a>.5?c/(2-n-o):c/(n+o),r=function(t,e,i,s,n){return t===n?(e-i)/s+(e<i?6:0):e===n?(i-t)/s+2:(t-e)/s+4}(e,i,s,c,n),r=60*r+.5),[0|r,l||0,a]}function Wt(t,e,i,s){return(Array.isArray(e)?t(e[0],e[1],e[2]):t(e,i,s)).map(Et)}function Vt(t,e,i){return Wt(Lt,t,e,i)}function qt(t){return(t%360+360)%360}function jt(t){const e=Ft.exec(t);let i,s=255;if(!e)return;e[5]!==i&&(s=e[6]?Ct(+e[5]):Et(+e[5]));const n=qt(+e[2]),o=+e[3]/100,a=+e[4]/100;return i="hwb"===e[1]?function(t,e,i){return Wt(Ht,t,e,i)}(n,o,a):"hsv"===e[1]?function(t,e,i){return Wt(Nt,t,e,i)}(n,o,a):Vt(n,o,a),{r:i[0],g:i[1],b:i[2],a:s}}const Gt={x:"dark",Z:"light",Y:"re",X:"blu",W:"gr",V:"medium",U:"slate",A:"ee",T:"ol",S:"or",B:"ra",C:"lateg",D:"ights",R:"in",Q:"turquois",E:"hi",P:"ro",O:"al",N:"le",M:"de",L:"yello",F:"en",K:"ch",G:"arks",H:"ea",I:"ightg",J:"wh"},Ut={OiceXe:"f0f8ff",antiquewEte:"faebd7",aqua:"ffff",aquamarRe:"7fffd4",azuY:"f0ffff",beige:"f5f5dc",bisque:"ffe4c4",black:"0",blanKedOmond:"ffebcd",Xe:"ff",XeviTet:"8a2be2",bPwn:"a52a2a",burlywood:"deb887",caMtXe:"5f9ea0",KartYuse:"7fff00",KocTate:"d2691e",cSO:"ff7f50",cSnflowerXe:"6495ed",cSnsilk:"fff8dc",crimson:"dc143c",cyan:"ffff",xXe:"8b",xcyan:"8b8b",xgTMnPd:"b8860b",xWay:"a9a9a9",xgYF:"6400",xgYy:"a9a9a9",xkhaki:"bdb76b",xmagFta:"8b008b",xTivegYF:"556b2f",xSange:"ff8c00",xScEd:"9932cc",xYd:"8b0000",xsOmon:"e9967a",xsHgYF:"8fbc8f",xUXe:"483d8b",xUWay:"2f4f4f",xUgYy:"2f4f4f",xQe:"ced1",xviTet:"9400d3",dAppRk:"ff1493",dApskyXe:"bfff",dimWay:"696969",dimgYy:"696969",dodgerXe:"1e90ff",fiYbrick:"b22222",flSOwEte:"fffaf0",foYstWAn:"228b22",fuKsia:"ff00ff",gaRsbSo:"dcdcdc",ghostwEte:"f8f8ff",gTd:"ffd700",gTMnPd:"daa520",Way:"808080",gYF:"8000",gYFLw:"adff2f",gYy:"808080",honeyMw:"f0fff0",hotpRk:"ff69b4",RdianYd:"cd5c5c",Rdigo:"4b0082",ivSy:"fffff0",khaki:"f0e68c",lavFMr:"e6e6fa",lavFMrXsh:"fff0f5",lawngYF:"7cfc00",NmoncEffon:"fffacd",ZXe:"add8e6",ZcSO:"f08080",Zcyan:"e0ffff",ZgTMnPdLw:"fafad2",ZWay:"d3d3d3",ZgYF:"90ee90",ZgYy:"d3d3d3",ZpRk:"ffb6c1",ZsOmon:"ffa07a",ZsHgYF:"20b2aa",ZskyXe:"87cefa",ZUWay:"778899",ZUgYy:"778899",ZstAlXe:"b0c4de",ZLw:"ffffe0",lime:"ff00",limegYF:"32cd32",lRF:"faf0e6",magFta:"ff00ff",maPon:"800000",VaquamarRe:"66cdaa",VXe:"cd",VScEd:"ba55d3",VpurpN:"9370db",VsHgYF:"3cb371",VUXe:"7b68ee",VsprRggYF:"fa9a",VQe:"48d1cc",VviTetYd:"c71585",midnightXe:"191970",mRtcYam:"f5fffa",mistyPse:"ffe4e1",moccasR:"ffe4b5",navajowEte:"ffdead",navy:"80",Tdlace:"fdf5e6",Tive:"808000",TivedBb:"6b8e23",Sange:"ffa500",SangeYd:"ff4500",ScEd:"da70d6",pOegTMnPd:"eee8aa",pOegYF:"98fb98",pOeQe:"afeeee",pOeviTetYd:"db7093",papayawEp:"ffefd5",pHKpuff:"ffdab9",peru:"cd853f",pRk:"ffc0cb",plum:"dda0dd",powMrXe:"b0e0e6",purpN:"800080",YbeccapurpN:"663399",Yd:"ff0000",Psybrown:"bc8f8f",PyOXe:"4169e1",saddNbPwn:"8b4513",sOmon:"fa8072",sandybPwn:"f4a460",sHgYF:"2e8b57",sHshell:"fff5ee",siFna:"a0522d",silver:"c0c0c0",skyXe:"87ceeb",UXe:"6a5acd",UWay:"708090",UgYy:"708090",snow:"fffafa",sprRggYF:"ff7f",stAlXe:"4682b4",tan:"d2b48c",teO:"8080",tEstN:"d8bfd8",tomato:"ff6347",Qe:"40e0d0",viTet:"ee82ee",JHt:"f5deb3",wEte:"ffffff",wEtesmoke:"f5f5f5",Lw:"ffff00",LwgYF:"9acd32"};let Kt;function Yt(t){Kt||(Kt=function(){const t={},e=Object.keys(Ut),i=Object.keys(Gt);let s,n,o,a,r;for(s=0;s<e.length;s++){for(a=r=e[s],n=0;n<i.length;n++)o=i[n],r=r.replace(o,Gt[o]);o=parseInt(Ut[a],16),t[r]=[o>>16&255,o>>8&255,255&o]}return t}(),Kt.transparent=[0,0,0,0]);const e=Kt[t.toLowerCase()];return e&&{r:e[0],g:e[1],b:e[2],a:4===e.length?e[3]:255}}const Xt=/^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/;const Zt=t=>t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055,Qt=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4);function Jt(t,e,i){if(t){let s=Bt(t);s[e]=Math.max(0,Math.min(s[e]+s[e]*i,0===e?360:1)),s=Vt(s),t.r=s[0],t.g=s[1],t.b=s[2]}}function te(t,e){return t?Object.assign(e||{},t):t}function ee(t){var e={r:0,g:0,b:0,a:255};return Array.isArray(t)?t.length>=3&&(e={r:t[0],g:t[1],b:t[2],a:255},t.length>3&&(e.a=Et(t[3]))):(e=te(t,{r:0,g:0,b:0,a:1})).a=Et(e.a),e}function ie(t){return"r"===t.charAt(0)?function(t){const e=Xt.exec(t);let i,s,n,o=255;if(e){if(e[7]!==i){const t=+e[7];o=e[8]?Ct(t):Mt(255*t,0,255)}return i=+e[1],s=+e[3],n=+e[5],i=255&(e[2]?Ct(i):Mt(i,0,255)),s=255&(e[4]?Ct(s):Mt(s,0,255)),n=255&(e[6]?Ct(n):Mt(n,0,255)),{r:i,g:s,b:n,a:o}}}(t):jt(t)}class se{constructor(t){if(t instanceof se)return t;const e=typeof t;let i;var s,n,o;"object"===e?i=ee(t):"string"===e&&(o=(s=t).length,"#"===s[0]&&(4===o||5===o?n={r:255&17*Pt[s[1]],g:255&17*Pt[s[2]],b:255&17*Pt[s[3]],a:5===o?17*Pt[s[4]]:255}:7!==o&&9!==o||(n={r:Pt[s[1]]<<4|Pt[s[2]],g:Pt[s[3]]<<4|Pt[s[4]],b:Pt[s[5]]<<4|Pt[s[6]],a:9===o?Pt[s[7]]<<4|Pt[s[8]]:255})),i=n||Yt(t)||ie(t)),this._rgb=i,this._valid=!!i}get valid(){return this._valid}get rgb(){var t=te(this._rgb);return t&&(t.a=Tt(t.a)),t}set rgb(t){this._rgb=ee(t)}rgbString(){return this._valid?function(t){return t&&(t.a<255?`rgba(${t.r}, ${t.g}, ${t.b}, ${Tt(t.a)})`:`rgb(${t.r}, ${t.g}, ${t.b})`)}(this._rgb):void 0}hexString(){return this._valid?Rt(this._rgb):void 0}hslString(){return this._valid?function(t){if(!t)return;const e=Bt(t),i=e[0],s=At(e[1]),n=At(e[2]);return t.a<255?`hsla(${i}, ${s}%, ${n}%, ${Tt(t.a)})`:`hsl(${i}, ${s}%, ${n}%)`}(this._rgb):void 0}mix(t,e){if(t){const i=this.rgb,s=t.rgb;let n;const o=e===n?.5:e,a=2*o-1,r=i.a-s.a,l=((a*r===-1?a:(a+r)/(1+a*r))+1)/2;n=1-l,i.r=255&l*i.r+n*s.r+.5,i.g=255&l*i.g+n*s.g+.5,i.b=255&l*i.b+n*s.b+.5,i.a=o*i.a+(1-o)*s.a,this.rgb=i}return this}interpolate(t,e){return t&&(this._rgb=function(t,e,i){const s=Qt(Tt(t.r)),n=Qt(Tt(t.g)),o=Qt(Tt(t.b));return{r:Et(Zt(s+i*(Qt(Tt(e.r))-s))),g:Et(Zt(n+i*(Qt(Tt(e.g))-n))),b:Et(Zt(o+i*(Qt(Tt(e.b))-o))),a:t.a+i*(e.a-t.a)}}(this._rgb,t._rgb,e)),this}clone(){return new se(this.rgb)}alpha(t){return this._rgb.a=Et(t),this}clearer(t){return this._rgb.a*=1-t,this}greyscale(){const t=this._rgb,e=St(.3*t.r+.59*t.g+.11*t.b);return t.r=t.g=t.b=e,this}opaquer(t){return this._rgb.a*=1+t,this}negate(){const t=this._rgb;return t.r=255-t.r,t.g=255-t.g,t.b=255-t.b,this}lighten(t){return Jt(this._rgb,2,t),this}darken(t){return Jt(this._rgb,2,-t),this}saturate(t){return Jt(this._rgb,1,t),this}desaturate(t){return Jt(this._rgb,1,-t),this}rotate(t){return function(t,e){var i=Bt(t);i[0]=qt(i[0]+e),i=Vt(i),t.r=i[0],t.g=i[1],t.b=i[2]}(this._rgb,t),this}}
/*!
 * Chart.js v4.5.1
 * https://www.chartjs.org
 * (c) 2025 Chart.js Contributors
 * Released under the MIT License
 */function ne(){}const oe=(()=>{let t=0;return()=>t++})();function ae(t){return null==t}function re(t){if(Array.isArray&&Array.isArray(t))return!0;const e=Object.prototype.toString.call(t);return"[object"===e.slice(0,7)&&"Array]"===e.slice(-6)}function le(t){return null!==t&&"[object Object]"===Object.prototype.toString.call(t)}function ce(t){return("number"==typeof t||t instanceof Number)&&isFinite(+t)}function he(t,e){return ce(t)?t:e}function de(t,e){return void 0===t?e:t}function ue(t,e,i){if(t&&"function"==typeof t.call)return t.apply(i,e)}function pe(t,e,i,s){let n,o,a;if(re(t))for(o=t.length,n=0;n<o;n++)e.call(i,t[n],n);else if(le(t))for(a=Object.keys(t),o=a.length,n=0;n<o;n++)e.call(i,t[a[n]],a[n])}function ge(t,e){let i,s,n,o;if(!t||!e||t.length!==e.length)return!1;for(i=0,s=t.length;i<s;++i)if(n=t[i],o=e[i],n.datasetIndex!==o.datasetIndex||n.index!==o.index)return!1;return!0}function fe(t){if(re(t))return t.map(fe);if(le(t)){const e=Object.create(null),i=Object.keys(t),s=i.length;let n=0;for(;n<s;++n)e[i[n]]=fe(t[i[n]]);return e}return t}function me(t){return-1===["__proto__","prototype","constructor"].indexOf(t)}function be(t,e,i,s){if(!me(t))return;const n=e[t],o=i[t];le(n)&&le(o)?_e(n,o,s):e[t]=fe(o)}function _e(t,e,i){const s=re(e)?e:[e],n=s.length;if(!le(t))return t;const o=(i=i||{}).merger||be;let a;for(let e=0;e<n;++e){if(a=s[e],!le(a))continue;const n=Object.keys(a);for(let e=0,s=n.length;e<s;++e)o(n[e],t,a,i)}return t}function ve(t,e){return _e(t,e,{merger:ye})}function ye(t,e,i){if(!me(t))return;const s=e[t],n=i[t];le(s)&&le(n)?ve(s,n):Object.prototype.hasOwnProperty.call(e,t)||(e[t]=fe(n))}const xe={"":t=>t,x:t=>t.x,y:t=>t.y};function we(t,e){const i=xe[e]||(xe[e]=function(t){const e=function(t){const e=t.split("."),i=[];let s="";for(const t of e)s+=t,s.endsWith("\\")?s=s.slice(0,-1)+".":(i.push(s),s="");return i}(t);return t=>{for(const i of e){if(""===i)break;t=t&&t[i]}return t}}(e));return i(t)}function ke(t){return t.charAt(0).toUpperCase()+t.slice(1)}const $e=t=>void 0!==t,Se=t=>"function"==typeof t,Me=(t,e)=>{if(t.size!==e.size)return!1;for(const i of t)if(!e.has(i))return!1;return!0};const Ce=Math.PI,Ee=2*Ce,Te=Ee+Ce,Ae=Number.POSITIVE_INFINITY,Pe=Ce/180,Ie=Ce/2,De=Ce/4,ze=2*Ce/3,Oe=Math.log10,Re=Math.sign;function Fe(t,e,i){return Math.abs(t-e)<i}function Le(t){const e=Math.round(t);t=Fe(t,e,t/1e3)?e:t;const i=Math.pow(10,Math.floor(Oe(t))),s=t/i;return(s<=1?1:s<=2?2:s<=5?5:10)*i}function Ne(t){return!function(t){return"symbol"==typeof t||"object"==typeof t&&null!==t&&!(Symbol.toPrimitive in t||"toString"in t||"valueOf"in t)}(t)&&!isNaN(parseFloat(t))&&isFinite(t)}function He(t){return t*(Ce/180)}function Be(t){if(!ce(t))return;let e=1,i=0;for(;Math.round(t*e)/e!==t;)e*=10,i++;return i}function We(t,e){return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}function Ve(t,e){return(t-e+Te)%Ee-Ce}function qe(t){return(t%Ee+Ee)%Ee}function je(t,e,i,s){const n=qe(t),o=qe(e),a=qe(i),r=qe(o-n),l=qe(a-n),c=qe(n-o),h=qe(n-a);return n===o||n===a||s&&o===a||r>l&&c<h}function Ge(t,e,i){return Math.max(e,Math.min(i,t))}function Ue(t,e,i,s=1e-6){return t>=Math.min(e,i)-s&&t<=Math.max(e,i)+s}function Ke(t,e,i){i=i||(i=>t[i]<e);let s,n=t.length-1,o=0;for(;n-o>1;)s=o+n>>1,i(s)?o=s:n=s;return{lo:o,hi:n}}const Ye=(t,e,i,s)=>Ke(t,i,s?s=>{const n=t[s][e];return n<i||n===i&&t[s+1][e]===i}:s=>t[s][e]<i),Xe=(t,e,i)=>Ke(t,i,s=>t[s][e]>=i);const Ze=["push","pop","shift","splice","unshift"];function Qe(t,e){const i=t._chartjs;if(!i)return;const s=i.listeners,n=s.indexOf(e);-1!==n&&s.splice(n,1),s.length>0||(Ze.forEach(e=>{delete t[e]}),delete t._chartjs)}const Je="undefined"==typeof window?function(t){return t()}:window.requestAnimationFrame;function ti(t,e){let i=[],s=!1;return function(...n){i=n,s||(s=!0,Je.call(window,()=>{s=!1,t.apply(e,i)}))}}const ei=(t,e,i)=>"start"===t?e:"end"===t?i:(e+i)/2;const ii=t=>0===t||1===t,si=(t,e,i)=>-Math.pow(2,10*(t-=1))*Math.sin((t-e)*Ee/i),ni=(t,e,i)=>Math.pow(2,-10*t)*Math.sin((t-e)*Ee/i)+1,oi={linear:t=>t,easeInQuad:t=>t*t,easeOutQuad:t=>-t*(t-2),easeInOutQuad:t=>(t/=.5)<1?.5*t*t:-.5*(--t*(t-2)-1),easeInCubic:t=>t*t*t,easeOutCubic:t=>(t-=1)*t*t+1,easeInOutCubic:t=>(t/=.5)<1?.5*t*t*t:.5*((t-=2)*t*t+2),easeInQuart:t=>t*t*t*t,easeOutQuart:t=>-((t-=1)*t*t*t-1),easeInOutQuart:t=>(t/=.5)<1?.5*t*t*t*t:-.5*((t-=2)*t*t*t-2),easeInQuint:t=>t*t*t*t*t,easeOutQuint:t=>(t-=1)*t*t*t*t+1,easeInOutQuint:t=>(t/=.5)<1?.5*t*t*t*t*t:.5*((t-=2)*t*t*t*t+2),easeInSine:t=>1-Math.cos(t*Ie),easeOutSine:t=>Math.sin(t*Ie),easeInOutSine:t=>-.5*(Math.cos(Ce*t)-1),easeInExpo:t=>0===t?0:Math.pow(2,10*(t-1)),easeOutExpo:t=>1===t?1:1-Math.pow(2,-10*t),easeInOutExpo:t=>ii(t)?t:t<.5?.5*Math.pow(2,10*(2*t-1)):.5*(2-Math.pow(2,-10*(2*t-1))),easeInCirc:t=>t>=1?t:-(Math.sqrt(1-t*t)-1),easeOutCirc:t=>Math.sqrt(1-(t-=1)*t),easeInOutCirc:t=>(t/=.5)<1?-.5*(Math.sqrt(1-t*t)-1):.5*(Math.sqrt(1-(t-=2)*t)+1),easeInElastic:t=>ii(t)?t:si(t,.075,.3),easeOutElastic:t=>ii(t)?t:ni(t,.075,.3),easeInOutElastic(t){const e=.1125;return ii(t)?t:t<.5?.5*si(2*t,e,.45):.5+.5*ni(2*t-1,e,.45)},easeInBack(t){const e=1.70158;return t*t*((e+1)*t-e)},easeOutBack(t){const e=1.70158;return(t-=1)*t*((e+1)*t+e)+1},easeInOutBack(t){let e=1.70158;return(t/=.5)<1?t*t*((1+(e*=1.525))*t-e)*.5:.5*((t-=2)*t*((1+(e*=1.525))*t+e)+2)},easeInBounce:t=>1-oi.easeOutBounce(1-t),easeOutBounce(t){const e=7.5625,i=2.75;return t<1/i?e*t*t:t<2/i?e*(t-=1.5/i)*t+.75:t<2.5/i?e*(t-=2.25/i)*t+.9375:e*(t-=2.625/i)*t+.984375},easeInOutBounce:t=>t<.5?.5*oi.easeInBounce(2*t):.5*oi.easeOutBounce(2*t-1)+.5};function ai(t){if(t&&"object"==typeof t){const e=t.toString();return"[object CanvasPattern]"===e||"[object CanvasGradient]"===e}return!1}function ri(t){return ai(t)?t:new se(t)}function li(t){return ai(t)?t:new se(t).saturate(.5).darken(.1).hexString()}const ci=["x","y","borderWidth","radius","tension"],hi=["color","borderColor","backgroundColor"];const di=new Map;function ui(t,e,i){return function(t,e){e=e||{};const i=t+JSON.stringify(e);let s=di.get(i);return s||(s=new Intl.NumberFormat(t,e),di.set(i,s)),s}(e,i).format(t)}var pi={formatters:{values:t=>re(t)?t:""+t,numeric(t,e,i){if(0===t)return"0";const s=this.chart.options.locale;let n,o=t;if(i.length>1){const e=Math.max(Math.abs(i[0].value),Math.abs(i[i.length-1].value));(e<1e-4||e>1e15)&&(n="scientific"),o=function(t,e){let i=e.length>3?e[2].value-e[1].value:e[1].value-e[0].value;Math.abs(i)>=1&&t!==Math.floor(t)&&(i=t-Math.floor(t));return i}(t,i)}const a=Oe(Math.abs(o)),r=isNaN(a)?1:Math.max(Math.min(-1*Math.floor(a),20),0),l={notation:n,minimumFractionDigits:r,maximumFractionDigits:r};return Object.assign(l,this.options.ticks.format),ui(t,s,l)}}};const gi=Object.create(null),fi=Object.create(null);function mi(t,e){if(!e)return t;const i=e.split(".");for(let e=0,s=i.length;e<s;++e){const s=i[e];t=t[s]||(t[s]=Object.create(null))}return t}function bi(t,e,i){return"string"==typeof e?_e(mi(t,e),i):_e(mi(t,""),e)}class _i{constructor(t,e){this.animation=void 0,this.backgroundColor="rgba(0,0,0,0.1)",this.borderColor="rgba(0,0,0,0.1)",this.color="#666",this.datasets={},this.devicePixelRatio=t=>t.chart.platform.getDevicePixelRatio(),this.elements={},this.events=["mousemove","mouseout","click","touchstart","touchmove"],this.font={family:"'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",size:12,style:"normal",lineHeight:1.2,weight:null},this.hover={},this.hoverBackgroundColor=(t,e)=>li(e.backgroundColor),this.hoverBorderColor=(t,e)=>li(e.borderColor),this.hoverColor=(t,e)=>li(e.color),this.indexAxis="x",this.interaction={mode:"nearest",intersect:!0,includeInvisible:!1},this.maintainAspectRatio=!0,this.onHover=null,this.onClick=null,this.parsing=!0,this.plugins={},this.responsive=!0,this.scale=void 0,this.scales={},this.showLine=!0,this.drawActiveElementsOnTop=!0,this.describe(t),this.apply(e)}set(t,e){return bi(this,t,e)}get(t){return mi(this,t)}describe(t,e){return bi(fi,t,e)}override(t,e){return bi(gi,t,e)}route(t,e,i,s){const n=mi(this,t),o=mi(this,i),a="_"+e;Object.defineProperties(n,{[a]:{value:n[e],writable:!0},[e]:{enumerable:!0,get(){const t=this[a],e=o[s];return le(t)?Object.assign({},e,t):de(t,e)},set(t){this[a]=t}}})}apply(t){t.forEach(t=>t(this))}}var vi=new _i({_scriptable:t=>!t.startsWith("on"),_indexable:t=>"events"!==t,hover:{_fallback:"interaction"},interaction:{_scriptable:!1,_indexable:!1}},[function(t){t.set("animation",{delay:void 0,duration:1e3,easing:"easeOutQuart",fn:void 0,from:void 0,loop:void 0,to:void 0,type:void 0}),t.describe("animation",{_fallback:!1,_indexable:!1,_scriptable:t=>"onProgress"!==t&&"onComplete"!==t&&"fn"!==t}),t.set("animations",{colors:{type:"color",properties:hi},numbers:{type:"number",properties:ci}}),t.describe("animations",{_fallback:"animation"}),t.set("transitions",{active:{animation:{duration:400}},resize:{animation:{duration:0}},show:{animations:{colors:{from:"transparent"},visible:{type:"boolean",duration:0}}},hide:{animations:{colors:{to:"transparent"},visible:{type:"boolean",easing:"linear",fn:t=>0|t}}}})},function(t){t.set("layout",{autoPadding:!0,padding:{top:0,right:0,bottom:0,left:0}})},function(t){t.set("scale",{display:!0,offset:!1,reverse:!1,beginAtZero:!1,bounds:"ticks",clip:!0,grace:0,grid:{display:!0,lineWidth:1,drawOnChartArea:!0,drawTicks:!0,tickLength:8,tickWidth:(t,e)=>e.lineWidth,tickColor:(t,e)=>e.color,offset:!1},border:{display:!0,dash:[],dashOffset:0,width:1},title:{display:!1,text:"",padding:{top:4,bottom:4}},ticks:{minRotation:0,maxRotation:50,mirror:!1,textStrokeWidth:0,textStrokeColor:"",padding:3,display:!0,autoSkip:!0,autoSkipPadding:3,labelOffset:0,callback:pi.formatters.values,minor:{},major:{},align:"center",crossAlign:"near",showLabelBackdrop:!1,backdropColor:"rgba(255, 255, 255, 0.75)",backdropPadding:2}}),t.route("scale.ticks","color","","color"),t.route("scale.grid","color","","borderColor"),t.route("scale.border","color","","borderColor"),t.route("scale.title","color","","color"),t.describe("scale",{_fallback:!1,_scriptable:t=>!t.startsWith("before")&&!t.startsWith("after")&&"callback"!==t&&"parser"!==t,_indexable:t=>"borderDash"!==t&&"tickBorderDash"!==t&&"dash"!==t}),t.describe("scales",{_fallback:"scale"}),t.describe("scale.ticks",{_scriptable:t=>"backdropPadding"!==t&&"callback"!==t,_indexable:t=>"backdropPadding"!==t})}]);function yi(t,e,i,s,n){let o=e[n];return o||(o=e[n]=t.measureText(n).width,i.push(n)),o>s&&(s=o),s}function xi(t,e,i){const s=t.currentDevicePixelRatio,n=0!==i?Math.max(i/2,.5):0;return Math.round((e-n)*s)/s+n}function wi(t,e){(e||t)&&((e=e||t.getContext("2d")).save(),e.resetTransform(),e.clearRect(0,0,t.width,t.height),e.restore())}function ki(t,e,i,s){!function(t,e,i,s){let n,o,a,r,l,c,h,d;const u=e.pointStyle,p=e.rotation,g=e.radius;let f=(p||0)*Pe;if(u&&"object"==typeof u&&(n=u.toString(),"[object HTMLImageElement]"===n||"[object HTMLCanvasElement]"===n))return t.save(),t.translate(i,s),t.rotate(f),t.drawImage(u,-u.width/2,-u.height/2,u.width,u.height),void t.restore();if(isNaN(g)||g<=0)return;switch(t.beginPath(),u){default:t.arc(i,s,g,0,Ee),t.closePath();break;case"triangle":c=g,t.moveTo(i+Math.sin(f)*c,s-Math.cos(f)*g),f+=ze,t.lineTo(i+Math.sin(f)*c,s-Math.cos(f)*g),f+=ze,t.lineTo(i+Math.sin(f)*c,s-Math.cos(f)*g),t.closePath();break;case"rectRounded":l=.516*g,r=g-l,o=Math.cos(f+De)*r,h=Math.cos(f+De)*r,a=Math.sin(f+De)*r,d=Math.sin(f+De)*r,t.arc(i-h,s-a,l,f-Ce,f-Ie),t.arc(i+d,s-o,l,f-Ie,f),t.arc(i+h,s+a,l,f,f+Ie),t.arc(i-d,s+o,l,f+Ie,f+Ce),t.closePath();break;case"rect":if(!p){r=Math.SQRT1_2*g,c=r,t.rect(i-c,s-r,2*c,2*r);break}f+=De;case"rectRot":h=Math.cos(f)*g,o=Math.cos(f)*g,a=Math.sin(f)*g,d=Math.sin(f)*g,t.moveTo(i-h,s-a),t.lineTo(i+d,s-o),t.lineTo(i+h,s+a),t.lineTo(i-d,s+o),t.closePath();break;case"crossRot":f+=De;case"cross":h=Math.cos(f)*g,o=Math.cos(f)*g,a=Math.sin(f)*g,d=Math.sin(f)*g,t.moveTo(i-h,s-a),t.lineTo(i+h,s+a),t.moveTo(i+d,s-o),t.lineTo(i-d,s+o);break;case"star":h=Math.cos(f)*g,o=Math.cos(f)*g,a=Math.sin(f)*g,d=Math.sin(f)*g,t.moveTo(i-h,s-a),t.lineTo(i+h,s+a),t.moveTo(i+d,s-o),t.lineTo(i-d,s+o),f+=De,h=Math.cos(f)*g,o=Math.cos(f)*g,a=Math.sin(f)*g,d=Math.sin(f)*g,t.moveTo(i-h,s-a),t.lineTo(i+h,s+a),t.moveTo(i+d,s-o),t.lineTo(i-d,s+o);break;case"line":o=Math.cos(f)*g,a=Math.sin(f)*g,t.moveTo(i-o,s-a),t.lineTo(i+o,s+a);break;case"dash":t.moveTo(i,s),t.lineTo(i+Math.cos(f)*g,s+Math.sin(f)*g);break;case!1:t.closePath()}t.fill(),e.borderWidth>0&&t.stroke()}(t,e,i,s)}function $i(t,e,i){return i=i||.5,!e||t&&t.x>e.left-i&&t.x<e.right+i&&t.y>e.top-i&&t.y<e.bottom+i}function Si(t,e){t.save(),t.beginPath(),t.rect(e.left,e.top,e.right-e.left,e.bottom-e.top),t.clip()}function Mi(t){t.restore()}function Ci(t,e,i,s,n){if(!e)return t.lineTo(i.x,i.y);if("middle"===n){const s=(e.x+i.x)/2;t.lineTo(s,e.y),t.lineTo(s,i.y)}else"after"===n!=!!s?t.lineTo(e.x,i.y):t.lineTo(i.x,e.y);t.lineTo(i.x,i.y)}function Ei(t,e,i,s){if(!e)return t.lineTo(i.x,i.y);t.bezierCurveTo(s?e.cp1x:e.cp2x,s?e.cp1y:e.cp2y,s?i.cp2x:i.cp1x,s?i.cp2y:i.cp1y,i.x,i.y)}function Ti(t,e,i,s,n){if(n.strikethrough||n.underline){const o=t.measureText(s),a=e-o.actualBoundingBoxLeft,r=e+o.actualBoundingBoxRight,l=i-o.actualBoundingBoxAscent,c=i+o.actualBoundingBoxDescent,h=n.strikethrough?(l+c)/2:c;t.strokeStyle=t.fillStyle,t.beginPath(),t.lineWidth=n.decorationWidth||2,t.moveTo(a,h),t.lineTo(r,h),t.stroke()}}function Ai(t,e){const i=t.fillStyle;t.fillStyle=e.color,t.fillRect(e.left,e.top,e.width,e.height),t.fillStyle=i}function Pi(t,e,i,s,n,o={}){const a=re(e)?e:[e],r=o.strokeWidth>0&&""!==o.strokeColor;let l,c;for(t.save(),t.font=n.string,function(t,e){e.translation&&t.translate(e.translation[0],e.translation[1]),ae(e.rotation)||t.rotate(e.rotation),e.color&&(t.fillStyle=e.color),e.textAlign&&(t.textAlign=e.textAlign),e.textBaseline&&(t.textBaseline=e.textBaseline)}(t,o),l=0;l<a.length;++l)c=a[l],o.backdrop&&Ai(t,o.backdrop),r&&(o.strokeColor&&(t.strokeStyle=o.strokeColor),ae(o.strokeWidth)||(t.lineWidth=o.strokeWidth),t.strokeText(c,i,s,o.maxWidth)),t.fillText(c,i,s,o.maxWidth),Ti(t,i,s,c,o),s+=Number(n.lineHeight);t.restore()}function Ii(t,e){const{x:i,y:s,w:n,h:o,radius:a}=e;t.arc(i+a.topLeft,s+a.topLeft,a.topLeft,1.5*Ce,Ce,!0),t.lineTo(i,s+o-a.bottomLeft),t.arc(i+a.bottomLeft,s+o-a.bottomLeft,a.bottomLeft,Ce,Ie,!0),t.lineTo(i+n-a.bottomRight,s+o),t.arc(i+n-a.bottomRight,s+o-a.bottomRight,a.bottomRight,Ie,0,!0),t.lineTo(i+n,s+a.topRight),t.arc(i+n-a.topRight,s+a.topRight,a.topRight,0,-Ie,!0),t.lineTo(i+a.topLeft,s)}const Di=/^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/,zi=/^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/;function Oi(t,e){const i=(""+t).match(Di);if(!i||"normal"===i[1])return 1.2*e;switch(t=+i[2],i[3]){case"px":return t;case"%":t/=100}return e*t}const Ri=t=>+t||0;function Fi(t,e){const i={},s=le(e),n=s?Object.keys(e):e,o=le(t)?s?i=>de(t[i],t[e[i]]):e=>t[e]:()=>t;for(const t of n)i[t]=Ri(o(t));return i}function Li(t){return Fi(t,["topLeft","topRight","bottomLeft","bottomRight"])}function Ni(t){const e=function(t){return Fi(t,{top:"y",right:"x",bottom:"y",left:"x"})}(t);return e.width=e.left+e.right,e.height=e.top+e.bottom,e}function Hi(t,e){t=t||{},e=e||vi.font;let i=de(t.size,e.size);"string"==typeof i&&(i=parseInt(i,10));let s=de(t.style,e.style);s&&!(""+s).match(zi)&&(console.warn('Invalid font style specified: "'+s+'"'),s=void 0);const n={family:de(t.family,e.family),lineHeight:Oi(de(t.lineHeight,e.lineHeight),i),size:i,style:s,weight:de(t.weight,e.weight),string:""};return n.string=function(t){return!t||ae(t.size)||ae(t.family)?null:(t.style?t.style+" ":"")+(t.weight?t.weight+" ":"")+t.size+"px "+t.family}(n),n}function Bi(t,e,i,s){let n,o,a;for(n=0,o=t.length;n<o;++n)if(a=t[n],void 0!==a&&void 0!==a)return a}function Wi(t,e,i){const{min:s,max:n}=t,o=(r=(n-s)/2,"string"==typeof(a=e)&&a.endsWith("%")?parseFloat(a)/100*r:+a);var a,r;const l=(t,e)=>i&&0===t?0:t+e;return{min:l(s,-Math.abs(o)),max:l(n,o)}}function Vi(t,e){return Object.assign(Object.create(t),e)}function qi(t,e=[""],i,s,n=()=>t[0]){const o=i||t;void 0===s&&(s=es("_fallback",t));const a={[Symbol.toStringTag]:"Object",_cacheable:!0,_scopes:t,_rootScopes:o,_fallback:s,_getTarget:n,override:i=>qi([i,...t],e,o,s)};return new Proxy(a,{deleteProperty:(e,i)=>(delete e[i],delete e._keys,delete t[0][i],!0),get:(i,s)=>Yi(i,s,()=>function(t,e,i,s){let n;for(const o of e)if(n=es(Ui(o,t),i),void 0!==n)return Ki(t,n)?Ji(i,s,t,n):n}(s,e,t,i)),getOwnPropertyDescriptor:(t,e)=>Reflect.getOwnPropertyDescriptor(t._scopes[0],e),getPrototypeOf:()=>Reflect.getPrototypeOf(t[0]),has:(t,e)=>is(t).includes(e),ownKeys:t=>is(t),set(t,e,i){const s=t._storage||(t._storage=n());return t[e]=s[e]=i,delete t._keys,!0}})}function ji(t,e,i,s){const n={_cacheable:!1,_proxy:t,_context:e,_subProxy:i,_stack:new Set,_descriptors:Gi(t,s),setContext:e=>ji(t,e,i,s),override:n=>ji(t.override(n),e,i,s)};return new Proxy(n,{deleteProperty:(e,i)=>(delete e[i],delete t[i],!0),get:(t,e,i)=>Yi(t,e,()=>function(t,e,i){const{_proxy:s,_context:n,_subProxy:o,_descriptors:a}=t;let r=s[e];Se(r)&&a.isScriptable(e)&&(r=function(t,e,i,s){const{_proxy:n,_context:o,_subProxy:a,_stack:r}=i;if(r.has(t))throw new Error("Recursion detected: "+Array.from(r).join("->")+"->"+t);r.add(t);let l=e(o,a||s);r.delete(t),Ki(t,l)&&(l=Ji(n._scopes,n,t,l));return l}(e,r,t,i));re(r)&&r.length&&(r=function(t,e,i,s){const{_proxy:n,_context:o,_subProxy:a,_descriptors:r}=i;if(void 0!==o.index&&s(t))return e[o.index%e.length];if(le(e[0])){const i=e,s=n._scopes.filter(t=>t!==i);e=[];for(const l of i){const i=Ji(s,n,t,l);e.push(ji(i,o,a&&a[t],r))}}return e}(e,r,t,a.isIndexable));Ki(e,r)&&(r=ji(r,n,o&&o[e],a));return r}(t,e,i)),getOwnPropertyDescriptor:(e,i)=>e._descriptors.allKeys?Reflect.has(t,i)?{enumerable:!0,configurable:!0}:void 0:Reflect.getOwnPropertyDescriptor(t,i),getPrototypeOf:()=>Reflect.getPrototypeOf(t),has:(e,i)=>Reflect.has(t,i),ownKeys:()=>Reflect.ownKeys(t),set:(e,i,s)=>(t[i]=s,delete e[i],!0)})}function Gi(t,e={scriptable:!0,indexable:!0}){const{_scriptable:i=e.scriptable,_indexable:s=e.indexable,_allKeys:n=e.allKeys}=t;return{allKeys:n,scriptable:i,indexable:s,isScriptable:Se(i)?i:()=>i,isIndexable:Se(s)?s:()=>s}}const Ui=(t,e)=>t?t+ke(e):e,Ki=(t,e)=>le(e)&&"adapters"!==t&&(null===Object.getPrototypeOf(e)||e.constructor===Object);function Yi(t,e,i){if(Object.prototype.hasOwnProperty.call(t,e)||"constructor"===e)return t[e];const s=i();return t[e]=s,s}function Xi(t,e,i){return Se(t)?t(e,i):t}const Zi=(t,e)=>!0===t?e:"string"==typeof t?we(e,t):void 0;function Qi(t,e,i,s,n){for(const o of e){const e=Zi(i,o);if(e){t.add(e);const o=Xi(e._fallback,i,n);if(void 0!==o&&o!==i&&o!==s)return o}else if(!1===e&&void 0!==s&&i!==s)return null}return!1}function Ji(t,e,i,s){const n=e._rootScopes,o=Xi(e._fallback,i,s),a=[...t,...n],r=new Set;r.add(s);let l=ts(r,a,i,o||i,s);return null!==l&&((void 0===o||o===i||(l=ts(r,a,o,l,s),null!==l))&&qi(Array.from(r),[""],n,o,()=>function(t,e,i){const s=t._getTarget();e in s||(s[e]={});const n=s[e];if(re(n)&&le(i))return i;return n||{}}(e,i,s)))}function ts(t,e,i,s,n){for(;i;)i=Qi(t,e,i,s,n);return i}function es(t,e){for(const i of e){if(!i)continue;const e=i[t];if(void 0!==e)return e}}function is(t){let e=t._keys;return e||(e=t._keys=function(t){const e=new Set;for(const i of t)for(const t of Object.keys(i).filter(t=>!t.startsWith("_")))e.add(t);return Array.from(e)}(t._scopes)),e}const ss=Number.EPSILON||1e-14,ns=(t,e)=>e<t.length&&!t[e].skip&&t[e],os=t=>"x"===t?"y":"x";function as(t,e,i,s){const n=t.skip?e:t,o=e,a=i.skip?e:i,r=We(o,n),l=We(a,o);let c=r/(r+l),h=l/(r+l);c=isNaN(c)?0:c,h=isNaN(h)?0:h;const d=s*c,u=s*h;return{previous:{x:o.x-d*(a.x-n.x),y:o.y-d*(a.y-n.y)},next:{x:o.x+u*(a.x-n.x),y:o.y+u*(a.y-n.y)}}}function rs(t,e="x"){const i=os(e),s=t.length,n=Array(s).fill(0),o=Array(s);let a,r,l,c=ns(t,0);for(a=0;a<s;++a)if(r=l,l=c,c=ns(t,a+1),l){if(c){const t=c[e]-l[e];n[a]=0!==t?(c[i]-l[i])/t:0}o[a]=r?c?Re(n[a-1])!==Re(n[a])?0:(n[a-1]+n[a])/2:n[a-1]:n[a]}!function(t,e,i){const s=t.length;let n,o,a,r,l,c=ns(t,0);for(let h=0;h<s-1;++h)l=c,c=ns(t,h+1),l&&c&&(Fe(e[h],0,ss)?i[h]=i[h+1]=0:(n=i[h]/e[h],o=i[h+1]/e[h],r=Math.pow(n,2)+Math.pow(o,2),r<=9||(a=3/Math.sqrt(r),i[h]=n*a*e[h],i[h+1]=o*a*e[h])))}(t,n,o),function(t,e,i="x"){const s=os(i),n=t.length;let o,a,r,l=ns(t,0);for(let c=0;c<n;++c){if(a=r,r=l,l=ns(t,c+1),!r)continue;const n=r[i],h=r[s];a&&(o=(n-a[i])/3,r[`cp1${i}`]=n-o,r[`cp1${s}`]=h-o*e[c]),l&&(o=(l[i]-n)/3,r[`cp2${i}`]=n+o,r[`cp2${s}`]=h+o*e[c])}}(t,o,e)}function ls(t,e,i){return Math.max(Math.min(t,i),e)}function cs(t,e,i,s,n){let o,a,r,l;if(e.spanGaps&&(t=t.filter(t=>!t.skip)),"monotone"===e.cubicInterpolationMode)rs(t,n);else{let i=s?t[t.length-1]:t[0];for(o=0,a=t.length;o<a;++o)r=t[o],l=as(i,r,t[Math.min(o+1,a-(s?0:1))%a],e.tension),r.cp1x=l.previous.x,r.cp1y=l.previous.y,r.cp2x=l.next.x,r.cp2y=l.next.y,i=r}e.capBezierPoints&&function(t,e){let i,s,n,o,a,r=$i(t[0],e);for(i=0,s=t.length;i<s;++i)a=o,o=r,r=i<s-1&&$i(t[i+1],e),o&&(n=t[i],a&&(n.cp1x=ls(n.cp1x,e.left,e.right),n.cp1y=ls(n.cp1y,e.top,e.bottom)),r&&(n.cp2x=ls(n.cp2x,e.left,e.right),n.cp2y=ls(n.cp2y,e.top,e.bottom)))}(t,i)}function hs(){return"undefined"!=typeof window&&"undefined"!=typeof document}function ds(t){let e=t.parentNode;return e&&"[object ShadowRoot]"===e.toString()&&(e=e.host),e}function us(t,e,i){let s;return"string"==typeof t?(s=parseInt(t,10),-1!==t.indexOf("%")&&(s=s/100*e.parentNode[i])):s=t,s}const ps=t=>t.ownerDocument.defaultView.getComputedStyle(t,null);const gs=["top","right","bottom","left"];function fs(t,e,i){const s={};i=i?"-"+i:"";for(let n=0;n<4;n++){const o=gs[n];s[o]=parseFloat(t[e+"-"+o+i])||0}return s.width=s.left+s.right,s.height=s.top+s.bottom,s}function ms(t,e){if("native"in t)return t;const{canvas:i,currentDevicePixelRatio:s}=e,n=ps(i),o="border-box"===n.boxSizing,a=fs(n,"padding"),r=fs(n,"border","width"),{x:l,y:c,box:h}=function(t,e){const i=t.touches,s=i&&i.length?i[0]:t,{offsetX:n,offsetY:o}=s;let a,r,l=!1;if(((t,e,i)=>(t>0||e>0)&&(!i||!i.shadowRoot))(n,o,t.target))a=n,r=o;else{const t=e.getBoundingClientRect();a=s.clientX-t.left,r=s.clientY-t.top,l=!0}return{x:a,y:r,box:l}}(t,i),d=a.left+(h&&r.left),u=a.top+(h&&r.top);let{width:p,height:g}=e;return o&&(p-=a.width+r.width,g-=a.height+r.height),{x:Math.round((l-d)/p*i.width/s),y:Math.round((c-u)/g*i.height/s)}}const bs=t=>Math.round(10*t)/10;function _s(t,e,i,s){const n=ps(t),o=fs(n,"margin"),a=us(n.maxWidth,t,"clientWidth")||Ae,r=us(n.maxHeight,t,"clientHeight")||Ae,l=function(t,e,i){let s,n;if(void 0===e||void 0===i){const o=t&&ds(t);if(o){const t=o.getBoundingClientRect(),a=ps(o),r=fs(a,"border","width"),l=fs(a,"padding");e=t.width-l.width-r.width,i=t.height-l.height-r.height,s=us(a.maxWidth,o,"clientWidth"),n=us(a.maxHeight,o,"clientHeight")}else e=t.clientWidth,i=t.clientHeight}return{width:e,height:i,maxWidth:s||Ae,maxHeight:n||Ae}}(t,e,i);let{width:c,height:h}=l;if("content-box"===n.boxSizing){const t=fs(n,"border","width"),e=fs(n,"padding");c-=e.width+t.width,h-=e.height+t.height}c=Math.max(0,c-o.width),h=Math.max(0,s?c/s:h-o.height),c=bs(Math.min(c,a,l.maxWidth)),h=bs(Math.min(h,r,l.maxHeight)),c&&!h&&(h=bs(c/2));return(void 0!==e||void 0!==i)&&s&&l.height&&h>l.height&&(h=l.height,c=bs(Math.floor(h*s))),{width:c,height:h}}function vs(t,e,i){const s=e||1,n=bs(t.height*s),o=bs(t.width*s);t.height=bs(t.height),t.width=bs(t.width);const a=t.canvas;return a.style&&(i||!a.style.height&&!a.style.width)&&(a.style.height=`${t.height}px`,a.style.width=`${t.width}px`),(t.currentDevicePixelRatio!==s||a.height!==n||a.width!==o)&&(t.currentDevicePixelRatio=s,a.height=n,a.width=o,t.ctx.setTransform(s,0,0,s,0,0),!0)}const ys=function(){let t=!1;try{const e={get passive(){return t=!0,!1}};hs()&&(window.addEventListener("test",null,e),window.removeEventListener("test",null,e))}catch(t){}return t}();function xs(t,e){const i=function(t,e){return ps(t).getPropertyValue(e)}(t,e),s=i&&i.match(/^(\d+)(\.\d+)?px$/);return s?+s[1]:void 0}function ws(t,e,i,s){return{x:t.x+i*(e.x-t.x),y:t.y+i*(e.y-t.y)}}function ks(t,e,i,s){return{x:t.x+i*(e.x-t.x),y:"middle"===s?i<.5?t.y:e.y:"after"===s?i<1?t.y:e.y:i>0?e.y:t.y}}function $s(t,e,i,s){const n={x:t.cp2x,y:t.cp2y},o={x:e.cp1x,y:e.cp1y},a=ws(t,n,i),r=ws(n,o,i),l=ws(o,e,i),c=ws(a,r,i),h=ws(r,l,i);return ws(c,h,i)}function Ss(t,e,i){return t?function(t,e){return{x:i=>t+t+e-i,setWidth(t){e=t},textAlign:t=>"center"===t?t:"right"===t?"left":"right",xPlus:(t,e)=>t-e,leftForLtr:(t,e)=>t-e}}(e,i):{x:t=>t,setWidth(t){},textAlign:t=>t,xPlus:(t,e)=>t+e,leftForLtr:(t,e)=>t}}function Ms(t){return"angle"===t?{between:je,compare:Ve,normalize:qe}:{between:Ue,compare:(t,e)=>t-e,normalize:t=>t}}function Cs({start:t,end:e,count:i,loop:s,style:n}){return{start:t%i,end:e%i,loop:s&&(e-t+1)%i==0,style:n}}function Es(t,e,i){if(!i)return[t];const{property:s,start:n,end:o}=i,a=e.length,{compare:r,between:l,normalize:c}=Ms(s),{start:h,end:d,loop:u,style:p}=function(t,e,i){const{property:s,start:n,end:o}=i,{between:a,normalize:r}=Ms(s),l=e.length;let c,h,{start:d,end:u,loop:p}=t;if(p){for(d+=l,u+=l,c=0,h=l;c<h&&a(r(e[d%l][s]),n,o);++c)d--,u--;d%=l,u%=l}return u<d&&(u+=l),{start:d,end:u,loop:p,style:t.style}}(t,e,i),g=[];let f,m,b,_=!1,v=null;const y=()=>_||l(n,b,f)&&0!==r(n,b),x=()=>!_||0===r(o,f)||l(o,b,f);for(let t=h,i=h;t<=d;++t)m=e[t%a],m.skip||(f=c(m[s]),f!==b&&(_=l(f,n,o),null===v&&y()&&(v=0===r(f,n)?t:i),null!==v&&x()&&(g.push(Cs({start:v,end:t,loop:u,count:a,style:p})),v=null),i=t,b=f));return null!==v&&g.push(Cs({start:v,end:d,loop:u,count:a,style:p})),g}function Ts(t,e){const i=[],s=t.segments;for(let n=0;n<s.length;n++){const o=Es(s[n],t.points,e);o.length&&i.push(...o)}return i}function As(t,e,i,s){return s&&s.setContext&&i?function(t,e,i,s){const n=t._chart.getContext(),o=Ps(t.options),{_datasetIndex:a,options:{spanGaps:r}}=t,l=i.length,c=[];let h=o,d=e[0].start,u=d;function p(t,e,s,n){const o=r?-1:1;if(t!==e){for(t+=l;i[t%l].skip;)t-=o;for(;i[e%l].skip;)e+=o;t%l!==e%l&&(c.push({start:t%l,end:e%l,loop:s,style:n}),h=n,d=e%l)}}for(const t of e){d=r?d:t.start;let e,o=i[d%l];for(u=d+1;u<=t.end;u++){const r=i[u%l];e=Ps(s.setContext(Vi(n,{type:"segment",p0:o,p1:r,p0DataIndex:(u-1)%l,p1DataIndex:u%l,datasetIndex:a}))),Is(e,h)&&p(d,u-1,t.loop,h),o=r,h=e}d<u-1&&p(d,u-1,t.loop,h)}return c}(t,e,i,s):e}function Ps(t){return{backgroundColor:t.backgroundColor,borderCapStyle:t.borderCapStyle,borderDash:t.borderDash,borderDashOffset:t.borderDashOffset,borderJoinStyle:t.borderJoinStyle,borderWidth:t.borderWidth,borderColor:t.borderColor}}function Is(t,e){if(!e)return!1;const i=[],s=function(t,e){return ai(e)?(i.includes(e)||i.push(e),i.indexOf(e)):e};return JSON.stringify(t,s)!==JSON.stringify(e,s)}function Ds(t,e,i){return t.options.clip?t[i]:e[i]}function zs(t,e){const i=e._clip;if(i.disabled)return!1;const s=function(t,e){const{xScale:i,yScale:s}=t;return i&&s?{left:Ds(i,e,"left"),right:Ds(i,e,"right"),top:Ds(s,e,"top"),bottom:Ds(s,e,"bottom")}:e}(e,t.chartArea);return{left:!1===i.left?0:s.left-(!0===i.left?0:i.left),right:!1===i.right?t.width:s.right+(!0===i.right?0:i.right),top:!1===i.top?0:s.top-(!0===i.top?0:i.top),bottom:!1===i.bottom?t.height:s.bottom+(!0===i.bottom?0:i.bottom)}}
/*!
 * Chart.js v4.5.1
 * https://www.chartjs.org
 * (c) 2025 Chart.js Contributors
 * Released under the MIT License
 */class Os{constructor(){this._request=null,this._charts=new Map,this._running=!1,this._lastDate=void 0}_notify(t,e,i,s){const n=e.listeners[s],o=e.duration;n.forEach(s=>s({chart:t,initial:e.initial,numSteps:o,currentStep:Math.min(i-e.start,o)}))}_refresh(){this._request||(this._running=!0,this._request=Je.call(window,()=>{this._update(),this._request=null,this._running&&this._refresh()}))}_update(t=Date.now()){let e=0;this._charts.forEach((i,s)=>{if(!i.running||!i.items.length)return;const n=i.items;let o,a=n.length-1,r=!1;for(;a>=0;--a)o=n[a],o._active?(o._total>i.duration&&(i.duration=o._total),o.tick(t),r=!0):(n[a]=n[n.length-1],n.pop());r&&(s.draw(),this._notify(s,i,t,"progress")),n.length||(i.running=!1,this._notify(s,i,t,"complete"),i.initial=!1),e+=n.length}),this._lastDate=t,0===e&&(this._running=!1)}_getAnims(t){const e=this._charts;let i=e.get(t);return i||(i={running:!1,initial:!0,items:[],listeners:{complete:[],progress:[]}},e.set(t,i)),i}listen(t,e,i){this._getAnims(t).listeners[e].push(i)}add(t,e){e&&e.length&&this._getAnims(t).items.push(...e)}has(t){return this._getAnims(t).items.length>0}start(t){const e=this._charts.get(t);e&&(e.running=!0,e.start=Date.now(),e.duration=e.items.reduce((t,e)=>Math.max(t,e._duration),0),this._refresh())}running(t){if(!this._running)return!1;const e=this._charts.get(t);return!!(e&&e.running&&e.items.length)}stop(t){const e=this._charts.get(t);if(!e||!e.items.length)return;const i=e.items;let s=i.length-1;for(;s>=0;--s)i[s].cancel();e.items=[],this._notify(t,e,Date.now(),"complete")}remove(t){return this._charts.delete(t)}}var Rs=new Os;const Fs="transparent",Ls={boolean:(t,e,i)=>i>.5?e:t,color(t,e,i){const s=ri(t||Fs),n=s.valid&&ri(e||Fs);return n&&n.valid?n.mix(s,i).hexString():e},number:(t,e,i)=>t+(e-t)*i};class Ns{constructor(t,e,i,s){const n=e[i];s=Bi([t.to,s,n,t.from]);const o=Bi([t.from,n,s]);this._active=!0,this._fn=t.fn||Ls[t.type||typeof o],this._easing=oi[t.easing]||oi.linear,this._start=Math.floor(Date.now()+(t.delay||0)),this._duration=this._total=Math.floor(t.duration),this._loop=!!t.loop,this._target=e,this._prop=i,this._from=o,this._to=s,this._promises=void 0}active(){return this._active}update(t,e,i){if(this._active){this._notify(!1);const s=this._target[this._prop],n=i-this._start,o=this._duration-n;this._start=i,this._duration=Math.floor(Math.max(o,t.duration)),this._total+=n,this._loop=!!t.loop,this._to=Bi([t.to,e,s,t.from]),this._from=Bi([t.from,s,e])}}cancel(){this._active&&(this.tick(Date.now()),this._active=!1,this._notify(!1))}tick(t){const e=t-this._start,i=this._duration,s=this._prop,n=this._from,o=this._loop,a=this._to;let r;if(this._active=n!==a&&(o||e<i),!this._active)return this._target[s]=a,void this._notify(!0);e<0?this._target[s]=n:(r=e/i%2,r=o&&r>1?2-r:r,r=this._easing(Math.min(1,Math.max(0,r))),this._target[s]=this._fn(n,a,r))}wait(){const t=this._promises||(this._promises=[]);return new Promise((e,i)=>{t.push({res:e,rej:i})})}_notify(t){const e=t?"res":"rej",i=this._promises||[];for(let t=0;t<i.length;t++)i[t][e]()}}class Hs{constructor(t,e){this._chart=t,this._properties=new Map,this.configure(e)}configure(t){if(!le(t))return;const e=Object.keys(vi.animation),i=this._properties;Object.getOwnPropertyNames(t).forEach(s=>{const n=t[s];if(!le(n))return;const o={};for(const t of e)o[t]=n[t];(re(n.properties)&&n.properties||[s]).forEach(t=>{t!==s&&i.has(t)||i.set(t,o)})})}_animateOptions(t,e){const i=e.options,s=function(t,e){if(!e)return;let i=t.options;if(!i)return void(t.options=e);i.$shared&&(t.options=i=Object.assign({},i,{$shared:!1,$animations:{}}));return i}(t,i);if(!s)return[];const n=this._createAnimations(s,i);return i.$shared&&function(t,e){const i=[],s=Object.keys(e);for(let e=0;e<s.length;e++){const n=t[s[e]];n&&n.active()&&i.push(n.wait())}return Promise.all(i)}(t.options.$animations,i).then(()=>{t.options=i},()=>{}),n}_createAnimations(t,e){const i=this._properties,s=[],n=t.$animations||(t.$animations={}),o=Object.keys(e),a=Date.now();let r;for(r=o.length-1;r>=0;--r){const l=o[r];if("$"===l.charAt(0))continue;if("options"===l){s.push(...this._animateOptions(t,e));continue}const c=e[l];let h=n[l];const d=i.get(l);if(h){if(d&&h.active()){h.update(d,c,a);continue}h.cancel()}d&&d.duration?(n[l]=h=new Ns(d,t,l,c),s.push(h)):t[l]=c}return s}update(t,e){if(0===this._properties.size)return void Object.assign(t,e);const i=this._createAnimations(t,e);return i.length?(Rs.add(this._chart,i),!0):void 0}}function Bs(t,e){const i=t&&t.options||{},s=i.reverse,n=void 0===i.min?e:0,o=void 0===i.max?e:0;return{start:s?o:n,end:s?n:o}}function Ws(t,e){const i=[],s=t._getSortedDatasetMetas(e);let n,o;for(n=0,o=s.length;n<o;++n)i.push(s[n].index);return i}function Vs(t,e,i,s={}){const n=t.keys,o="single"===s.mode;let a,r,l,c;if(null===e)return;let h=!1;for(a=0,r=n.length;a<r;++a){if(l=+n[a],l===i){if(h=!0,s.all)continue;break}c=t.values[l],ce(c)&&(o||0===e||Re(e)===Re(c))&&(e+=c)}return h||s.all?e:0}function qs(t,e){const i=t&&t.options.stacked;return i||void 0===i&&void 0!==e.stack}function js(t,e,i){const s=t[e]||(t[e]={});return s[i]||(s[i]={})}function Gs(t,e,i,s){for(const n of e.getMatchingVisibleMetas(s).reverse()){const e=t[n.index];if(i&&e>0||!i&&e<0)return n.index}return null}function Us(t,e){const{chart:i,_cachedMeta:s}=t,n=i._stacks||(i._stacks={}),{iScale:o,vScale:a,index:r}=s,l=o.axis,c=a.axis,h=function(t,e,i){return`${t.id}.${e.id}.${i.stack||i.type}`}(o,a,s),d=e.length;let u;for(let t=0;t<d;++t){const i=e[t],{[l]:o,[c]:d}=i;u=(i._stacks||(i._stacks={}))[c]=js(n,h,o),u[r]=d,u._top=Gs(u,a,!0,s.type),u._bottom=Gs(u,a,!1,s.type);(u._visualValues||(u._visualValues={}))[r]=d}}function Ks(t,e){const i=t.scales;return Object.keys(i).filter(t=>i[t].axis===e).shift()}function Ys(t,e){const i=t.controller.index,s=t.vScale&&t.vScale.axis;if(s){e=e||t._parsed;for(const t of e){const e=t._stacks;if(!e||void 0===e[s]||void 0===e[s][i])return;delete e[s][i],void 0!==e[s]._visualValues&&void 0!==e[s]._visualValues[i]&&delete e[s]._visualValues[i]}}}const Xs=t=>"reset"===t||"none"===t,Zs=(t,e)=>e?t:Object.assign({},t);class Qs{static defaults={};static datasetElementType=null;static dataElementType=null;constructor(t,e){this.chart=t,this._ctx=t.ctx,this.index=e,this._cachedDataOpts={},this._cachedMeta=this.getMeta(),this._type=this._cachedMeta.type,this.options=void 0,this._parsing=!1,this._data=void 0,this._objectData=void 0,this._sharedOptions=void 0,this._drawStart=void 0,this._drawCount=void 0,this.enableOptionSharing=!1,this.supportsDecimation=!1,this.$context=void 0,this._syncList=[],this.datasetElementType=new.target.datasetElementType,this.dataElementType=new.target.dataElementType,this.initialize()}initialize(){const t=this._cachedMeta;this.configure(),this.linkScales(),t._stacked=qs(t.vScale,t),this.addElements(),this.options.fill&&!this.chart.isPluginEnabled("filler")&&console.warn("Tried to use the 'fill' option without the 'Filler' plugin enabled. Please import and register the 'Filler' plugin and make sure it is not disabled in the options")}updateIndex(t){this.index!==t&&Ys(this._cachedMeta),this.index=t}linkScales(){const t=this.chart,e=this._cachedMeta,i=this.getDataset(),s=(t,e,i,s)=>"x"===t?e:"r"===t?s:i,n=e.xAxisID=de(i.xAxisID,Ks(t,"x")),o=e.yAxisID=de(i.yAxisID,Ks(t,"y")),a=e.rAxisID=de(i.rAxisID,Ks(t,"r")),r=e.indexAxis,l=e.iAxisID=s(r,n,o,a),c=e.vAxisID=s(r,o,n,a);e.xScale=this.getScaleForId(n),e.yScale=this.getScaleForId(o),e.rScale=this.getScaleForId(a),e.iScale=this.getScaleForId(l),e.vScale=this.getScaleForId(c)}getDataset(){return this.chart.data.datasets[this.index]}getMeta(){return this.chart.getDatasetMeta(this.index)}getScaleForId(t){return this.chart.scales[t]}_getOtherScale(t){const e=this._cachedMeta;return t===e.iScale?e.vScale:e.iScale}reset(){this._update("reset")}_destroy(){const t=this._cachedMeta;this._data&&Qe(this._data,this),t._stacked&&Ys(t)}_dataCheck(){const t=this.getDataset(),e=t.data||(t.data=[]),i=this._data;if(le(e)){const t=this._cachedMeta;this._data=function(t,e){const{iScale:i,vScale:s}=e,n="x"===i.axis?"x":"y",o="x"===s.axis?"x":"y",a=Object.keys(t),r=new Array(a.length);let l,c,h;for(l=0,c=a.length;l<c;++l)h=a[l],r[l]={[n]:h,[o]:t[h]};return r}(e,t)}else if(i!==e){if(i){Qe(i,this);const t=this._cachedMeta;Ys(t),t._parsed=[]}e&&Object.isExtensible(e)&&(n=this,(s=e)._chartjs?s._chartjs.listeners.push(n):(Object.defineProperty(s,"_chartjs",{configurable:!0,enumerable:!1,value:{listeners:[n]}}),Ze.forEach(t=>{const e="_onData"+ke(t),i=s[t];Object.defineProperty(s,t,{configurable:!0,enumerable:!1,value(...t){const n=i.apply(this,t);return s._chartjs.listeners.forEach(i=>{"function"==typeof i[e]&&i[e](...t)}),n}})}))),this._syncList=[],this._data=e}var s,n}addElements(){const t=this._cachedMeta;this._dataCheck(),this.datasetElementType&&(t.dataset=new this.datasetElementType)}buildOrUpdateElements(t){const e=this._cachedMeta,i=this.getDataset();let s=!1;this._dataCheck();const n=e._stacked;e._stacked=qs(e.vScale,e),e.stack!==i.stack&&(s=!0,Ys(e),e.stack=i.stack),this._resyncElements(t),(s||n!==e._stacked)&&(Us(this,e._parsed),e._stacked=qs(e.vScale,e))}configure(){const t=this.chart.config,e=t.datasetScopeKeys(this._type),i=t.getOptionScopes(this.getDataset(),e,!0);this.options=t.createResolver(i,this.getContext()),this._parsing=this.options.parsing,this._cachedDataOpts={}}parse(t,e){const{_cachedMeta:i,_data:s}=this,{iScale:n,_stacked:o}=i,a=n.axis;let r,l,c,h=0===t&&e===s.length||i._sorted,d=t>0&&i._parsed[t-1];if(!1===this._parsing)i._parsed=s,i._sorted=!0,c=s;else{c=re(s[t])?this.parseArrayData(i,s,t,e):le(s[t])?this.parseObjectData(i,s,t,e):this.parsePrimitiveData(i,s,t,e);const n=()=>null===l[a]||d&&l[a]<d[a];for(r=0;r<e;++r)i._parsed[r+t]=l=c[r],h&&(n()&&(h=!1),d=l);i._sorted=h}o&&Us(this,c)}parsePrimitiveData(t,e,i,s){const{iScale:n,vScale:o}=t,a=n.axis,r=o.axis,l=n.getLabels(),c=n===o,h=new Array(s);let d,u,p;for(d=0,u=s;d<u;++d)p=d+i,h[d]={[a]:c||n.parse(l[p],p),[r]:o.parse(e[p],p)};return h}parseArrayData(t,e,i,s){const{xScale:n,yScale:o}=t,a=new Array(s);let r,l,c,h;for(r=0,l=s;r<l;++r)c=r+i,h=e[c],a[r]={x:n.parse(h[0],c),y:o.parse(h[1],c)};return a}parseObjectData(t,e,i,s){const{xScale:n,yScale:o}=t,{xAxisKey:a="x",yAxisKey:r="y"}=this._parsing,l=new Array(s);let c,h,d,u;for(c=0,h=s;c<h;++c)d=c+i,u=e[d],l[c]={x:n.parse(we(u,a),d),y:o.parse(we(u,r),d)};return l}getParsed(t){return this._cachedMeta._parsed[t]}getDataElement(t){return this._cachedMeta.data[t]}applyStack(t,e,i){const s=this.chart,n=this._cachedMeta,o=e[t.axis];return Vs({keys:Ws(s,!0),values:e._stacks[t.axis]._visualValues},o,n.index,{mode:i})}updateRangeFromParsed(t,e,i,s){const n=i[e.axis];let o=null===n?NaN:n;const a=s&&i._stacks[e.axis];s&&a&&(s.values=a,o=Vs(s,n,this._cachedMeta.index)),t.min=Math.min(t.min,o),t.max=Math.max(t.max,o)}getMinMax(t,e){const i=this._cachedMeta,s=i._parsed,n=i._sorted&&t===i.iScale,o=s.length,a=this._getOtherScale(t),r=((t,e,i)=>t&&!e.hidden&&e._stacked&&{keys:Ws(i,!0),values:null})(e,i,this.chart),l={min:Number.POSITIVE_INFINITY,max:Number.NEGATIVE_INFINITY},{min:c,max:h}=function(t){const{min:e,max:i,minDefined:s,maxDefined:n}=t.getUserBounds();return{min:s?e:Number.NEGATIVE_INFINITY,max:n?i:Number.POSITIVE_INFINITY}}(a);let d,u;function p(){u=s[d];const e=u[a.axis];return!ce(u[t.axis])||c>e||h<e}for(d=0;d<o&&(p()||(this.updateRangeFromParsed(l,t,u,r),!n));++d);if(n)for(d=o-1;d>=0;--d)if(!p()){this.updateRangeFromParsed(l,t,u,r);break}return l}getAllParsedValues(t){const e=this._cachedMeta._parsed,i=[];let s,n,o;for(s=0,n=e.length;s<n;++s)o=e[s][t.axis],ce(o)&&i.push(o);return i}getMaxOverflow(){return!1}getLabelAndValue(t){const e=this._cachedMeta,i=e.iScale,s=e.vScale,n=this.getParsed(t);return{label:i?""+i.getLabelForValue(n[i.axis]):"",value:s?""+s.getLabelForValue(n[s.axis]):""}}_update(t){const e=this._cachedMeta;this.update(t||"default"),e._clip=function(t){let e,i,s,n;return le(t)?(e=t.top,i=t.right,s=t.bottom,n=t.left):e=i=s=n=t,{top:e,right:i,bottom:s,left:n,disabled:!1===t}}(de(this.options.clip,function(t,e,i){if(!1===i)return!1;const s=Bs(t,i),n=Bs(e,i);return{top:n.end,right:s.end,bottom:n.start,left:s.start}}(e.xScale,e.yScale,this.getMaxOverflow())))}update(t){}draw(){const t=this._ctx,e=this.chart,i=this._cachedMeta,s=i.data||[],n=e.chartArea,o=[],a=this._drawStart||0,r=this._drawCount||s.length-a,l=this.options.drawActiveElementsOnTop;let c;for(i.dataset&&i.dataset.draw(t,n,a,r),c=a;c<a+r;++c){const e=s[c];e.hidden||(e.active&&l?o.push(e):e.draw(t,n))}for(c=0;c<o.length;++c)o[c].draw(t,n)}getStyle(t,e){const i=e?"active":"default";return void 0===t&&this._cachedMeta.dataset?this.resolveDatasetElementOptions(i):this.resolveDataElementOptions(t||0,i)}getContext(t,e,i){const s=this.getDataset();let n;if(t>=0&&t<this._cachedMeta.data.length){const e=this._cachedMeta.data[t];n=e.$context||(e.$context=function(t,e,i){return Vi(t,{active:!1,dataIndex:e,parsed:void 0,raw:void 0,element:i,index:e,mode:"default",type:"data"})}(this.getContext(),t,e)),n.parsed=this.getParsed(t),n.raw=s.data[t],n.index=n.dataIndex=t}else n=this.$context||(this.$context=function(t,e){return Vi(t,{active:!1,dataset:void 0,datasetIndex:e,index:e,mode:"default",type:"dataset"})}(this.chart.getContext(),this.index)),n.dataset=s,n.index=n.datasetIndex=this.index;return n.active=!!e,n.mode=i,n}resolveDatasetElementOptions(t){return this._resolveElementOptions(this.datasetElementType.id,t)}resolveDataElementOptions(t,e){return this._resolveElementOptions(this.dataElementType.id,e,t)}_resolveElementOptions(t,e="default",i){const s="active"===e,n=this._cachedDataOpts,o=t+"-"+e,a=n[o],r=this.enableOptionSharing&&$e(i);if(a)return Zs(a,r);const l=this.chart.config,c=l.datasetElementScopeKeys(this._type,t),h=s?[`${t}Hover`,"hover",t,""]:[t,""],d=l.getOptionScopes(this.getDataset(),c),u=Object.keys(vi.elements[t]),p=l.resolveNamedOptions(d,u,()=>this.getContext(i,s,e),h);return p.$shared&&(p.$shared=r,n[o]=Object.freeze(Zs(p,r))),p}_resolveAnimations(t,e,i){const s=this.chart,n=this._cachedDataOpts,o=`animation-${e}`,a=n[o];if(a)return a;let r;if(!1!==s.options.animation){const s=this.chart.config,n=s.datasetAnimationScopeKeys(this._type,e),o=s.getOptionScopes(this.getDataset(),n);r=s.createResolver(o,this.getContext(t,i,e))}const l=new Hs(s,r&&r.animations);return r&&r._cacheable&&(n[o]=Object.freeze(l)),l}getSharedOptions(t){if(t.$shared)return this._sharedOptions||(this._sharedOptions=Object.assign({},t))}includeOptions(t,e){return!e||Xs(t)||this.chart._animationsDisabled}_getSharedOptions(t,e){const i=this.resolveDataElementOptions(t,e),s=this._sharedOptions,n=this.getSharedOptions(i),o=this.includeOptions(e,n)||n!==s;return this.updateSharedOptions(n,e,i),{sharedOptions:n,includeOptions:o}}updateElement(t,e,i,s){Xs(s)?Object.assign(t,i):this._resolveAnimations(e,s).update(t,i)}updateSharedOptions(t,e,i){t&&!Xs(e)&&this._resolveAnimations(void 0,e).update(t,i)}_setStyle(t,e,i,s){t.active=s;const n=this.getStyle(e,s);this._resolveAnimations(e,i,s).update(t,{options:!s&&this.getSharedOptions(n)||n})}removeHoverStyle(t,e,i){this._setStyle(t,i,"active",!1)}setHoverStyle(t,e,i){this._setStyle(t,i,"active",!0)}_removeDatasetHoverStyle(){const t=this._cachedMeta.dataset;t&&this._setStyle(t,void 0,"active",!1)}_setDatasetHoverStyle(){const t=this._cachedMeta.dataset;t&&this._setStyle(t,void 0,"active",!0)}_resyncElements(t){const e=this._data,i=this._cachedMeta.data;for(const[t,e,i]of this._syncList)this[t](e,i);this._syncList=[];const s=i.length,n=e.length,o=Math.min(n,s);o&&this.parse(0,o),n>s?this._insertElements(s,n-s,t):n<s&&this._removeElements(n,s-n)}_insertElements(t,e,i=!0){const s=this._cachedMeta,n=s.data,o=t+e;let a;const r=t=>{for(t.length+=e,a=t.length-1;a>=o;a--)t[a]=t[a-e]};for(r(n),a=t;a<o;++a)n[a]=new this.dataElementType;this._parsing&&r(s._parsed),this.parse(t,e),i&&this.updateElements(n,t,e,"reset")}updateElements(t,e,i,s){}_removeElements(t,e){const i=this._cachedMeta;if(this._parsing){const s=i._parsed.splice(t,e);i._stacked&&Ys(i,s)}i.data.splice(t,e)}_sync(t){if(this._parsing)this._syncList.push(t);else{const[e,i,s]=t;this[e](i,s)}this.chart._dataChanges.push([this.index,...t])}_onDataPush(){const t=arguments.length;this._sync(["_insertElements",this.getDataset().data.length-t,t])}_onDataPop(){this._sync(["_removeElements",this._cachedMeta.data.length-1,1])}_onDataShift(){this._sync(["_removeElements",0,1])}_onDataSplice(t,e){e&&this._sync(["_removeElements",t,e]);const i=arguments.length-2;i&&this._sync(["_insertElements",t,i])}_onDataUnshift(){this._sync(["_insertElements",0,arguments.length])}}class Js extends Qs{static id="line";static defaults={datasetElementType:"line",dataElementType:"point",showLine:!0,spanGaps:!1};static overrides={scales:{_index_:{type:"category"},_value_:{type:"linear"}}};initialize(){this.enableOptionSharing=!0,this.supportsDecimation=!0,super.initialize()}update(t){const e=this._cachedMeta,{dataset:i,data:s=[],_dataset:n}=e,o=this.chart._animationsDisabled;let{start:a,count:r}=function(t,e,i){const s=e.length;let n=0,o=s;if(t._sorted){const{iScale:a,vScale:r,_parsed:l}=t,c=t.dataset&&t.dataset.options?t.dataset.options.spanGaps:null,h=a.axis,{min:d,max:u,minDefined:p,maxDefined:g}=a.getUserBounds();if(p){if(n=Math.min(Ye(l,h,d).lo,i?s:Ye(e,h,a.getPixelForValue(d)).lo),c){const t=l.slice(0,n+1).reverse().findIndex(t=>!ae(t[r.axis]));n-=Math.max(0,t)}n=Ge(n,0,s-1)}if(g){let t=Math.max(Ye(l,a.axis,u,!0).hi+1,i?0:Ye(e,h,a.getPixelForValue(u),!0).hi+1);if(c){const e=l.slice(t-1).findIndex(t=>!ae(t[r.axis]));t+=Math.max(0,e)}o=Ge(t,n,s)-n}else o=s-n}return{start:n,count:o}}(e,s,o);this._drawStart=a,this._drawCount=r,function(t){const{xScale:e,yScale:i,_scaleRanges:s}=t,n={xmin:e.min,xmax:e.max,ymin:i.min,ymax:i.max};if(!s)return t._scaleRanges=n,!0;const o=s.xmin!==e.min||s.xmax!==e.max||s.ymin!==i.min||s.ymax!==i.max;return Object.assign(s,n),o}(e)&&(a=0,r=s.length),i._chart=this.chart,i._datasetIndex=this.index,i._decimated=!!n._decimated,i.points=s;const l=this.resolveDatasetElementOptions(t);this.options.showLine||(l.borderWidth=0),l.segment=this.options.segment,this.updateElement(i,void 0,{animated:!o,options:l},t),this.updateElements(s,a,r,t)}updateElements(t,e,i,s){const n="reset"===s,{iScale:o,vScale:a,_stacked:r,_dataset:l}=this._cachedMeta,{sharedOptions:c,includeOptions:h}=this._getSharedOptions(e,s),d=o.axis,u=a.axis,{spanGaps:p,segment:g}=this.options,f=Ne(p)?p:Number.POSITIVE_INFINITY,m=this.chart._animationsDisabled||n||"none"===s,b=e+i,_=t.length;let v=e>0&&this.getParsed(e-1);for(let i=0;i<_;++i){const p=t[i],_=m?p:{};if(i<e||i>=b){_.skip=!0;continue}const y=this.getParsed(i),x=ae(y[u]),w=_[d]=o.getPixelForValue(y[d],i),k=_[u]=n||x?a.getBasePixel():a.getPixelForValue(r?this.applyStack(a,y,r):y[u],i);_.skip=isNaN(w)||isNaN(k)||x,_.stop=i>0&&Math.abs(y[d]-v[d])>f,g&&(_.parsed=y,_.raw=l.data[i]),h&&(_.options=c||this.resolveDataElementOptions(i,p.active?"active":s)),m||this.updateElement(p,i,_,s),v=y}}getMaxOverflow(){const t=this._cachedMeta,e=t.dataset,i=e.options&&e.options.borderWidth||0,s=t.data||[];if(!s.length)return i;const n=s[0].size(this.resolveDataElementOptions(0)),o=s[s.length-1].size(this.resolveDataElementOptions(s.length-1));return Math.max(i,n,o)/2}draw(){const t=this._cachedMeta;t.dataset.updateControlPoints(this.chart.chartArea,t.iScale.axis),super.draw()}}function tn(t,e,i,s){const{controller:n,data:o,_sorted:a}=t,r=n._cachedMeta.iScale,l=t.dataset&&t.dataset.options?t.dataset.options.spanGaps:null;if(r&&e===r.axis&&"r"!==e&&a&&o.length){const a=r._reversePixels?Xe:Ye;if(!s){const s=a(o,e,i);if(l){const{vScale:e}=n._cachedMeta,{_parsed:i}=t,o=i.slice(0,s.lo+1).reverse().findIndex(t=>!ae(t[e.axis]));s.lo-=Math.max(0,o);const a=i.slice(s.hi).findIndex(t=>!ae(t[e.axis]));s.hi+=Math.max(0,a)}return s}if(n._sharedOptions){const t=o[0],s="function"==typeof t.getRange&&t.getRange(e);if(s){const t=a(o,e,i-s),n=a(o,e,i+s);return{lo:t.lo,hi:n.hi}}}}return{lo:0,hi:o.length-1}}function en(t,e,i,s,n){const o=t.getSortedVisibleDatasetMetas(),a=i[e];for(let t=0,i=o.length;t<i;++t){const{index:i,data:r}=o[t],{lo:l,hi:c}=tn(o[t],e,a,n);for(let t=l;t<=c;++t){const e=r[t];e.skip||s(e,i,t)}}}function sn(t,e,i,s,n){const o=[];if(!n&&!t.isPointInArea(e))return o;return en(t,i,e,function(i,a,r){(n||$i(i,t.chartArea,0))&&i.inRange(e.x,e.y,s)&&o.push({element:i,datasetIndex:a,index:r})},!0),o}function nn(t,e,i,s){let n=[];return en(t,i,e,function(t,i,o){const{startAngle:a,endAngle:r}=t.getProps(["startAngle","endAngle"],s),{angle:l}=function(t,e){const i=e.x-t.x,s=e.y-t.y,n=Math.sqrt(i*i+s*s);let o=Math.atan2(s,i);return o<-.5*Ce&&(o+=Ee),{angle:o,distance:n}}(t,{x:e.x,y:e.y});je(l,a,r)&&n.push({element:t,datasetIndex:i,index:o})}),n}function on(t,e,i,s,n,o){let a=[];const r=function(t){const e=-1!==t.indexOf("x"),i=-1!==t.indexOf("y");return function(t,s){const n=e?Math.abs(t.x-s.x):0,o=i?Math.abs(t.y-s.y):0;return Math.sqrt(Math.pow(n,2)+Math.pow(o,2))}}(i);let l=Number.POSITIVE_INFINITY;return en(t,i,e,function(i,c,h){const d=i.inRange(e.x,e.y,n);if(s&&!d)return;const u=i.getCenterPoint(n);if(!(!!o||t.isPointInArea(u))&&!d)return;const p=r(e,u);p<l?(a=[{element:i,datasetIndex:c,index:h}],l=p):p===l&&a.push({element:i,datasetIndex:c,index:h})}),a}function an(t,e,i,s,n,o){return o||t.isPointInArea(e)?"r"!==i||s?on(t,e,i,s,n,o):nn(t,e,i,n):[]}function rn(t,e,i,s,n){const o=[],a="x"===i?"inXRange":"inYRange";let r=!1;return en(t,i,e,(t,s,l)=>{t[a]&&t[a](e[i],n)&&(o.push({element:t,datasetIndex:s,index:l}),r=r||t.inRange(e.x,e.y,n))}),s&&!r?[]:o}var ln={modes:{index(t,e,i,s){const n=ms(e,t),o=i.axis||"x",a=i.includeInvisible||!1,r=i.intersect?sn(t,n,o,s,a):an(t,n,o,!1,s,a),l=[];return r.length?(t.getSortedVisibleDatasetMetas().forEach(t=>{const e=r[0].index,i=t.data[e];i&&!i.skip&&l.push({element:i,datasetIndex:t.index,index:e})}),l):[]},dataset(t,e,i,s){const n=ms(e,t),o=i.axis||"xy",a=i.includeInvisible||!1;let r=i.intersect?sn(t,n,o,s,a):an(t,n,o,!1,s,a);if(r.length>0){const e=r[0].datasetIndex,i=t.getDatasetMeta(e).data;r=[];for(let t=0;t<i.length;++t)r.push({element:i[t],datasetIndex:e,index:t})}return r},point:(t,e,i,s)=>sn(t,ms(e,t),i.axis||"xy",s,i.includeInvisible||!1),nearest(t,e,i,s){const n=ms(e,t),o=i.axis||"xy",a=i.includeInvisible||!1;return an(t,n,o,i.intersect,s,a)},x:(t,e,i,s)=>rn(t,ms(e,t),"x",i.intersect,s),y:(t,e,i,s)=>rn(t,ms(e,t),"y",i.intersect,s)}};const cn=["left","top","right","bottom"];function hn(t,e){return t.filter(t=>t.pos===e)}function dn(t,e){return t.filter(t=>-1===cn.indexOf(t.pos)&&t.box.axis===e)}function un(t,e){return t.sort((t,i)=>{const s=e?i:t,n=e?t:i;return s.weight===n.weight?s.index-n.index:s.weight-n.weight})}function pn(t,e){const i=function(t){const e={};for(const i of t){const{stack:t,pos:s,stackWeight:n}=i;if(!t||!cn.includes(s))continue;const o=e[t]||(e[t]={count:0,placed:0,weight:0,size:0});o.count++,o.weight+=n}return e}(t),{vBoxMaxWidth:s,hBoxMaxHeight:n}=e;let o,a,r;for(o=0,a=t.length;o<a;++o){r=t[o];const{fullSize:a}=r.box,l=i[r.stack],c=l&&r.stackWeight/l.weight;r.horizontal?(r.width=c?c*s:a&&e.availableWidth,r.height=n):(r.width=s,r.height=c?c*n:a&&e.availableHeight)}return i}function gn(t,e,i,s){return Math.max(t[i],e[i])+Math.max(t[s],e[s])}function fn(t,e){t.top=Math.max(t.top,e.top),t.left=Math.max(t.left,e.left),t.bottom=Math.max(t.bottom,e.bottom),t.right=Math.max(t.right,e.right)}function mn(t,e,i,s){const{pos:n,box:o}=i,a=t.maxPadding;if(!le(n)){i.size&&(t[n]-=i.size);const e=s[i.stack]||{size:0,count:1};e.size=Math.max(e.size,i.horizontal?o.height:o.width),i.size=e.size/e.count,t[n]+=i.size}o.getPadding&&fn(a,o.getPadding());const r=Math.max(0,e.outerWidth-gn(a,t,"left","right")),l=Math.max(0,e.outerHeight-gn(a,t,"top","bottom")),c=r!==t.w,h=l!==t.h;return t.w=r,t.h=l,i.horizontal?{same:c,other:h}:{same:h,other:c}}function bn(t,e){const i=e.maxPadding;function s(t){const s={left:0,top:0,right:0,bottom:0};return t.forEach(t=>{s[t]=Math.max(e[t],i[t])}),s}return s(t?["left","right"]:["top","bottom"])}function _n(t,e,i,s){const n=[];let o,a,r,l,c,h;for(o=0,a=t.length,c=0;o<a;++o){r=t[o],l=r.box,l.update(r.width||e.w,r.height||e.h,bn(r.horizontal,e));const{same:a,other:d}=mn(e,i,r,s);c|=a&&n.length,h=h||d,l.fullSize||n.push(r)}return c&&_n(n,e,i,s)||h}function vn(t,e,i,s,n){t.top=i,t.left=e,t.right=e+s,t.bottom=i+n,t.width=s,t.height=n}function yn(t,e,i,s){const n=i.padding;let{x:o,y:a}=e;for(const r of t){const t=r.box,l=s[r.stack]||{placed:0,weight:1},c=r.stackWeight/l.weight||1;if(r.horizontal){const s=e.w*c,o=l.size||t.height;$e(l.start)&&(a=l.start),t.fullSize?vn(t,n.left,a,i.outerWidth-n.right-n.left,o):vn(t,e.left+l.placed,a,s,o),l.start=a,l.placed+=s,a=t.bottom}else{const s=e.h*c,a=l.size||t.width;$e(l.start)&&(o=l.start),t.fullSize?vn(t,o,n.top,a,i.outerHeight-n.bottom-n.top):vn(t,o,e.top+l.placed,a,s),l.start=o,l.placed+=s,o=t.right}}e.x=o,e.y=a}var xn={addBox(t,e){t.boxes||(t.boxes=[]),e.fullSize=e.fullSize||!1,e.position=e.position||"top",e.weight=e.weight||0,e._layers=e._layers||function(){return[{z:0,draw(t){e.draw(t)}}]},t.boxes.push(e)},removeBox(t,e){const i=t.boxes?t.boxes.indexOf(e):-1;-1!==i&&t.boxes.splice(i,1)},configure(t,e,i){e.fullSize=i.fullSize,e.position=i.position,e.weight=i.weight},update(t,e,i,s){if(!t)return;const n=Ni(t.options.layout.padding),o=Math.max(e-n.width,0),a=Math.max(i-n.height,0),r=function(t){const e=function(t){const e=[];let i,s,n,o,a,r;for(i=0,s=(t||[]).length;i<s;++i)n=t[i],({position:o,options:{stack:a,stackWeight:r=1}}=n),e.push({index:i,box:n,pos:o,horizontal:n.isHorizontal(),weight:n.weight,stack:a&&o+a,stackWeight:r});return e}(t),i=un(e.filter(t=>t.box.fullSize),!0),s=un(hn(e,"left"),!0),n=un(hn(e,"right")),o=un(hn(e,"top"),!0),a=un(hn(e,"bottom")),r=dn(e,"x"),l=dn(e,"y");return{fullSize:i,leftAndTop:s.concat(o),rightAndBottom:n.concat(l).concat(a).concat(r),chartArea:hn(e,"chartArea"),vertical:s.concat(n).concat(l),horizontal:o.concat(a).concat(r)}}(t.boxes),l=r.vertical,c=r.horizontal;pe(t.boxes,t=>{"function"==typeof t.beforeLayout&&t.beforeLayout()});const h=l.reduce((t,e)=>e.box.options&&!1===e.box.options.display?t:t+1,0)||1,d=Object.freeze({outerWidth:e,outerHeight:i,padding:n,availableWidth:o,availableHeight:a,vBoxMaxWidth:o/2/h,hBoxMaxHeight:a/2}),u=Object.assign({},n);fn(u,Ni(s));const p=Object.assign({maxPadding:u,w:o,h:a,x:n.left,y:n.top},n),g=pn(l.concat(c),d);_n(r.fullSize,p,d,g),_n(l,p,d,g),_n(c,p,d,g)&&_n(l,p,d,g),function(t){const e=t.maxPadding;function i(i){const s=Math.max(e[i]-t[i],0);return t[i]+=s,s}t.y+=i("top"),t.x+=i("left"),i("right"),i("bottom")}(p),yn(r.leftAndTop,p,d,g),p.x+=p.w,p.y+=p.h,yn(r.rightAndBottom,p,d,g),t.chartArea={left:p.left,top:p.top,right:p.left+p.w,bottom:p.top+p.h,height:p.h,width:p.w},pe(r.chartArea,e=>{const i=e.box;Object.assign(i,t.chartArea),i.update(p.w,p.h,{left:0,top:0,right:0,bottom:0})})}};class wn{acquireContext(t,e){}releaseContext(t){return!1}addEventListener(t,e,i){}removeEventListener(t,e,i){}getDevicePixelRatio(){return 1}getMaximumSize(t,e,i,s){return e=Math.max(0,e||t.width),i=i||t.height,{width:e,height:Math.max(0,s?Math.floor(e/s):i)}}isAttached(t){return!0}updateConfig(t){}}class kn extends wn{acquireContext(t){return t&&t.getContext&&t.getContext("2d")||null}updateConfig(t){t.options.animation=!1}}const $n="$chartjs",Sn={touchstart:"mousedown",touchmove:"mousemove",touchend:"mouseup",pointerenter:"mouseenter",pointerdown:"mousedown",pointermove:"mousemove",pointerup:"mouseup",pointerleave:"mouseout",pointerout:"mouseout"},Mn=t=>null===t||""===t;const Cn=!!ys&&{passive:!0};function En(t,e,i){t&&t.canvas&&t.canvas.removeEventListener(e,i,Cn)}function Tn(t,e){for(const i of t)if(i===e||i.contains(e))return!0}function An(t,e,i){const s=t.canvas,n=new MutationObserver(t=>{let e=!1;for(const i of t)e=e||Tn(i.addedNodes,s),e=e&&!Tn(i.removedNodes,s);e&&i()});return n.observe(document,{childList:!0,subtree:!0}),n}function Pn(t,e,i){const s=t.canvas,n=new MutationObserver(t=>{let e=!1;for(const i of t)e=e||Tn(i.removedNodes,s),e=e&&!Tn(i.addedNodes,s);e&&i()});return n.observe(document,{childList:!0,subtree:!0}),n}const In=new Map;let Dn=0;function zn(){const t=window.devicePixelRatio;t!==Dn&&(Dn=t,In.forEach((e,i)=>{i.currentDevicePixelRatio!==t&&e()}))}function On(t,e,i){const s=t.canvas,n=s&&ds(s);if(!n)return;const o=ti((t,e)=>{const s=n.clientWidth;i(t,e),s<n.clientWidth&&i()},window),a=new ResizeObserver(t=>{const e=t[0],i=e.contentRect.width,s=e.contentRect.height;0===i&&0===s||o(i,s)});return a.observe(n),function(t,e){In.size||window.addEventListener("resize",zn),In.set(t,e)}(t,o),a}function Rn(t,e,i){i&&i.disconnect(),"resize"===e&&function(t){In.delete(t),In.size||window.removeEventListener("resize",zn)}(t)}function Fn(t,e,i){const s=t.canvas,n=ti(e=>{null!==t.ctx&&i(function(t,e){const i=Sn[t.type]||t.type,{x:s,y:n}=ms(t,e);return{type:i,chart:e,native:t,x:void 0!==s?s:null,y:void 0!==n?n:null}}(e,t))},t);return function(t,e,i){t&&t.addEventListener(e,i,Cn)}(s,e,n),n}class Ln extends wn{acquireContext(t,e){const i=t&&t.getContext&&t.getContext("2d");return i&&i.canvas===t?(function(t,e){const i=t.style,s=t.getAttribute("height"),n=t.getAttribute("width");if(t[$n]={initial:{height:s,width:n,style:{display:i.display,height:i.height,width:i.width}}},i.display=i.display||"block",i.boxSizing=i.boxSizing||"border-box",Mn(n)){const e=xs(t,"width");void 0!==e&&(t.width=e)}if(Mn(s))if(""===t.style.height)t.height=t.width/(e||2);else{const e=xs(t,"height");void 0!==e&&(t.height=e)}}(t,e),i):null}releaseContext(t){const e=t.canvas;if(!e[$n])return!1;const i=e[$n].initial;["height","width"].forEach(t=>{const s=i[t];ae(s)?e.removeAttribute(t):e.setAttribute(t,s)});const s=i.style||{};return Object.keys(s).forEach(t=>{e.style[t]=s[t]}),e.width=e.width,delete e[$n],!0}addEventListener(t,e,i){this.removeEventListener(t,e);const s=t.$proxies||(t.$proxies={}),n={attach:An,detach:Pn,resize:On}[e]||Fn;s[e]=n(t,e,i)}removeEventListener(t,e){const i=t.$proxies||(t.$proxies={}),s=i[e];if(!s)return;({attach:Rn,detach:Rn,resize:Rn}[e]||En)(t,e,s),i[e]=void 0}getDevicePixelRatio(){return window.devicePixelRatio}getMaximumSize(t,e,i,s){return _s(t,e,i,s)}isAttached(t){const e=t&&ds(t);return!(!e||!e.isConnected)}}class Nn{static defaults={};static defaultRoutes=void 0;x;y;active=!1;options;$animations;tooltipPosition(t){const{x:e,y:i}=this.getProps(["x","y"],t);return{x:e,y:i}}hasValue(){return Ne(this.x)&&Ne(this.y)}getProps(t,e){const i=this.$animations;if(!e||!i)return this;const s={};return t.forEach(t=>{s[t]=i[t]&&i[t].active()?i[t]._to:this[t]}),s}}function Hn(t,e){const i=t.options.ticks,s=function(t){const e=t.options.offset,i=t._tickSize(),s=t._length/i+(e?0:1),n=t._maxLength/i;return Math.floor(Math.min(s,n))}(t),n=Math.min(i.maxTicksLimit||s,s),o=i.major.enabled?function(t){const e=[];let i,s;for(i=0,s=t.length;i<s;i++)t[i].major&&e.push(i);return e}(e):[],a=o.length,r=o[0],l=o[a-1],c=[];if(a>n)return function(t,e,i,s){let n,o=0,a=i[0];for(s=Math.ceil(s),n=0;n<t.length;n++)n===a&&(e.push(t[n]),o++,a=i[o*s])}(e,c,o,a/n),c;const h=function(t,e,i){const s=function(t){const e=t.length;let i,s;if(e<2)return!1;for(s=t[0],i=1;i<e;++i)if(t[i]-t[i-1]!==s)return!1;return s}(t),n=e.length/i;if(!s)return Math.max(n,1);const o=function(t){const e=[],i=Math.sqrt(t);let s;for(s=1;s<i;s++)t%s===0&&(e.push(s),e.push(t/s));return i===(0|i)&&e.push(i),e.sort((t,e)=>t-e).pop(),e}(s);for(let t=0,e=o.length-1;t<e;t++){const e=o[t];if(e>n)return e}return Math.max(n,1)}(o,e,n);if(a>0){let t,i;const s=a>1?Math.round((l-r)/(a-1)):null;for(Bn(e,c,h,ae(s)?0:r-s,r),t=0,i=a-1;t<i;t++)Bn(e,c,h,o[t],o[t+1]);return Bn(e,c,h,l,ae(s)?e.length:l+s),c}return Bn(e,c,h),c}function Bn(t,e,i,s,n){const o=de(s,0),a=Math.min(de(n,t.length),t.length);let r,l,c,h=0;for(i=Math.ceil(i),n&&(r=n-s,i=r/Math.floor(r/i)),c=o;c<0;)h++,c=Math.round(o+h*i);for(l=Math.max(o,0);l<a;l++)l===c&&(e.push(t[l]),h++,c=Math.round(o+h*i))}const Wn=(t,e,i)=>"top"===e||"left"===e?t[e]+i:t[e]-i,Vn=(t,e)=>Math.min(e||t,t);function qn(t,e){const i=[],s=t.length/e,n=t.length;let o=0;for(;o<n;o+=s)i.push(t[Math.floor(o)]);return i}function jn(t,e,i){const s=t.ticks.length,n=Math.min(e,s-1),o=t._startPixel,a=t._endPixel,r=1e-6;let l,c=t.getPixelForTick(n);if(!(i&&(l=1===s?Math.max(c-o,a-c):0===e?(t.getPixelForTick(1)-c)/2:(c-t.getPixelForTick(n-1))/2,c+=n<e?l:-l,c<o-r||c>a+r)))return c}function Gn(t){return t.drawTicks?t.tickLength:0}function Un(t,e){if(!t.display)return 0;const i=Hi(t.font,e),s=Ni(t.padding);return(re(t.text)?t.text.length:1)*i.lineHeight+s.height}function Kn(t,e,i){let s=(t=>"start"===t?"left":"end"===t?"right":"center")(t);return(i&&"right"!==e||!i&&"right"===e)&&(s=(t=>"left"===t?"right":"right"===t?"left":t)(s)),s}class Yn extends Nn{constructor(t){super(),this.id=t.id,this.type=t.type,this.options=void 0,this.ctx=t.ctx,this.chart=t.chart,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.width=void 0,this.height=void 0,this._margins={left:0,right:0,top:0,bottom:0},this.maxWidth=void 0,this.maxHeight=void 0,this.paddingTop=void 0,this.paddingBottom=void 0,this.paddingLeft=void 0,this.paddingRight=void 0,this.axis=void 0,this.labelRotation=void 0,this.min=void 0,this.max=void 0,this._range=void 0,this.ticks=[],this._gridLineItems=null,this._labelItems=null,this._labelSizes=null,this._length=0,this._maxLength=0,this._longestTextCache={},this._startPixel=void 0,this._endPixel=void 0,this._reversePixels=!1,this._userMax=void 0,this._userMin=void 0,this._suggestedMax=void 0,this._suggestedMin=void 0,this._ticksLength=0,this._borderValue=0,this._cache={},this._dataLimitsCached=!1,this.$context=void 0}init(t){this.options=t.setContext(this.getContext()),this.axis=t.axis,this._userMin=this.parse(t.min),this._userMax=this.parse(t.max),this._suggestedMin=this.parse(t.suggestedMin),this._suggestedMax=this.parse(t.suggestedMax)}parse(t,e){return t}getUserBounds(){let{_userMin:t,_userMax:e,_suggestedMin:i,_suggestedMax:s}=this;return t=he(t,Number.POSITIVE_INFINITY),e=he(e,Number.NEGATIVE_INFINITY),i=he(i,Number.POSITIVE_INFINITY),s=he(s,Number.NEGATIVE_INFINITY),{min:he(t,i),max:he(e,s),minDefined:ce(t),maxDefined:ce(e)}}getMinMax(t){let e,{min:i,max:s,minDefined:n,maxDefined:o}=this.getUserBounds();if(n&&o)return{min:i,max:s};const a=this.getMatchingVisibleMetas();for(let r=0,l=a.length;r<l;++r)e=a[r].controller.getMinMax(this,t),n||(i=Math.min(i,e.min)),o||(s=Math.max(s,e.max));return i=o&&i>s?s:i,s=n&&i>s?i:s,{min:he(i,he(s,i)),max:he(s,he(i,s))}}getPadding(){return{left:this.paddingLeft||0,top:this.paddingTop||0,right:this.paddingRight||0,bottom:this.paddingBottom||0}}getTicks(){return this.ticks}getLabels(){const t=this.chart.data;return this.options.labels||(this.isHorizontal()?t.xLabels:t.yLabels)||t.labels||[]}getLabelItems(t=this.chart.chartArea){return this._labelItems||(this._labelItems=this._computeLabelItems(t))}beforeLayout(){this._cache={},this._dataLimitsCached=!1}beforeUpdate(){ue(this.options.beforeUpdate,[this])}update(t,e,i){const{beginAtZero:s,grace:n,ticks:o}=this.options,a=o.sampleSize;this.beforeUpdate(),this.maxWidth=t,this.maxHeight=e,this._margins=i=Object.assign({left:0,right:0,top:0,bottom:0},i),this.ticks=null,this._labelSizes=null,this._gridLineItems=null,this._labelItems=null,this.beforeSetDimensions(),this.setDimensions(),this.afterSetDimensions(),this._maxLength=this.isHorizontal()?this.width+i.left+i.right:this.height+i.top+i.bottom,this._dataLimitsCached||(this.beforeDataLimits(),this.determineDataLimits(),this.afterDataLimits(),this._range=Wi(this,n,s),this._dataLimitsCached=!0),this.beforeBuildTicks(),this.ticks=this.buildTicks()||[],this.afterBuildTicks();const r=a<this.ticks.length;this._convertTicksToLabels(r?qn(this.ticks,a):this.ticks),this.configure(),this.beforeCalculateLabelRotation(),this.calculateLabelRotation(),this.afterCalculateLabelRotation(),o.display&&(o.autoSkip||"auto"===o.source)&&(this.ticks=Hn(this,this.ticks),this._labelSizes=null,this.afterAutoSkip()),r&&this._convertTicksToLabels(this.ticks),this.beforeFit(),this.fit(),this.afterFit(),this.afterUpdate()}configure(){let t,e,i=this.options.reverse;this.isHorizontal()?(t=this.left,e=this.right):(t=this.top,e=this.bottom,i=!i),this._startPixel=t,this._endPixel=e,this._reversePixels=i,this._length=e-t,this._alignToPixels=this.options.alignToPixels}afterUpdate(){ue(this.options.afterUpdate,[this])}beforeSetDimensions(){ue(this.options.beforeSetDimensions,[this])}setDimensions(){this.isHorizontal()?(this.width=this.maxWidth,this.left=0,this.right=this.width):(this.height=this.maxHeight,this.top=0,this.bottom=this.height),this.paddingLeft=0,this.paddingTop=0,this.paddingRight=0,this.paddingBottom=0}afterSetDimensions(){ue(this.options.afterSetDimensions,[this])}_callHooks(t){this.chart.notifyPlugins(t,this.getContext()),ue(this.options[t],[this])}beforeDataLimits(){this._callHooks("beforeDataLimits")}determineDataLimits(){}afterDataLimits(){this._callHooks("afterDataLimits")}beforeBuildTicks(){this._callHooks("beforeBuildTicks")}buildTicks(){return[]}afterBuildTicks(){this._callHooks("afterBuildTicks")}beforeTickToLabelConversion(){ue(this.options.beforeTickToLabelConversion,[this])}generateTickLabels(t){const e=this.options.ticks;let i,s,n;for(i=0,s=t.length;i<s;i++)n=t[i],n.label=ue(e.callback,[n.value,i,t],this)}afterTickToLabelConversion(){ue(this.options.afterTickToLabelConversion,[this])}beforeCalculateLabelRotation(){ue(this.options.beforeCalculateLabelRotation,[this])}calculateLabelRotation(){const t=this.options,e=t.ticks,i=Vn(this.ticks.length,t.ticks.maxTicksLimit),s=e.minRotation||0,n=e.maxRotation;let o,a,r,l=s;if(!this._isVisible()||!e.display||s>=n||i<=1||!this.isHorizontal())return void(this.labelRotation=s);const c=this._getLabelSizes(),h=c.widest.width,d=c.highest.height,u=Ge(this.chart.width-h,0,this.maxWidth);o=t.offset?this.maxWidth/i:u/(i-1),h+6>o&&(o=u/(i-(t.offset?.5:1)),a=this.maxHeight-Gn(t.grid)-e.padding-Un(t.title,this.chart.options.font),r=Math.sqrt(h*h+d*d),l=Math.min(Math.asin(Ge((c.highest.height+6)/o,-1,1)),Math.asin(Ge(a/r,-1,1))-Math.asin(Ge(d/r,-1,1)))*(180/Ce),l=Math.max(s,Math.min(n,l))),this.labelRotation=l}afterCalculateLabelRotation(){ue(this.options.afterCalculateLabelRotation,[this])}afterAutoSkip(){}beforeFit(){ue(this.options.beforeFit,[this])}fit(){const t={width:0,height:0},{chart:e,options:{ticks:i,title:s,grid:n}}=this,o=this._isVisible(),a=this.isHorizontal();if(o){const o=Un(s,e.options.font);if(a?(t.width=this.maxWidth,t.height=Gn(n)+o):(t.height=this.maxHeight,t.width=Gn(n)+o),i.display&&this.ticks.length){const{first:e,last:s,widest:n,highest:o}=this._getLabelSizes(),r=2*i.padding,l=He(this.labelRotation),c=Math.cos(l),h=Math.sin(l);if(a){const e=i.mirror?0:h*n.width+c*o.height;t.height=Math.min(this.maxHeight,t.height+e+r)}else{const e=i.mirror?0:c*n.width+h*o.height;t.width=Math.min(this.maxWidth,t.width+e+r)}this._calculatePadding(e,s,h,c)}}this._handleMargins(),a?(this.width=this._length=e.width-this._margins.left-this._margins.right,this.height=t.height):(this.width=t.width,this.height=this._length=e.height-this._margins.top-this._margins.bottom)}_calculatePadding(t,e,i,s){const{ticks:{align:n,padding:o},position:a}=this.options,r=0!==this.labelRotation,l="top"!==a&&"x"===this.axis;if(this.isHorizontal()){const a=this.getPixelForTick(0)-this.left,c=this.right-this.getPixelForTick(this.ticks.length-1);let h=0,d=0;r?l?(h=s*t.width,d=i*e.height):(h=i*t.height,d=s*e.width):"start"===n?d=e.width:"end"===n?h=t.width:"inner"!==n&&(h=t.width/2,d=e.width/2),this.paddingLeft=Math.max((h-a+o)*this.width/(this.width-a),0),this.paddingRight=Math.max((d-c+o)*this.width/(this.width-c),0)}else{let i=e.height/2,s=t.height/2;"start"===n?(i=0,s=t.height):"end"===n&&(i=e.height,s=0),this.paddingTop=i+o,this.paddingBottom=s+o}}_handleMargins(){this._margins&&(this._margins.left=Math.max(this.paddingLeft,this._margins.left),this._margins.top=Math.max(this.paddingTop,this._margins.top),this._margins.right=Math.max(this.paddingRight,this._margins.right),this._margins.bottom=Math.max(this.paddingBottom,this._margins.bottom))}afterFit(){ue(this.options.afterFit,[this])}isHorizontal(){const{axis:t,position:e}=this.options;return"top"===e||"bottom"===e||"x"===t}isFullSize(){return this.options.fullSize}_convertTicksToLabels(t){let e,i;for(this.beforeTickToLabelConversion(),this.generateTickLabels(t),e=0,i=t.length;e<i;e++)ae(t[e].label)&&(t.splice(e,1),i--,e--);this.afterTickToLabelConversion()}_getLabelSizes(){let t=this._labelSizes;if(!t){const e=this.options.ticks.sampleSize;let i=this.ticks;e<i.length&&(i=qn(i,e)),this._labelSizes=t=this._computeLabelSizes(i,i.length,this.options.ticks.maxTicksLimit)}return t}_computeLabelSizes(t,e,i){const{ctx:s,_longestTextCache:n}=this,o=[],a=[],r=Math.floor(e/Vn(e,i));let l,c,h,d,u,p,g,f,m,b,_,v=0,y=0;for(l=0;l<e;l+=r){if(d=t[l].label,u=this._resolveTickFontOptions(l),s.font=p=u.string,g=n[p]=n[p]||{data:{},gc:[]},f=u.lineHeight,m=b=0,ae(d)||re(d)){if(re(d))for(c=0,h=d.length;c<h;++c)_=d[c],ae(_)||re(_)||(m=yi(s,g.data,g.gc,m,_),b+=f)}else m=yi(s,g.data,g.gc,m,d),b=f;o.push(m),a.push(b),v=Math.max(m,v),y=Math.max(b,y)}!function(t,e){pe(t,t=>{const i=t.gc,s=i.length/2;let n;if(s>e){for(n=0;n<s;++n)delete t.data[i[n]];i.splice(0,s)}})}(n,e);const x=o.indexOf(v),w=a.indexOf(y),k=t=>({width:o[t]||0,height:a[t]||0});return{first:k(0),last:k(e-1),widest:k(x),highest:k(w),widths:o,heights:a}}getLabelForValue(t){return t}getPixelForValue(t,e){return NaN}getValueForPixel(t){}getPixelForTick(t){const e=this.ticks;return t<0||t>e.length-1?null:this.getPixelForValue(e[t].value)}getPixelForDecimal(t){this._reversePixels&&(t=1-t);const e=this._startPixel+t*this._length;return Ge(this._alignToPixels?xi(this.chart,e,0):e,-32768,32767)}getDecimalForPixel(t){const e=(t-this._startPixel)/this._length;return this._reversePixels?1-e:e}getBasePixel(){return this.getPixelForValue(this.getBaseValue())}getBaseValue(){const{min:t,max:e}=this;return t<0&&e<0?e:t>0&&e>0?t:0}getContext(t){const e=this.ticks||[];if(t>=0&&t<e.length){const i=e[t];return i.$context||(i.$context=function(t,e,i){return Vi(t,{tick:i,index:e,type:"tick"})}(this.getContext(),t,i))}return this.$context||(this.$context=Vi(this.chart.getContext(),{scale:this,type:"scale"}))}_tickSize(){const t=this.options.ticks,e=He(this.labelRotation),i=Math.abs(Math.cos(e)),s=Math.abs(Math.sin(e)),n=this._getLabelSizes(),o=t.autoSkipPadding||0,a=n?n.widest.width+o:0,r=n?n.highest.height+o:0;return this.isHorizontal()?r*i>a*s?a/i:r/s:r*s<a*i?r/i:a/s}_isVisible(){const t=this.options.display;return"auto"!==t?!!t:this.getMatchingVisibleMetas().length>0}_computeGridLineItems(t){const e=this.axis,i=this.chart,s=this.options,{grid:n,position:o,border:a}=s,r=n.offset,l=this.isHorizontal(),c=this.ticks.length+(r?1:0),h=Gn(n),d=[],u=a.setContext(this.getContext()),p=u.display?u.width:0,g=p/2,f=function(t){return xi(i,t,p)};let m,b,_,v,y,x,w,k,$,S,M,C;if("top"===o)m=f(this.bottom),x=this.bottom-h,k=m-g,S=f(t.top)+g,C=t.bottom;else if("bottom"===o)m=f(this.top),S=t.top,C=f(t.bottom)-g,x=m+g,k=this.top+h;else if("left"===o)m=f(this.right),y=this.right-h,w=m-g,$=f(t.left)+g,M=t.right;else if("right"===o)m=f(this.left),$=t.left,M=f(t.right)-g,y=m+g,w=this.left+h;else if("x"===e){if("center"===o)m=f((t.top+t.bottom)/2+.5);else if(le(o)){const t=Object.keys(o)[0],e=o[t];m=f(this.chart.scales[t].getPixelForValue(e))}S=t.top,C=t.bottom,x=m+g,k=x+h}else if("y"===e){if("center"===o)m=f((t.left+t.right)/2);else if(le(o)){const t=Object.keys(o)[0],e=o[t];m=f(this.chart.scales[t].getPixelForValue(e))}y=m-g,w=y-h,$=t.left,M=t.right}const E=de(s.ticks.maxTicksLimit,c),T=Math.max(1,Math.ceil(c/E));for(b=0;b<c;b+=T){const t=this.getContext(b),e=n.setContext(t),s=a.setContext(t),o=e.lineWidth,c=e.color,h=s.dash||[],u=s.dashOffset,p=e.tickWidth,g=e.tickColor,f=e.tickBorderDash||[],m=e.tickBorderDashOffset;_=jn(this,b,r),void 0!==_&&(v=xi(i,_,o),l?y=w=$=M=v:x=k=S=C=v,d.push({tx1:y,ty1:x,tx2:w,ty2:k,x1:$,y1:S,x2:M,y2:C,width:o,color:c,borderDash:h,borderDashOffset:u,tickWidth:p,tickColor:g,tickBorderDash:f,tickBorderDashOffset:m}))}return this._ticksLength=c,this._borderValue=m,d}_computeLabelItems(t){const e=this.axis,i=this.options,{position:s,ticks:n}=i,o=this.isHorizontal(),a=this.ticks,{align:r,crossAlign:l,padding:c,mirror:h}=n,d=Gn(i.grid),u=d+c,p=h?-c:u,g=-He(this.labelRotation),f=[];let m,b,_,v,y,x,w,k,$,S,M,C,E="middle";if("top"===s)x=this.bottom-p,w=this._getXAxisLabelAlignment();else if("bottom"===s)x=this.top+p,w=this._getXAxisLabelAlignment();else if("left"===s){const t=this._getYAxisLabelAlignment(d);w=t.textAlign,y=t.x}else if("right"===s){const t=this._getYAxisLabelAlignment(d);w=t.textAlign,y=t.x}else if("x"===e){if("center"===s)x=(t.top+t.bottom)/2+u;else if(le(s)){const t=Object.keys(s)[0],e=s[t];x=this.chart.scales[t].getPixelForValue(e)+u}w=this._getXAxisLabelAlignment()}else if("y"===e){if("center"===s)y=(t.left+t.right)/2-u;else if(le(s)){const t=Object.keys(s)[0],e=s[t];y=this.chart.scales[t].getPixelForValue(e)}w=this._getYAxisLabelAlignment(d).textAlign}"y"===e&&("start"===r?E="top":"end"===r&&(E="bottom"));const T=this._getLabelSizes();for(m=0,b=a.length;m<b;++m){_=a[m],v=_.label;const t=n.setContext(this.getContext(m));k=this.getPixelForTick(m)+n.labelOffset,$=this._resolveTickFontOptions(m),S=$.lineHeight,M=re(v)?v.length:1;const e=M/2,i=t.color,r=t.textStrokeColor,c=t.textStrokeWidth;let d,u=w;if(o?(y=k,"inner"===w&&(u=m===b-1?this.options.reverse?"left":"right":0===m?this.options.reverse?"right":"left":"center"),C="top"===s?"near"===l||0!==g?-M*S+S/2:"center"===l?-T.highest.height/2-e*S+S:-T.highest.height+S/2:"near"===l||0!==g?S/2:"center"===l?T.highest.height/2-e*S:T.highest.height-M*S,h&&(C*=-1),0===g||t.showLabelBackdrop||(y+=S/2*Math.sin(g))):(x=k,C=(1-M)*S/2),t.showLabelBackdrop){const e=Ni(t.backdropPadding),i=T.heights[m],s=T.widths[m];let n=C-e.top,o=0-e.left;switch(E){case"middle":n-=i/2;break;case"bottom":n-=i}switch(w){case"center":o-=s/2;break;case"right":o-=s;break;case"inner":m===b-1?o-=s:m>0&&(o-=s/2)}d={left:o,top:n,width:s+e.width,height:i+e.height,color:t.backdropColor}}f.push({label:v,font:$,textOffset:C,options:{rotation:g,color:i,strokeColor:r,strokeWidth:c,textAlign:u,textBaseline:E,translation:[y,x],backdrop:d}})}return f}_getXAxisLabelAlignment(){const{position:t,ticks:e}=this.options;if(-He(this.labelRotation))return"top"===t?"left":"right";let i="center";return"start"===e.align?i="left":"end"===e.align?i="right":"inner"===e.align&&(i="inner"),i}_getYAxisLabelAlignment(t){const{position:e,ticks:{crossAlign:i,mirror:s,padding:n}}=this.options,o=t+n,a=this._getLabelSizes().widest.width;let r,l;return"left"===e?s?(l=this.right+n,"near"===i?r="left":"center"===i?(r="center",l+=a/2):(r="right",l+=a)):(l=this.right-o,"near"===i?r="right":"center"===i?(r="center",l-=a/2):(r="left",l=this.left)):"right"===e?s?(l=this.left+n,"near"===i?r="right":"center"===i?(r="center",l-=a/2):(r="left",l-=a)):(l=this.left+o,"near"===i?r="left":"center"===i?(r="center",l+=a/2):(r="right",l=this.right)):r="right",{textAlign:r,x:l}}_computeLabelArea(){if(this.options.ticks.mirror)return;const t=this.chart,e=this.options.position;return"left"===e||"right"===e?{top:0,left:this.left,bottom:t.height,right:this.right}:"top"===e||"bottom"===e?{top:this.top,left:0,bottom:this.bottom,right:t.width}:void 0}drawBackground(){const{ctx:t,options:{backgroundColor:e},left:i,top:s,width:n,height:o}=this;e&&(t.save(),t.fillStyle=e,t.fillRect(i,s,n,o),t.restore())}getLineWidthForValue(t){const e=this.options.grid;if(!this._isVisible()||!e.display)return 0;const i=this.ticks.findIndex(e=>e.value===t);if(i>=0){return e.setContext(this.getContext(i)).lineWidth}return 0}drawGrid(t){const e=this.options.grid,i=this.ctx,s=this._gridLineItems||(this._gridLineItems=this._computeGridLineItems(t));let n,o;const a=(t,e,s)=>{s.width&&s.color&&(i.save(),i.lineWidth=s.width,i.strokeStyle=s.color,i.setLineDash(s.borderDash||[]),i.lineDashOffset=s.borderDashOffset,i.beginPath(),i.moveTo(t.x,t.y),i.lineTo(e.x,e.y),i.stroke(),i.restore())};if(e.display)for(n=0,o=s.length;n<o;++n){const t=s[n];e.drawOnChartArea&&a({x:t.x1,y:t.y1},{x:t.x2,y:t.y2},t),e.drawTicks&&a({x:t.tx1,y:t.ty1},{x:t.tx2,y:t.ty2},{color:t.tickColor,width:t.tickWidth,borderDash:t.tickBorderDash,borderDashOffset:t.tickBorderDashOffset})}}drawBorder(){const{chart:t,ctx:e,options:{border:i,grid:s}}=this,n=i.setContext(this.getContext()),o=i.display?n.width:0;if(!o)return;const a=s.setContext(this.getContext(0)).lineWidth,r=this._borderValue;let l,c,h,d;this.isHorizontal()?(l=xi(t,this.left,o)-o/2,c=xi(t,this.right,a)+a/2,h=d=r):(h=xi(t,this.top,o)-o/2,d=xi(t,this.bottom,a)+a/2,l=c=r),e.save(),e.lineWidth=n.width,e.strokeStyle=n.color,e.beginPath(),e.moveTo(l,h),e.lineTo(c,d),e.stroke(),e.restore()}drawLabels(t){if(!this.options.ticks.display)return;const e=this.ctx,i=this._computeLabelArea();i&&Si(e,i);const s=this.getLabelItems(t);for(const t of s){const i=t.options,s=t.font;Pi(e,t.label,0,t.textOffset,s,i)}i&&Mi(e)}drawTitle(){const{ctx:t,options:{position:e,title:i,reverse:s}}=this;if(!i.display)return;const n=Hi(i.font),o=Ni(i.padding),a=i.align;let r=n.lineHeight/2;"bottom"===e||"center"===e||le(e)?(r+=o.bottom,re(i.text)&&(r+=n.lineHeight*(i.text.length-1))):r+=o.top;const{titleX:l,titleY:c,maxWidth:h,rotation:d}=function(t,e,i,s){const{top:n,left:o,bottom:a,right:r,chart:l}=t,{chartArea:c,scales:h}=l;let d,u,p,g=0;const f=a-n,m=r-o;if(t.isHorizontal()){if(u=ei(s,o,r),le(i)){const t=Object.keys(i)[0],s=i[t];p=h[t].getPixelForValue(s)+f-e}else p="center"===i?(c.bottom+c.top)/2+f-e:Wn(t,i,e);d=r-o}else{if(le(i)){const t=Object.keys(i)[0],s=i[t];u=h[t].getPixelForValue(s)-m+e}else u="center"===i?(c.left+c.right)/2-m+e:Wn(t,i,e);p=ei(s,a,n),g="left"===i?-Ie:Ie}return{titleX:u,titleY:p,maxWidth:d,rotation:g}}(this,r,e,a);Pi(t,i.text,0,0,n,{color:i.color,maxWidth:h,rotation:d,textAlign:Kn(a,e,s),textBaseline:"middle",translation:[l,c]})}draw(t){this._isVisible()&&(this.drawBackground(),this.drawGrid(t),this.drawBorder(),this.drawTitle(),this.drawLabels(t))}_layers(){const t=this.options,e=t.ticks&&t.ticks.z||0,i=de(t.grid&&t.grid.z,-1),s=de(t.border&&t.border.z,0);return this._isVisible()&&this.draw===Yn.prototype.draw?[{z:i,draw:t=>{this.drawBackground(),this.drawGrid(t),this.drawTitle()}},{z:s,draw:()=>{this.drawBorder()}},{z:e,draw:t=>{this.drawLabels(t)}}]:[{z:e,draw:t=>{this.draw(t)}}]}getMatchingVisibleMetas(t){const e=this.chart.getSortedVisibleDatasetMetas(),i=this.axis+"AxisID",s=[];let n,o;for(n=0,o=e.length;n<o;++n){const o=e[n];o[i]!==this.id||t&&o.type!==t||s.push(o)}return s}_resolveTickFontOptions(t){return Hi(this.options.ticks.setContext(this.getContext(t)).font)}_maxDigits(){const t=this._resolveTickFontOptions(0).lineHeight;return(this.isHorizontal()?this.width:this.height)/t}}class Xn{constructor(t,e,i){this.type=t,this.scope=e,this.override=i,this.items=Object.create(null)}isForType(t){return Object.prototype.isPrototypeOf.call(this.type.prototype,t.prototype)}register(t){const e=Object.getPrototypeOf(t);let i;(function(t){return"id"in t&&"defaults"in t})(e)&&(i=this.register(e));const s=this.items,n=t.id,o=this.scope+"."+n;if(!n)throw new Error("class does not have id: "+t);return n in s||(s[n]=t,function(t,e,i){const s=_e(Object.create(null),[i?vi.get(i):{},vi.get(e),t.defaults]);vi.set(e,s),t.defaultRoutes&&function(t,e){Object.keys(e).forEach(i=>{const s=i.split("."),n=s.pop(),o=[t].concat(s).join("."),a=e[i].split("."),r=a.pop(),l=a.join(".");vi.route(o,n,l,r)})}(e,t.defaultRoutes);t.descriptors&&vi.describe(e,t.descriptors)}(t,o,i),this.override&&vi.override(t.id,t.overrides)),o}get(t){return this.items[t]}unregister(t){const e=this.items,i=t.id,s=this.scope;i in e&&delete e[i],s&&i in vi[s]&&(delete vi[s][i],this.override&&delete gi[i])}}class Zn{constructor(){this.controllers=new Xn(Qs,"datasets",!0),this.elements=new Xn(Nn,"elements"),this.plugins=new Xn(Object,"plugins"),this.scales=new Xn(Yn,"scales"),this._typedRegistries=[this.controllers,this.scales,this.elements]}add(...t){this._each("register",t)}remove(...t){this._each("unregister",t)}addControllers(...t){this._each("register",t,this.controllers)}addElements(...t){this._each("register",t,this.elements)}addPlugins(...t){this._each("register",t,this.plugins)}addScales(...t){this._each("register",t,this.scales)}getController(t){return this._get(t,this.controllers,"controller")}getElement(t){return this._get(t,this.elements,"element")}getPlugin(t){return this._get(t,this.plugins,"plugin")}getScale(t){return this._get(t,this.scales,"scale")}removeControllers(...t){this._each("unregister",t,this.controllers)}removeElements(...t){this._each("unregister",t,this.elements)}removePlugins(...t){this._each("unregister",t,this.plugins)}removeScales(...t){this._each("unregister",t,this.scales)}_each(t,e,i){[...e].forEach(e=>{const s=i||this._getRegistryForType(e);i||s.isForType(e)||s===this.plugins&&e.id?this._exec(t,s,e):pe(e,e=>{const s=i||this._getRegistryForType(e);this._exec(t,s,e)})})}_exec(t,e,i){const s=ke(t);ue(i["before"+s],[],i),e[t](i),ue(i["after"+s],[],i)}_getRegistryForType(t){for(let e=0;e<this._typedRegistries.length;e++){const i=this._typedRegistries[e];if(i.isForType(t))return i}return this.plugins}_get(t,e,i){const s=e.get(t);if(void 0===s)throw new Error('"'+t+'" is not a registered '+i+".");return s}}var Qn=new Zn;class Jn{constructor(){this._init=void 0}notify(t,e,i,s){if("beforeInit"===e&&(this._init=this._createDescriptors(t,!0),this._notify(this._init,t,"install")),void 0===this._init)return;const n=s?this._descriptors(t).filter(s):this._descriptors(t),o=this._notify(n,t,e,i);return"afterDestroy"===e&&(this._notify(n,t,"stop"),this._notify(this._init,t,"uninstall"),this._init=void 0),o}_notify(t,e,i,s){s=s||{};for(const n of t){const t=n.plugin;if(!1===ue(t[i],[e,s,n.options],t)&&s.cancelable)return!1}return!0}invalidate(){ae(this._cache)||(this._oldCache=this._cache,this._cache=void 0)}_descriptors(t){if(this._cache)return this._cache;const e=this._cache=this._createDescriptors(t);return this._notifyStateChanges(t),e}_createDescriptors(t,e){const i=t&&t.config,s=de(i.options&&i.options.plugins,{}),n=function(t){const e={},i=[],s=Object.keys(Qn.plugins.items);for(let t=0;t<s.length;t++)i.push(Qn.getPlugin(s[t]));const n=t.plugins||[];for(let t=0;t<n.length;t++){const s=n[t];-1===i.indexOf(s)&&(i.push(s),e[s.id]=!0)}return{plugins:i,localIds:e}}(i);return!1!==s||e?function(t,{plugins:e,localIds:i},s,n){const o=[],a=t.getContext();for(const r of e){const e=r.id,l=to(s[e],n);null!==l&&o.push({plugin:r,options:eo(t.config,{plugin:r,local:i[e]},l,a)})}return o}(t,n,s,e):[]}_notifyStateChanges(t){const e=this._oldCache||[],i=this._cache,s=(t,e)=>t.filter(t=>!e.some(e=>t.plugin.id===e.plugin.id));this._notify(s(e,i),t,"stop"),this._notify(s(i,e),t,"start")}}function to(t,e){return e||!1!==t?!0===t?{}:t:null}function eo(t,{plugin:e,local:i},s,n){const o=t.pluginScopeKeys(e),a=t.getOptionScopes(s,o);return i&&e.defaults&&a.push(e.defaults),t.createResolver(a,n,[""],{scriptable:!1,indexable:!1,allKeys:!0})}function io(t,e){const i=vi.datasets[t]||{};return((e.datasets||{})[t]||{}).indexAxis||e.indexAxis||i.indexAxis||"x"}function so(t){if("x"===t||"y"===t||"r"===t)return t}function no(t){return"top"===t||"bottom"===t?"x":"left"===t||"right"===t?"y":void 0}function oo(t,...e){if(so(t))return t;for(const i of e){const e=i.axis||no(i.position)||t.length>1&&so(t[0].toLowerCase());if(e)return e}throw new Error(`Cannot determine type of '${t}' axis. Please provide 'axis' or 'position' option.`)}function ao(t,e,i){if(i[e+"AxisID"]===t)return{axis:e}}function ro(t,e){const i=gi[t.type]||{scales:{}},s=e.scales||{},n=io(t.type,e),o=Object.create(null);return Object.keys(s).forEach(e=>{const a=s[e];if(!le(a))return console.error(`Invalid scale configuration for scale: ${e}`);if(a._proxy)return console.warn(`Ignoring resolver passed as options for scale: ${e}`);const r=oo(e,a,function(t,e){if(e.data&&e.data.datasets){const i=e.data.datasets.filter(e=>e.xAxisID===t||e.yAxisID===t);if(i.length)return ao(t,"x",i[0])||ao(t,"y",i[0])}return{}}(e,t),vi.scales[a.type]),l=function(t,e){return t===e?"_index_":"_value_"}(r,n),c=i.scales||{};o[e]=ve(Object.create(null),[{axis:r},a,c[r],c[l]])}),t.data.datasets.forEach(i=>{const n=i.type||t.type,a=i.indexAxis||io(n,e),r=(gi[n]||{}).scales||{};Object.keys(r).forEach(t=>{const e=function(t,e){let i=t;return"_index_"===t?i=e:"_value_"===t&&(i="x"===e?"y":"x"),i}(t,a),n=i[e+"AxisID"]||e;o[n]=o[n]||Object.create(null),ve(o[n],[{axis:e},s[n],r[t]])})}),Object.keys(o).forEach(t=>{const e=o[t];ve(e,[vi.scales[e.type],vi.scale])}),o}function lo(t){const e=t.options||(t.options={});e.plugins=de(e.plugins,{}),e.scales=ro(t,e)}function co(t){return(t=t||{}).datasets=t.datasets||[],t.labels=t.labels||[],t}const ho=new Map,uo=new Set;function po(t,e){let i=ho.get(t);return i||(i=e(),ho.set(t,i),uo.add(i)),i}const go=(t,e,i)=>{const s=we(e,i);void 0!==s&&t.add(s)};class fo{constructor(t){this._config=function(t){return(t=t||{}).data=co(t.data),lo(t),t}(t),this._scopeCache=new Map,this._resolverCache=new Map}get platform(){return this._config.platform}get type(){return this._config.type}set type(t){this._config.type=t}get data(){return this._config.data}set data(t){this._config.data=co(t)}get options(){return this._config.options}set options(t){this._config.options=t}get plugins(){return this._config.plugins}update(){const t=this._config;this.clearCache(),lo(t)}clearCache(){this._scopeCache.clear(),this._resolverCache.clear()}datasetScopeKeys(t){return po(t,()=>[[`datasets.${t}`,""]])}datasetAnimationScopeKeys(t,e){return po(`${t}.transition.${e}`,()=>[[`datasets.${t}.transitions.${e}`,`transitions.${e}`],[`datasets.${t}`,""]])}datasetElementScopeKeys(t,e){return po(`${t}-${e}`,()=>[[`datasets.${t}.elements.${e}`,`datasets.${t}`,`elements.${e}`,""]])}pluginScopeKeys(t){const e=t.id;return po(`${this.type}-plugin-${e}`,()=>[[`plugins.${e}`,...t.additionalOptionScopes||[]]])}_cachedScopes(t,e){const i=this._scopeCache;let s=i.get(t);return s&&!e||(s=new Map,i.set(t,s)),s}getOptionScopes(t,e,i){const{options:s,type:n}=this,o=this._cachedScopes(t,i),a=o.get(e);if(a)return a;const r=new Set;e.forEach(e=>{t&&(r.add(t),e.forEach(e=>go(r,t,e))),e.forEach(t=>go(r,s,t)),e.forEach(t=>go(r,gi[n]||{},t)),e.forEach(t=>go(r,vi,t)),e.forEach(t=>go(r,fi,t))});const l=Array.from(r);return 0===l.length&&l.push(Object.create(null)),uo.has(e)&&o.set(e,l),l}chartOptionScopes(){const{options:t,type:e}=this;return[t,gi[e]||{},vi.datasets[e]||{},{type:e},vi,fi]}resolveNamedOptions(t,e,i,s=[""]){const n={$shared:!0},{resolver:o,subPrefixes:a}=mo(this._resolverCache,t,s);let r=o;if(function(t,e){const{isScriptable:i,isIndexable:s}=Gi(t);for(const n of e){const e=i(n),o=s(n),a=(o||e)&&t[n];if(e&&(Se(a)||bo(a))||o&&re(a))return!0}return!1}(o,e)){n.$shared=!1;r=ji(o,i=Se(i)?i():i,this.createResolver(t,i,a))}for(const t of e)n[t]=r[t];return n}createResolver(t,e,i=[""],s){const{resolver:n}=mo(this._resolverCache,t,i);return le(e)?ji(n,e,void 0,s):n}}function mo(t,e,i){let s=t.get(e);s||(s=new Map,t.set(e,s));const n=i.join();let o=s.get(n);if(!o){o={resolver:qi(e,i),subPrefixes:i.filter(t=>!t.toLowerCase().includes("hover"))},s.set(n,o)}return o}const bo=t=>le(t)&&Object.getOwnPropertyNames(t).some(e=>Se(t[e]));const _o=["top","bottom","left","right","chartArea"];function vo(t,e){return"top"===t||"bottom"===t||-1===_o.indexOf(t)&&"x"===e}function yo(t,e){return function(i,s){return i[t]===s[t]?i[e]-s[e]:i[t]-s[t]}}function xo(t){const e=t.chart,i=e.options.animation;e.notifyPlugins("afterRender"),ue(i&&i.onComplete,[t],e)}function wo(t){const e=t.chart,i=e.options.animation;ue(i&&i.onProgress,[t],e)}function ko(t){return hs()&&"string"==typeof t?t=document.getElementById(t):t&&t.length&&(t=t[0]),t&&t.canvas&&(t=t.canvas),t}const $o={},So=t=>{const e=ko(t);return Object.values($o).filter(t=>t.canvas===e).pop()};function Mo(t,e,i){const s=Object.keys(t);for(const n of s){const s=+n;if(s>=e){const o=t[n];delete t[n],(i>0||s>e)&&(t[s+i]=o)}}}class Co{static defaults=vi;static instances=$o;static overrides=gi;static registry=Qn;static version="4.5.1";static getChart=So;static register(...t){Qn.add(...t),Eo()}static unregister(...t){Qn.remove(...t),Eo()}constructor(t,e){const i=this.config=new fo(e),s=ko(t),n=So(s);if(n)throw new Error("Canvas is already in use. Chart with ID '"+n.id+"' must be destroyed before the canvas with ID '"+n.canvas.id+"' can be reused.");const o=i.createResolver(i.chartOptionScopes(),this.getContext());this.platform=new(i.platform||function(t){return!hs()||"undefined"!=typeof OffscreenCanvas&&t instanceof OffscreenCanvas?kn:Ln}(s)),this.platform.updateConfig(i);const a=this.platform.acquireContext(s,o.aspectRatio),r=a&&a.canvas,l=r&&r.height,c=r&&r.width;this.id=oe(),this.ctx=a,this.canvas=r,this.width=c,this.height=l,this._options=o,this._aspectRatio=this.aspectRatio,this._layers=[],this._metasets=[],this._stacks=void 0,this.boxes=[],this.currentDevicePixelRatio=void 0,this.chartArea=void 0,this._active=[],this._lastEvent=void 0,this._listeners={},this._responsiveListeners=void 0,this._sortedMetasets=[],this.scales={},this._plugins=new Jn,this.$proxies={},this._hiddenIndices={},this.attached=!1,this._animationsDisabled=void 0,this.$context=void 0,this._doResize=function(t,e){let i;return function(...s){return e?(clearTimeout(i),i=setTimeout(t,e,s)):t.apply(this,s),e}}(t=>this.update(t),o.resizeDelay||0),this._dataChanges=[],$o[this.id]=this,a&&r?(Rs.listen(this,"complete",xo),Rs.listen(this,"progress",wo),this._initialize(),this.attached&&this.update()):console.error("Failed to create chart: can't acquire context from the given item")}get aspectRatio(){const{options:{aspectRatio:t,maintainAspectRatio:e},width:i,height:s,_aspectRatio:n}=this;return ae(t)?e&&n?n:s?i/s:null:t}get data(){return this.config.data}set data(t){this.config.data=t}get options(){return this._options}set options(t){this.config.options=t}get registry(){return Qn}_initialize(){return this.notifyPlugins("beforeInit"),this.options.responsive?this.resize():vs(this,this.options.devicePixelRatio),this.bindEvents(),this.notifyPlugins("afterInit"),this}clear(){return wi(this.canvas,this.ctx),this}stop(){return Rs.stop(this),this}resize(t,e){Rs.running(this)?this._resizeBeforeDraw={width:t,height:e}:this._resize(t,e)}_resize(t,e){const i=this.options,s=this.canvas,n=i.maintainAspectRatio&&this.aspectRatio,o=this.platform.getMaximumSize(s,t,e,n),a=i.devicePixelRatio||this.platform.getDevicePixelRatio(),r=this.width?"resize":"attach";this.width=o.width,this.height=o.height,this._aspectRatio=this.aspectRatio,vs(this,a,!0)&&(this.notifyPlugins("resize",{size:o}),ue(i.onResize,[this,o],this),this.attached&&this._doResize(r)&&this.render())}ensureScalesHaveIDs(){pe(this.options.scales||{},(t,e)=>{t.id=e})}buildOrUpdateScales(){const t=this.options,e=t.scales,i=this.scales,s=Object.keys(i).reduce((t,e)=>(t[e]=!1,t),{});let n=[];e&&(n=n.concat(Object.keys(e).map(t=>{const i=e[t],s=oo(t,i),n="r"===s,o="x"===s;return{options:i,dposition:n?"chartArea":o?"bottom":"left",dtype:n?"radialLinear":o?"category":"linear"}}))),pe(n,e=>{const n=e.options,o=n.id,a=oo(o,n),r=de(n.type,e.dtype);void 0!==n.position&&vo(n.position,a)===vo(e.dposition)||(n.position=e.dposition),s[o]=!0;let l=null;if(o in i&&i[o].type===r)l=i[o];else{l=new(Qn.getScale(r))({id:o,type:r,ctx:this.ctx,chart:this}),i[l.id]=l}l.init(n,t)}),pe(s,(t,e)=>{t||delete i[e]}),pe(i,t=>{xn.configure(this,t,t.options),xn.addBox(this,t)})}_updateMetasets(){const t=this._metasets,e=this.data.datasets.length,i=t.length;if(t.sort((t,e)=>t.index-e.index),i>e){for(let t=e;t<i;++t)this._destroyDatasetMeta(t);t.splice(e,i-e)}this._sortedMetasets=t.slice(0).sort(yo("order","index"))}_removeUnreferencedMetasets(){const{_metasets:t,data:{datasets:e}}=this;t.length>e.length&&delete this._stacks,t.forEach((t,i)=>{0===e.filter(e=>e===t._dataset).length&&this._destroyDatasetMeta(i)})}buildOrUpdateControllers(){const t=[],e=this.data.datasets;let i,s;for(this._removeUnreferencedMetasets(),i=0,s=e.length;i<s;i++){const s=e[i];let n=this.getDatasetMeta(i);const o=s.type||this.config.type;if(n.type&&n.type!==o&&(this._destroyDatasetMeta(i),n=this.getDatasetMeta(i)),n.type=o,n.indexAxis=s.indexAxis||io(o,this.options),n.order=s.order||0,n.index=i,n.label=""+s.label,n.visible=this.isDatasetVisible(i),n.controller)n.controller.updateIndex(i),n.controller.linkScales();else{const e=Qn.getController(o),{datasetElementType:s,dataElementType:a}=vi.datasets[o];Object.assign(e,{dataElementType:Qn.getElement(a),datasetElementType:s&&Qn.getElement(s)}),n.controller=new e(this,i),t.push(n.controller)}}return this._updateMetasets(),t}_resetElements(){pe(this.data.datasets,(t,e)=>{this.getDatasetMeta(e).controller.reset()},this)}reset(){this._resetElements(),this.notifyPlugins("reset")}update(t){const e=this.config;e.update();const i=this._options=e.createResolver(e.chartOptionScopes(),this.getContext()),s=this._animationsDisabled=!i.animation;if(this._updateScales(),this._checkEventBindings(),this._updateHiddenIndices(),this._plugins.invalidate(),!1===this.notifyPlugins("beforeUpdate",{mode:t,cancelable:!0}))return;const n=this.buildOrUpdateControllers();this.notifyPlugins("beforeElementsUpdate");let o=0;for(let t=0,e=this.data.datasets.length;t<e;t++){const{controller:e}=this.getDatasetMeta(t),i=!s&&-1===n.indexOf(e);e.buildOrUpdateElements(i),o=Math.max(+e.getMaxOverflow(),o)}o=this._minPadding=i.layout.autoPadding?o:0,this._updateLayout(o),s||pe(n,t=>{t.reset()}),this._updateDatasets(t),this.notifyPlugins("afterUpdate",{mode:t}),this._layers.sort(yo("z","_idx"));const{_active:a,_lastEvent:r}=this;r?this._eventHandler(r,!0):a.length&&this._updateHoverStyles(a,a,!0),this.render()}_updateScales(){pe(this.scales,t=>{xn.removeBox(this,t)}),this.ensureScalesHaveIDs(),this.buildOrUpdateScales()}_checkEventBindings(){const t=this.options,e=new Set(Object.keys(this._listeners)),i=new Set(t.events);Me(e,i)&&!!this._responsiveListeners===t.responsive||(this.unbindEvents(),this.bindEvents())}_updateHiddenIndices(){const{_hiddenIndices:t}=this,e=this._getUniformDataChanges()||[];for(const{method:i,start:s,count:n}of e){Mo(t,s,"_removeElements"===i?-n:n)}}_getUniformDataChanges(){const t=this._dataChanges;if(!t||!t.length)return;this._dataChanges=[];const e=this.data.datasets.length,i=e=>new Set(t.filter(t=>t[0]===e).map((t,e)=>e+","+t.splice(1).join(","))),s=i(0);for(let t=1;t<e;t++)if(!Me(s,i(t)))return;return Array.from(s).map(t=>t.split(",")).map(t=>({method:t[1],start:+t[2],count:+t[3]}))}_updateLayout(t){if(!1===this.notifyPlugins("beforeLayout",{cancelable:!0}))return;xn.update(this,this.width,this.height,t);const e=this.chartArea,i=e.width<=0||e.height<=0;this._layers=[],pe(this.boxes,t=>{i&&"chartArea"===t.position||(t.configure&&t.configure(),this._layers.push(...t._layers()))},this),this._layers.forEach((t,e)=>{t._idx=e}),this.notifyPlugins("afterLayout")}_updateDatasets(t){if(!1!==this.notifyPlugins("beforeDatasetsUpdate",{mode:t,cancelable:!0})){for(let t=0,e=this.data.datasets.length;t<e;++t)this.getDatasetMeta(t).controller.configure();for(let e=0,i=this.data.datasets.length;e<i;++e)this._updateDataset(e,Se(t)?t({datasetIndex:e}):t);this.notifyPlugins("afterDatasetsUpdate",{mode:t})}}_updateDataset(t,e){const i=this.getDatasetMeta(t),s={meta:i,index:t,mode:e,cancelable:!0};!1!==this.notifyPlugins("beforeDatasetUpdate",s)&&(i.controller._update(e),s.cancelable=!1,this.notifyPlugins("afterDatasetUpdate",s))}render(){!1!==this.notifyPlugins("beforeRender",{cancelable:!0})&&(Rs.has(this)?this.attached&&!Rs.running(this)&&Rs.start(this):(this.draw(),xo({chart:this})))}draw(){let t;if(this._resizeBeforeDraw){const{width:t,height:e}=this._resizeBeforeDraw;this._resizeBeforeDraw=null,this._resize(t,e)}if(this.clear(),this.width<=0||this.height<=0)return;if(!1===this.notifyPlugins("beforeDraw",{cancelable:!0}))return;const e=this._layers;for(t=0;t<e.length&&e[t].z<=0;++t)e[t].draw(this.chartArea);for(this._drawDatasets();t<e.length;++t)e[t].draw(this.chartArea);this.notifyPlugins("afterDraw")}_getSortedDatasetMetas(t){const e=this._sortedMetasets,i=[];let s,n;for(s=0,n=e.length;s<n;++s){const n=e[s];t&&!n.visible||i.push(n)}return i}getSortedVisibleDatasetMetas(){return this._getSortedDatasetMetas(!0)}_drawDatasets(){if(!1===this.notifyPlugins("beforeDatasetsDraw",{cancelable:!0}))return;const t=this.getSortedVisibleDatasetMetas();for(let e=t.length-1;e>=0;--e)this._drawDataset(t[e]);this.notifyPlugins("afterDatasetsDraw")}_drawDataset(t){const e=this.ctx,i={meta:t,index:t.index,cancelable:!0},s=zs(this,t);!1!==this.notifyPlugins("beforeDatasetDraw",i)&&(s&&Si(e,s),t.controller.draw(),s&&Mi(e),i.cancelable=!1,this.notifyPlugins("afterDatasetDraw",i))}isPointInArea(t){return $i(t,this.chartArea,this._minPadding)}getElementsAtEventForMode(t,e,i,s){const n=ln.modes[e];return"function"==typeof n?n(this,t,i,s):[]}getDatasetMeta(t){const e=this.data.datasets[t],i=this._metasets;let s=i.filter(t=>t&&t._dataset===e).pop();return s||(s={type:null,data:[],dataset:null,controller:null,hidden:null,xAxisID:null,yAxisID:null,order:e&&e.order||0,index:t,_dataset:e,_parsed:[],_sorted:!1},i.push(s)),s}getContext(){return this.$context||(this.$context=Vi(null,{chart:this,type:"chart"}))}getVisibleDatasetCount(){return this.getSortedVisibleDatasetMetas().length}isDatasetVisible(t){const e=this.data.datasets[t];if(!e)return!1;const i=this.getDatasetMeta(t);return"boolean"==typeof i.hidden?!i.hidden:!e.hidden}setDatasetVisibility(t,e){this.getDatasetMeta(t).hidden=!e}toggleDataVisibility(t){this._hiddenIndices[t]=!this._hiddenIndices[t]}getDataVisibility(t){return!this._hiddenIndices[t]}_updateVisibility(t,e,i){const s=i?"show":"hide",n=this.getDatasetMeta(t),o=n.controller._resolveAnimations(void 0,s);$e(e)?(n.data[e].hidden=!i,this.update()):(this.setDatasetVisibility(t,i),o.update(n,{visible:i}),this.update(e=>e.datasetIndex===t?s:void 0))}hide(t,e){this._updateVisibility(t,e,!1)}show(t,e){this._updateVisibility(t,e,!0)}_destroyDatasetMeta(t){const e=this._metasets[t];e&&e.controller&&e.controller._destroy(),delete this._metasets[t]}_stop(){let t,e;for(this.stop(),Rs.remove(this),t=0,e=this.data.datasets.length;t<e;++t)this._destroyDatasetMeta(t)}destroy(){this.notifyPlugins("beforeDestroy");const{canvas:t,ctx:e}=this;this._stop(),this.config.clearCache(),t&&(this.unbindEvents(),wi(t,e),this.platform.releaseContext(e),this.canvas=null,this.ctx=null),delete $o[this.id],this.notifyPlugins("afterDestroy")}toBase64Image(...t){return this.canvas.toDataURL(...t)}bindEvents(){this.bindUserEvents(),this.options.responsive?this.bindResponsiveEvents():this.attached=!0}bindUserEvents(){const t=this._listeners,e=this.platform,i=(i,s)=>{e.addEventListener(this,i,s),t[i]=s},s=(t,e,i)=>{t.offsetX=e,t.offsetY=i,this._eventHandler(t)};pe(this.options.events,t=>i(t,s))}bindResponsiveEvents(){this._responsiveListeners||(this._responsiveListeners={});const t=this._responsiveListeners,e=this.platform,i=(i,s)=>{e.addEventListener(this,i,s),t[i]=s},s=(i,s)=>{t[i]&&(e.removeEventListener(this,i,s),delete t[i])},n=(t,e)=>{this.canvas&&this.resize(t,e)};let o;const a=()=>{s("attach",a),this.attached=!0,this.resize(),i("resize",n),i("detach",o)};o=()=>{this.attached=!1,s("resize",n),this._stop(),this._resize(0,0),i("attach",a)},e.isAttached(this.canvas)?a():o()}unbindEvents(){pe(this._listeners,(t,e)=>{this.platform.removeEventListener(this,e,t)}),this._listeners={},pe(this._responsiveListeners,(t,e)=>{this.platform.removeEventListener(this,e,t)}),this._responsiveListeners=void 0}updateHoverStyle(t,e,i){const s=i?"set":"remove";let n,o,a,r;for("dataset"===e&&(n=this.getDatasetMeta(t[0].datasetIndex),n.controller["_"+s+"DatasetHoverStyle"]()),a=0,r=t.length;a<r;++a){o=t[a];const e=o&&this.getDatasetMeta(o.datasetIndex).controller;e&&e[s+"HoverStyle"](o.element,o.datasetIndex,o.index)}}getActiveElements(){return this._active||[]}setActiveElements(t){const e=this._active||[],i=t.map(({datasetIndex:t,index:e})=>{const i=this.getDatasetMeta(t);if(!i)throw new Error("No dataset found at index "+t);return{datasetIndex:t,element:i.data[e],index:e}});!ge(i,e)&&(this._active=i,this._lastEvent=null,this._updateHoverStyles(i,e))}notifyPlugins(t,e,i){return this._plugins.notify(this,t,e,i)}isPluginEnabled(t){return 1===this._plugins._cache.filter(e=>e.plugin.id===t).length}_updateHoverStyles(t,e,i){const s=this.options.hover,n=(t,e)=>t.filter(t=>!e.some(e=>t.datasetIndex===e.datasetIndex&&t.index===e.index)),o=n(e,t),a=i?t:n(t,e);o.length&&this.updateHoverStyle(o,s.mode,!1),a.length&&s.mode&&this.updateHoverStyle(a,s.mode,!0)}_eventHandler(t,e){const i={event:t,replay:e,cancelable:!0,inChartArea:this.isPointInArea(t)},s=e=>(e.options.events||this.options.events).includes(t.native.type);if(!1===this.notifyPlugins("beforeEvent",i,s))return;const n=this._handleEvent(t,e,i.inChartArea);return i.cancelable=!1,this.notifyPlugins("afterEvent",i,s),(n||i.changed)&&this.render(),this}_handleEvent(t,e,i){const{_active:s=[],options:n}=this,o=e,a=this._getActiveElements(t,s,i,o),r=function(t){return"mouseup"===t.type||"click"===t.type||"contextmenu"===t.type}(t),l=function(t,e,i,s){return i&&"mouseout"!==t.type?s?e:t:null}(t,this._lastEvent,i,r);i&&(this._lastEvent=null,ue(n.onHover,[t,a,this],this),r&&ue(n.onClick,[t,a,this],this));const c=!ge(a,s);return(c||e)&&(this._active=a,this._updateHoverStyles(a,s,e)),this._lastEvent=l,c}_getActiveElements(t,e,i,s){if("mouseout"===t.type)return[];if(!i)return e;const n=this.options.hover;return this.getElementsAtEventForMode(t,n.mode,n,s)}}function Eo(){return pe(Co.instances,t=>t._plugins.invalidate())}function To(t,e,i=e){t.lineCap=de(i.borderCapStyle,e.borderCapStyle),t.setLineDash(de(i.borderDash,e.borderDash)),t.lineDashOffset=de(i.borderDashOffset,e.borderDashOffset),t.lineJoin=de(i.borderJoinStyle,e.borderJoinStyle),t.lineWidth=de(i.borderWidth,e.borderWidth),t.strokeStyle=de(i.borderColor,e.borderColor)}function Ao(t,e,i){t.lineTo(i.x,i.y)}function Po(t,e,i={}){const s=t.length,{start:n=0,end:o=s-1}=i,{start:a,end:r}=e,l=Math.max(n,a),c=Math.min(o,r),h=n<a&&o<a||n>r&&o>r;return{count:s,start:l,loop:e.loop,ilen:c<l&&!h?s+c-l:c-l}}function Io(t,e,i,s){const{points:n,options:o}=e,{count:a,start:r,loop:l,ilen:c}=Po(n,i,s),h=function(t){return t.stepped?Ci:t.tension||"monotone"===t.cubicInterpolationMode?Ei:Ao}(o);let d,u,p,{move:g=!0,reverse:f}=s||{};for(d=0;d<=c;++d)u=n[(r+(f?c-d:d))%a],u.skip||(g?(t.moveTo(u.x,u.y),g=!1):h(t,p,u,f,o.stepped),p=u);return l&&(u=n[(r+(f?c:0))%a],h(t,p,u,f,o.stepped)),!!l}function Do(t,e,i,s){const n=e.points,{count:o,start:a,ilen:r}=Po(n,i,s),{move:l=!0,reverse:c}=s||{};let h,d,u,p,g,f,m=0,b=0;const _=t=>(a+(c?r-t:t))%o,v=()=>{p!==g&&(t.lineTo(m,g),t.lineTo(m,p),t.lineTo(m,f))};for(l&&(d=n[_(0)],t.moveTo(d.x,d.y)),h=0;h<=r;++h){if(d=n[_(h)],d.skip)continue;const e=d.x,i=d.y,s=0|e;s===u?(i<p?p=i:i>g&&(g=i),m=(b*m+e)/++b):(v(),t.lineTo(e,i),u=s,b=0,p=g=i),f=i}v()}function zo(t){const e=t.options,i=e.borderDash&&e.borderDash.length;return!(t._decimated||t._loop||e.tension||"monotone"===e.cubicInterpolationMode||e.stepped||i)?Do:Io}const Oo="function"==typeof Path2D;function Ro(t,e,i,s){Oo&&!e.options.segment?function(t,e,i,s){let n=e._path;n||(n=e._path=new Path2D,e.path(n,i,s)&&n.closePath()),To(t,e.options),t.stroke(n)}(t,e,i,s):function(t,e,i,s){const{segments:n,options:o}=e,a=zo(e);for(const r of n)To(t,o,r.style),t.beginPath(),a(t,e,r,{start:i,end:i+s-1})&&t.closePath(),t.stroke()}(t,e,i,s)}class Fo extends Nn{static id="line";static defaults={borderCapStyle:"butt",borderDash:[],borderDashOffset:0,borderJoinStyle:"miter",borderWidth:3,capBezierPoints:!0,cubicInterpolationMode:"default",fill:!1,spanGaps:!1,stepped:!1,tension:0};static defaultRoutes={backgroundColor:"backgroundColor",borderColor:"borderColor"};static descriptors={_scriptable:!0,_indexable:t=>"borderDash"!==t&&"fill"!==t};constructor(t){super(),this.animated=!0,this.options=void 0,this._chart=void 0,this._loop=void 0,this._fullLoop=void 0,this._path=void 0,this._points=void 0,this._segments=void 0,this._decimated=!1,this._pointsUpdated=!1,this._datasetIndex=void 0,t&&Object.assign(this,t)}updateControlPoints(t,e){const i=this.options;if((i.tension||"monotone"===i.cubicInterpolationMode)&&!i.stepped&&!this._pointsUpdated){const s=i.spanGaps?this._loop:this._fullLoop;cs(this._points,i,t,s,e),this._pointsUpdated=!0}}set points(t){this._points=t,delete this._segments,delete this._path,this._pointsUpdated=!1}get points(){return this._points}get segments(){return this._segments||(this._segments=function(t,e){const i=t.points,s=t.options.spanGaps,n=i.length;if(!n)return[];const o=!!t._loop,{start:a,end:r}=function(t,e,i,s){let n=0,o=e-1;if(i&&!s)for(;n<e&&!t[n].skip;)n++;for(;n<e&&t[n].skip;)n++;for(n%=e,i&&(o+=n);o>n&&t[o%e].skip;)o--;return o%=e,{start:n,end:o}}(i,n,o,s);return As(t,!0===s?[{start:a,end:r,loop:o}]:function(t,e,i,s){const n=t.length,o=[];let a,r=e,l=t[e];for(a=e+1;a<=i;++a){const i=t[a%n];i.skip||i.stop?l.skip||(s=!1,o.push({start:e%n,end:(a-1)%n,loop:s}),e=r=i.stop?a:null):(r=a,l.skip&&(e=a)),l=i}return null!==r&&o.push({start:e%n,end:r%n,loop:s}),o}(i,a,r<a?r+n:r,!!t._fullLoop&&0===a&&r===n-1),i,e)}(this,this.options.segment))}first(){const t=this.segments,e=this.points;return t.length&&e[t[0].start]}last(){const t=this.segments,e=this.points,i=t.length;return i&&e[t[i-1].end]}interpolate(t,e){const i=this.options,s=t[e],n=this.points,o=Ts(this,{property:e,start:s,end:s});if(!o.length)return;const a=[],r=function(t){return t.stepped?ks:t.tension||"monotone"===t.cubicInterpolationMode?$s:ws}(i);let l,c;for(l=0,c=o.length;l<c;++l){const{start:c,end:h}=o[l],d=n[c],u=n[h];if(d===u){a.push(d);continue}const p=r(d,u,Math.abs((s-d[e])/(u[e]-d[e])),i.stepped);p[e]=t[e],a.push(p)}return 1===a.length?a[0]:a}pathSegment(t,e,i){return zo(this)(t,this,e,i)}path(t,e,i){const s=this.segments,n=zo(this);let o=this._loop;e=e||0,i=i||this.points.length-e;for(const a of s)o&=n(t,this,a,{start:e,end:e+i-1});return!!o}draw(t,e,i,s){const n=this.options||{};(this.points||[]).length&&n.borderWidth&&(t.save(),Ro(t,this,i,s),t.restore()),this.animated&&(this._pointsUpdated=!1,this._path=void 0)}}function Lo(t,e,i,s){const n=t.options,{[i]:o}=t.getProps([i],s);return Math.abs(e-o)<n.radius+n.hitRadius}class No extends Nn{static id="point";parsed;skip;stop;static defaults={borderWidth:1,hitRadius:1,hoverBorderWidth:1,hoverRadius:4,pointStyle:"circle",radius:3,rotation:0};static defaultRoutes={backgroundColor:"backgroundColor",borderColor:"borderColor"};constructor(t){super(),this.options=void 0,this.parsed=void 0,this.skip=void 0,this.stop=void 0,t&&Object.assign(this,t)}inRange(t,e,i){const s=this.options,{x:n,y:o}=this.getProps(["x","y"],i);return Math.pow(t-n,2)+Math.pow(e-o,2)<Math.pow(s.hitRadius+s.radius,2)}inXRange(t,e){return Lo(this,t,"x",e)}inYRange(t,e){return Lo(this,t,"y",e)}getCenterPoint(t){const{x:e,y:i}=this.getProps(["x","y"],t);return{x:e,y:i}}size(t){let e=(t=t||this.options||{}).radius||0;e=Math.max(e,e&&t.hoverRadius||0);return 2*(e+(e&&t.borderWidth||0))}draw(t,e){const i=this.options;this.skip||i.radius<.1||!$i(this,e,this.size(i)/2)||(t.strokeStyle=i.borderColor,t.lineWidth=i.borderWidth,t.fillStyle=i.backgroundColor,ki(t,i,this.x,this.y))}getRange(){const t=this.options||{};return t.radius+t.hitRadius}}function Ho(t,e,i,s){if(s)return;let n=e[t],o=i[t];return"angle"===t&&(n=qe(n),o=qe(o)),{property:t,start:n,end:o}}function Bo(t,e,i){for(;e>t;e--){const t=i[e];if(!isNaN(t.x)&&!isNaN(t.y))break}return e}function Wo(t,e,i,s){return t&&e?s(t[i],e[i]):t?t[i]:e?e[i]:0}function Vo(t,e){let i=[],s=!1;return re(t)?(s=!0,i=t):i=function(t,e){const{x:i=null,y:s=null}=t||{},n=e.points,o=[];return e.segments.forEach(({start:t,end:e})=>{e=Bo(t,e,n);const a=n[t],r=n[e];null!==s?(o.push({x:a.x,y:s}),o.push({x:r.x,y:s})):null!==i&&(o.push({x:i,y:a.y}),o.push({x:i,y:r.y}))}),o}(t,e),i.length?new Fo({points:i,options:{tension:0},_loop:s,_fullLoop:s}):null}function qo(t){return t&&!1!==t.fill}function jo(t,e,i){let s=t[e].fill;const n=[e];let o;if(!i)return s;for(;!1!==s&&-1===n.indexOf(s);){if(!ce(s))return s;if(o=t[s],!o)return!1;if(o.visible)return s;n.push(s),s=o.fill}return!1}function Go(t,e,i){const s=function(t){const e=t.options,i=e.fill;let s=de(i&&i.target,i);void 0===s&&(s=!!e.backgroundColor);if(!1===s||null===s)return!1;if(!0===s)return"origin";return s}(t);if(le(s))return!isNaN(s.value)&&s;let n=parseFloat(s);return ce(n)&&Math.floor(n)===n?function(t,e,i,s){"-"!==t&&"+"!==t||(i=e+i);if(i===e||i<0||i>=s)return!1;return i}(s[0],e,n,i):["origin","start","end","stack","shape"].indexOf(s)>=0&&s}function Uo(t,e,i){const s=[];for(let n=0;n<i.length;n++){const o=i[n],{first:a,last:r,point:l}=Ko(o,e,"x");if(!(!l||a&&r))if(a)s.unshift(l);else if(t.push(l),!r)break}t.push(...s)}function Ko(t,e,i){const s=t.interpolate(e,i);if(!s)return{};const n=s[i],o=t.segments,a=t.points;let r=!1,l=!1;for(let t=0;t<o.length;t++){const e=o[t],s=a[e.start][i],c=a[e.end][i];if(Ue(n,s,c)){r=n===s,l=n===c;break}}return{first:r,last:l,point:s}}class Yo{constructor(t){this.x=t.x,this.y=t.y,this.radius=t.radius}pathSegment(t,e,i){const{x:s,y:n,radius:o}=this;return e=e||{start:0,end:Ee},t.arc(s,n,o,e.end,e.start,!0),!i.bounds}interpolate(t){const{x:e,y:i,radius:s}=this,n=t.angle;return{x:e+Math.cos(n)*s,y:i+Math.sin(n)*s,angle:n}}}function Xo(t){const{chart:e,fill:i,line:s}=t;if(ce(i))return function(t,e){const i=t.getDatasetMeta(e),s=i&&t.isDatasetVisible(e);return s?i.dataset:null}(e,i);if("stack"===i)return function(t){const{scale:e,index:i,line:s}=t,n=[],o=s.segments,a=s.points,r=function(t,e){const i=[],s=t.getMatchingVisibleMetas("line");for(let t=0;t<s.length;t++){const n=s[t];if(n.index===e)break;n.hidden||i.unshift(n.dataset)}return i}(e,i);r.push(Vo({x:null,y:e.bottom},s));for(let t=0;t<o.length;t++){const e=o[t];for(let t=e.start;t<=e.end;t++)Uo(n,a[t],r)}return new Fo({points:n,options:{}})}(t);if("shape"===i)return!0;const n=function(t){const e=t.scale||{};if(e.getPointPositionForValue)return function(t){const{scale:e,fill:i}=t,s=e.options,n=e.getLabels().length,o=s.reverse?e.max:e.min,a=function(t,e,i){let s;return s="start"===t?i:"end"===t?e.options.reverse?e.min:e.max:le(t)?t.value:e.getBaseValue(),s}(i,e,o),r=[];if(s.grid.circular){const t=e.getPointPositionForValue(0,o);return new Yo({x:t.x,y:t.y,radius:e.getDistanceFromCenterForValue(a)})}for(let t=0;t<n;++t)r.push(e.getPointPositionForValue(t,a));return r}(t);return function(t){const{scale:e={},fill:i}=t,s=function(t,e){let i=null;return"start"===t?i=e.bottom:"end"===t?i=e.top:le(t)?i=e.getPixelForValue(t.value):e.getBasePixel&&(i=e.getBasePixel()),i}(i,e);if(ce(s)){const t=e.isHorizontal();return{x:t?s:null,y:t?null:s}}return null}(t)}(t);return n instanceof Yo?n:Vo(n,s)}function Zo(t,e,i){const s=Xo(e),{chart:n,index:o,line:a,scale:r,axis:l}=e,c=a.options,h=c.fill,d=c.backgroundColor,{above:u=d,below:p=d}=h||{},g=n.getDatasetMeta(o),f=zs(n,g);s&&a.points.length&&(Si(t,i),function(t,e){const{line:i,target:s,above:n,below:o,area:a,scale:r,clip:l}=e,c=i._loop?"angle":e.axis;t.save();let h=o;o!==n&&("x"===c?(Qo(t,s,a.top),ta(t,{line:i,target:s,color:n,scale:r,property:c,clip:l}),t.restore(),t.save(),Qo(t,s,a.bottom)):"y"===c&&(Jo(t,s,a.left),ta(t,{line:i,target:s,color:o,scale:r,property:c,clip:l}),t.restore(),t.save(),Jo(t,s,a.right),h=n));ta(t,{line:i,target:s,color:h,scale:r,property:c,clip:l}),t.restore()}(t,{line:a,target:s,above:u,below:p,area:i,scale:r,axis:l,clip:f}),Mi(t))}function Qo(t,e,i){const{segments:s,points:n}=e;let o=!0,a=!1;t.beginPath();for(const r of s){const{start:s,end:l}=r,c=n[s],h=n[Bo(s,l,n)];o?(t.moveTo(c.x,c.y),o=!1):(t.lineTo(c.x,i),t.lineTo(c.x,c.y)),a=!!e.pathSegment(t,r,{move:a}),a?t.closePath():t.lineTo(h.x,i)}t.lineTo(e.first().x,i),t.closePath(),t.clip()}function Jo(t,e,i){const{segments:s,points:n}=e;let o=!0,a=!1;t.beginPath();for(const r of s){const{start:s,end:l}=r,c=n[s],h=n[Bo(s,l,n)];o?(t.moveTo(c.x,c.y),o=!1):(t.lineTo(i,c.y),t.lineTo(c.x,c.y)),a=!!e.pathSegment(t,r,{move:a}),a?t.closePath():t.lineTo(i,h.y)}t.lineTo(i,e.first().y),t.closePath(),t.clip()}function ta(t,e){const{line:i,target:s,property:n,color:o,scale:a,clip:r}=e,l=function(t,e,i){const s=t.segments,n=t.points,o=e.points,a=[];for(const t of s){let{start:s,end:r}=t;r=Bo(s,r,n);const l=Ho(i,n[s],n[r],t.loop);if(!e.segments){a.push({source:t,target:l,start:n[s],end:n[r]});continue}const c=Ts(e,l);for(const e of c){const s=Ho(i,o[e.start],o[e.end],e.loop),r=Es(t,n,s);for(const t of r)a.push({source:t,target:e,start:{[i]:Wo(l,s,"start",Math.max)},end:{[i]:Wo(l,s,"end",Math.min)}})}}return a}(i,s,n);for(const{source:e,target:c,start:h,end:d}of l){const{style:{backgroundColor:l=o}={}}=e,u=!0!==s;t.save(),t.fillStyle=l,ea(t,a,r,u&&Ho(n,h,d)),t.beginPath();const p=!!i.pathSegment(t,e);let g;if(u){p?t.closePath():ia(t,s,d,n);const e=!!s.pathSegment(t,c,{move:p,reverse:!0});g=p&&e,g||ia(t,s,h,n)}t.closePath(),t.fill(g?"evenodd":"nonzero"),t.restore()}}function ea(t,e,i,s){const n=e.chart.chartArea,{property:o,start:a,end:r}=s||{};if("x"===o||"y"===o){let e,s,l,c;"x"===o?(e=a,s=n.top,l=r,c=n.bottom):(e=n.left,s=a,l=n.right,c=r),t.beginPath(),i&&(e=Math.max(e,i.left),l=Math.min(l,i.right),s=Math.max(s,i.top),c=Math.min(c,i.bottom)),t.rect(e,s,l-e,c-s),t.clip()}}function ia(t,e,i,s){const n=e.interpolate(i,s);n&&t.lineTo(n.x,n.y)}var sa={id:"filler",afterDatasetsUpdate(t,e,i){const s=(t.data.datasets||[]).length,n=[];let o,a,r,l;for(a=0;a<s;++a)o=t.getDatasetMeta(a),r=o.dataset,l=null,r&&r.options&&r instanceof Fo&&(l={visible:t.isDatasetVisible(a),index:a,fill:Go(r,a,s),chart:t,axis:o.controller.options.indexAxis,scale:o.vScale,line:r}),o.$filler=l,n.push(l);for(a=0;a<s;++a)l=n[a],l&&!1!==l.fill&&(l.fill=jo(n,a,i.propagate))},beforeDraw(t,e,i){const s="beforeDraw"===i.drawTime,n=t.getSortedVisibleDatasetMetas(),o=t.chartArea;for(let e=n.length-1;e>=0;--e){const i=n[e].$filler;i&&(i.line.updateControlPoints(o,i.axis),s&&i.fill&&Zo(t.ctx,i,o))}},beforeDatasetsDraw(t,e,i){if("beforeDatasetsDraw"!==i.drawTime)return;const s=t.getSortedVisibleDatasetMetas();for(let e=s.length-1;e>=0;--e){const i=s[e].$filler;qo(i)&&Zo(t.ctx,i,t.chartArea)}},beforeDatasetDraw(t,e,i){const s=e.meta.$filler;qo(s)&&"beforeDatasetDraw"===i.drawTime&&Zo(t.ctx,s,t.chartArea)},defaults:{propagate:!0,drawTime:"beforeDatasetDraw"}};const na={average(t){if(!t.length)return!1;let e,i,s=new Set,n=0,o=0;for(e=0,i=t.length;e<i;++e){const i=t[e].element;if(i&&i.hasValue()){const t=i.tooltipPosition();s.add(t.x),n+=t.y,++o}}if(0===o||0===s.size)return!1;const a=[...s].reduce((t,e)=>t+e)/s.size;return{x:a,y:n/o}},nearest(t,e){if(!t.length)return!1;let i,s,n,o=e.x,a=e.y,r=Number.POSITIVE_INFINITY;for(i=0,s=t.length;i<s;++i){const s=t[i].element;if(s&&s.hasValue()){const t=We(e,s.getCenterPoint());t<r&&(r=t,n=s)}}if(n){const t=n.tooltipPosition();o=t.x,a=t.y}return{x:o,y:a}}};function oa(t,e){return e&&(re(e)?Array.prototype.push.apply(t,e):t.push(e)),t}function aa(t){return("string"==typeof t||t instanceof String)&&t.indexOf("\n")>-1?t.split("\n"):t}function ra(t,e){const{element:i,datasetIndex:s,index:n}=e,o=t.getDatasetMeta(s).controller,{label:a,value:r}=o.getLabelAndValue(n);return{chart:t,label:a,parsed:o.getParsed(n),raw:t.data.datasets[s].data[n],formattedValue:r,dataset:o.getDataset(),dataIndex:n,datasetIndex:s,element:i}}function la(t,e){const i=t.chart.ctx,{body:s,footer:n,title:o}=t,{boxWidth:a,boxHeight:r}=e,l=Hi(e.bodyFont),c=Hi(e.titleFont),h=Hi(e.footerFont),d=o.length,u=n.length,p=s.length,g=Ni(e.padding);let f=g.height,m=0,b=s.reduce((t,e)=>t+e.before.length+e.lines.length+e.after.length,0);if(b+=t.beforeBody.length+t.afterBody.length,d&&(f+=d*c.lineHeight+(d-1)*e.titleSpacing+e.titleMarginBottom),b){f+=p*(e.displayColors?Math.max(r,l.lineHeight):l.lineHeight)+(b-p)*l.lineHeight+(b-1)*e.bodySpacing}u&&(f+=e.footerMarginTop+u*h.lineHeight+(u-1)*e.footerSpacing);let _=0;const v=function(t){m=Math.max(m,i.measureText(t).width+_)};return i.save(),i.font=c.string,pe(t.title,v),i.font=l.string,pe(t.beforeBody.concat(t.afterBody),v),_=e.displayColors?a+2+e.boxPadding:0,pe(s,t=>{pe(t.before,v),pe(t.lines,v),pe(t.after,v)}),_=0,i.font=h.string,pe(t.footer,v),i.restore(),m+=g.width,{width:m,height:f}}function ca(t,e,i,s){const{x:n,width:o}=i,{width:a,chartArea:{left:r,right:l}}=t;let c="center";return"center"===s?c=n<=(r+l)/2?"left":"right":n<=o/2?c="left":n>=a-o/2&&(c="right"),function(t,e,i,s){const{x:n,width:o}=s,a=i.caretSize+i.caretPadding;return"left"===t&&n+o+a>e.width||"right"===t&&n-o-a<0||void 0}(c,t,e,i)&&(c="center"),c}function ha(t,e,i){const s=i.yAlign||e.yAlign||function(t,e){const{y:i,height:s}=e;return i<s/2?"top":i>t.height-s/2?"bottom":"center"}(t,i);return{xAlign:i.xAlign||e.xAlign||ca(t,e,i,s),yAlign:s}}function da(t,e,i,s){const{caretSize:n,caretPadding:o,cornerRadius:a}=t,{xAlign:r,yAlign:l}=i,c=n+o,{topLeft:h,topRight:d,bottomLeft:u,bottomRight:p}=Li(a);let g=function(t,e){let{x:i,width:s}=t;return"right"===e?i-=s:"center"===e&&(i-=s/2),i}(e,r);const f=function(t,e,i){let{y:s,height:n}=t;return"top"===e?s+=i:s-="bottom"===e?n+i:n/2,s}(e,l,c);return"center"===l?"left"===r?g+=c:"right"===r&&(g-=c):"left"===r?g-=Math.max(h,u)+n:"right"===r&&(g+=Math.max(d,p)+n),{x:Ge(g,0,s.width-e.width),y:Ge(f,0,s.height-e.height)}}function ua(t,e,i){const s=Ni(i.padding);return"center"===e?t.x+t.width/2:"right"===e?t.x+t.width-s.right:t.x+s.left}function pa(t){return oa([],aa(t))}function ga(t,e){const i=e&&e.dataset&&e.dataset.tooltip&&e.dataset.tooltip.callbacks;return i?t.override(i):t}const fa={beforeTitle:ne,title(t){if(t.length>0){const e=t[0],i=e.chart.data.labels,s=i?i.length:0;if(this&&this.options&&"dataset"===this.options.mode)return e.dataset.label||"";if(e.label)return e.label;if(s>0&&e.dataIndex<s)return i[e.dataIndex]}return""},afterTitle:ne,beforeBody:ne,beforeLabel:ne,label(t){if(this&&this.options&&"dataset"===this.options.mode)return t.label+": "+t.formattedValue||t.formattedValue;let e=t.dataset.label||"";e&&(e+=": ");const i=t.formattedValue;return ae(i)||(e+=i),e},labelColor(t){const e=t.chart.getDatasetMeta(t.datasetIndex).controller.getStyle(t.dataIndex);return{borderColor:e.borderColor,backgroundColor:e.backgroundColor,borderWidth:e.borderWidth,borderDash:e.borderDash,borderDashOffset:e.borderDashOffset,borderRadius:0}},labelTextColor(){return this.options.bodyColor},labelPointStyle(t){const e=t.chart.getDatasetMeta(t.datasetIndex).controller.getStyle(t.dataIndex);return{pointStyle:e.pointStyle,rotation:e.rotation}},afterLabel:ne,afterBody:ne,beforeFooter:ne,footer:ne,afterFooter:ne};function ma(t,e,i,s){const n=t[e].call(i,s);return void 0===n?fa[e].call(i,s):n}class ba extends Nn{static positioners=na;constructor(t){super(),this.opacity=0,this._active=[],this._eventPosition=void 0,this._size=void 0,this._cachedAnimations=void 0,this._tooltipItems=[],this.$animations=void 0,this.$context=void 0,this.chart=t.chart,this.options=t.options,this.dataPoints=void 0,this.title=void 0,this.beforeBody=void 0,this.body=void 0,this.afterBody=void 0,this.footer=void 0,this.xAlign=void 0,this.yAlign=void 0,this.x=void 0,this.y=void 0,this.height=void 0,this.width=void 0,this.caretX=void 0,this.caretY=void 0,this.labelColors=void 0,this.labelPointStyles=void 0,this.labelTextColors=void 0}initialize(t){this.options=t,this._cachedAnimations=void 0,this.$context=void 0}_resolveAnimations(){const t=this._cachedAnimations;if(t)return t;const e=this.chart,i=this.options.setContext(this.getContext()),s=i.enabled&&e.options.animation&&i.animations,n=new Hs(this.chart,s);return s._cacheable&&(this._cachedAnimations=Object.freeze(n)),n}getContext(){return this.$context||(this.$context=(t=this.chart.getContext(),e=this,i=this._tooltipItems,Vi(t,{tooltip:e,tooltipItems:i,type:"tooltip"})));var t,e,i}getTitle(t,e){const{callbacks:i}=e,s=ma(i,"beforeTitle",this,t),n=ma(i,"title",this,t),o=ma(i,"afterTitle",this,t);let a=[];return a=oa(a,aa(s)),a=oa(a,aa(n)),a=oa(a,aa(o)),a}getBeforeBody(t,e){return pa(ma(e.callbacks,"beforeBody",this,t))}getBody(t,e){const{callbacks:i}=e,s=[];return pe(t,t=>{const e={before:[],lines:[],after:[]},n=ga(i,t);oa(e.before,aa(ma(n,"beforeLabel",this,t))),oa(e.lines,ma(n,"label",this,t)),oa(e.after,aa(ma(n,"afterLabel",this,t))),s.push(e)}),s}getAfterBody(t,e){return pa(ma(e.callbacks,"afterBody",this,t))}getFooter(t,e){const{callbacks:i}=e,s=ma(i,"beforeFooter",this,t),n=ma(i,"footer",this,t),o=ma(i,"afterFooter",this,t);let a=[];return a=oa(a,aa(s)),a=oa(a,aa(n)),a=oa(a,aa(o)),a}_createItems(t){const e=this._active,i=this.chart.data,s=[],n=[],o=[];let a,r,l=[];for(a=0,r=e.length;a<r;++a)l.push(ra(this.chart,e[a]));return t.filter&&(l=l.filter((e,s,n)=>t.filter(e,s,n,i))),t.itemSort&&(l=l.sort((e,s)=>t.itemSort(e,s,i))),pe(l,e=>{const i=ga(t.callbacks,e);s.push(ma(i,"labelColor",this,e)),n.push(ma(i,"labelPointStyle",this,e)),o.push(ma(i,"labelTextColor",this,e))}),this.labelColors=s,this.labelPointStyles=n,this.labelTextColors=o,this.dataPoints=l,l}update(t,e){const i=this.options.setContext(this.getContext()),s=this._active;let n,o=[];if(s.length){const t=na[i.position].call(this,s,this._eventPosition);o=this._createItems(i),this.title=this.getTitle(o,i),this.beforeBody=this.getBeforeBody(o,i),this.body=this.getBody(o,i),this.afterBody=this.getAfterBody(o,i),this.footer=this.getFooter(o,i);const e=this._size=la(this,i),a=Object.assign({},t,e),r=ha(this.chart,i,a),l=da(i,a,r,this.chart);this.xAlign=r.xAlign,this.yAlign=r.yAlign,n={opacity:1,x:l.x,y:l.y,width:e.width,height:e.height,caretX:t.x,caretY:t.y}}else 0!==this.opacity&&(n={opacity:0});this._tooltipItems=o,this.$context=void 0,n&&this._resolveAnimations().update(this,n),t&&i.external&&i.external.call(this,{chart:this.chart,tooltip:this,replay:e})}drawCaret(t,e,i,s){const n=this.getCaretPosition(t,i,s);e.lineTo(n.x1,n.y1),e.lineTo(n.x2,n.y2),e.lineTo(n.x3,n.y3)}getCaretPosition(t,e,i){const{xAlign:s,yAlign:n}=this,{caretSize:o,cornerRadius:a}=i,{topLeft:r,topRight:l,bottomLeft:c,bottomRight:h}=Li(a),{x:d,y:u}=t,{width:p,height:g}=e;let f,m,b,_,v,y;return"center"===n?(v=u+g/2,"left"===s?(f=d,m=f-o,_=v+o,y=v-o):(f=d+p,m=f+o,_=v-o,y=v+o),b=f):(m="left"===s?d+Math.max(r,c)+o:"right"===s?d+p-Math.max(l,h)-o:this.caretX,"top"===n?(_=u,v=_-o,f=m-o,b=m+o):(_=u+g,v=_+o,f=m+o,b=m-o),y=_),{x1:f,x2:m,x3:b,y1:_,y2:v,y3:y}}drawTitle(t,e,i){const s=this.title,n=s.length;let o,a,r;if(n){const l=Ss(i.rtl,this.x,this.width);for(t.x=ua(this,i.titleAlign,i),e.textAlign=l.textAlign(i.titleAlign),e.textBaseline="middle",o=Hi(i.titleFont),a=i.titleSpacing,e.fillStyle=i.titleColor,e.font=o.string,r=0;r<n;++r)e.fillText(s[r],l.x(t.x),t.y+o.lineHeight/2),t.y+=o.lineHeight+a,r+1===n&&(t.y+=i.titleMarginBottom-a)}}_drawColorBox(t,e,i,s,n){const o=this.labelColors[i],a=this.labelPointStyles[i],{boxHeight:r,boxWidth:l}=n,c=Hi(n.bodyFont),h=ua(this,"left",n),d=s.x(h),u=r<c.lineHeight?(c.lineHeight-r)/2:0,p=e.y+u;if(n.usePointStyle){const e={radius:Math.min(l,r)/2,pointStyle:a.pointStyle,rotation:a.rotation,borderWidth:1},i=s.leftForLtr(d,l)+l/2,c=p+r/2;t.strokeStyle=n.multiKeyBackground,t.fillStyle=n.multiKeyBackground,ki(t,e,i,c),t.strokeStyle=o.borderColor,t.fillStyle=o.backgroundColor,ki(t,e,i,c)}else{t.lineWidth=le(o.borderWidth)?Math.max(...Object.values(o.borderWidth)):o.borderWidth||1,t.strokeStyle=o.borderColor,t.setLineDash(o.borderDash||[]),t.lineDashOffset=o.borderDashOffset||0;const e=s.leftForLtr(d,l),i=s.leftForLtr(s.xPlus(d,1),l-2),a=Li(o.borderRadius);Object.values(a).some(t=>0!==t)?(t.beginPath(),t.fillStyle=n.multiKeyBackground,Ii(t,{x:e,y:p,w:l,h:r,radius:a}),t.fill(),t.stroke(),t.fillStyle=o.backgroundColor,t.beginPath(),Ii(t,{x:i,y:p+1,w:l-2,h:r-2,radius:a}),t.fill()):(t.fillStyle=n.multiKeyBackground,t.fillRect(e,p,l,r),t.strokeRect(e,p,l,r),t.fillStyle=o.backgroundColor,t.fillRect(i,p+1,l-2,r-2))}t.fillStyle=this.labelTextColors[i]}drawBody(t,e,i){const{body:s}=this,{bodySpacing:n,bodyAlign:o,displayColors:a,boxHeight:r,boxWidth:l,boxPadding:c}=i,h=Hi(i.bodyFont);let d=h.lineHeight,u=0;const p=Ss(i.rtl,this.x,this.width),g=function(i){e.fillText(i,p.x(t.x+u),t.y+d/2),t.y+=d+n},f=p.textAlign(o);let m,b,_,v,y,x,w;for(e.textAlign=o,e.textBaseline="middle",e.font=h.string,t.x=ua(this,f,i),e.fillStyle=i.bodyColor,pe(this.beforeBody,g),u=a&&"right"!==f?"center"===o?l/2+c:l+2+c:0,v=0,x=s.length;v<x;++v){for(m=s[v],b=this.labelTextColors[v],e.fillStyle=b,pe(m.before,g),_=m.lines,a&&_.length&&(this._drawColorBox(e,t,v,p,i),d=Math.max(h.lineHeight,r)),y=0,w=_.length;y<w;++y)g(_[y]),d=h.lineHeight;pe(m.after,g)}u=0,d=h.lineHeight,pe(this.afterBody,g),t.y-=n}drawFooter(t,e,i){const s=this.footer,n=s.length;let o,a;if(n){const r=Ss(i.rtl,this.x,this.width);for(t.x=ua(this,i.footerAlign,i),t.y+=i.footerMarginTop,e.textAlign=r.textAlign(i.footerAlign),e.textBaseline="middle",o=Hi(i.footerFont),e.fillStyle=i.footerColor,e.font=o.string,a=0;a<n;++a)e.fillText(s[a],r.x(t.x),t.y+o.lineHeight/2),t.y+=o.lineHeight+i.footerSpacing}}drawBackground(t,e,i,s){const{xAlign:n,yAlign:o}=this,{x:a,y:r}=t,{width:l,height:c}=i,{topLeft:h,topRight:d,bottomLeft:u,bottomRight:p}=Li(s.cornerRadius);e.fillStyle=s.backgroundColor,e.strokeStyle=s.borderColor,e.lineWidth=s.borderWidth,e.beginPath(),e.moveTo(a+h,r),"top"===o&&this.drawCaret(t,e,i,s),e.lineTo(a+l-d,r),e.quadraticCurveTo(a+l,r,a+l,r+d),"center"===o&&"right"===n&&this.drawCaret(t,e,i,s),e.lineTo(a+l,r+c-p),e.quadraticCurveTo(a+l,r+c,a+l-p,r+c),"bottom"===o&&this.drawCaret(t,e,i,s),e.lineTo(a+u,r+c),e.quadraticCurveTo(a,r+c,a,r+c-u),"center"===o&&"left"===n&&this.drawCaret(t,e,i,s),e.lineTo(a,r+h),e.quadraticCurveTo(a,r,a+h,r),e.closePath(),e.fill(),s.borderWidth>0&&e.stroke()}_updateAnimationTarget(t){const e=this.chart,i=this.$animations,s=i&&i.x,n=i&&i.y;if(s||n){const i=na[t.position].call(this,this._active,this._eventPosition);if(!i)return;const o=this._size=la(this,t),a=Object.assign({},i,this._size),r=ha(e,t,a),l=da(t,a,r,e);s._to===l.x&&n._to===l.y||(this.xAlign=r.xAlign,this.yAlign=r.yAlign,this.width=o.width,this.height=o.height,this.caretX=i.x,this.caretY=i.y,this._resolveAnimations().update(this,l))}}_willRender(){return!!this.opacity}draw(t){const e=this.options.setContext(this.getContext());let i=this.opacity;if(!i)return;this._updateAnimationTarget(e);const s={width:this.width,height:this.height},n={x:this.x,y:this.y};i=Math.abs(i)<.001?0:i;const o=Ni(e.padding),a=this.title.length||this.beforeBody.length||this.body.length||this.afterBody.length||this.footer.length;e.enabled&&a&&(t.save(),t.globalAlpha=i,this.drawBackground(n,t,s,e),function(t,e){let i,s;"ltr"!==e&&"rtl"!==e||(i=t.canvas.style,s=[i.getPropertyValue("direction"),i.getPropertyPriority("direction")],i.setProperty("direction",e,"important"),t.prevTextDirection=s)}(t,e.textDirection),n.y+=o.top,this.drawTitle(n,t,e),this.drawBody(n,t,e),this.drawFooter(n,t,e),function(t,e){void 0!==e&&(delete t.prevTextDirection,t.canvas.style.setProperty("direction",e[0],e[1]))}(t,e.textDirection),t.restore())}getActiveElements(){return this._active||[]}setActiveElements(t,e){const i=this._active,s=t.map(({datasetIndex:t,index:e})=>{const i=this.chart.getDatasetMeta(t);if(!i)throw new Error("Cannot find a dataset at index "+t);return{datasetIndex:t,element:i.data[e],index:e}}),n=!ge(i,s),o=this._positionChanged(s,e);(n||o)&&(this._active=s,this._eventPosition=e,this._ignoreReplayEvents=!0,this.update(!0))}handleEvent(t,e,i=!0){if(e&&this._ignoreReplayEvents)return!1;this._ignoreReplayEvents=!1;const s=this.options,n=this._active||[],o=this._getActiveElements(t,n,e,i),a=this._positionChanged(o,t),r=e||!ge(o,n)||a;return r&&(this._active=o,(s.enabled||s.external)&&(this._eventPosition={x:t.x,y:t.y},this.update(!0,e))),r}_getActiveElements(t,e,i,s){const n=this.options;if("mouseout"===t.type)return[];if(!s)return e.filter(t=>this.chart.data.datasets[t.datasetIndex]&&void 0!==this.chart.getDatasetMeta(t.datasetIndex).controller.getParsed(t.index));const o=this.chart.getElementsAtEventForMode(t,n.mode,n,i);return n.reverse&&o.reverse(),o}_positionChanged(t,e){const{caretX:i,caretY:s,options:n}=this,o=na[n.position].call(this,t,e);return!1!==o&&(i!==o.x||s!==o.y)}}var _a={id:"tooltip",_element:ba,positioners:na,afterInit(t,e,i){i&&(t.tooltip=new ba({chart:t,options:i}))},beforeUpdate(t,e,i){t.tooltip&&t.tooltip.initialize(i)},reset(t,e,i){t.tooltip&&t.tooltip.initialize(i)},afterDraw(t){const e=t.tooltip;if(e&&e._willRender()){const i={tooltip:e};if(!1===t.notifyPlugins("beforeTooltipDraw",{...i,cancelable:!0}))return;e.draw(t.ctx),t.notifyPlugins("afterTooltipDraw",i)}},afterEvent(t,e){if(t.tooltip){const i=e.replay;t.tooltip.handleEvent(e.event,i,e.inChartArea)&&(e.changed=!0)}},defaults:{enabled:!0,external:null,position:"average",backgroundColor:"rgba(0,0,0,0.8)",titleColor:"#fff",titleFont:{weight:"bold"},titleSpacing:2,titleMarginBottom:6,titleAlign:"left",bodyColor:"#fff",bodySpacing:2,bodyFont:{},bodyAlign:"left",footerColor:"#fff",footerSpacing:2,footerMarginTop:6,footerFont:{weight:"bold"},footerAlign:"left",padding:6,caretPadding:2,caretSize:5,cornerRadius:6,boxHeight:(t,e)=>e.bodyFont.size,boxWidth:(t,e)=>e.bodyFont.size,multiKeyBackground:"#fff",displayColors:!0,boxPadding:0,borderColor:"rgba(0,0,0,0)",borderWidth:0,animation:{duration:400,easing:"easeOutQuart"},animations:{numbers:{type:"number",properties:["x","y","width","height","caretX","caretY"]},opacity:{easing:"linear",duration:200}},callbacks:fa},defaultRoutes:{bodyFont:"font",footerFont:"font",titleFont:"font"},descriptors:{_scriptable:t=>"filter"!==t&&"itemSort"!==t&&"external"!==t,_indexable:!1,callbacks:{_scriptable:!1,_indexable:!1},animation:{_fallback:!1},animations:{_fallback:"animation"}},additionalOptionScopes:["interaction"]};function va(t,e,i,s){const n=t.indexOf(e);if(-1===n)return((t,e,i,s)=>("string"==typeof e?(i=t.push(e)-1,s.unshift({index:i,label:e})):isNaN(e)&&(i=null),i))(t,e,i,s);return n!==t.lastIndexOf(e)?i:n}function ya(t){const e=this.getLabels();return t>=0&&t<e.length?e[t]:t}class xa extends Yn{static id="category";static defaults={ticks:{callback:ya}};constructor(t){super(t),this._startValue=void 0,this._valueRange=0,this._addedLabels=[]}init(t){const e=this._addedLabels;if(e.length){const t=this.getLabels();for(const{index:i,label:s}of e)t[i]===s&&t.splice(i,1);this._addedLabels=[]}super.init(t)}parse(t,e){if(ae(t))return null;const i=this.getLabels();return((t,e)=>null===t?null:Ge(Math.round(t),0,e))(e=isFinite(e)&&i[e]===t?e:va(i,t,de(e,t),this._addedLabels),i.length-1)}determineDataLimits(){const{minDefined:t,maxDefined:e}=this.getUserBounds();let{min:i,max:s}=this.getMinMax(!0);"ticks"===this.options.bounds&&(t||(i=0),e||(s=this.getLabels().length-1)),this.min=i,this.max=s}buildTicks(){const t=this.min,e=this.max,i=this.options.offset,s=[];let n=this.getLabels();n=0===t&&e===n.length-1?n:n.slice(t,e+1),this._valueRange=Math.max(n.length-(i?0:1),1),this._startValue=this.min-(i?.5:0);for(let i=t;i<=e;i++)s.push({value:i});return s}getLabelForValue(t){return ya.call(this,t)}configure(){super.configure(),this.isHorizontal()||(this._reversePixels=!this._reversePixels)}getPixelForValue(t){return"number"!=typeof t&&(t=this.parse(t)),null===t?NaN:this.getPixelForDecimal((t-this._startValue)/this._valueRange)}getPixelForTick(t){const e=this.ticks;return t<0||t>e.length-1?null:this.getPixelForValue(e[t].value)}getValueForPixel(t){return Math.round(this._startValue+this.getDecimalForPixel(t)*this._valueRange)}getBasePixel(){return this.bottom}}function wa(t,e){const i=[],{bounds:s,step:n,min:o,max:a,precision:r,count:l,maxTicks:c,maxDigits:h,includeBounds:d}=t,u=n||1,p=c-1,{min:g,max:f}=e,m=!ae(o),b=!ae(a),_=!ae(l),v=(f-g)/(h+1);let y,x,w,k,$=Le((f-g)/p/u)*u;if($<1e-14&&!m&&!b)return[{value:g},{value:f}];k=Math.ceil(f/$)-Math.floor(g/$),k>p&&($=Le(k*$/p/u)*u),ae(r)||(y=Math.pow(10,r),$=Math.ceil($*y)/y),"ticks"===s?(x=Math.floor(g/$)*$,w=Math.ceil(f/$)*$):(x=g,w=f),m&&b&&n&&function(t,e){const i=Math.round(t);return i-e<=t&&i+e>=t}((a-o)/n,$/1e3)?(k=Math.round(Math.min((a-o)/$,c)),$=(a-o)/k,x=o,w=a):_?(x=m?o:x,w=b?a:w,k=l-1,$=(w-x)/k):(k=(w-x)/$,k=Fe(k,Math.round(k),$/1e3)?Math.round(k):Math.ceil(k));const S=Math.max(Be($),Be(x));y=Math.pow(10,ae(r)?S:r),x=Math.round(x*y)/y,w=Math.round(w*y)/y;let M=0;for(m&&(d&&x!==o?(i.push({value:o}),x<o&&M++,Fe(Math.round((x+M*$)*y)/y,o,ka(o,v,t))&&M++):x<o&&M++);M<k;++M){const t=Math.round((x+M*$)*y)/y;if(b&&t>a)break;i.push({value:t})}return b&&d&&w!==a?i.length&&Fe(i[i.length-1].value,a,ka(a,v,t))?i[i.length-1].value=a:i.push({value:a}):b&&w!==a||i.push({value:w}),i}function ka(t,e,{horizontal:i,minRotation:s}){const n=He(s),o=(i?Math.sin(n):Math.cos(n))||.001,a=.75*e*(""+t).length;return Math.min(e/o,a)}class $a extends Yn{constructor(t){super(t),this.start=void 0,this.end=void 0,this._startValue=void 0,this._endValue=void 0,this._valueRange=0}parse(t,e){return ae(t)||("number"==typeof t||t instanceof Number)&&!isFinite(+t)?null:+t}handleTickRangeOptions(){const{beginAtZero:t}=this.options,{minDefined:e,maxDefined:i}=this.getUserBounds();let{min:s,max:n}=this;const o=t=>s=e?s:t,a=t=>n=i?n:t;if(t){const t=Re(s),e=Re(n);t<0&&e<0?a(0):t>0&&e>0&&o(0)}if(s===n){let e=0===n?1:Math.abs(.05*n);a(n+e),t||o(s-e)}this.min=s,this.max=n}getTickLimit(){const t=this.options.ticks;let e,{maxTicksLimit:i,stepSize:s}=t;return s?(e=Math.ceil(this.max/s)-Math.floor(this.min/s)+1,e>1e3&&(console.warn(`scales.${this.id}.ticks.stepSize: ${s} would result generating up to ${e} ticks. Limiting to 1000.`),e=1e3)):(e=this.computeTickLimit(),i=i||11),i&&(e=Math.min(i,e)),e}computeTickLimit(){return Number.POSITIVE_INFINITY}buildTicks(){const t=this.options,e=t.ticks;let i=this.getTickLimit();i=Math.max(2,i);const s=wa({maxTicks:i,bounds:t.bounds,min:t.min,max:t.max,precision:e.precision,step:e.stepSize,count:e.count,maxDigits:this._maxDigits(),horizontal:this.isHorizontal(),minRotation:e.minRotation||0,includeBounds:!1!==e.includeBounds},this._range||this);return"ticks"===t.bounds&&function(t,e,i){let s,n,o;for(s=0,n=t.length;s<n;s++)o=t[s][i],isNaN(o)||(e.min=Math.min(e.min,o),e.max=Math.max(e.max,o))}(s,this,"value"),t.reverse?(s.reverse(),this.start=this.max,this.end=this.min):(this.start=this.min,this.end=this.max),s}configure(){const t=this.ticks;let e=this.min,i=this.max;if(super.configure(),this.options.offset&&t.length){const s=(i-e)/Math.max(t.length-1,1)/2;e-=s,i+=s}this._startValue=e,this._endValue=i,this._valueRange=i-e}getLabelForValue(t){return ui(t,this.chart.options.locale,this.options.ticks.format)}}class Sa extends $a{static id="linear";static defaults={ticks:{callback:pi.formatters.numeric}};determineDataLimits(){const{min:t,max:e}=this.getMinMax(!0);this.min=ce(t)?t:0,this.max=ce(e)?e:1,this.handleTickRangeOptions()}computeTickLimit(){const t=this.isHorizontal(),e=t?this.width:this.height,i=He(this.options.ticks.minRotation),s=(t?Math.sin(i):Math.cos(i))||.001,n=this._resolveTickFontOptions(0);return Math.ceil(e/Math.min(40,n.lineHeight/s))}getPixelForValue(t){return null===t?NaN:this.getPixelForDecimal((t-this._startValue)/this._valueRange)}getValueForPixel(t){return this._startValue+this.getDecimalForPixel(t)*this._valueRange}}function Ma(t,e){return e/100*216.7*function(t){return 6.112*Math.exp(17.62*t/(243.12+t))}(t)/(273.15+t)}const Ca="#2f6f5e",Ea=[[0,Ca],[.17,"#80591f"],[1,"#7d2f20"]],Ta=[[0,Ca],[.17,"#285f80"],[1,"#1d3f80"]],Aa={good:"#8fe3b0",warn:"#ffd56b",bad:"#ff8a7a",neutral:"rgba(255, 255, 255, 0.6)"};function Pa(t,e,i){const s=parseInt(t.slice(1),16),n=parseInt(e.slice(1),16),o=t=>{const e=s>>t&255,o=n>>t&255;return Math.round(e+(o-e)*i)};return`rgb(${o(16)}, ${o(8)}, ${o(0)})`}function Ia(t,e){for(let i=1;i<t.length;i++){const[s,n]=t[i-1],[o,a]=t[i];if(e<=o)return Pa(n,a,(e-s)/(o-s))}return t[t.length-1][1]}function Da(t){return t>=65?"good":t>=35?"warn":"bad"}const za={ok:void 0,dry:"#7a6a36",humid:"#5a5292",ventilate:"#6a4fb0",urgent:"#a02c8c"},Oa="#d4571a",Ra="#2283b8";Co.register(Js,Fo,No,Sa,xa,sa,_a);console.info("%c SIMPLE-CLIMATE-CARD %c 0.2.0 ","color: white; background: #ff9800; font-weight: 700;","color: #ff9800; background: white; font-weight: 700;");const Fa=["on","true","heat","heating","active","running"],La={id:"slickActivityBands",beforeDatasetsDraw(t){var e;const i=t.$activityBands,s=t.chartArea,n=null===(e=t.getDatasetMeta(0))||void 0===e?void 0:e.data;if(!(null==i?void 0:i.length)||!s||!n||n.length<2)return;const o=t.$activityStyle||{fill:"rgba(255, 87, 34, 0.5)",edge:"rgba(255, 255, 255, 0.55)"},a=n.length-1,r=t=>n[0].x+t/a*(n[a].x-n[0].x),l=t.ctx,c=()=>{l.moveTo(n[0].x,n[0].y);for(let t=1;t<n.length;t++){const e=n[t-1],i=n[t];void 0!==e.cp2x&&void 0!==i.cp1x?l.bezierCurveTo(e.cp2x,e.cp2y,i.cp1x,i.cp1y,i.x,i.y):l.lineTo(i.x,i.y)}};l.save();for(const t of i){const e=r(t.start),i=Math.max(r(t.end),e+1);l.save(),l.beginPath(),l.rect(e,s.top,i-e,s.bottom-s.top),l.clip(),l.beginPath(),c(),l.lineTo(n[a].x,s.bottom),l.lineTo(n[0].x,s.bottom),l.closePath(),l.fillStyle=o.fill,l.fill(),l.restore(),l.beginPath(),l.setLineDash([2,2]),l.lineWidth=1,l.strokeStyle=o.edge;for(const t of[e,i])t<=s.left+.5||t>=s.right-.5||(l.moveTo(Math.round(t)+.5,s.top),l.lineTo(Math.round(t)+.5,s.bottom));l.stroke(),l.setLineDash([])}l.restore()}};class Na extends lt{constructor(){super(...arguments),this._graphHistory={},this._graphFetchInFlight=new Set,this._graphCacheMs=3e5,this._charts=new Map,this._chartGraphs=new Map,this._entityIds=new Set,this._ventOpen=!1}static get properties(){return{hass:{attribute:!1},config:{state:!0},_ventOpen:{state:!0}}}static getConfigElement(){return document.createElement("slick-simple-climate-card-editor")}static getStubConfig(){return{type:"custom:slick-simple-climate-card",entity:"",name:"Climate"}}getCardSize(){return 2}getLayoutOptions(){return{grid_rows:2,grid_columns:2,grid_min_rows:1,grid_min_columns:1}}setConfig(t){if(!t)throw new Error("Invalid configuration");if(this.config={name:"Climate",...t},this._entityIds=pt(this.config),this.config.name&&"string"!=typeof this.config.name)throw new Error("name must be a string");if(this.config.hot_water_entity&&"string"!=typeof this.config.hot_water_entity)throw new Error("hot_water_entity must be a string");if(this.config.hot_water_active_entity&&"string"!=typeof this.config.hot_water_active_entity)throw new Error("hot_water_active_entity must be a string");if(this.config.sensors&&"object"!=typeof this.config.sensors)throw new Error("sensors must be an object")}disconnectedCallback(){for(const t of this._charts.values())t.destroy();this._charts.clear(),this._chartGraphs.clear(),super.disconnectedCallback()}shouldUpdate(t){return gt(t,this.hass,this._entityIds)}updated(){this._syncCharts()}_getChartPalette(t){return"tank-graph"===t?{line:"rgba(255, 255, 255, 0.82)",fill:"rgba(255, 255, 255, 0.10)"}:{line:"rgba(255, 255, 255, 0.95)",fill:"rgba(255, 255, 255, 0.12)"}}_syncCharts(){const t=this.renderRoot.querySelectorAll("canvas.graph-canvas[data-key]"),e=new Set;t.forEach(t=>{var i;const s=t.dataset.key,n=t.dataset.colorClass||"heating-graph";if(!s)return;e.add(s);const o=this._graphHistory[s];if(!(null===(i=null==o?void 0:o.points)||void 0===i?void 0:i.length))return;const a=this._getChartPalette(n),r=o.points.map((t,e)=>e),l=o.points.length,c=this._charts.get(s);if(c&&c.canvas===t){if(this._chartGraphs.get(s)===o)return;this._chartGraphs.set(s,o),c.data.labels=r,c.$activityBands=o.bands;const t=c.data.datasets[0];return t.data=o.points,t.borderColor=a.line,t.backgroundColor=a.fill,t.tension=.58,t.cubicInterpolationMode="monotone",void c.update("none")}c&&c.destroy();const h=t.getContext("2d");if(!h)return;const d=new Co(h,{type:"line",data:{labels:r,datasets:[{data:o.points,borderColor:a.line,backgroundColor:a.fill,fill:!0,tension:.58,cubicInterpolationMode:"monotone",borderWidth:1.7,pointRadius:t=>t.dataIndex===l-1?1.8:0,pointHoverRadius:0,pointBackgroundColor:a.line,pointBorderColor:"rgba(0, 0, 0, 0.35)",pointBorderWidth:.6}]},options:{animation:!1,responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1},tooltip:{enabled:!1}},scales:{x:{display:!1,grid:{display:!1},border:{display:!1}},y:{display:!1,grid:{display:!1},border:{display:!1}}},elements:{line:{capBezierPoints:!0}},layout:{padding:{top:2,right:0,bottom:1,left:0}}},plugins:[La]});d.$activityBands=o.bands,d.$activityStyle={fill:"rgba(255, 190, 92, 0.5)",edge:"rgba(255, 222, 170, 0.6)"},d.update("none"),this._charts.set(s,d),this._chartGraphs.set(s,o)});for(const[t,i]of this._charts.entries())e.has(t)||(i.destroy(),this._charts.delete(t),this._chartGraphs.delete(t))}_formatTemperature(t){const e="number"==typeof t?t:parseFloat(String(t));return Number.isFinite(e)?`${e}°`:"--"}_resolveMinMaxSources(t){var e,i,s,n,o;const a="temperature"===t?this.config.temperature_sensors:this.config.humidity_sensors;if(Array.isArray(a))return a.filter(t=>"string"==typeof t&&t.includes("."));const r="temperature"===t?this.config.indoor_temperature_entity||(null===(e=this.config.sensors)||void 0===e?void 0:e.temp):this.config.indoor_humidity_entity||this.config.humidity_entity;if(!r)return[];const l=null===(o=null===(n=null===(s=null===(i=this.hass)||void 0===i?void 0:i.states)||void 0===s?void 0:s[r])||void 0===n?void 0:n.attributes)||void 0===o?void 0:o.entity_id;return Array.isArray(l)?l.filter(t=>"string"==typeof t&&t.includes(".")):"string"==typeof l&&l.includes(".")?[l]:[]}_resolveAreaId(t){var e,i,s,n,o;const a=null===(i=null===(e=this.hass)||void 0===e?void 0:e.entities)||void 0===i?void 0:i[t];return(null==a?void 0:a.area_id)?a.area_id:(null==a?void 0:a.device_id)&&(null===(o=null===(n=null===(s=this.hass)||void 0===s?void 0:s.devices)||void 0===n?void 0:n[a.device_id])||void 0===o?void 0:o.area_id)||void 0}_resolveAreaName(t){var e,i,s;const n=this._resolveAreaId(t),o=n?null===(s=null===(i=null===(e=this.hass)||void 0===e?void 0:e.areas)||void 0===i?void 0:i[n])||void 0===s?void 0:s.name:void 0;return"string"==typeof o&&o.length?o:void 0}_isGerman(){var t;return String((null===(t=this.hass)||void 0===t?void 0:t.language)||"").toLowerCase().startsWith("de")}_numericState(t){var e,i,s,n;const o=t?parseFloat(null!==(n=null===(s=null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[t])||void 0===s?void 0:s.state)&&void 0!==n?n:""):NaN;return Number.isFinite(o)?o:void 0}_number(t,e){const i="number"==typeof t?t:parseFloat(String(null!=t?t:""));return Number.isFinite(i)?i:e}_renderStatus(t,e,i,s,n="",o){return V`
      <div class="status ${o?"clickable":""}" title="${n}" @click=${null!=o?o:()=>{}}>
        <div class="status-main"><span class="dot" style="background: ${null!=e?e:Aa[null!=t?t:"neutral"]};"></span><span class="status-text">${i}</span></div>
        <div class="status-sub">${s}</div>
      </div>
    `}_pairedTemperature(t){var e,i,s,n;const o=null===(s=null===(i=null===(e=this.hass)||void 0===e?void 0:e.entities)||void 0===i?void 0:i[t])||void 0===s?void 0:s.device_id;if(!o)return;const a=t=>{var e,i;return(null===(i=null===(e=this.hass.entities)||void 0===e?void 0:e[t])||void 0===i?void 0:i.device_id)===o},r=null!==(n=this._resolveMinMaxSources("temperature").find(a))&&void 0!==n?n:Object.keys(this.hass.entities).find(t=>{var e,i;return t.startsWith("sensor.")&&a(t)&&"temperature"===(null===(i=null===(e=this.hass.states[t])||void 0===e?void 0:e.attributes)||void 0===i?void 0:i.device_class)});return r&&this._entityIds.add(r),r}_referenceTemperature(){var t,e,i,s,n,o;return null!==(e=this._numericState(null===(t=this.config.sensors)||void 0===t?void 0:t.temp))&&void 0!==e?e:this._number(null===(o=null===(n=null===(s=null===(i=this.hass)||void 0===i?void 0:i.states)||void 0===s?void 0:s[this.config.entity])||void 0===n?void 0:n.attributes)||void 0===o?void 0:o.current_temperature,NaN)}_roomHumidity(t){this._entityIds.add(t);const e=this._numericState(t);if(void 0===e||!0!==this.config.humidity_temperature_correction)return e;const i=this._referenceTemperature();if(void 0===i||!Number.isFinite(i))return e;const s=this._pairedTemperature(t);if(!s)return e;const n=this._numericState(s);return void 0===n?void 0:function(t,e,i){const s=Ma(e,t)/Ma(i,100)*100;return Math.min(100,Math.max(0,s))}(e,n,i)}_roomAverage(t){const e="temperature"===t?this.config.temperature_sensors:this.config.humidity_sensors,i="temperature"===t?this.config.indoor_temperature_entity:this.config.indoor_humidity_entity;if(!("humidity"===t&&!0===this.config.humidity_temperature_correction)&&!Array.isArray(e)&&i){const t=this._numericState(i);if(void 0!==t)return t}const s=this._resolveMinMaxSources(t).map(e=>"humidity"===t?this._roomHumidity(e):this._numericState(e)).filter(t=>void 0!==t);return s.length?s.reduce((t,e)=>t+e,0)/s.length:void 0}_renderScale(t,e,i,s,n,o,a,r){const l=t=>Math.min(100,Math.max(0,(t-i)/(s-i)*100)),c=l(n),h=null!=e?e:t;return V`
      <div class="scale-row" @click=${t=>{r&&this._openEntityMoreInfo(r,t)}}>
        <div class="scale">
          <div class="scale-band" style="left: ${c}%; width: ${Math.max(1.5,l(o)-c)}%;"></div>
          ${void 0!==e&&void 0!==t?V`<div class="scale-tick" style="left: ${l(t)}%;"></div>`:V``}
          ${void 0!==h?V`<div class="scale-marker" style="left: ${l(h)}%;"></div>`:V``}
        </div>
        ${void 0!==e?V`<div class="scale-average">Ø ${a(e)}</div>`:V``}
      </div>
    `}_renderTemperatureStatus(t,e){const i=this._isGerman(),s=t.delta.toFixed(1),n={ok:i?"Im Ziel":"On target",cold:i?`${s}° zu kalt`:`${s}° too cold`,warm:i?`${s}° zu warm`:`${s}° too warm`,off:i?"Heizung aus":"Off",unknown:i?"Kein Messwert":"No reading"}[t.kind],o={heating:["Heizt","Heating"],preheating:["Heizt vor","Preheating"],cooling:["Kühlt","Cooling"],drying:["Entfeuchtet","Drying"],fan:["Lüfter läuft","Fan running"],defrosting:["Enteist","Defrosting"],idle:["Bereit","Idle"]}[String(e.attributes.hvac_action||"").toLowerCase()],a="off"!==t.kind&&o?o[i?0:1]:"",r="cold"===t.kind?"#ffb765":"warm"===t.kind?"#8cc8ff":"ok"===t.kind?Aa.good:void 0;return this._renderStatus(void 0,r,n,a)}_evaluateVentilation(t){const e=Array.isArray(this.config.ventilation_entities)?this.config.ventilation_entities:[],i=this._resolveMinMaxSources("humidity"),s=this._number(this.config.humidity_high,65),n=!0===this.config.humidity_temperature_correction,o=e.filter(t=>{var e;return"on"===(null===(e=this.hass.states[t])||void 0===e?void 0:e.state)}).map(t=>{var e,s,n,o;const a=this._resolveAreaId(t),r=String((null===(s=null===(e=this.hass.states[t])||void 0===e?void 0:e.attributes)||void 0===s?void 0:s.friendly_name)||t).replace(/^Lüften\s+/i,""),l=a?i.filter(t=>this._resolveAreaId(t)===a):[],c=l.filter(t=>{var e,i;return String((null===(i=null===(e=this.hass.states[t])||void 0===e?void 0:e.attributes)||void 0===i?void 0:i.friendly_name)||"").toLowerCase().includes(r.toLowerCase())}),h=(c.length?c:l).map(t=>this._roomHumidity(t)).filter(t=>void 0!==t),d=a?null===(o=null===(n=this.hass.areas)||void 0===n?void 0:n[a])||void 0===o?void 0:o.name:void 0;return{name:r,area:null!=a?a:t,areaName:d,humidity:h.length?Math.max(...h):void 0}}).filter(t=>!n||void 0===t.humidity||t.humidity>s).filter((t,e,i)=>i.findIndex(e=>e.area===t.area)===e).map(t=>({...t,name:t.areaName||t.name})),a=function(t){const{humidity:e,flagged:i,low:s,high:n,critical:o}=t;return i.length?i.some(t=>void 0!==t&&t>=o)?{state:"urgent",level:"bad"}:{state:"ventilate",level:"warn"}:e>n?{state:"humid",level:"warn"}:e<s?{state:"dry",level:"warn"}:{state:"ok",level:"good"}}({humidity:t,flagged:o.map(t=>t.humidity),low:this._number(this.config.humidity_low,40),high:s,critical:this._number(this.config.humidity_critical,80)});return{...a,rooms:o.map(t=>t.name)}}_renderVentilationStatus(t){const e=this._isGerman(),{state:i,level:s,rooms:n}=t,o={urgent:e?"Dringend lüften":"Ventilate now",ventilate:e?"Lüften":"Ventilate",humid:e?"Feucht":"Humid",dry:e?"Trocken":"Dry",ok:e?"Gut":"Good"}[i],a=1===n.length?n[0]:n.length?`${n.length} ${e?"Räume":"rooms"}`:"";return this._renderStatus(s,void 0,o,a,n.join(", "),t=>{t.stopPropagation(),this._ventOpen=!this._ventOpen})}_ventilationRows(t){var e,i,s,n,o;const a={"🔴":{prio:0,color:Aa.bad},"🔵":{prio:1,color:"#8cc8ff"},"🟠":{prio:2,color:"#ffb765"},"🟡":{prio:3,color:Aa.warn},"⚪":{prio:4,color:Aa.neutral}},r=Array.isArray(this.config.ventilation_advice_entities)&&this.config.ventilation_advice_entities.length?this.config.ventilation_advice_entities:this._discoverVentilationAdvice(),l=[],c=[];if(!r.length){for(const e of t.rooms)l.push({prio:0,color:Aa.bad,name:e,head:this._isGerman()?"Lüften":"Ventilate",detail:""});return{active:l,fine:c}}for(const t of r){const r=this.hass.states[t],h=String(null!==(e=null==r?void 0:r.state)&&void 0!==e?e:"").trim();if(!r||!h||"unknown"===h||"unavailable"===h)continue;const d=this._resolveAreaId(t),u=d&&(null===(s=null===(i=this.hass.areas)||void 0===i?void 0:i[d])||void 0===s?void 0:s.name)||String((null===(n=r.attributes)||void 0===n?void 0:n.friendly_name)||t).replace(/^Lüftungsempfehlung\s+/i,""),p=Array.from(h)[0],g=h.slice(p.length).trim();if("🟢"===p){c.push(u);continue}const f=null!==(o=a[p])&&void 0!==o?o:{prio:5,color:Aa.neutral},m=a[p]?g:h,b=m.indexOf(" – ");l.push({...f,name:u,head:b>=0?m.slice(0,b):m,detail:b>=0?m.slice(b+3):""})}l.sort((t,e)=>t.prio-e.prio);const h=l.filter((t,e)=>l.findIndex(e=>e.name===t.name)===e),d=[...new Set(c)].filter(t=>!h.some(e=>e.name===t));return{active:h,fine:d}}_discoverVentilationAdvice(){const t=/^(🔴|🔵|🟠|🟡|⚪|🟢) /u,e=Object.keys(this.hass.states).filter(e=>{var i,s;return e.startsWith("input_text.")&&t.test(String(null!==(s=null===(i=this.hass.states[e])||void 0===i?void 0:i.state)&&void 0!==s?s:""))}).sort();for(const t of e)this._entityIds.add(t);return e}_renderVentilationPanel(t){if(!this._ventOpen||!t)return V``;const e=this._isGerman(),{active:i,fine:s}=this._ventilationRows(t);return V`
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
              `):V`<div class="vent-row"><span class="dot" style="background: ${Aa.good};"></span>
                <div class="vent-body"><div class="vent-title">${e?"Kein Raum muss gelüftet werden":"No room needs ventilation"}</div></div></div>`}
          ${s.length?V`<div class="vent-fine">${e?"Kein Bedarf":"Fine"}: ${s.join(", ")}</div>`:""}
        </div>
      </div>
    `}_renderSurface(t,e,i,s=!1){const n="off"===e.state?void 0:function(t){const e=String(null!=t?t:"").toLowerCase();return"heating"===e||"preheating"===e?"heating":"cooling"===e?"cooling":void 0}(e.attributes.hvac_action),o=this._numericState(this.config.air_quality_entity),a=void 0===o?void 0:"warn"===(r=Da(o))?"#7d7a1c":"bad"===r?"#8f7400":void 0;var r;const l=(t,e)=>V`
      <div class="glow ${t} ${e?"on":""}" style="background-color: ${null!=e?e:"transparent"};"></div>
    `;return V`
      <div class="bg-layer" style="background-color: ${function(t){return"cold"===t.kind?Ia(Ea,t.intensity):"warm"===t.kind?Ia(Ta,t.intensity):"ok"===t.kind?Ca:"#465660"}(t)};">
        ${l("glow-air",i)}
        ${l("glow-quality",a)}
        ${l("glow-heating","heating"===n?Oa:void 0)}
        ${l("glow-cooling","cooling"===n?Ra:void 0)}
        ${l("glow-tank",s?Oa:void 0)}
      </div>
    `}_renderAirQuality(){const t=this.config.air_quality_entity;if(!t)return V``;const e=this._isGerman(),i=this._numericState(t),s=void 0===i?"neutral":Da(i),n={good:e?"Gut":"Good",warn:e?"Mäßig":"Moderate",bad:e?"Schlecht":"Poor",neutral:e?"Kein Wert":"No value"}[s];return V`
      <div class="air-quality" @click=${e=>this._openEntityMoreInfo(t,e)}>
        <span class="dot" style="background: ${Aa[s]};"></span>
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
    `}_getGraphCacheKey(t,e){const i=t.attributeKey?`${t.entityId}::${t.attributeKey}`:t.entityId;return e?`${i}|${e.entityId}${e.attributeKey?`::${e.attributeKey}`:""}`:i}_resolveHeatingGraphSource(t){var e;return this.config.heating_graph_entity?{entityId:this.config.heating_graph_entity}:(null===(e=this.config.sensors)||void 0===e?void 0:e.temp)?{entityId:this.config.sensors.temp}:{entityId:t,attributeKey:"current_temperature"}}_resolveHotWaterGraphSource(t){return this.config.hot_water_graph_entity?{entityId:this.config.hot_water_graph_entity}:t?{entityId:t,attributeKey:"current_temperature"}:void 0}_resolveHeatingActivitySource(t){if(!1!==this.config.show_activity_bands)return this.config.heating_active_entity?{entityId:this.config.heating_active_entity,activeValues:Fa}:{entityId:t,attributeKey:"hvac_action",activeValues:["heating"]}}_resolveHotWaterActivitySource(){if(!1!==this.config.show_activity_bands&&this.config.hot_water_active_entity)return{entityId:this.config.hot_water_active_entity,activeValues:Fa}}_isGraphFresh(t){const e=this._graphHistory[t];return!!e&&Date.now()-e.fetchedAt<this._graphCacheMs}_entryTime(t){return new Date(t.last_updated||t.last_changed).getTime()}async _ensureGraphHistory(t,e){var i,s;const n=this._getGraphCacheKey(t,e);if(this._isGraphFresh(n)||this._graphFetchInFlight.has(n))return;this._graphFetchInFlight.add(n);const o=new Date,a=new Date(o.getTime()-864e5),r=[t.entityId];e&&e.entityId!==t.entityId&&r.push(e.entityId);try{const l=await this.hass.callApi("GET",`history/period/${a.toISOString()}?filter_entity_id=${encodeURIComponent(r.join(","))}&end_time=${o.toISOString()}`),c=t=>(l||[]).find(e=>{var i;return(null===(i=null==e?void 0:e[0])||void 0===i?void 0:i.entity_id)===t})||[],h=c(t.entityId).map(e=>{var i;return{time:this._entryTime(e),value:parseFloat(String(t.attributeKey?null===(i=e.attributes)||void 0===i?void 0:i[t.attributeKey]:e.state))}}).filter(t=>Number.isFinite(t.value)&&Number.isFinite(t.time)),d=Math.max(72,Math.min(180,Math.round((this.getBoundingClientRect().width||300)/2.5))),u=this._resamplePoints(h,a.getTime(),o.getTime(),d),p=e&&u.length>1?this._computeActivityBands(c(e.entityId),e,a.getTime(),o.getTime(),u.length):[],g=(null===(s=null===(i=this.hass.states[t.entityId])||void 0===i?void 0:i.attributes)||void 0===s?void 0:s.unit_of_measurement)||"°C";this._graphHistory[n]={points:u,bands:p,unit:g,fetchedAt:Date.now()}}catch(e){console.error("SimpleClimate: Graph history fetch failed",t,e)}finally{this._graphFetchInFlight.delete(n),this.requestUpdate()}}_resamplePoints(t,e,i,s){if(!t.length)return[];const n=[],o=(i-e)/(s-1);let a=0;for(let i=0;i<s;i++){const s=e+i*o;for(;a+1<t.length&&t[a+1].time<=s;)a++;n.push(t[a].value)}return n}_computeActivityBands(t,e,i,s,n){const o=t=>(Math.min(Math.max(t,i),s)-i)/(s-i)*(n-1),a=t=>{var i;const s=e.attributeKey?null===(i=t.attributes)||void 0===i?void 0:i[e.attributeKey]:t.state;return e.activeValues.includes(String(null!=s?s:"").toLowerCase())},r=[];let l;for(const e of t){const t=this._entryTime(e);if(!Number.isFinite(t))continue;const i=a(e);i&&void 0===l?l=t:i||void 0===l||(r.push({start:o(l),end:o(t)}),l=void 0)}return void 0!==l&&r.push({start:o(l),end:o(s)}),r.filter(t=>t.end>t.start)}_renderGraphTile(t,e,i,s,n){const o=this._getGraphCacheKey(e,s),a=this._graphHistory[o];a&&this._isGraphFresh(o)||this._ensureGraphHistory(e,s);const r=(null==a?void 0:a.points)||[],l=r.length?r[r.length-1]:void 0,c=r.length?Math.min(...r):void 0,h=r.length?Math.max(...r):void 0;return V`
      <div class="graph-tile ${i}" @click=${t=>this._openEntityMoreInfo(n||e.entityId,t)}>
        <div class="graph-head">
          <div class="graph-title">${t}</div>
          <div class="graph-value">${void 0!==l?`${l.toFixed(1)}${(null==a?void 0:a.unit)||"°C"}`:"--"}</div>
        </div>
        <div class="graph-body">
          ${r.length?V`
                <canvas class="graph-canvas" data-key="${o}" data-color-class="${i}" aria-hidden="true"></canvas>
                <div class="graph-scale">
                  <span>${void 0!==h?`${h.toFixed(1)}${(null==a?void 0:a.unit)||"°C"}`:"--"}</span>
                  <span>${void 0!==c?`${c.toFixed(1)}${(null==a?void 0:a.unit)||"°C"}`:"--"}</span>
                </div>
              `:V`<div class="graph-empty">No 24h data</div>`}
        </div>
      </div>
    `}render(){var t,e,i;if(!this.config)return V``;if(!this.hass)return V`<ha-card style="padding:16px;">Loading...</ha-card>`;const s=this.config.entity;let n=this.hass.states[s];n||(n={entity_id:s,state:"unavailable",attributes:{friendly_name:this.config.name||s}});let o=n.attributes.current_temperature;if((null===(t=this.config.sensors)||void 0===t?void 0:t.temp)&&this.hass.states[this.config.sensors.temp]){const t=this.hass.states[this.config.sensors.temp];isNaN(parseFloat(t.state))||(o=parseFloat(t.state))}let a=n.attributes.target_temp_low,r=n.attributes.target_temp_high;const l=n.attributes.temperature;let c;void 0===a&&void 0!==l&&(a=l),void 0===r&&void 0!==l&&(r=l),void 0===a&&(a=20),void 0===r&&(r=24);const h=this.config.humidity_entity;if(h&&this.hass.states[h]){const t=parseFloat(this.hass.states[h].state);Number.isFinite(t)&&(c=t)}if(void 0===c){const t=parseFloat(String(n.attributes.current_humidity));Number.isFinite(t)&&(c=t)}const d=!1!==this.config.show_humidity&&void 0!==c;(null===(e=this.config.sensors)||void 0===e?void 0:e.target_low)&&this.hass.states[this.config.sensors.target_low]&&(a=parseFloat(this.hass.states[this.config.sensors.target_low].state)),(null===(i=this.config.sensors)||void 0===i?void 0:i.target_high)&&this.hass.states[this.config.sensors.target_high]&&(r=parseFloat(this.hass.states[this.config.sensors.target_high].state));const u=this.config.hot_water_entity,p=u?this.hass.states[u]:void 0,g=Boolean(this.config.show_heating_graph),f=Boolean(this.config.show_hot_water_graph&&u),m=g?this._resolveHeatingGraphSource(s):void 0,b=f?this._resolveHotWaterGraphSource(u):void 0,_=null==o?void 0:Number(o),v=Math.max(.5,this._number(this.config.temperature_span,3)),y=function(t,e,i,s,n=3){if(null==t||!Number.isFinite(t))return{kind:"unknown",delta:0,intensity:0};if(s)return{kind:"off",delta:0,intensity:0};const o=e===i,a=o?e-.3:e,r=o?i+.3:i,l=t=>Math.min(1,Math.max(0,t/n));return t<a?{kind:"cold",delta:e-t,intensity:l(a-t)}:t>r?{kind:"warm",delta:t-i,intensity:l(t-r)}:{kind:"ok",delta:0,intensity:0}}(_,a,r,"off"===n.state||"unavailable"===n.state,v),x=d?this._evaluateVentilation(c):void 0,w=this.config.name||n.attributes.friendly_name||"Climate",k=n.attributes.hvac_action?this.hass.localize(`state_attributes.climate.hvac_action.${n.attributes.hvac_action}`):this.hass.localize(`component.climate.state._.${n.state}`)||n.state;let $="mdi:thermostat";const S=n.attributes.hvac_action||n.state;"heating"===S?$="mdi:fire":"cooling"===S?$="mdi:snowflake":"idle"===S?$="mdi:check-circle-outline":"off"===S&&($="mdi:power-off");const M=[];m&&M.push(this._renderGraphTile("Inside 24h",m,"heating-graph",this._resolveHeatingActivitySource(s),s)),b&&M.push(this._renderGraphTile("Tank 24h",b,"tank-graph",this._resolveHotWaterActivitySource(),u));const C=2===M.length?"two-cols":"one-col";return V`
      <ha-card @click="${this._openMoreInfo}">
        ${this._renderSurface(y,n,x?za[x.state]:void 0,this._isHotWaterActive(p))}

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

          <div class="readings ${d?"with-humidity":"single"}">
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
            ${d?V`
                  <div class="reading-sep"></div>
                  <div
                    class="reading-head value-hum"
                    @click=${t=>this._openEntityMoreInfo(h||s,t)}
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
               <div class="targets">
                 ${this._renderTargets(n,a,r)}
               </div>
               ${this._renderHotWater(p)}
             </div>
         </div>

          ${M.length?V`
                <div class="graph-row ${C}">
                  ${M}
                </div>
              `:V``}
        </div>
        ${this._renderVentilationPanel(x)}
      </ha-card>
    `}_renderTargets(t,e,i){const s=t.state,n=this._getClimateModeIcon(t),o=this._getClimateActivityIndicator(t),a=[];return a.push(this._renderModeIcon(n,o)),"off"===s?(a.push(V`<div class="divider"></div>`),a.push(V`<div class="target-chip">OFF</div>`)):(a.push(V`<div class="divider"></div>`),void 0!==e&&void 0!==i&&e!==i?a.push(V`
              <div class="target-group">
                <div class="target-label">Min</div>
                <div class="target-val">${this._formatTemperature(e)}</div>
              </div>
              <div class="divider"></div>
              <div class="target-group">
                <div class="target-label">Max</div>
                <div class="target-val">${this._formatTemperature(i)}</div>
              </div>
            `):a.push(V`
              <div class="target-group">
                <div class="target-label">Target</div>
                <div class="target-val">${this._formatTemperature(null!=e?e:i)}</div>
              </div>
            `)),V`${a}`}_renderHotWater(t){if(!t)return V``;const e=t.entity_id,i=t.attributes.temperature,s=t.attributes.current_temperature,n=this._getHotWaterModeIcon(t),o=this._isHotWaterActive(t)?{icon:"mdi:fire",tone:"heating"}:void 0;return V`
        <div
          class="targets hot-water-bubble"
          @click=${t=>this._openEntityMoreInfo(e,t)}
        >
          ${this._renderModeIcon(n,o)}
          <div class="divider"></div>
          <div class="target-group">
            <div class="target-label">Set</div>
            <div class="target-val">${this._formatTemperature(i)}</div>
          </div>
          <div class="divider"></div>
          <div class="target-group">
            <div class="target-label">Temp</div>
            <div class="target-val">${this._formatTemperature(s)}</div>
          </div>
        </div>
      `}_openMoreInfo(){this._openEntityMoreInfo(this.config.entity)}_openEntityMoreInfo(t,e){if(null==e||e.stopPropagation(),t){const e=new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0});this.dispatchEvent(e)}}static get styles(){return o`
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
      /* Same width as the graph tile below, content spread evenly inside */
      .footer-metrics > .targets {
        justify-self: stretch;
        width: 100%;
        box-sizing: border-box;
        justify-content: space-between;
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
        display: flex;
        align-items: center;
        background: rgba(0,0,0,0.26);
        border-radius: 20px;
        padding: 8px clamp(10px, 3%, 14px);
        backdrop-filter: blur(4px);
        flex: 0 0 auto;
        max-width: 100%;
        overflow: hidden;
      }
      .target-group {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        min-width: 0;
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
      }
      .target-label {
        font-size: clamp(0.55rem, 2cqi, 0.7rem);
        text-transform: uppercase;
        opacity: 0.7;
      }
      .target-val {
        font-size: clamp(0.75rem, 2.4cqi, 0.95rem);
        font-weight: 400;
        white-space: nowrap;
        display: flex;
        align-items: center;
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
    `}}customElements.get("slick-simple-climate-card")||customElements.define("slick-simple-climate-card",Na);class Ha extends lt{static get properties(){return{hass:{},_config:{}}}setConfig(t){this._config=t}_valueChanged(t){const e={...this._config,...t.detail.value},i=new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0});this.dispatchEvent(i)}render(){if(!this.hass||!this._config)return V``;return V`
        <ha-form
          .hass=${this.hass}
          .data=${this._config}
          .schema=${[{name:"entity",label:"Entity",selector:{entity:{domain:"climate"}}},{name:"name",label:"Name",selector:{text:{}}},{name:"hot_water_entity",label:"Hot Water Entity",selector:{entity:{domain:"water_heater"}}},{name:"hot_water_active_entity",label:"Hot Water Active Entity",selector:{entity:{}}},{name:"show_heating_graph",label:"Show Heating 24h Graph",selector:{boolean:{}}},{name:"heating_graph_entity",label:"Heating Graph Entity (optional)",selector:{entity:{}}},{name:"show_hot_water_graph",label:"Show Hot Water 24h Graph",selector:{boolean:{}}},{name:"hot_water_graph_entity",label:"Hot Water Graph Entity (optional)",selector:{entity:{}}},{name:"show_activity_bands",label:"Shade Heating / Hot Water Periods in Graphs (default on)",selector:{boolean:{}}},{name:"heating_active_entity",label:"Heating Active Entity (optional, default: hvac_action)",selector:{entity:{}}},{name:"humidity_entity",label:"Humidity Entity (optional, default: climate current_humidity)",selector:{entity:{domain:"sensor"}}},{name:"show_humidity",label:"Show Humidity next to Temperature (default on)",selector:{boolean:{}}},{name:"show_min_max",label:"Show House Min / Max Sub-Status (default on)",selector:{boolean:{}}},{name:"show_min_max_area",label:"Show Room Name in Min / Max (default on)",selector:{boolean:{}}},{name:"indoor_temperature_entity",label:"Room Temperature Group (average in the bar, members for min / max)",selector:{entity:{domain:"sensor"}}},{name:"indoor_humidity_entity",label:"Room Humidity Group (average in the bar, members for min / max)",selector:{entity:{domain:"sensor"}}},{name:"temperature_sensors",label:"Temperature Sensors for Min / Max (optional explicit list)",selector:{entity:{domain:"sensor",multiple:!0}}},{name:"humidity_sensors",label:"Humidity Sensors for Min / Max (optional explicit list)",selector:{entity:{domain:"sensor",multiple:!0}}},{name:"air_quality_entity",label:"Air Quality Score or Group (0-100, higher is better)",selector:{entity:{domain:"sensor"}}},{name:"ventilation_entities",label:"Ventilation Needed (one boolean per room)",selector:{entity:{domain:["input_boolean","binary_sensor"],multiple:!0}}},{name:"ventilation_advice_entities",label:"Ventilation Advice (optional; found automatically)",selector:{entity:{domain:["input_text","sensor"],multiple:!0}}},{name:"humidity_low",label:"Dry below % (default 40)",selector:{number:{min:0,max:100,mode:"box"}}},{name:"humidity_high",label:"Humid above % (default 65)",selector:{number:{min:0,max:100,mode:"box"}}},{name:"humidity_critical",label:"Flagged room urgent from % (default 80)",selector:{number:{min:0,max:100,mode:"box"}}},{name:"humidity_temperature_correction",label:"Convert room humidity to the climate temperature (average and ventilation)",selector:{boolean:{}}},{name:"temperature_span",label:"Full colour at ° outside target (default 3)",selector:{number:{min:.5,max:10,step:.5,mode:"box"}}}]}
          .computeLabel=${t=>t.label}
          @value-changed=${this._valueChanged}
        ></ha-form>
      `}}customElements.get("slick-simple-climate-card-editor")||customElements.define("slick-simple-climate-card-editor",Ha),window.customCards=window.customCards||[],window.customCards.push({type:"slick-simple-climate-card",name:"Slick Simple Climate",preview:!0,description:"A clean climate card with dynamic gradients."});const Ba={id:"zeroLine",afterDraw(t){var e,i,s;if(!Boolean(null===(s=null===(i=null===(e=t.options)||void 0===e?void 0:e.plugins)||void 0===i?void 0:i.zeroLine)||void 0===s?void 0:s.enabled))return;const n=t.scales.y,o=t.chartArea;if(!n||!o)return;const a=n.getPixelForValue(0);if(!Number.isFinite(a))return;if(a<o.top||a>o.bottom)return;const r=t.ctx;r.save(),r.strokeStyle="rgba(255, 255, 255, 0.24)",r.lineWidth=1,r.setLineDash([2,2]),r.beginPath(),r.moveTo(o.left,Math.round(a)+.5),r.lineTo(o.right,Math.round(a)+.5),r.stroke(),r.setLineDash([]),r.restore()}};Co.register(Js,Fo,No,Sa,xa,sa,_a,Ba);const Wa={balanced:"#2f6f5e",surplus_battery:"#236668",surplus_grid:"#28587a",deficit_battery:"#5c4b37",deficit_grid:"#3d395c"},Va={balanced:"#8fe3b0",surplus_battery:"#5be3d8",surplus_grid:"#7cb5ff",deficit_battery:"#ffb765",deficit_grid:"#b49cff"};console.info("%c ENERGY-FLOW-CARD %c 0.3.0 ","color: white; background: #4caf50; font-weight: 700;","color: #4caf50; background: white; font-weight: 700;");class qa extends lt{constructor(){super(...arguments),this._graphHistory={},this._graphFetchInFlight=new Set,this._graphCacheMs=3e5,this._charts=new Map,this._chartGraphs=new Map,this._entityIds=new Set,this._solarTodayFromTotalCache={},this._solarTodayFromTotalFetchInFlight=new Set,this._solarTodayFromTotalCacheMs=3e5,this._lastValidStates=new Map,this._discoveredCapacityEntity=null,this._discoveryAttempted=!1,this._width=0,this._height=0}static get properties(){return{hass:{attribute:!1},config:{state:!0}}}static getConfigElement(){return document.createElement("slick-energy-flow-card-editor")}static getStubConfig(){return{type:"custom:slick-energy-flow-card",title:"Energiefluss",solar_entity:"",grid_import_entity:"",grid_export_entity:"",battery_entity:"",battery_soc_entity:"",home_entity:""}}getCardSize(){return 3}getLayoutOptions(){return{grid_rows:4,grid_columns:12,grid_min_rows:2,grid_min_columns:4}}setConfig(t){var e;if(!t)throw new Error("Invalid configuration");const i={title:"Energiefluss",inverted_grid:!1,inverted_battery:!1,...t};if(i.inverted_grid&&"boolean"!=typeof i.inverted_grid)throw new Error("inverted_grid must be a boolean");if(i.inverted_battery&&"boolean"!=typeof i.inverted_battery)throw new Error("inverted_battery must be a boolean");(null===(e=this.config)||void 0===e?void 0:e.battery_soc_entity)!==i.battery_soc_entity&&(this._discoveredCapacityEntity=null,this._discoveryAttempted=!1),this.config=i,this._entityIds=pt(this.config)}connectedCallback(){super.connectedCallback(),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const t=e.contentRect,i=Math.round(t.width),s=Math.round(t.height),n=this._layoutMode(this._width,this._height),o=this._layoutMode(i,s),a=Math.abs(i-this._width)>=24;this._width=i,this._height=s,(n!==o||a)&&this.requestUpdate()}}),this._resizeObserver.observe(this)}disconnectedCallback(){this._resizeObserver&&this._resizeObserver.disconnect();for(const t of this._charts.values())t.destroy();this._charts.clear(),this._chartGraphs.clear(),super.disconnectedCallback()}shouldUpdate(t){return gt(t,this.hass,this._entityIds)}updated(){this._syncPowerCharts()}_layoutMode(t,e){return e>0&&(e<120||t<220)?"tiny":e>0&&e<200?"small":"large"}_convertPowerToWatts(t,e){if(!Number.isFinite(t))return t;const i=String(e||"").trim().toLowerCase();return"mw"===i||i.startsWith("megawatt")?1e6*t:"kw"===i||i.startsWith("kilowatt")?1e3*t:t}_convertEnergyToKwh(t,e){if(!Number.isFinite(t))return t;const i=String(e||"").trim().toLowerCase();return i.includes("mwh")?1e3*t:i.includes("wh")&&!i.includes("kwh")?t/1e3:t}_getState(t){var e,i;if(!t)return 0;const s=this._lastValidStates.get(t),n=null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[t];if(!n)return null!=s?s:0;const o=parseFloat(n.state);return Number.isFinite(o)?(this._lastValidStates.set(t,o),o):null!=s?s:0}_getPowerInWatts(t){var e,i,s,n;if(!t)return 0;const o=this._getState(t),a=null===(n=null===(s=null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[t])||void 0===s?void 0:s.attributes)||void 0===n?void 0:n.unit_of_measurement;return this._convertPowerToWatts(o,a)}_numericState(t){var e,i,s,n;if(!t)return;const o=parseFloat(null!==(n=null===(s=null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[t])||void 0===s?void 0:s.state)&&void 0!==n?n:"");return Number.isFinite(o)?o:void 0}_getEntityEnergyInKwh(t){var e,i,s;if(!t||!(null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[t]))return;const n=this.hass.states[t],o=parseFloat(String(n.state));return Number.isFinite(o)?this._convertEnergyToKwh(o,null===(s=n.attributes)||void 0===s?void 0:s.unit_of_measurement):void 0}_formatEnergy(t,e=!0){if(!Number.isFinite(t))return"--";const i=Math.round(10*t)/10,s=Number.isInteger(i)&&Math.abs(i)>=10?String(i):i.toFixed(1);return e?`${s} kWh`:s}_formatPowerParts(t){const e=Math.abs(t);if(!Number.isFinite(e))return{num:"--",unit:""};if(e>=1e3){const t=e/1e3;return{num:t>=10?t.toFixed(1):t.toFixed(2).replace(/0$/,""),unit:"kW"}}return{num:`${Math.round(e)}`,unit:"W"}}_formatPower(t){const{num:e,unit:i}=this._formatPowerParts(t);return i?`${e} ${i}`:e}_formatDuration(t){if(!Number.isFinite(t)||t<=0||t>48)return"";const e=Math.round(60*t);if(e<1)return"";const i=Math.floor(e/60),s=e%60;return i<=0?`~${s} min`:s<5?`~${i} h`:`~${i}h ${String(s).padStart(2,"0")}m`}_resolveBatteryCapacityKwh(){var t;if("number"==typeof this.config.battery_capacity_kwh&&this.config.battery_capacity_kwh>0)return this.config.battery_capacity_kwh;if(this.config.battery_capacity_entity)return this._getEntityEnergyInKwh(this.config.battery_capacity_entity);if(this._discoveredCapacityEntity)return this._getEntityEnergyInKwh(this._discoveredCapacityEntity);if(!this._discoveryAttempted&&this.hass&&this.config.battery_soc_entity){this._discoveryAttempted=!0;const e=this.config.battery_soc_entity,i=null===(t=this.hass.entities)||void 0===t?void 0:t[e],s=null==i?void 0:i.device_id;let n;if(s&&this.hass.entities){const t=Object.keys(this.hass.entities).filter(t=>{var e;return t.startsWith("sensor.")&&(null===(e=this.hass.entities[t])||void 0===e?void 0:e.device_id)===s&&(t.includes("maximale_kapazitat")||t.includes("ausgelegte_kapazitat")||t.includes("capacity"))});n=t.find(t=>t.includes("maximale_kapazitat"))||t[0]}if(!n&&this.hass.states){const t=e.replace(/_(ladezustand|soc|state_of_charge|battery_level)$/i,"");if(t!==e){n=[`${t}_maximale_kapazitat`,`${t}_ausgelegte_kapazitat`,`${t}_capacity`].find(t=>Boolean(this.hass.states[t]))}}if(n)return this._discoveredCapacityEntity=n,this._entityIds.add(n),this._getEntityEnergyInKwh(n)}}_isSolarTodayFromTotalFresh(t){const e=this._solarTodayFromTotalCache[t];return!!e&&Date.now()-e.fetchedAt<this._solarTodayFromTotalCacheMs}async _ensureSolarTodayFromTotal(t){var e,i;if(!t||!this.hass||this._isSolarTodayFromTotalFresh(t)||this._solarTodayFromTotalFetchInFlight.has(t))return;this._solarTodayFromTotalFetchInFlight.add(t);const s=new Date,n=new Date(s);n.setHours(0,0,0,0);try{const o=await this.hass.callApi("GET",`history/period/${n.toISOString()}?filter_entity_id=${encodeURIComponent(t)}&end_time=${s.toISOString()}&minimal_response&no_attributes`),a=(null==o?void 0:o[0])||[],r=null===(e=this.hass.states)||void 0===e?void 0:e[t],l=null===(i=null==r?void 0:r.attributes)||void 0===i?void 0:i.unit_of_measurement,c=a.map(t=>{var e;return parseFloat(String(null!==(e=t.state)&&void 0!==e?e:t.s))}).filter(t=>Number.isFinite(t)).map(t=>this._convertEnergyToKwh(t,l));if(!c.length)return;let h=0,d=c[0];for(let t=1;t<c.length;t++){const e=c[t];e>=d?h+=e-d:e>=0&&(h+=e),d=e}this._solarTodayFromTotalCache[t]={value:Math.max(0,h),fetchedAt:Date.now()}}catch(e){console.error("EnergyFlow: Solar today-from-total fetch failed",t,e)}finally{this._solarTodayFromTotalFetchInFlight.delete(t),this.requestUpdate()}}_getSolarEnergyNumbers(t){var e,i,s,n;const o=this._getEntityEnergyInKwh(this.config.solar_today_energy_entity),a=this.config.solar_total_energy_entity?null===(e=this._solarTodayFromTotalCache[this.config.solar_total_energy_entity])||void 0===e?void 0:e.value:void 0;this.config.solar_total_energy_entity&&!this._isSolarTodayFromTotalFresh(this.config.solar_total_energy_entity)&&this._ensureSolarTodayFromTotal(this.config.solar_total_energy_entity);const r=null!==(i=null!=o?o:a)&&void 0!==i?i:this._getNumericAttribute(t,["today_energy","energy_today","total_energy_today","yield_today","energy_produced_today"]),l=null!==(s=this._getEntityEnergyInKwh(this.config.solar_expected_energy_entity))&&void 0!==s?s:this._getNumericAttribute(t,["forecast_today","energy_forecast_today","prognose_heute","predicted_energy_today","estimated_energy_today"]),c=null!==(n=this._getEntityEnergyInKwh(this.config.solar_remaining_energy_entity))&&void 0!==n?n:this._getNumericAttribute(t,["remaining_today","forecast_remaining","prognose_verbleibende_leistung_heute","remaining_energy_today","remaining_energy"]);return{today:r,expected:null!=l?l:void 0!==r&&void 0!==c?r+c:void 0,remaining:c}}_getNumericAttribute(t,e){if(null==t?void 0:t.attributes)for(const i of e){const e=parseFloat(String(t.attributes[i]));if(Number.isFinite(e))return e}}_getGraphCacheKey(t){return`${t.entityId}${t.secondaryEntityId?`::${t.secondaryEntityId}`:""}${t.centered?"::centered":""}${t.invert?"::invert":""}${t.absolute?"::abs":""}${t.zeroMin?"::zmin":""}`}_isGraphFresh(t){const e=this._graphHistory[this._getGraphCacheKey(t)];return!!e&&Date.now()-e.fetchedAt<this._graphCacheMs}_entryTime(t){const e=t.last_updated||t.last_changed||t.lu||t.lc;return"number"==typeof e?e<1e12?1e3*e:e:new Date(e).getTime()}_resamplePoints(t,e,i,s){if(!t.length)return[];const n=[],o=(i-e)/Math.max(1,s-1);let a=0;for(let i=0;i<s;i++){const s=e+i*o;for(;a+1<t.length&&t[a+1].time<=s;)a++;n.push(t[a].value)}return n}_smoothSeries(t,e=3){if(t.length<3||e<=1)return t;const i=Math.floor(e/2);return t.map((e,s)=>{if(s===t.length-1)return t[s];const n=Math.max(0,s-i),o=Math.min(t.length-1,s+i);let a=0,r=0;for(let e=n;e<=o;e++)a+=t[e],r+=1;return r?a/r:t[s]})}_getChartPalette(t){return t.includes("home-chart")?{line:"#8fe3b0",fill:"rgba(143, 227, 176, 0.16)"}:t.includes("grid-import-chart")?{line:"#b49cff",fill:"rgba(180, 156, 255, 0.18)"}:t.includes("grid-export-chart")?{line:"#7cb5ff",fill:"rgba(124, 181, 255, 0.18)"}:{line:"#ffd56b",fill:"rgba(255, 213, 107, 0.18)"}}_syncPowerCharts(){const t=this.renderRoot.querySelectorAll("canvas.stat-chart-canvas[data-chart-key]"),e=new Set;t.forEach(t=>{var i;const s=t.dataset.chartKey,n=t.dataset.sourceKey,o=t.dataset.colorClass||"solar-chart",a="1"===t.dataset.centered,r="1"===t.dataset.zeroMin;if(!s||!n)return;e.add(s);const l=this._graphHistory[n];if(!(null===(i=null==l?void 0:l.points)||void 0===i?void 0:i.length))return;const c=l.points,h=c.map((t,e)=>e),d=this._getChartPalette(o),u=c.length-1,p=a&&o.includes("grid-centered-chart");let g,f;if(a){const t=Math.max(...c.map(t=>Math.abs(t)),100);g=1.05*-t,f=1.05*t}else{const t=Math.min(...c),e=Math.max(...c);g=r?0:t,f=Math.max(e,(null!=g?g:0)+100)}const m=this._charts.get(s),b=c.map(t=>t>=0?t:null),_=c.map(t=>t<=0?t:null);if(m&&m.canvas===t){if(this._chartGraphs.get(s)===l)return;if(this._chartGraphs.set(s,l),m.data.labels=h,p&&2===m.data.datasets.length){const t=m.data.datasets[0],e=m.data.datasets[1];t.data=b,e.data=_}else{const t=m.data.datasets[0];t.data=c,t.borderColor=d.line,t.backgroundColor=a?"rgba(0,0,0,0)":d.fill}return m.options.plugins.zeroLine={enabled:a},m.options.scales={x:{display:!1,grid:{display:!1},border:{display:!1}},y:{display:!1,grid:{display:!1},border:{display:!1},min:g,max:f}},void m.update("none")}m&&m.destroy();const v=t.getContext("2d");if(!v)return;const y=new Co(v,{type:"line",data:{labels:h,datasets:p?[{data:b,borderColor:"#b49cff",backgroundColor:"rgba(180, 156, 255, 0.20)",fill:{target:"origin"},tension:.45,cubicInterpolationMode:"monotone",borderWidth:1.7,pointRadius:t=>t.dataIndex===u&&null!==b[u]?1.8:0,pointHoverRadius:0,pointBackgroundColor:"#b49cff",pointBorderColor:"rgba(0, 0, 0, 0.35)",pointBorderWidth:.6,spanGaps:!1},{data:_,borderColor:"#7cb5ff",backgroundColor:"rgba(124, 181, 255, 0.20)",fill:{target:"origin"},tension:.45,cubicInterpolationMode:"monotone",borderWidth:1.7,pointRadius:t=>t.dataIndex===u&&null!==_[u]?1.8:0,pointHoverRadius:0,pointBackgroundColor:"#7cb5ff",pointBorderColor:"rgba(0, 0, 0, 0.35)",pointBorderWidth:.6,spanGaps:!1}]:[{data:c,borderColor:d.line,backgroundColor:a?"rgba(0,0,0,0)":d.fill,fill:!a,tension:.45,cubicInterpolationMode:"monotone",borderWidth:1.7,pointRadius:t=>t.dataIndex===u?1.8:0,pointHoverRadius:0,pointBackgroundColor:d.line,pointBorderColor:"rgba(0, 0, 0, 0.35)",pointBorderWidth:.6}]},options:{animation:!1,responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1},tooltip:{enabled:!1},zeroLine:{enabled:a}},scales:{x:{display:!1,grid:{display:!1},border:{display:!1}},y:{display:!1,grid:{display:!1},border:{display:!1},min:g,max:f}},elements:{line:{capBezierPoints:!0}},layout:{padding:{top:2,right:1,bottom:2,left:0}}}});this._charts.set(s,y),this._chartGraphs.set(s,l)});for(const[t,i]of this._charts.entries())e.has(t)||(i.destroy(),this._charts.delete(t),this._chartGraphs.delete(t))}async _ensureGraphHistory(t){var e,i;const s=this._getGraphCacheKey(t);if(this._isGraphFresh(t)||this._graphFetchInFlight.has(s)||!this.hass)return;this._graphFetchInFlight.add(s);const n=new Date,o=new Date(n.getTime()-864e5),a=[t.entityId];t.secondaryEntityId&&a.push(t.secondaryEntityId);try{const r=await this.hass.callApi("GET",`history/period/${o.toISOString()}?filter_entity_id=${encodeURIComponent(a.join(","))}&end_time=${n.toISOString()}&minimal_response&no_attributes`),l=t=>{var e,i,s;const n=(r||[]).find(e=>{var i;return(null===(i=null==e?void 0:e[0])||void 0===i?void 0:i.entity_id)===t})||(null==r?void 0:r[0])||[],o=null===(s=null===(i=null===(e=this.hass.states)||void 0===e?void 0:e[t])||void 0===i?void 0:i.attributes)||void 0===s?void 0:s.unit_of_measurement;return n.map(t=>{var e;return{time:this._entryTime(t),value:this._convertPowerToWatts(parseFloat(String(null!==(e=t.state)&&void 0!==e?e:t.s)),o)}}).filter(t=>Number.isFinite(t.value)&&Number.isFinite(t.time))},c=Math.max(48,Math.min(96,Math.round((this._width||360)/5)));let h=[];if(t.secondaryEntityId){const s=l(t.entityId),a=l(t.secondaryEntityId),r=this._resamplePoints(s,o.getTime(),n.getTime(),c),d=this._resamplePoints(a,o.getTime(),n.getTime(),c),u=Math.max(r.length,d.length);for(let t=0;t<u;t++)h.push((null!==(e=r[t])&&void 0!==e?e:0)-(null!==(i=d[t])&&void 0!==i?i:0))}else{const e=l(t.entityId);h=this._resamplePoints(e,o.getTime(),n.getTime(),c)}const d=h.map(e=>t.invert?-e:e).map(e=>t.absolute?Math.abs(e):e),u=d.length?Math.min(...d):0,p=d.length?Math.max(...d):0,g=this._smoothSeries(d,3);this._graphHistory[s]={points:g,rawMin:u,rawMax:p,fetchedAt:Date.now()}}catch(e){console.error("EnergyFlow: Graph history fetch failed",t,e)}finally{this._graphFetchInFlight.delete(s),this.requestUpdate()}}_renderPowerChart(t,e="solar-chart"){if(!t)return V``;const i=this._getGraphCacheKey(t),s=this._graphHistory[i];s&&this._isGraphFresh(t)||this._ensureGraphHistory(t);const n=(null==s?void 0:s.points)||[];if(!n.length)return V`<div class="stat-chart-empty">24h …</div>`;const o=`${i}::${e}`,a=s?s.rawMax:Math.max(...n),r=s?s.rawMin:Math.min(...n),l=t.centered?r<-10?`↑ ${this._formatPower(Math.abs(r))}`:"0 W":`${this._formatPower(Math.max(0,r))}`,c=t.centered?a>10?`↓ ${this._formatPower(a)}`:"0 W":`↑ ${this._formatPower(a)}`;return V`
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
    `}_openEntityMoreInfo(t,e){null==e||e.stopPropagation(),t&&this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:t}}))}_handleEntityKeyDown(t,e){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._openEntityMoreInfo(e,t))}_getGridDetailEntity(t){return this.config.grid_entity?this.config.grid_entity:t>10&&this.config.grid_import_entity?this.config.grid_import_entity:t<-10&&this.config.grid_export_entity?this.config.grid_export_entity:this.config.grid_import_entity||this.config.grid_export_entity}_getBatteryDetailEntity(){return this.config.battery_entity||this.config.battery_soc_entity}_clamp(t,e=0,i=1){return Math.min(i,Math.max(e,t))}_getLogarithmicPowerRatio(t,e=8e3,i=200){const s=Math.abs(t);if(s<=0||e<=0||i<=0)return 0;const n=Math.min(s,e),o=Math.log1p(n/i),a=Math.log1p(e/i);return a>0?this._clamp(o/a):0}_getFlowMode(t,e,i,s){const n=Math.max(80,.05*t),o=t>e+n;if(e>t+n){return Math.max(i,0)>=Math.max(s,0)?"deficit_grid":"deficit_battery"}if(o){return Math.max(-s,0)>=Math.max(-i,0)?"surplus_battery":"surplus_grid"}return i>100?"deficit_grid":s>100?"deficit_battery":s<-100?"surplus_battery":i<-100?"surplus_grid":"balanced"}_getFlowStatusText(t,e,i,s,n){const o=i>10?Math.min(100,Math.round(Math.max(0,i-Math.max(0,s))/i*100)):100;switch(t){case"deficit_grid":return{title:"Netzbezug",sub:e>20?`${o}% Eigenstrom`:`${this._formatPower(Math.max(0,s))} vom Netz`};case"deficit_battery":return{title:"Batteriebetrieb",sub:`${this._formatPower(Math.max(0,n))} aus Speicher`};case"surplus_battery":return{title:"Speicher lädt",sub:`${this._formatPower(Math.abs(Math.min(0,n)))} in Batterie`};case"surplus_grid":return{title:"Einspeisung",sub:`${this._formatPower(Math.abs(Math.min(0,s)))} ins Netz`};default:return{title:"Autark",sub:e>20?"100% Direktverbrauch":"Ruhezustand"}}}_renderSurface(t,e,i,s){const n=Wa[t],o=e>15?(.25+.75*this._getLogarithmicPowerRatio(e,8e3,150)).toFixed(2):"0",a=i>50?(.2+.75*this._getLogarithmicPowerRatio(i,6e3,250)).toFixed(2):"0",r=i<-50?(.2+.75*this._getLogarithmicPowerRatio(-i,6e3,250)).toFixed(2):"0",l=s<-50?(.25+.7*this._getLogarithmicPowerRatio(-s,5e3,200)).toFixed(2):"0",c=s>50?(.25+.7*this._getLogarithmicPowerRatio(s,5e3,200)).toFixed(2):"0";return V`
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
    `}render(){var t,e;if(!this.config)return V``;const i=this.hass,s=i?Math.max(0,this._getPowerInWatts(this.config.solar_entity)):0;let n=0;if(this.config.grid_entity)n=i?this._getPowerInWatts(this.config.grid_entity):0,this.config.inverted_grid&&(n=-n);else{n=this._getPowerInWatts(this.config.grid_import_entity)-this._getPowerInWatts(this.config.grid_export_entity)}let o=this._getPowerInWatts(this.config.battery_entity);this.config.inverted_battery&&(o=-o);const a=this._clamp(this._getState(this.config.battery_soc_entity),0,100),r=this.config.autarky_entity?this._numericState(this.config.autarky_entity):void 0,l=this.config.self_consumption_entity?this._numericState(this.config.self_consumption_entity):void 0;let c=0;c=this.config.home_entity?Math.abs(this._getPowerInWatts(this.config.home_entity)):Math.max(0,s+n+o);const h=Math.max(0,n),d=Math.max(0,o),u=Math.max(0,Math.min(s,Math.max(0,c-h-d))),p=Math.max(1,u+d+h),g=c>5?Math.round(u/p*100):0,f=c>5?Math.round(d/p*100):0,m=c>5?Math.max(0,100-g-f):0,b=c>5?Math.min(100,g+f):s>5?100:0,_=Boolean(this.config.battery_entity&&""!==this.config.battery_entity||this.config.battery_soc_entity&&""!==this.config.battery_soc_entity),v=o<-15,y=o>15,x=this._getFlowMode(s,c,n,o),w=Va[x],k=this._getFlowStatusText(x,s,c,n,o),$=this.config.solar_entity?null===(e=null===(t=this.hass)||void 0===t?void 0:t.states)||void 0===e?void 0:e[this.config.solar_entity]:void 0,S=this._getSolarEnergyNumbers($),M=void 0!==S.today&&S.expected&&S.expected>.05?this._clamp(S.today/S.expected*100,0,100):void 0,C=this.config.solar_entity?{entityId:this.config.solar_entity,zeroMin:!0}:void 0,E=this.config.grid_entity?{entityId:this.config.grid_entity,centered:!0,invert:Boolean(this.config.inverted_grid)}:this.config.grid_import_entity&&this.config.grid_export_entity?{entityId:this.config.grid_import_entity,secondaryEntityId:this.config.grid_export_entity,centered:!0}:void 0,T=this.config.home_entity?{entityId:this.config.home_entity,absolute:!0,zeroMin:!0}:void 0,A=this.config.solar_entity,P=this.config.home_entity,I=this._getGridDetailEntity(n),D=this._getBatteryDetailEntity(),z=this._resolveBatteryCapacityKwh(),O=void 0!==z?a/100*z:void 0;let R="";if(void 0!==z&&Math.abs(o)>=40)if(v&&a<99.5){const t=(100-a)/100*z;R=this._formatDuration(t/(Math.abs(o)/1e3))}else if(y&&a>4){const t=Math.max(0,a-4)/100*z;R=this._formatDuration(t/(Math.abs(o)/1e3))}const F=this._layoutMode(this._width,this._height),L="tiny"===F,N="small"===F;let H="mdi:battery";const B=10*Math.round(a/10);H=B<=0?"mdi:battery-outline":B>=100?"mdi:battery":`mdi:battery-${B}`,v?H="mdi:battery-arrow-up":y&&(H="mdi:battery-arrow-down");const W=a<15?"#ff8a7a":v?"#5be3d8":y?"#ffb765":"#8ec5ff",q=n<-10,j=n>10,G=q?"#7cb5ff":j?"#b49cff":"rgba(255, 255, 255, 0.5)";return V`
      <ha-card class="${F}">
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
                  <div class="metric-pill" @click=${t=>this._openEntityMoreInfo(D,t)}>
                    <ha-icon icon="${H}" style="--mdc-icon-size: 14px; color: ${W};"></ha-icon>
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
                ${void 0===M||L?"":V`<span class="col-aux">${Math.round(M)}%</span>`}
              </div>

              <div class="col-reading">
                ${this._renderValueBig(s)}
              </div>

              ${L?"":V`
                <div class="mini-bar-row" title="${void 0!==S.today&&void 0!==S.expected?`Heute: ${this._formatEnergy(S.today)} von Prognose ${this._formatEnergy(S.expected)}`:""}">
                  <div class="mini-bar">
                    <div class="mini-bar-fill solar-fill" style="width: ${null!=M?M:s>15?100:0}%;"></div>
                  </div>
                </div>
                <div class="col-meta">
                  ${void 0!==S.today||void 0!==S.expected?V`
                    <div class="meta-pair">
                      <span class="meta-key">Heute</span>
                      <span class="meta-val">${void 0!==S.today?this._formatEnergy(S.today,!1):"--"}${void 0!==S.expected?` / ${this._formatEnergy(S.expected)}`:" kWh"}</span>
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
                <div class="mini-bar-row" title="Deckung: ${g}% Solar · ${f}% Batterie · ${m}% Netz">
                  <div class="mini-bar split-bar">
                    ${g>0?V`<div class="split-seg seg-solar" style="width: ${g}%;"></div>`:""}
                    ${f>0?V`<div class="split-seg seg-batt" style="width: ${f}%;"></div>`:""}
                    ${m>0?V`<div class="split-seg seg-grid" style="width: ${m}%;"></div>`:""}
                  </div>
                </div>
                <div class="col-meta">
                  <div class="meta-pair">
                    <span class="meta-key">Quelle</span>
                    <span class="meta-val">
                      ${b>=99?"100% Eigenstrom":b>0?`${b}% Eigen · ${m}% Netz`:"100% Netzstrom"}
                    </span>
                  </div>
                </div>
              `}

              ${L||N?"":this._renderPowerChart(T,"home-chart")}
            </div>

            <div class="col-sep"></div>

            <!-- COLUMN 3: GRID -->
            <div
              class="col col-grid ${I?"interactive":""}"
              role="${I?"button":"region"}"
              tabindex="${I?"0":"-1"}"
              aria-label="Netz"
              @click=${t=>this._openEntityMoreInfo(I,t)}
              @keydown=${t=>this._handleEntityKeyDown(t,I)}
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
              class="battery-chip ${D?"interactive":""}"
              role="${D?"button":"group"}"
              tabindex="${D?"0":"-1"}"
              aria-label="Batteriespeicher"
              @click=${t=>this._openEntityMoreInfo(D,t)}
              @keydown=${t=>this._handleEntityKeyDown(t,D)}
            >
              <div class="batt-left">
                <ha-icon icon="${H}" class="batt-icon ${v||y?"active-pulse":""}" style="color: ${W};"></ha-icon>
                <div class="batt-soc-group">
                  <div class="batt-soc">${a<10?a.toFixed(1):Math.round(a)}<span class="batt-unit">%</span></div>
                  ${void 0!==O&&void 0!==z?V`
                    <div class="batt-cap">${O.toFixed(1)} / ${z.toFixed(1)} kWh</div>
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
                  ${R?V`<span class="batt-eta">${R}</span>`:""}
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
    `}static get styles(){return o`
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
    `}}customElements.get("slick-energy-flow-card")||customElements.define("slick-energy-flow-card",qa);class ja extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:{...this._config,...t.detail.value}},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return V``;return V`<ha-form .hass=${this.hass} .data=${this._config} .schema=${[{name:"title",label:"Titel",selector:{text:{}}},{name:"solar_entity",label:"Solar Leistung (W / kW)",selector:{entity:{domain:"sensor"}}},{name:"solar_today_energy_entity",label:"Solar Erzeugt heute (kWh, optional)",selector:{entity:{domain:"sensor"}}},{name:"solar_total_energy_entity",label:"Solar Gesamtzähler (optional, berechnet heute ab 0 Uhr)",selector:{entity:{domain:"sensor"}}},{name:"solar_expected_energy_entity",label:"Solar Prognose heute (kWh, optional)",selector:{entity:{domain:"sensor"}}},{name:"solar_remaining_energy_entity",label:"Solar Prognose Rest heute (kWh, optional)",selector:{entity:{domain:"sensor"}}},{name:"home_entity",label:"Haus Verbrauch (optional, sonst berechnet)",selector:{entity:{domain:"sensor"}}},{name:"grid_entity",label:"Netz Leistung kombiniert (+ Bezug / - Einspeisung)",selector:{entity:{domain:"sensor"}}},{name:"grid_import_entity",label:"Netz Bezug separat (optional, falls kein kombinierter Sensor)",selector:{entity:{domain:"sensor"}}},{name:"grid_export_entity",label:"Netz Einspeisung separat (optional)",selector:{entity:{domain:"sensor"}}},{name:"battery_entity",label:"Batterie Leistung (optional, + Entladen / - Laden)",selector:{entity:{domain:"sensor"}}},{name:"battery_soc_entity",label:"Batterie Ladestand % (optional)",selector:{entity:{domain:"sensor"}}},{name:"battery_capacity_entity",label:"Batterie Kapazität Sensor (Wh / kWh, optional)",selector:{entity:{domain:"sensor"}}},{name:"autarky_entity",label:"Autarkiegrad % (optional)",selector:{entity:{domain:"sensor"}}},{name:"self_consumption_entity",label:"Eigenverbrauch % (optional)",selector:{entity:{domain:"sensor"}}},{name:"inverted_grid",label:"Netz-Vorzeichen umkehren (aktivieren wenn + Einspeisung ist)",selector:{boolean:{}}},{name:"inverted_battery",label:"Batterie-Vorzeichen umkehren (aktivieren wenn + Laden ist)",selector:{boolean:{}}}]} .computeLabel=${t=>t.label} @value-changed=${this._valueChanged}></ha-form>`}}customElements.get("slick-energy-flow-card-editor")||customElements.define("slick-energy-flow-card-editor",ja),window.customCards=window.customCards||[],window.customCards.push({type:"slick-energy-flow-card",name:"Slick Energy Flow",preview:!0,description:"Modern energy flow visualization."});console.info("%c PERSON-CARD %c 0.2.0 ","color: white; background: #9c27b0; font-weight: 700;","color: #9c27b0; background: white; font-weight: 700;");class Ga extends lt{static get properties(){return{hass:{attribute:!1},config:{state:!0}}}static getConfigElement(){return document.createElement("slick-person-card-editor")}static getStubConfig(t){let e=[];return t&&t.states&&(e=Object.keys(t.states).filter(t=>t.startsWith("person."))),{type:"custom:slick-person-card",people:e,layout:"wrap"}}getCardSize(){return 1}setConfig(t){if(!t)throw new Error("Invalid configuration");const e={layout:"wrap",...t};if(!e.entity||e.people&&0!==e.people.length||(e.people=[e.entity]),e.layout&&!["wrap","horizontal"].includes(e.layout))throw new Error("layout must be wrap or horizontal");this.config=e}render(){if(!this.config)return V``;if(!this.hass)return V`<ha-card style="padding: 10px;">Loading persons...</ha-card>`;const t="horizontal"===this.config.layout,e=this.config.people||[],i="\n      width: 38px;\n      height: 38px;\n      border-radius: 50%;\n    ";return V`
      <div class="person-container ${t?"horizontal":""}">
        ${e.map(t=>{const e=this.hass.states[t];if(!e)return V`
            <div class="person-card away" style="${i}; display: flex; align-items: center; justify-content: center; background-color: #555;">
               <span style="font-size: 0.5em; text-align: center; color: white;">?</span>
            </div>
          `;const s="home"===e.state,n=e.attributes.entity_picture;return V`
            <div class="person-card ${s?"home":"away"}" 
                 style="background-image: url('${n}'); ${i}">
            </div>
          `})}
      </div>
    `}}Ga.styles=o`
    :host {
      display: block;
      height: 100%;
    }
    .person-container {
      display: flex;
      flex-wrap: nowrap;
      gap: 8px;
      justify-content: flex-end;
      align-items: center;
      height: 100%;
      box-sizing: border-box;
      padding: 8px;
      overflow: hidden;
    }
    .person-container.horizontal {
      flex-wrap: nowrap;
      overflow-x: auto;
      overflow-y: hidden;
      padding-bottom: 4px;
      scrollbar-width: none;
    }
    .person-container.horizontal::-webkit-scrollbar { 
      display: none;
    }
    
    .person-card {
      position: relative;
      /* width & height set by inline style */
      flex-shrink: 0;
      border-radius: var(--ha-card-border-radius, 12px);
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      background-color: var(--secondary-background-color);
      overflow: hidden;
      box-shadow: var(--ha-card-box-shadow, none);
      transition: filter 0.3s ease;
    }
    .person-card.away {
      filter: grayscale(100%);
    }
    .person-card.home {
      filter: grayscale(0%);
    }
  `,customElements.get("slick-person-card")||customElements.define("slick-person-card",Ga);class Ua extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){const e={...t};!e.entity||e.people&&0!==e.people.length||(e.people=[e.entity]),this._config=e}_valueChanged(t){if(!this._config||!this.hass)return;const e=t.detail.value;this._config=e;const i=new CustomEvent("config-changed",{detail:{config:this._config},bubbles:!0,composed:!0});this.dispatchEvent(i)}render(){if(!this.hass||!this._config)return V``;return V`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${[{name:"people",label:"People",selector:{entity:{domain:["person","device_tracker"],multiple:!0}}},{name:"layout",label:"Layout",selector:{select:{mode:"dropdown",options:[{value:"wrap",label:"Wrap (Grid)"},{value:"horizontal",label:"Horizontal Scroll (Chips)"}]}}}]}
        .computeLabel=${t=>t.label}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}customElements.get("slick-person-card-editor")||customElements.define("slick-person-card-editor",Ua),window.customCards=window.customCards||[],window.customCards.push({type:"slick-person-card",name:"Slick Person",preview:!0,description:"A round person badge/card."}),window.customBadges=window.customBadges||[],window.customBadges.push({type:"slick-person-card",name:"Slick Person Badge",description:"A round person badge.",preview:!0});console.info("%c VACUUM-CARD %c 0.2.0 ","color: white; background: #673ab7; font-weight: 700;","color: #673ab7; background: white; font-weight: 700;");class Ka extends lt{constructor(){super(...arguments),this._tempTime=null,this._touchStartState=null,this._discoveredBatteryEntity=null,this._discoveredRoomEntity=null,this._deviceAreaName=null,this._discoveryAttempted=!1,this._swipeOffset=0,this._isSwiping=!1,this._swipeStartX=0,this._isTriggered=!1,this._isCompact=!1,this._isShort=!1,this._isTiny=!1,this._inputStartY=0,this._inputTargetString=null,this._isDragging=!1}static get properties(){return{hass:{attribute:!1},config:{state:!0},_tempTime:{state:!0},_discoveredBatteryEntity:{state:!0},_discoveredRoomEntity:{state:!0},_deviceAreaName:{state:!0},_swipeOffset:{state:!0},_isCompact:{state:!0},_isShort:{state:!0},_isTiny:{state:!0},_isTriggered:{state:!0}}}connectedCallback(){super.connectedCallback(),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const t=e.contentRect.width,i=e.contentRect.height;this._isCompact=t<300,this._isShort=i<180,this._isTiny=i<100}}),this._resizeObserver.observe(this)}disconnectedCallback(){this._resizeObserver&&this._resizeObserver.disconnect(),super.disconnectedCallback()}static getStubConfig(){return{type:"custom:slick-vacuum-card",entity:"vacuum.robotic_vacuum_cleaner",start_button_entity:"input_button.start_vacuum_eg",automation_entity:"automation.bodenreinigung_erdgeschoss",schedule_time_entity:"input_datetime.staubsauger_start"}}static getConfigElement(){return document.createElement("slick-vacuum-card-editor")}setConfig(t){if(!t)throw new Error("Invalid configuration");if(!t.entity)throw new Error("Entity is required");this.config&&this.config.entity!==t.entity&&(this._discoveredBatteryEntity=null,this._discoveredRoomEntity=null,this._deviceAreaName=null,this._discoveryAttempted=!1),this.config=t}shouldUpdate(t){return!(!this.config||!this.hass)}updated(t){var e;super.updated(t),this._discoveredBatteryEntity&&this._discoveredRoomEntity&&this._deviceAreaName||this._discoveryAttempted||!this.hass||!(null===(e=this.config)||void 0===e?void 0:e.entity)||(this._discoveryAttempted=!0,this._fetchRelatedEntities())}async _fetchRelatedEntities(){try{const t=await this.hass.callWS({type:"search/related",item_type:"entity",item_id:this.config.entity});if(!t||!t.device||0===t.device.length)return;const e=t.device[0];if(this.hass.devices&&this.hass.areas){const t=this.hass.devices[e];if(t&&t.area_id){const e=this.hass.areas[t.area_id];e&&e.name&&(this._deviceAreaName=e.name,console.debug("VacuumCard: Discovered device area",this._deviceAreaName))}}const i=await this.hass.callWS({type:"search/related",item_type:"device",item_id:e});if(!i||!i.entity)return;const s=i.entity;if(!this._discoveredBatteryEntity){const t=s.filter(t=>{const e=this.hass.states[t];return!!t.startsWith("sensor.")&&(!!e&&("battery"===e.attributes.device_class||!!t.includes("battery")))});if(t.length>0){const e=t.find(t=>"battery"===this.hass.states[t].attributes.device_class)||t[0];this._discoveredBatteryEntity=e,console.debug("VacuumCard: Discovered battery entity",e)}}if(!this._discoveredRoomEntity){const t=s.filter(t=>{const e=this.hass.states[t];if(!t.startsWith("sensor."))return!1;if(!e)return!1;const i=t.toLowerCase();return i.includes("room")||i.includes("raum")||i.includes("zone")||i.includes("aktueller_raum")});t.length>0&&(this._discoveredRoomEntity=t[0],console.debug("VacuumCard: Discovered room entity",this._discoveredRoomEntity))}}catch(t){console.warn("VacuumCard: Error discovering related entities",t)}}_getActionMode(){const t=this.hass.states[this.config.entity];return t?["cleaning","error","paused"].includes(t.state)?"return":"docked"===t.state?"start":"none":"none"}_checkAutomationButtonVisibility(){return!!this.config.automation_entity}_handleStartClean(t){t&&t.stopPropagation(),this.config.start_button_entity?this.hass.callService("input_button","press",{entity_id:this.config.start_button_entity}):this.hass.callService("vacuum","start",{entity_id:this.config.entity})}_handleReturnHome(t){t&&t.stopPropagation(),this.hass.callService("vacuum","return_to_base",{entity_id:this.config.entity})}_handleMoreInfo(t){if(t.composedPath().some(t=>t.classList&&t.classList.contains("actions")))return;const e=new CustomEvent("hass-more-info",{detail:{entityId:this.config.entity},bubbles:!0,composed:!0});this.dispatchEvent(e)}_handleToggleAutomation(t){t&&t.stopPropagation(),this.config.automation_entity&&this.hass.callService("automation","toggle",{entity_id:this.config.automation_entity})}_getDateTimeParts(){if(!this.config.schedule_time_entity)return null;const t=this.hass.states[this.config.schedule_time_entity];if(!t)return null;let{hour:e,minute:i}=t.attributes;if(void 0===e||void 0===i){const s=t.state.split(":");if(!(s.length>=2))return null;e=parseInt(s[0]),i=parseInt(s[1])}return{hour:e,minute:i}}_onInputStart(t,e){if(0!==t.button&&1!==t.buttons)return;t.currentTarget.setPointerCapture(t.pointerId),this._isDragging=!0,this._inputStartY=t.clientY,this._inputTargetString=e;const i=this._getDateTimeParts();i&&(this._touchStartState=i,this._tempTime={...i})}_onInputMove(t){if(!(this._isDragging&&this._inputTargetString&&this._touchStartState&&this._tempTime))return;t.preventDefault();const e=t.clientY,i=this._inputStartY-e,s=Math.round(i/15);if(0!==s)if("hour"===this._inputTargetString){let t=(this._touchStartState.hour+s)%24;t<0&&(t+=24),this._tempTime={...this._tempTime,hour:t}}else{let t=(this._touchStartState.minute+s)%60;t<0&&(t+=60),this._tempTime={...this._tempTime,minute:t}}}_onInputEnd(t){if(!this._isDragging)return;this._isDragging=!1;if(t.currentTarget.releasePointerCapture(t.pointerId),!this._inputTargetString||!this._tempTime)return void this._cleanupInput();const{hour:e,minute:i}=this._tempTime,s=`${e.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}:00`;this.hass.callService("input_datetime","set_datetime",{entity_id:this.config.schedule_time_entity,time:s}),this._cleanupInput()}_cleanupInput(){this._inputTargetString=null,this._tempTime=null,this._touchStartState=null}_onSwipeStart(t){if(0!==t.button&&1!==t.buttons)return;t.currentTarget.setPointerCapture(t.pointerId),this._isSwiping=!0,this._swipeStartX=t.clientX,this._swipeOffset=0}_onSwipeMove(t){if(!this._isSwiping)return;const e=t.currentTarget,i=e.parentElement;if(!i)return;const s=t.clientX-this._swipeStartX,n=i.clientWidth-e.clientWidth-8,o=Math.max(0,Math.min(s,n));this._swipeOffset=o}_onSwipeEnd(t){if(!this._isSwiping)return;this._isSwiping=!1;const e=t.currentTarget;e.releasePointerCapture(t.pointerId);const i=e.parentElement;if(i){const t=i.clientWidth-e.clientWidth-8;if(this._swipeOffset>.9*t&&!this._isTriggered){const t=this._getActionMode();this._isTriggered=!0,"start"===t?this._handleStartClean():"return"===t&&this._handleReturnHome(),navigator.vibrate&&navigator.vibrate(50),setTimeout(()=>{this._isTriggered=!1,this._swipeOffset=0},4e3)}}this._isTriggered||(this._swipeOffset=0)}_getStatusIcon(t){switch(t){case"cleaning":default:return"mdi:robot-vacuum";case"docked":return"mdi:robot-vacuum-off";case"returning":return"mdi:home-import-outline";case"error":return"mdi:alert-circle";case"paused":return"mdi:pause-circle";case"idle":return"mdi:robot-vacuum-variant"}}_getStatusLabel(t){switch(t){case"cleaning":return"Cleaning";case"docked":return"Docked";case"returning":return"Returning";case"error":return"Error";case"paused":return"Paused";case"idle":return"Idle";default:return t}}render(){var t;if(!this.config||!this.hass)return V``;const e=this.hass.states[this.config.entity];if(!e)return V`<div>Vacuum not found</div>`;const i=e.state,s=e.attributes;let n=null;if(this._discoveredBatteryEntity){const t=this.hass.states[this._discoveredBatteryEntity];t&&!isNaN(parseFloat(t.state))&&(n=Math.round(parseFloat(t.state)))}if(null===n){const t=void 0!==s.battery_level?s.battery_level:s.battery;if(void 0!==t){const e=parseFloat(t);isNaN(e)||(n=Math.round(e))}}let o="mdi:battery-unknown";null!==n&&(o=n>=90?"mdi:battery":n>=70?"mdi:battery-80":n>=50?"mdi:battery-50":n>=30?"mdi:battery-40":"mdi:battery-20");const a=this._getStatusLabel(i);let r=null;if(this._discoveredRoomEntity){const t=this.hass.states[this._discoveredRoomEntity];t&&t.state&&"unknown"!==t.state&&"unavailable"!==t.state&&(r=t.state)}!r&&this._deviceAreaName&&(r=this._deviceAreaName);const l=s.friendly_name||this.config.entity,c=[s.cleaned_area?`${s.cleaned_area} m²`:null,s.cleaning_time?`${s.cleaning_time} min`:null].filter(Boolean).join(" • ");let h="--",d="--";if(this._tempTime)h=this._tempTime.hour.toString().padStart(2,"0"),d=this._tempTime.minute.toString().padStart(2,"0");else{const t=this._getDateTimeParts();t&&(h=t.hour.toString().padStart(2,"0"),d=t.minute.toString().padStart(2,"0"))}const u=this.config.automation_entity?null===(t=this.hass.states[this.config.automation_entity])||void 0===t?void 0:t.state:"off";let p="rgba(55, 71, 79, 0.25)";["cleaning","returning"].includes(i)?p="rgba(33, 150, 243, 0.25)":"error"===i&&(p="rgba(244, 67, 54, 0.25)");let g="rgba(158, 158, 158, 0.25)";null!==n&&(g=n>=80?"rgba(76, 175, 80, 0.25)":n>=40?"rgba(255, 193, 7, 0.25)":"rgba(244, 67, 54, 0.25)");const f=getComputedStyle(document.body).getPropertyValue("--ha-card-background")||"#fff",m=this._getActionMode();return V`
      <div class="vacuum-card-container ${this._isTiny?"tiny":this._isShort?"short":""}" 
           style="background: linear-gradient(to bottom, ${p} 0%, ${g} 100%), ${f};"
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
          ${"none"===m||this._isTriggered?"":this._isCompact?V`
            <div class="action-btn ${"start"===m?"start-btn":"return-btn"}" 
                 @click=${"start"===m?this._handleStartClean:this._handleReturnHome}>
                <ha-icon icon="${"start"===m?"mdi:play":"mdi:home-import-outline"}"></ha-icon>
            </div>
          `:V`
            <div class="swipe-slider ${"return"===m?"return-mode":""}">
               <div class="slide-track" style="opacity: ${Math.max(0,1-this._swipeOffset/150)}">
                   ${"start"===m?"Slide to Start":"Slide to Return"}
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
                      ${h}
                    </div>
                    <div class="time-sep">:</div>
                    <div class="time-column"
                         @pointerdown=${t=>this._onInputStart(t,"minute")}
                         @pointermove=${t=>this._onInputMove(t)}
                         @pointerup=${t=>this._onInputEnd(t)}
                         @pointercancel=${t=>this._onInputEnd(t)}>
                      ${d}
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
    `}}Ka.styles=o`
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
  `;class Ya extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){const e={...this._config,...t.detail.value},i=new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0});this.dispatchEvent(i)}render(){if(!this.hass||!this._config)return V``;return V`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${[{name:"entity",label:"Vacuum Entity",selector:{entity:{domain:"vacuum"}}},{name:"start_button_entity",label:"Start Button",selector:{entity:{domain:"input_button"}}},{name:"automation_entity",label:"Automation",selector:{entity:{domain:"automation"}}},{name:"schedule_time_entity",label:"Schedule Time",selector:{entity:{domain:"input_datetime"}}}]}
        .computeLabel=${t=>t.label}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}customElements.get("slick-vacuum-card")||customElements.define("slick-vacuum-card",Ka),customElements.get("slick-vacuum-card-editor")||customElements.define("slick-vacuum-card-editor",Ya),window.customCards=window.customCards||[],window.customCards.push({type:"slick-vacuum-card",name:"Slick Vacuum Card",preview:!0,description:"A card for controlling a vacuum robot."});console.info("%c MOWER-CARD %c 0.2.0 ","color: white; background: #673ab7; font-weight: 700;","color: #673ab7; background: white; font-weight: 700;");class Xa extends lt{constructor(){super(...arguments),this._tempTime=null,this._touchStartState=null,this._discoveredBatteryEntity=null,this._discoveredRoomEntity=null,this._deviceAreaName=null,this._discoveryAttempted=!1,this._swipeOffset=0,this._isSwiping=!1,this._swipeStartX=0,this._isTriggered=!1,this._isCompact=!1,this._isShort=!1,this._isTiny=!1,this._inputStartY=0,this._inputTargetString=null,this._isDragging=!1}static get properties(){return{hass:{attribute:!1},config:{state:!0},_tempTime:{state:!0},_discoveredBatteryEntity:{state:!0},_discoveredRoomEntity:{state:!0},_deviceAreaName:{state:!0},_swipeOffset:{state:!0},_isCompact:{state:!0},_isShort:{state:!0},_isTiny:{state:!0},_isTriggered:{state:!0}}}connectedCallback(){super.connectedCallback(),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const t=e.contentRect.width,i=e.contentRect.height;this._isCompact=t<300,this._isShort=i<200,this._isTiny=i<100}}),this._resizeObserver.observe(this)}disconnectedCallback(){this._resizeObserver&&this._resizeObserver.disconnect(),super.disconnectedCallback()}static getStubConfig(){return{type:"custom:slick-mower-card",entity:"lawn_mower.smart_mower",start_button_entity:"input_button.start_mowing",automation_entity:"automation.mowing_schedule",schedule_time_entity:"input_datetime.mower_start_time"}}static getConfigElement(){return document.createElement("slick-mower-card-editor")}setConfig(t){if(!t)throw new Error("Invalid configuration");if(!t.entity)throw new Error("Entity is required");this.config&&this.config.entity!==t.entity&&(this._discoveredBatteryEntity=null,this._discoveredRoomEntity=null,this._deviceAreaName=null,this._discoveryAttempted=!1),this.config=t}shouldUpdate(t){return!(!this.config||!this.hass)}updated(t){var e;super.updated(t),this._discoveredBatteryEntity&&this._discoveredRoomEntity&&this._deviceAreaName||this._discoveryAttempted||!this.hass||!(null===(e=this.config)||void 0===e?void 0:e.entity)||(this._discoveryAttempted=!0,this._fetchRelatedEntities())}async _fetchRelatedEntities(){try{const t=await this.hass.callWS({type:"search/related",item_type:"entity",item_id:this.config.entity});if(!t||!t.device||0===t.device.length)return;const e=t.device[0];if(this.hass.devices&&this.hass.areas){const t=this.hass.devices[e];if(t&&t.area_id){const e=this.hass.areas[t.area_id];e&&e.name&&(this._deviceAreaName=e.name,console.debug("MowerCard: Discovered device area",this._deviceAreaName))}}const i=await this.hass.callWS({type:"search/related",item_type:"device",item_id:e});if(!i||!i.entity)return;const s=i.entity;if(!this._discoveredBatteryEntity){const t=s.filter(t=>{const e=this.hass.states[t];return!!t.startsWith("sensor.")&&(!!e&&("battery"===e.attributes.device_class||!!t.includes("battery")))});if(t.length>0){const e=t.find(t=>"battery"===this.hass.states[t].attributes.device_class)||t[0];this._discoveredBatteryEntity=e,console.debug("MowerCard: Discovered battery entity",e)}}if(!this._discoveredRoomEntity){const t=s.filter(t=>{const e=this.hass.states[t];if(!t.startsWith("sensor."))return!1;if(!e)return!1;const i=t.toLowerCase();return i.includes("zone")||i.includes("lawn")||i.includes("rasen")||i.includes("area")});t.length>0&&(this._discoveredRoomEntity=t[0],console.debug("MowerCard: Discovered zone entity",this._discoveredRoomEntity))}}catch(t){console.warn("MowerCard: Error discovering related entities",t)}}_getActionMode(){const t=this.hass.states[this.config.entity];return t?["mowing","error","paused"].includes(t.state)?"return":"docked"===t.state||"idle"===t.state?"start":"none":"none"}_checkAutomationButtonVisibility(){return!!this.config.automation_entity}_handleStartMowing(t){t&&t.stopPropagation(),this.config.start_button_entity?this.hass.callService("input_button","press",{entity_id:this.config.start_button_entity}):this.config.entity.startsWith("lawn_mower.")?this.hass.callService("lawn_mower","start_mowing",{entity_id:this.config.entity}):this.hass.callService("vacuum","start",{entity_id:this.config.entity})}_handleReturnHome(t){t&&t.stopPropagation(),this.config.entity.startsWith("lawn_mower.")?this.hass.callService("lawn_mower","dock",{entity_id:this.config.entity}):this.hass.callService("vacuum","return_to_base",{entity_id:this.config.entity})}_handleMoreInfo(t){if(t.composedPath().some(t=>t.classList&&t.classList.contains("actions")))return;const e=new CustomEvent("hass-more-info",{detail:{entityId:this.config.entity},bubbles:!0,composed:!0});this.dispatchEvent(e)}_handleToggleAutomation(t){t&&t.stopPropagation(),this.config.automation_entity&&this.hass.callService("automation","toggle",{entity_id:this.config.automation_entity})}_getDateTimeParts(){if(!this.config.schedule_time_entity)return null;const t=this.hass.states[this.config.schedule_time_entity];if(!t)return null;let{hour:e,minute:i}=t.attributes;if(void 0===e||void 0===i){const s=t.state.split(":");if(!(s.length>=2))return null;e=parseInt(s[0]),i=parseInt(s[1])}return{hour:e,minute:i}}_onInputStart(t,e){if(0!==t.button&&1!==t.buttons)return;t.currentTarget.setPointerCapture(t.pointerId),this._isDragging=!0,this._inputStartY=t.clientY,this._inputTargetString=e;const i=this._getDateTimeParts();i&&(this._touchStartState=i,this._tempTime={...i})}_onInputMove(t){if(!(this._isDragging&&this._inputTargetString&&this._touchStartState&&this._tempTime))return;t.preventDefault();const e=t.clientY,i=this._inputStartY-e,s=Math.round(i/15);if(0!==s)if("hour"===this._inputTargetString){let t=(this._touchStartState.hour+s)%24;t<0&&(t+=24),this._tempTime={...this._tempTime,hour:t}}else{let t=(this._touchStartState.minute+s)%60;t<0&&(t+=60),this._tempTime={...this._tempTime,minute:t}}}_onInputEnd(t){if(!this._isDragging)return;this._isDragging=!1;if(t.currentTarget.releasePointerCapture(t.pointerId),!this._inputTargetString||!this._tempTime)return void this._cleanupInput();const{hour:e,minute:i}=this._tempTime,s=`${e.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}:00`;this.hass.callService("input_datetime","set_datetime",{entity_id:this.config.schedule_time_entity,time:s}),this._cleanupInput()}_cleanupInput(){this._inputTargetString=null,this._tempTime=null,this._touchStartState=null}_onSwipeStart(t){if(0!==t.button&&1!==t.buttons)return;t.currentTarget.setPointerCapture(t.pointerId),this._isSwiping=!0,this._swipeStartX=t.clientX,this._swipeOffset=0}_onSwipeMove(t){if(!this._isSwiping)return;const e=t.currentTarget,i=e.parentElement;if(!i)return;const s=t.clientX-this._swipeStartX,n=i.clientWidth-e.clientWidth-8,o=Math.max(0,Math.min(s,n));this._swipeOffset=o}_onSwipeEnd(t){if(!this._isSwiping)return;this._isSwiping=!1;const e=t.currentTarget;e.releasePointerCapture(t.pointerId);const i=e.parentElement;if(i){const t=i.clientWidth-e.clientWidth-8;if(this._swipeOffset>.9*t&&!this._isTriggered){const t=this._getActionMode();this._isTriggered=!0,"start"===t?this._handleStartMowing():"return"===t&&this._handleReturnHome(),navigator.vibrate&&navigator.vibrate(50),setTimeout(()=>{this._isTriggered=!1,this._swipeOffset=0},4e3)}}this._isTriggered||(this._swipeOffset=0)}_getStatusIcon(t){switch(t){case"mowing":default:return"mdi:robot-mower";case"docked":case"idle":return"mdi:robot-mower-outline";case"returning":return"mdi:home-import-outline";case"error":return"mdi:alert-circle";case"paused":return"mdi:pause-circle"}}_getStatusLabel(t){switch(t){case"mowing":return"Mowing";case"docked":return"Docked";case"returning":return"Returning";case"error":return"Error";case"paused":return"Paused";case"idle":return"Idle";default:return t}}render(){var t;if(!this.config||!this.hass)return V``;const e=this.hass.states[this.config.entity];if(!e)return V`<div>Mower not found</div>`;const i=e.state,s=e.attributes;let n=null;if(this._discoveredBatteryEntity){const t=this.hass.states[this._discoveredBatteryEntity];t&&!isNaN(parseFloat(t.state))&&(n=Math.round(parseFloat(t.state)))}if(null===n){const t=void 0!==s.battery_level?s.battery_level:s.battery;if(void 0!==t){const e=parseFloat(t);isNaN(e)||(n=Math.round(e))}}let o="mdi:battery-unknown";null!==n&&(o=n>=90?"mdi:battery":n>=70?"mdi:battery-80":n>=50?"mdi:battery-50":n>=30?"mdi:battery-40":"mdi:battery-20");const a=this._getStatusLabel(i);let r=null;if(this._discoveredRoomEntity){const t=this.hass.states[this._discoveredRoomEntity];t&&t.state&&"unknown"!==t.state&&"unavailable"!==t.state&&(r=t.state)}!r&&this._deviceAreaName&&(r=this._deviceAreaName);const l=s.friendly_name||this.config.entity,c=[s.mowed_area?`${s.mowed_area} m²`:null,s.mowing_time?`${s.mowing_time} min`:null].filter(Boolean).join(" • ");let h="--",d="--";if(this._tempTime)h=this._tempTime.hour.toString().padStart(2,"0"),d=this._tempTime.minute.toString().padStart(2,"0");else{const t=this._getDateTimeParts();t&&(h=t.hour.toString().padStart(2,"0"),d=t.minute.toString().padStart(2,"0"))}const u=this.config.automation_entity?null===(t=this.hass.states[this.config.automation_entity])||void 0===t?void 0:t.state:"off";let p="rgba(55, 71, 79, 0.25)";["mowing","returning"].includes(i)?p="rgba(76, 175, 80, 0.25)":"error"===i&&(p="rgba(244, 67, 54, 0.25)");let g="rgba(158, 158, 158, 0.25)";null!==n&&(g=n>=80?"rgba(76, 175, 80, 0.25)":n>=40?"rgba(255, 193, 7, 0.25)":"rgba(244, 67, 54, 0.25)");const f=getComputedStyle(document.body).getPropertyValue("--ha-card-background")||"#fff",m=this._getActionMode();return V`
      <div class="mower-card-container ${this._isTiny?"tiny":this._isShort?"short":""}" 
           style="background: linear-gradient(to bottom, ${p} 0%, ${g} 100%), ${f};"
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
          ${"none"===m||this._isTriggered?"":this._isCompact?V`
            <div class="action-btn ${"start"===m?"start-btn":"return-btn"}" 
                 @click=${"start"===m?this._handleStartMowing:this._handleReturnHome}>
                <ha-icon icon="${"start"===m?"mdi:play":"mdi:home-import-outline"}"></ha-icon>
            </div>
          `:V`
            <div class="swipe-slider ${"return"===m?"return-mode":""}">
               <div class="slide-track" style="opacity: ${Math.max(0,1-this._swipeOffset/150)}">
                   ${"start"===m?"Slide to Mow":"Slide to Return"}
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
                      ${h}
                    </div>
                    <div class="time-sep">:</div>
                    <div class="time-column"
                         @pointerdown=${t=>this._onInputStart(t,"minute")}
                         @pointermove=${t=>this._onInputMove(t)}
                         @pointerup=${t=>this._onInputEnd(t)}
                         @pointercancel=${t=>this._onInputEnd(t)}>
                      ${d}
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
    `}}Xa.styles=o`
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
  `;class Za extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){const e={...this._config,...t.detail.value},i=new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0});this.dispatchEvent(i)}render(){if(!this.hass||!this._config)return V``;return V`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${[{name:"entity",label:"Mower Entity",selector:{entity:{domain:["lawn_mower","vacuum"]}}},{name:"start_button_entity",label:"Start Button",selector:{entity:{domain:"input_button"}}},{name:"automation_entity",label:"Automation",selector:{entity:{domain:"automation"}}},{name:"schedule_time_entity",label:"Schedule Time",selector:{entity:{domain:"input_datetime"}}}]}
        .computeLabel=${t=>t.label}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}customElements.get("slick-mower-card")||customElements.define("slick-mower-card",Xa),customElements.get("slick-mower-card-editor")||customElements.define("slick-mower-card-editor",Za),window.customCards=window.customCards||[],window.customCards.push({type:"slick-mower-card",name:"Slick Mower Card",preview:!0,description:"A card for controlling a lawn mower."});console.info("%c NOTIFICATION-BADGE-CARD %c 0.2.0 ","color: white; background: #e91e63; font-weight: 700;","color: #e91e63; background: white; font-weight: 700;");class Qa extends lt{static get properties(){return{hass:{attribute:!1},config:{state:!0}}}static getConfigElement(){return document.createElement("slick-notification-badge-card-editor")}static getStubConfig(){return{type:"custom:slick-notification-badge-card",calendars:[],entities:[]}}setConfig(t){if(!t)throw new Error("Invalid configuration");this.config=t}_getDaysUntil(t){const e=new Date,i=new Date(t),s=new Date(e.getFullYear(),e.getMonth(),e.getDate()),n=new Date(i.getFullYear(),i.getMonth(),i.getDate()).getTime()-s.getTime();return Math.ceil(n/864e5)}_handleEntityTap(t,e){e?this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:t,tap_action:e},action:"tap"},bubbles:!0,composed:!0})):this.hass.callService("homeassistant","turn_off",{entity_id:t})}_handleCalendarTap(t){const e=new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0});this.dispatchEvent(e)}render(){if(!this.config||!this.hass)return V``;const t=[],e=[];this.config.calendars&&this.config.calendars.forEach(e=>{var i;const s=this.hass.states[e.entity];if(!s)return;const n=s.attributes.start_time;if(!n)return;const o=this._getDaysUntil(n),a=null!==(i=e.days)&&void 0!==i?i:7;if(o>=0&&o<=a){const i=(s.attributes.message||"").toLowerCase();let n=e.color||"var(--primary-color)";if(e.rules)for(const t of e.rules)if(i.includes(t.pattern.toLowerCase())){n=t.color;break}t.push({type:"calendar",entity:e.entity,icon:e.icon||"mdi:calendar",label:0===o?"":o.toString(),color:n,active:!0,title:s.attributes.message,entityPicture:null})}}),this.config.entities&&this.config.entities.forEach(t=>{var i;const s=this.hass.states[t.entity];if(!s)return;const n=(null!==(i=t.active_states)&&void 0!==i?i:["on","active","home"]).includes(s.state);if(n||t.always_show){const i=n&&!1!==t.show_picture&&!!s.attributes.entity_picture;e.push({type:n?"entity":"entity inactive",entity:t.entity,tapAction:t.tap_action,icon:t.icon||s.attributes.icon||"mdi:alert-circle",label:"",color:n?t.color||"#ff9800":t.inactive_color||"rgba(128, 128, 128, 0.45)",active:n,title:s.attributes.friendly_name,entityPicture:i?s.attributes.entity_picture:null})}});const i=[...e,...t];return 0===i.length?V``:V`
      <div class="badge-container">
        ${i.map(t=>V`
            <div class="badge ${t.type}" 
                 style="background: ${t.color}; border-color: ${t.color}"
                 title="${t.title} (${t.entity})"
                 @click=${()=>"calendar"===t.type?this._handleCalendarTap(t.entity):this._handleEntityTap(t.entity,t.tapAction)}>
               
               ${t.entityPicture?V`
                   <div class="badge-icon-img" style="background-image: url('${t.entityPicture}')"></div>
               `:V`
                   <ha-icon icon="${t.icon}" style="color: white; filter: drop-shadow(0 1px 2px rgba(0,0,0,0.3));"></ha-icon>
               `}

               ${t.label?V`<div class="badge-label">${t.label}</div>`:""}
            </div>
        `)}
      </div>
    `}}Qa.styles=o`
    :host {
      display: block;
      height: 100%;
    }
    
    .badge-container {
        display: flex;
        flex-wrap: nowrap;
        gap: 8px;
        align-items: center;
        justify-content: flex-end;
        padding: 8px;
        height: 100%;
        box-sizing: border-box;
        overflow: hidden;
    }
    
    .badge {
        position: relative;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: var(--primary-color);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        cursor: pointer;
        transition: transform 0.2s, opacity 0.2s;
        border: 1px solid transparent;
        box-sizing: border-box;
        box-shadow: 0 1px 3px rgba(0,0,0,0.12);
        flex: 0 0 auto;
    }
    
    /* Make entities feel more solid/pronounced */
    .badge.entity {
        z-index: 2;
        box-shadow: 0 2px 4px rgba(0,0,0,0.15);
    }
    
    .badge.inactive {
        box-shadow: none;
    }

    /* Make calendars slightly translucent */
    .badge.calendar {
       opacity: 0.85; 
    }
    
    .badge:active {
        transform: scale(0.95);
    }
    
    .badge:hover {
        filter: brightness(1.1);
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
        top: 2px;
        right: 2px;
        background: white;
        color: #333;
        font-size: 0.7rem;
        font-weight: 700;
        min-width: 16px;
        height: 16px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0 4px;
        box-shadow: 0 1px 2px rgba(0,0,0,0.3);
        z-index: 5;
    }
    
    ha-icon {
        --mdc-icon-size: 24px;
    }
  `;class Ja extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){const e={...this._config,...t.detail.value},i=new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0});this.dispatchEvent(i)}render(){if(!this.hass||!this._config)return V``;return V`
      <div style="padding: 16px;">
        <p><strong>Note:</strong> This card is best configured via YAML for multiple lists.</p>
        <ha-form
            .hass=${this.hass}
            .data=${this._config}
            .schema=${[{name:"calendars",label:"Calendars",selector:{object:{schema:[{name:"entity",label:"Entity",selector:{entity:{domain:"calendar"}}},{name:"icon",label:"Icon",selector:{icon:{}}},{name:"days",label:"Days Lookahead",selector:{number:{min:1,max:365}}}]}}},{name:"entities",label:"Entities",selector:{object:{schema:[{name:"entity",label:"Entity",selector:{entity:{}}},{name:"icon",label:"Icon Override",selector:{icon:{}}},{name:"color",label:"Color (Active)",selector:{text:{}}}]}}}]}
            .computeLabel=${t=>t.label}
            @value-changed=${this._valueChanged}
        ></ha-form>
      </div>
    `}}customElements.get("slick-notification-badge-card")||customElements.define("slick-notification-badge-card",Qa),customElements.get("slick-notification-badge-card-editor")||customElements.define("slick-notification-badge-card-editor",Ja),window.customCards=window.customCards||[],window.customCards.push({type:"slick-notification-badge-card",name:"Slick Notification Badge",preview:!0,description:"Displays badges for calendar events and active entities."}),window.customBadges=window.customBadges||[],window.customBadges.push({type:"slick-notification-badge-card",name:"Slick Notification Badge",preview:!0,description:"Displays badges for calendar events and active entities."});class tr extends lt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){const e={...this._config,...t.detail.value},i=new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0});this.dispatchEvent(i)}render(){if(!this.hass||!this._config)return V``;return V`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${[{name:"entity",label:"Light Entity",selector:{entity:{domain:"light"}}},{name:"name",label:"Name (Optional)",selector:{text:{}}},{name:"covers",label:"Covers",selector:{entity:{domain:"cover",multiple:!0}}},{name:"layout",label:"Layout Mode",selector:{select:{mode:"dropdown",options:[{value:"auto",label:"Auto (Responsive)"},{value:"compact",label:"Compact"},{value:"small",label:"Small"},{value:"medium",label:"Medium"},{value:"large",label:"Large"}]}}}]}
        .computeLabel=${t=>t.label}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}customElements.get("slick-light-control-card-editor")||customElements.define("slick-light-control-card-editor",tr);console.info("%c SLICK-LIGHT-CONTROL-CARD %c 0.2.0 ","color: white; background: #FFC107; font-weight: 700;","color: #FFC107; background: white; font-weight: 700;");class er extends lt{constructor(){super(...arguments),this._computed={mode:"vertical",showCovers:!1,visibleCovers:0,supports2D:!1},this._interacting=!1,this._resizeObserver=null,this._cursorPos={x:0,y:0},this._activeSlider=null,this._pointerStartX=0,this._pointerStartY=0,this._longPressTimer=null,this._clickTimer=null,this._pendingPointerId=null,this._handleTouchMove=t=>{(this._interacting||this._activeSlider)&&t.cancelable&&t.preventDefault()},this._lastClick=0}static get properties(){return{hass:{attribute:!1},config:{state:!0},_interacting:{state:!0},_cursorPos:{state:!0},_computed:{state:!0}}}connectedCallback(){super.connectedCallback(),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const{width:t,height:i}=e.contentRect;this._updateLayout(t,i)}}),this._resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=null)}firstUpdated(t){var e;super.firstUpdated(t);const i=null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector("ha-card");i&&i.addEventListener("touchmove",this._handleTouchMove,{passive:!1})}_updateLayout(t,e){var i,s;const n=er.SIZES,o=((null===(i=this.config)||void 0===i?void 0:i.covers)||[]).length;if((null===(s=this.config)||void 0===s?void 0:s.layout)&&"auto"!==this.config.layout){const t={compact:"compact",small:"vertical",medium:"horizontal",large:"vertical"}[this.config.layout]||"vertical";return void(this._computed={mode:t,showCovers:"compact"!==t&&o>0,visibleCovers:"compact"===t?0:o,supports2D:"compact"!==t})}const a=t-2*n.PAD_H,r=e-2*n.PAD_V,l=n.ICON;if(r<l)return void(this._computed={mode:"compact",showCovers:!1,visibleCovers:0,supports2D:!1});const c=r-l-n.CONTENT_GAP-n.COVER_SECTION_PAD,h=c>=n.COVER_ROW_H?Math.floor((c+n.COVER_GAP)/(n.COVER_ROW_H+n.COVER_GAP)):0,d=a-n.COVER_ICON_W,u=a-(n.ICON+n.HEADER_GAP+n.HEADER_MIN_W)-12-n.COVER_ICON_W,p=r,g=u>=n.SLIDER_MIN_W&&p>=n.COVER_ROW_H?Math.floor((p+n.COVER_GAP)/(n.COVER_ROW_H+n.COVER_GAP)):0;if(0===o)return void(this._computed={mode:"vertical",showCovers:!1,visibleCovers:0,supports2D:r>=l+40});const f=Math.min(o,h),m=Math.min(o,g);if(0===f&&0===m)return void(this._computed={mode:"vertical",showCovers:!1,visibleCovers:0,supports2D:r>=l+40});let b,_;f>=m&&d>=n.SLIDER_MIN_W?(b="vertical",_=f):m>f||u>d?(b="horizontal",_=m):(b="vertical",_=f),this._computed={mode:b,showCovers:_>0,visibleCovers:_,supports2D:"vertical"!==b||r>=l+40}}static getConfigElement(){return document.createElement("slick-light-control-card-editor")}static getStubConfig(){return{type:"custom:slick-light-control-card",entity:"light.example_light",name:"Living Room",covers:[]}}setConfig(t){if(!t.entity)throw new Error("You need to define an entity (light)");this.config=t}shouldUpdate(t){if(t.has("config"))return!0;const e=t.get("hass");if(!e)return!0;if(e.states[this.config.entity]!==this.hass.states[this.config.entity])return!0;if(this.config.covers)for(const t of this.config.covers)if(e.states[t]!==this.hass.states[t])return!0;return!1}_toggleLight(t){t&&t.stopPropagation(),this.hass.callService("light","toggle",{entity_id:this.config.entity})}_handlePointerDown(t){var e,i,s;const n=t.composedPath();for(const t of n)if((null===(e=t.classList)||void 0===e?void 0:e.contains("control-btn"))||(null===(i=t.classList)||void 0===i?void 0:i.contains("icon-container"))||(null===(s=t.classList)||void 0===s?void 0:s.contains("slider-control")))return;const o=Date.now();if(o-this._lastClick<300&&(this._clickTimer&&(clearTimeout(this._clickTimer),this._clickTimer=null),"compact"===this._computed.mode&&this.config.covers&&this.config.covers.length>0))return this._openMoreInfo(this.config.covers[0]),this._longPressTimer&&clearTimeout(this._longPressTimer),void(this._pendingPointerId=null);this._lastClick=o,this._pointerStartX=t.clientX,this._pointerStartY=t.clientY,this._pendingPointerId=t.pointerId,this._longPressTimer=window.setTimeout(()=>{this._startInteraction()},500)}_openMoreInfo(t){const e=new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0});this.dispatchEvent(e)}_startInteraction(){var t;if(this._longPressTimer=null,!this._computed.supports2D)return this._openMoreInfo(this.config.entity),void(this._pendingPointerId=null);const e=null===(t=this.shadowRoot)||void 0===t?void 0:t.querySelector("ha-card");if(e){const t=e.getBoundingClientRect();this._cursorPos={x:this._pointerStartX-t.left,y:this._pointerStartY-t.top}}if(this._interacting=!0,navigator.vibrate&&navigator.vibrate(50),e&&null!==this._pendingPointerId)try{e.setPointerCapture(this._pendingPointerId)}catch(t){}}_handlePointerUp(t){var e;if(this._activeSlider){const{entityId:e,type:i,currentVal:s}=this._activeSlider;this._activeSlider=null;const n=t.target;if(n&&n.releasePointerCapture)try{n.releasePointerCapture(t.pointerId)}catch(t){}return"position"===i?this.hass.callService("cover","set_cover_position",{entity_id:e,position:s}):this.hass.callService("cover","set_cover_tilt_position",{entity_id:e,tilt_position:s}),void this.requestUpdate()}if(this._longPressTimer)return clearTimeout(this._longPressTimer),this._longPressTimer=null,"pointerup"===t.type&&(this._clickTimer&&clearTimeout(this._clickTimer),this._clickTimer=window.setTimeout(()=>{this._toggleLight(),this._clickTimer=null},250)),void(this._pendingPointerId=null);if(!this._interacting)return;this._interacting=!1,this._pendingPointerId=null;const i=null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector("ha-card");if(i){if(i.releasePointerCapture)try{i.releasePointerCapture(t.pointerId)}catch(t){}"pointerup"===t.type&&this._applyLightState(t,i)}}_handlePointerMove(t){var e;if(this._activeSlider)return void this._handleSliderMove(t);if(this._longPressTimer){return void(Math.sqrt(Math.pow(t.clientX-this._pointerStartX,2)+Math.pow(t.clientY-this._pointerStartY,2))>5&&(clearTimeout(this._longPressTimer),this._longPressTimer=null,this._pendingPointerId=null))}if(!this._interacting)return;t.preventDefault(),t.stopPropagation();const i=null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector("ha-card");if(i){const e=i.getBoundingClientRect();this._cursorPos={x:t.clientX-e.left,y:t.clientY-e.top}}}_handleSliderDown(t,e,i,s){t.stopPropagation();const n=t.currentTarget;this._activeSlider={entityId:e,type:i,startX:t.clientX,startVal:s,currentVal:s},n.setPointerCapture(t.pointerId)}_handleSliderMove(t){if(!this._activeSlider)return;const e=t.target.closest(".slider-control");e&&this._processSliderMove(t,e)}_processSliderMove(t,e){const i=e.getBoundingClientRect(),{startX:s,startVal:n}=this._activeSlider,o=(t.clientX-s)/i.width*100;let a=Math.max(0,Math.min(100,Math.round(n+o)));a<5&&(a=0),a>95&&(a=100),this._activeSlider.currentVal=a,this.requestUpdate()}_applyLightState(t,e){const i=e.getBoundingClientRect(),s=Math.max(0,Math.min(1,(t.clientX-i.left)/i.width)),n=Math.max(0,Math.min(1,(t.clientY-i.top)/i.height)),o=this.hass.states[this.config.entity];if(!o)return;let a=Math.round(100*(1-n));a>90&&(a=100),a<15&&(a=0);const r=o.attributes.min_mireds||153,l=o.attributes.max_mireds||500,c=Math.round(r+s*(l-r));if(0===a)return void this.hass.callService("light","turn_off",{entity_id:this.config.entity});const h={entity_id:this.config.entity,brightness_pct:a};o.attributes.min_mireds&&(h.color_temp=c),this.hass.callService("light","turn_on",h)}render(){const t=this.hass.states[this.config.entity];if(!t)return V`<ha-card class="not-found">Entity not found: ${this.config.entity}</ha-card>`;const e="on"===t.state,i=t.attributes.brightness?Math.round(t.attributes.brightness/255*100):0,s=t.attributes.min_mireds||153,n=t.attributes.max_mireds||500,o=t.attributes.color_temp||Math.round((s+n)/2),a=this.config.covers||[];let r="background: linear-gradient(135deg, #2c3e50 0%, #000000 100%);";if(this._interacting)r="background: linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 100%), linear-gradient(to right, rgb(166, 209, 255) 0%, rgb(255, 160, 0) 100%);";else if(e){const e=(o-s)/(n-s);if(t.attributes.rgb_color){const[e,i,s]=t.attributes.rgb_color;r=`background: linear-gradient(135deg, rgba(${e},${i},${s},0.8) 0%, rgba(${e},${i},${s},0.4) 100%);`}else{const t=200+55*e,i=220-20*e,s=255-105*e;r=`background: linear-gradient(135deg, rgb(${t},${i},${s}) 0%, rgb(${Math.round(.6*t)},${Math.round(.6*i)},${Math.round(.6*s)}) 100%);`}}const{mode:l,showCovers:c,visibleCovers:h}=this._computed;return V`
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
                        ${a.slice(0,h).map(t=>this._renderCover(t))}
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
    `}}er.SIZES={ICON:40,HEADER_GAP:12,HEADER_MIN_W:120,COVER_ROW_H:42,COVER_ICON_W:40,COVER_GAP:8,COVER_SECTION_PAD:24,CONTENT_GAP:8,PAD_H:12,PAD_V:12,SLIDER_MIN_W:100},customElements.get("slick-light-control-card")||customElements.define("slick-light-control-card",er),window.customCards=window.customCards||[],window.customCards.push({type:"slick-light-control-card",name:"Slick Light Control",description:"A card to control lights (brightness, color temp) and associated covers.",preview:!0}),console.info("%c Lovelace Slick Screen Cards %c 0.2.0 ","color: white; background: #607d8b; font-weight: 700;","color: #607d8b; background: white; font-weight: 700;");
//# sourceMappingURL=slick-screen-cards.js.map
