/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let n=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const o=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new n(s,t,i)},a=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new n("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:r,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:h,getOwnPropertySymbols:d,getPrototypeOf:u}=Object,p=globalThis,f=p.trustedTypes,m=f?f.emptyScript:"",g=p.reactiveElementPolyfillSupport,v=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},_=(t,e)=>!r(t,e),b={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:_};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=b){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:n}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);n?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??b}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const t=this.properties,e=[...h(t),...d(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),n=t.litNonce;void 0!==n&&s.setAttribute("nonce",n),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(e,i.type);this._$Em=t,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=s;const o=n.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,n){if(void 0!==t){const o=this.constructor;if(!1===s&&(n=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??_)(n,e)||i.useDefault&&i.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:n},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==n||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[v("elementProperties")]=new Map,w[v("finalized")]=new Map,g?.({ReactiveElement:w}),(p.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const $=globalThis,x=t=>t,A=$.trustedTypes,S=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,E="$lit$",k=`lit$${Math.random().toFixed(9).slice(2)}$`,M="?"+k,C=`<${M}>`,O=document,T=()=>O.createComment(""),N=t=>null===t||"object"!=typeof t&&"function"!=typeof t,F=Array.isArray,R="[ \t\n\f\r]",z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,P=/-->/g,U=/>/g,H=RegExp(`>|${R}(?:([^\\s"'>=/]+)(${R}*=${R}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),W=/'/g,D=/"/g,I=/^(?:script|style|textarea|title)$/i,L=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),q=Symbol.for("lit-noChange"),j=Symbol.for("lit-nothing"),V=new WeakMap,B=O.createTreeWalker(O,129);function K(t,e){if(!F(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const G=(t,e)=>{const i=t.length-1,s=[];let n,o=2===e?"<svg>":3===e?"<math>":"",a=z;for(let e=0;e<i;e++){const i=t[e];let r,l,c=-1,h=0;for(;h<i.length&&(a.lastIndex=h,l=a.exec(i),null!==l);)h=a.lastIndex,a===z?"!--"===l[1]?a=P:void 0!==l[1]?a=U:void 0!==l[2]?(I.test(l[2])&&(n=RegExp("</"+l[2],"g")),a=H):void 0!==l[3]&&(a=H):a===H?">"===l[0]?(a=n??z,c=-1):void 0===l[1]?c=-2:(c=a.lastIndex-l[2].length,r=l[1],a=void 0===l[3]?H:'"'===l[3]?D:W):a===D||a===W?a=H:a===P||a===U?a=z:(a=H,n=void 0);const d=a===H&&t[e+1].startsWith("/>")?" ":"";o+=a===z?i+C:c>=0?(s.push(r),i.slice(0,c)+E+i.slice(c)+k+d):i+k+(-2===c?e:d)}return[K(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class J{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,o=0;const a=t.length-1,r=this.parts,[l,c]=G(t,e);if(this.el=J.createElement(l,i),B.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=B.nextNode())&&r.length<a;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(E)){const e=c[o++],i=s.getAttribute(t).split(k),a=/([.?@])?(.*)/.exec(e);r.push({type:1,index:n,name:a[2],strings:i,ctor:"."===a[1]?tt:"?"===a[1]?et:"@"===a[1]?it:X}),s.removeAttribute(t)}else t.startsWith(k)&&(r.push({type:6,index:n}),s.removeAttribute(t));if(I.test(s.tagName)){const t=s.textContent.split(k),e=t.length-1;if(e>0){s.textContent=A?A.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],T()),B.nextNode(),r.push({type:2,index:++n});s.append(t[e],T())}}}else if(8===s.nodeType)if(s.data===M)r.push({type:2,index:n});else{let t=-1;for(;-1!==(t=s.data.indexOf(k,t+1));)r.push({type:7,index:n}),t+=k.length-1}n++}}static createElement(t,e){const i=O.createElement("template");return i.innerHTML=t,i}}function Y(t,e,i=t,s){if(e===q)return e;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const o=N(e)?void 0:e._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),void 0===o?n=void 0:(n=new o(t),n._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(e=Y(t,n._$AS(t,e.values),n,s)),e}class Z{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??O).importNode(e,!0);B.currentNode=s;let n=B.nextNode(),o=0,a=0,r=i[0];for(;void 0!==r;){if(o===r.index){let e;2===r.type?e=new Q(n,n.nextSibling,this,t):1===r.type?e=new r.ctor(n,r.name,r.strings,this,t):6===r.type&&(e=new st(n,this,t)),this._$AV.push(e),r=i[++a]}o!==r?.index&&(n=B.nextNode(),o++)}return B.currentNode=O,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=j,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Y(this,t,e),N(t)?t===j||null==t||""===t?(this._$AH!==j&&this._$AR(),this._$AH=j):t!==this._$AH&&t!==q&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>F(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==j&&N(this._$AH)?this._$AA.nextSibling.data=t:this.T(O.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=J.createElement(K(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Z(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=V.get(t.strings);return void 0===e&&V.set(t.strings,e=new J(t)),e}k(t){F(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const n of t)s===e.length?e.push(i=new Q(this.O(T()),this.O(T()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class X{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=j,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=j}_$AI(t,e=this,i,s){const n=this.strings;let o=!1;if(void 0===n)t=Y(this,t,e,0),o=!N(t)||t!==this._$AH&&t!==q,o&&(this._$AH=t);else{const s=t;let a,r;for(t=n[0],a=0;a<n.length-1;a++)r=Y(this,s[i+a],e,a),r===q&&(r=this._$AH[a]),o||=!N(r)||r!==this._$AH[a],r===j?t=j:t!==j&&(t+=(r??"")+n[a+1]),this._$AH[a]=r}o&&!s&&this.j(t)}j(t){t===j?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends X{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===j?void 0:t}}class et extends X{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==j)}}class it extends X{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=Y(this,t,e,0)??j)===q)return;const i=this._$AH,s=t===j&&i!==j||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==j&&(i===j||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class st{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Y(this,t)}}const nt=$.litHtmlPolyfillSupport;nt?.(J,Q),($.litHtmlVersions??=[]).push("3.3.2");const ot=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class at extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let n=s._$litPart$;if(void 0===n){const t=i?.renderBefore??null;s._$litPart$=n=new Q(e.insertBefore(T(),t),t,void 0,i??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}}at._$litElement$=!0,at.finalized=!0,ot.litElementHydrateSupport?.({LitElement:at});const rt=ot.litElementPolyfillSupport;rt?.({LitElement:at}),(ot.litElementVersions??=[]).push("4.2.2");const lt=o`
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
`;const ct=/^[a-z_]+\.[a-z0-9_]+$/;function ht(t,e=new Set){return"string"==typeof t?ct.test(t)&&e.add(t):Array.isArray(t)?t.forEach(t=>ht(t,e)):t&&"object"==typeof t&&Object.values(t).forEach(t=>ht(t,e)),e}console.info("%c MINI-WEATHER-CARD %c 0.3.0 ","color: white; background: #2980b9; font-weight: 700;","color: #2980b9; background: white; font-weight: 700;");const dt={sunny:"mdi:weather-sunny","clear-night":"mdi:weather-night",partlycloudy:"mdi:weather-partly-cloudy",cloudy:"mdi:weather-cloudy",rainy:"mdi:weather-rainy",pouring:"mdi:weather-pouring",fog:"mdi:weather-fog",hail:"mdi:weather-hail",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant",exceptional:"mdi:alert-circle-outline"},ut={sunny:"Sonnig","clear-night":"Klar",partlycloudy:"Teilw. bewölkt",cloudy:"Bewölkt",rainy:"Regen",pouring:"Starkregen",fog:"Nebel",hail:"Hagel",snowy:"Schnee","snowy-rainy":"Schneeregen",lightning:"Gewitter","lightning-rainy":"Gewitter & Regen",windy:"Windig","windy-variant":"Stürmisch",exceptional:"Unwetter"},pt={sunny:"Sunny","clear-night":"Clear",partlycloudy:"Partly cloudy",cloudy:"Cloudy",rainy:"Rainy",pouring:"Pouring",fog:"Fog",hail:"Hail",snowy:"Snowy","snowy-rainy":"Sleet",lightning:"Lightning","lightning-rainy":"Thunderstorm",windy:"Windy","windy-variant":"Windy",exceptional:"Exceptional"},ft={clear:"#ffd56b",cloudy:"#b6c9d9",rain:"#7cb5ff",storm:"#b49cff",snow:"#7ce8ff",fog:"#cfd8dc"};class mt extends at{constructor(){super(...arguments),this._forecast=null,this._forecastKey="",this._activeMode="daily",this._cardHeight=0,this._cardWidth=0,this._forecastRequestToken=0,this._feedEntityReady=!1,this._entityIds=new Set,this._lastValidValues=new Map,this._lastTimeOfDay="day",this._onVisibilityChange=()=>{document.hidden?this._clearPollTimer():this.isConnected&&!this._forecastUnsub&&this.hass&&this.config&&this._setupForecastFeed()}}static get properties(){return{hass:{attribute:!1},config:{state:!0},_forecast:{state:!0},_activeMode:{state:!0},_cardWidth:{state:!0},_cardHeight:{state:!0}}}static getConfigElement(){return document.createElement("slick-minimal-weather-card-editor")}static getStubConfig(t){let e="";if(null==t?void 0:t.states){const i=Object.keys(t.states).filter(t=>t.startsWith("weather."));i.length>0&&(e=i[0])}return{type:"custom:slick-minimal-weather-card",entity:e,title:"Wetter",mode:"daily",show_forecast:!0,show_details:!0}}getCardSize(){return 3}getGridOptions(){return{rows:4,columns:12,min_rows:2,min_columns:3}}getLayoutOptions(){return{grid_rows:4,grid_columns:6,grid_min_rows:2,grid_min_columns:3}}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibilityChange),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const t=Math.round(e.contentRect.width),i=Math.round(e.contentRect.height);if(t<=0||i<=0)continue;const s=this._layoutMode(this._cardWidth,this._cardHeight),n=this._layoutMode(t,i);(0===this._cardWidth||s!==n||Math.abs(t-this._cardWidth)>=14||Math.abs(i-this._cardHeight)>=8)&&(this._cardWidth=t,this._cardHeight=i)}}),this._resizeObserver.observe(this),this.hass&&this.config&&this._setupForecastFeed()}disconnectedCallback(){var t;document.removeEventListener("visibilitychange",this._onVisibilityChange),null===(t=this._resizeObserver)||void 0===t||t.disconnect(),this._resizeObserver=void 0,this._teardownForecastFeed(),super.disconnectedCallback()}setConfig(t){if(!t)throw new Error("Invalid configuration");const e={title:"Wetter",mode:"daily",sun_entity:"sun.sun",show_forecast:!0,show_details:!0,...t};if(e.mode&&!["daily","hourly"].includes(e.mode))throw new Error(`Invalid mode: ${e.mode}. Expected 'daily' or 'hourly'.`);const i=!this.config||this.config.mode!==e.mode,s=!this.config||this.config.entity!==e.entity;this.config=e,function(t,e){t.toggleAttribute("lite",!0===e.lite)}(this,e),i&&(this._activeMode=e.mode||"daily"),this._entityIds=ht(this.config),this.config.sun_entity&&this._entityIds.add(this.config.sun_entity),(s||i)&&(this._forecast=null,this._forecastKey="",this.isConnected&&this.hass&&this._setupForecastFeed())}shouldUpdate(t){var e;if(!function(t,e,i){if(1!==t.size||!t.has("hass"))return!0;const s=t.get("hass");if(!s||!e)return!0;if(s.localize!==e.localize||s.themes!==e.themes)return!0;for(const t of i)if(s.states[t]!==e.states[t])return!0;return!1}(t,this.hass,this._entityIds))return!1;if(1===t.size&&t.has("hass")){const i=t.get("hass");if(i&&this.hass&&i.localize===this.hass.localize&&i.themes===this.hass.themes){const t=(null===(e=this.config)||void 0===e?void 0:e.sun_entity)||"sun.sun";let s=!1;for(const e of this._entityIds)if(e!==t&&i.states[e]!==this.hass.states[e]){s=!0;break}if(!s){if(this._resolveTimeOfDay()===this._lastTimeOfDay)return!1}}}return!0}updated(t){super.updated(t),this._lastTimeOfDay=this._resolveTimeOfDay();if(this._isEntityReady()){if(!this._feedEntityReady&&this.isConnected)return void this._setupForecastFeed()}else this._feedEntityReady=!1;if((t.has("hass")&&!t.get("hass")||t.has("config")||t.has("_activeMode"))&&this.isConnected&&this.hass&&this.config){const t=`${this.config.entity||""}:${this._activeMode}`;this._forecastKey!==t&&this._setupForecastFeed()}}_isEntityReady(){var t,e,i;const s=null===(i=null===(t=this.hass)||void 0===t?void 0:t.states[(null===(e=this.config)||void 0===e?void 0:e.entity)||""])||void 0===i?void 0:i.state;return void 0!==s&&"unavailable"!==s}_clearPollTimer(){void 0!==this._forecastInterval&&(window.clearInterval(this._forecastInterval),this._forecastInterval=void 0)}_teardownForecastFeed(){if(this._clearPollTimer(),this._forecastUnsub){try{Promise.resolve(this._forecastUnsub()).catch(()=>{})}catch{}this._forecastUnsub=void 0}}async _setupForecastFeed(){var t,e,i;this._teardownForecastFeed();const s=null===(t=this.config)||void 0===t?void 0:t.entity,n=this._activeMode||"daily",o=`${s||""}:${n}`;if(this._forecastKey=o,this._feedEntityReady=this._isEntityReady(),!this.hass||!s||!1===(null===(e=this.config)||void 0===e?void 0:e.show_forecast))return void(this._forecast=[]);if(!this.hass.states[s])return void(this._forecast=[]);const a=++this._forecastRequestToken,r=null===(i=this.hass.connection)||void 0===i?void 0:i.subscribeMessage;if("function"==typeof r)try{const t=await r.call(this.hass.connection,t=>{if(a!==this._forecastRequestToken)return;const e=this._normalizeForecast(null==t?void 0:t.forecast);(e.length>0||null===this._forecast)&&(this._forecast=e)},{type:"weather/subscribe_forecast",forecast_type:n,entity_id:s});if(a!==this._forecastRequestToken)return void("function"==typeof t&&t());if("function"==typeof t)return void(this._forecastUnsub=t)}catch{}await this._fetchForecastOnce(s,n,a),a===this._forecastRequestToken&&this.isConnected&&!document.hidden&&(this._clearPollTimer(),this._forecastInterval=window.setInterval(()=>{var t;!document.hidden&&(null===(t=this.config)||void 0===t?void 0:t.entity)&&this._fetchForecastOnce(this.config.entity,this._activeMode,this._forecastRequestToken)},9e5))}async _fetchForecastOnce(t,e,i){var s;if(!this.hass)return;const n=this.hass.states[t],o="daily"===e?this._normalizeForecast(null===(s=null==n?void 0:n.attributes)||void 0===s?void 0:s.forecast):[];if("function"==typeof this.hass.callWS)try{const s=await this.hass.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:e},target:{entity_id:t},return_response:!0});if(i!==this._forecastRequestToken)return;const n=this._normalizeForecast(this._extractForecastResponse(s,t));if(n.length>0)return void(this._forecast=n)}catch{}if("function"==typeof this.hass.callApi)try{const s=await this.hass.callApi("POST","services/weather/get_forecasts?return_response",{entity_id:t,type:e});if(i!==this._forecastRequestToken)return;const n=this._normalizeForecast(this._extractForecastResponse(s,t));return void(this._forecast=n.length>0?n:o)}catch(t){console.error("MiniWeatherCard: Forecast fetch failed",t)}i===this._forecastRequestToken&&(this._forecast=o)}_toOptionalNumber(t){if("number"==typeof t&&Number.isFinite(t))return t;if("string"==typeof t&&""!==t.trim()){const e=Number(t);if(Number.isFinite(e))return e}}_normalizeForecast(t){if(!Array.isArray(t))return[];const e=[];for(const i of t){if(!i||"object"!=typeof i)continue;const t=i,s="string"==typeof t.datetime?t.datetime:null;if(!s)continue;const n={datetime:s,condition:"string"==typeof t.condition?t.condition:""},o=this._toOptionalNumber(t.temperature),a=this._toOptionalNumber(t.temp_max),r=this._toOptionalNumber(t.templow),l=this._toOptionalNumber(t.temp_min),c=this._toOptionalNumber(t.precipitation),h=this._toOptionalNumber(t.precipitation_probability),d=this._toOptionalNumber(t.wind_speed),u=this._toOptionalNumber(t.humidity);void 0!==o&&(n.temperature=o),void 0!==a&&(n.temp_max=a),void 0!==r&&(n.templow=r),void 0!==l&&(n.temp_min=l),void 0!==c&&(n.precipitation=c),void 0!==h&&(n.precipitation_probability=h),void 0!==d&&(n.wind_speed=d),void 0!==u&&(n.humidity=u),e.push(n)}return e}_extractForecastResponse(t,e){var i,s,n,o,a,r,l,c;if(null===(s=null===(i=null==t?void 0:t.response)||void 0===i?void 0:i[e])||void 0===s?void 0:s.forecast)return t.response[e].forecast;if(null===(o=null===(n=null==t?void 0:t.service_response)||void 0===n?void 0:n[e])||void 0===o?void 0:o.forecast)return t.service_response[e].forecast;if(null===(a=null==t?void 0:t[e])||void 0===a?void 0:a.forecast)return t[e].forecast;if(Array.isArray(t))for(const i of t){if(null===(l=null===(r=null==i?void 0:i.service_response)||void 0===r?void 0:r[e])||void 0===l?void 0:l.forecast)return i.service_response[e].forecast;if(null===(c=null==i?void 0:i[e])||void 0===c?void 0:c.forecast)return i[e].forecast}return[]}_layoutMode(t,e){return e>0&&(e<120||t<185)?"tiny":e>0&&e<200?"small":"large"}_getNumericSensorOrFallback(t,e,i){var s,n;if(t&&(null===(n=null===(s=this.hass)||void 0===s?void 0:s.states)||void 0===n?void 0:n[t])){const e=this._toOptionalNumber(this.hass.states[t].state);if(void 0!==e)return this._lastValidValues.set(i,e),e}const o=this._toOptionalNumber(e);return void 0!==o?(this._lastValidValues.set(i,o),o):this._lastValidValues.get(i)}_getCurrentTemperature(){var t,e,i,s,n;const o=(null===(t=this.config)||void 0===t?void 0:t.entity)?null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[this.config.entity]:void 0;return this._getNumericSensorOrFallback(null===(s=this.config)||void 0===s?void 0:s.temp_sensor,null===(n=null==o?void 0:o.attributes)||void 0===n?void 0:n.temperature,"temp")}_isFahrenheit(){var t,e,i,s,n,o,a,r,l,c,h,d;const u=(null===(t=this.config)||void 0===t?void 0:t.entity)?null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[this.config.entity]:void 0,p=null===(s=null==u?void 0:u.attributes)||void 0===s?void 0:s.temperature_unit,f=(null===(n=this.config)||void 0===n?void 0:n.temp_sensor)?null===(l=null===(r=null===(a=null===(o=this.hass)||void 0===o?void 0:o.states)||void 0===a?void 0:a[this.config.temp_sensor])||void 0===r?void 0:r.attributes)||void 0===l?void 0:l.unit_of_measurement:void 0,m=null===(d=null===(h=null===(c=this.hass)||void 0===c?void 0:c.config)||void 0===h?void 0:h.unit_system)||void 0===d?void 0:d.temperature;return String(f||p||m||"°C").toUpperCase().includes("F")}_toCelsius(t){if(void 0!==t)return this._isFahrenheit()?5*(t-32)/9:t}_resolveTimeOfDay(){var t,e,i;const s=(null===(t=this.config)||void 0===t?void 0:t.sun_entity)||"sun.sun",n=null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[s];return(null==n?void 0:n.attributes)&&"number"==typeof n.attributes.elevation?(o=n.attributes.elevation,a=Boolean(n.attributes.rising),o<-10?"night":o<2?a?"dawn":"dusk":o<18?a?"morning":"afternoon":"day"):"day";var o,a}_getIcon(t){return dt[t]||"mdi:weather-cloudy"}_localizeCondition(t){var e,i;if(!t)return"";if("function"==typeof(null===(e=this.hass)||void 0===e?void 0:e.localize)){const e=this.hass.localize(`component.weather.entity_component._.state.${t}`);if(e)return e}return(((null===(i=this.hass)||void 0===i?void 0:i.language)||navigator.language||"de").toLowerCase().startsWith("de")?ut:pt)[t]||t}_getForecastBounds(t){var e,i;let s=1/0,n=-1/0;for(const o of t){const t=null!==(e=o.temperature)&&void 0!==e?e:o.temp_max,a=null!==(i=o.templow)&&void 0!==i?i:o.temp_min;void 0!==a&&a<s&&(s=a),void 0!==t&&t>n&&(n=t),void 0===a&&void 0!==t&&t<s&&(s=t)}return Number.isFinite(s)||(s=0),Number.isFinite(n)||(n=s+1),n<=s&&(n=s+1),{min:s,max:n}}_getBarScaleStyles(t,e,i,s){const n=Math.max(s-i,.5),o=this._isFahrenheit()?5:-15,a=(this._isFahrenheit()?95:35)-o,r=Math.min(t,e),l=Math.max(t,e),c=Math.min(Math.max((r-i)/n*100,0),100),h=Math.min(Math.max((l-i)/n*100,c),100),d=Math.min(Math.max((r-o)/a*100,0),100),u=Math.min(Math.max((l-o)/a*100,d),100),p=Math.max(u-d,4),f=100/p*100,m=d/p*100;return{windowStyle:`left:${c.toFixed(2)}%;right:${(100-h).toFixed(2)}%`,scaleStyle:`width:${f.toFixed(1)}%;left:-${m.toFixed(1)}%`}}_isSameLocalDay(t,e){return t.getFullYear()===e.getFullYear()&&t.getMonth()===e.getMonth()&&t.getDate()===e.getDate()}_formatDayLabel(t,e){var i,s;if(Number.isNaN(t.getTime()))return"";const n=((null===(i=this.hass)||void 0===i?void 0:i.language)||navigator.language||"de").toLowerCase();return this._isSameLocalDay(t,e)?n.startsWith("de")?"Heute":"Today":t.toLocaleDateString((null===(s=this.hass)||void 0===s?void 0:s.language)||navigator.language||"de-DE",{weekday:"short"}).replace(/\.$/,"")}_openMoreInfo(t,e){var i;null==e||e.stopPropagation();const s=t||(null===(i=this.config)||void 0===i?void 0:i.entity);s&&this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:s}}))}_handleKeyDown(t,e){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._openMoreInfo(e,t))}_toggleMode(t){t.stopPropagation(),this._activeMode="daily"===this._activeMode?"hourly":"daily"}_computeMaxForecastRows(t){if(!1===this.config.show_forecast||"tiny"===t)return 0;if("number"==typeof this.config.forecast_rows&&this.config.forecast_rows>=0)return Math.floor(this.config.forecast_rows);if(this._cardHeight<=0)return 5;const e="small"===t?88:122,i=this._cardHeight-e;if(i<34)return 0;const s="small"===t?24:26;return Math.max(0,Math.min(8,Math.floor((i-12)/s)))}_renderRow(t,e,i,s,n,o,a){var r,l,c;const h=new Date(t.datetime),d="hourly"===this._activeMode,u=(null===(r=this.hass)||void 0===r?void 0:r.language)||navigator.language||"de-DE",p=Number.isNaN(h.getTime())?"":d?h.toLocaleTimeString(u,{hour:"2-digit",minute:"2-digit"}):this._formatDayLabel(h,a),f=!d&&0===e&&!Number.isNaN(h.getTime())&&this._isSameLocalDay(h,a),m=null!==(l=t.temperature)&&void 0!==l?l:t.temp_max,g=null!==(c=t.templow)&&void 0!==c?c:t.temp_min,v=t.precipitation_probability,y=o&&void 0!==v&&v>=10;if(d){if(void 0===m)return L``;const e=Math.min(Math.max((m-i)/Math.max(s-i,.5)*100,6),100),n=this._getBarScaleStyles(i,m,i,s);return L`
        <div class="forecast-row hourly-row ${o?"with-rain":""}">
          <span class="day-name">${p}</span>
          <span class="icon-small"><ha-icon icon="${this._getIcon(t.condition)}"></ha-icon></span>
          ${o?L`
            <span class="rain-prob">${y?`${Math.round(v)}%`:""}</span>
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
      `}if(void 0===m&&void 0===g)return L``;const _=null!=g?g:m,b=null!=m?m:g,w=this._getBarScaleStyles(_,b,i,s),$=Math.max(s-i,.5),x=f&&void 0!==n?Math.min(Math.max((n-i)/$*100,2),98):void 0;return L`
      <div class="forecast-row daily-row ${f?"is-today":""} ${o?"with-rain":""}">
        <span class="day-name">${p}</span>
        <span class="icon-small"><ha-icon icon="${this._getIcon(t.condition)}"></ha-icon></span>
        ${o?L`
          <span class="rain-prob">${y?`${Math.round(v)}%`:""}</span>
        `:""}
        <div class="bars">
          <span class="val-low">${void 0!==g?`${Math.round(g)}°`:"--"}</span>
          <div class="bar-track">
            <div class="bar-fill-window" style="${w.windowStyle}">
              <div class="bar-fill-scale" style="${w.scaleStyle}"></div>
            </div>
            ${void 0!==x?L`
              <span class="temp-now-dot" style="left: ${x.toFixed(2)}%;"></span>
            `:""}
          </div>
          <span class="val-high">${Math.round(b)}°</span>
        </div>
      </div>
    `}render(){var t,e,i,s,n,o,a,r;if(!this.config||!this.hass)return L``;const l=this.config.entity?this.hass.states[this.config.entity]:void 0,c=(null==l?void 0:l.state)&&"unknown"!==l.state&&"unavailable"!==l.state?l.state:"",h=function(t){switch(t){case"lightning":case"lightning-rainy":case"exceptional":return"storm";case"rainy":case"pouring":return"rain";case"snowy":case"snowy-rainy":case"hail":return"snow";case"fog":return"fog";case"cloudy":case"windy":case"windy-variant":return"cloudy";default:return"clear"}}(c),d=this._resolveTimeOfDay(),u=this._getCurrentTemperature(),p=function(t,e,i){const s={night:{base:"#182334",sky:"#2d4b7d",skyOp:.72},dawn:{base:"#2b3047",sky:"#c46b3b",skyOp:.78},morning:{base:"#1e4a6e",sky:"#308bc2",skyOp:.74},day:{base:"#1d527c",sky:"#3692cc",skyOp:.76},afternoon:{base:"#244b6d",sky:"#bf7939",skyOp:.7},dusk:{base:"#2c2946",sky:"#a84d5e",skyOp:.76}};let n=s[t].base,o=s[t].sky,a=s[t].skyOp,r="transparent",l=0;return"cloudy"===e?(n="night"===t?"#1c2630":"#31414e",o="night"===t?"#2e4154":"#4e677a",a=.62):"fog"===e?(n="night"===t?"#202930":"#37444c",o="#5c6f7a",a=.58):"rain"===e?(n="night"===t?"#17232f":"#223747",o="#2a5a78",a=.68,r="#237299",l=.62):"storm"===e?(n="#23243b",o="#5a409c",a=.74,r="#3b4a8c",l=.65):"snow"===e&&(n="night"===t?"#1a2938":"#263f54",o="#488db0",a=.68,r="#5aa8c9",l=.52),void 0!==i&&Number.isFinite(i)&&(i<=0&&0===l?(r="#3e8fb5",l=.45):i>=28&&"clear"===e&&(r="#b5562b",l=.52)),{base:n,skyGlow:o,skyOpacity:a,accentGlow:r,accentOpacity:l}}(d,h,this._toCelsius(u)),f=this._layoutMode(this._cardWidth,this._cardHeight),m="tiny"===f,g="small"===f,v=!1!==this.config.show_details&&!m&&(0===this._cardWidth||this._cardWidth>=230),y=this._getNumericSensorOrFallback(this.config.humidity_sensor,null===(t=null==l?void 0:l.attributes)||void 0===t?void 0:t.humidity,"humidity"),_=this._getNumericSensorOrFallback(this.config.wind_sensor,null===(e=null==l?void 0:l.attributes)||void 0===e?void 0:e.wind_speed,"wind"),b=this.config.wind_sensor&&(null===(s=null===(i=this.hass.states[this.config.wind_sensor])||void 0===i?void 0:i.attributes)||void 0===s?void 0:s.unit_of_measurement)||(null===(n=null==l?void 0:l.attributes)||void 0===n?void 0:n.wind_speed_unit)||"km/h",w=this._forecast||[],$=this._computeMaxForecastRows(f),x=$>0?w.slice(0,$):[],A=!1!==this.config.show_forecast&&$>0,S=this._getForecastBounds(x.length?x:w);let E,k;if(w.length>0)if("daily"===this._activeMode){const t=w[0];E=null!==(o=t.temperature)&&void 0!==o?o:t.temp_max,k=null!==(a=t.templow)&&void 0!==a?a:t.temp_min}else{const t=w.slice(0,8),e=this._getForecastBounds(t);E=e.max,k=e.min}const M=void 0!==this.config.title?this.config.title:(null===(r=null==l?void 0:l.attributes)||void 0===r?void 0:r.friendly_name)||"Wetter",C=this._localizeCondition(c),O=ft[h],T=void 0!==u?`${Math.round(u)}`:"--",N=(0===this._cardWidth||this._cardWidth>=240)&&x.some(t=>{var e;return(null!==(e=t.precipitation_probability)&&void 0!==e?e:0)>=10}),F=new Date,R=(this.hass.language||navigator.language||"de").toLowerCase().startsWith("de");return L`
      <ha-card
        class="weather-card ${f}"
        role="button"
        tabindex="0"
        aria-label="${M||"Wetter"}"
        @click=${t=>this._openMoreInfo(this.config.entity,t)}
        @keydown=${t=>this._handleKeyDown(t,this.config.entity)}
      >
        ${this.config.lite?L`
          <div class="bg-layer" style="background-color: ${function(t,e,i){const s=parseInt(t.slice(1),16),n=parseInt(e.slice(1),16),o=t=>{const e=s>>t&255,o=n>>t&255;return Math.round(e+(o-e)*i)};return`rgb(${o(16)}, ${o(8)}, ${o(0)})`}(p.base,p.skyGlow,.35*p.skyOpacity)};"></div>
        `:L`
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
          ${m||!M&&!v?"":L`
            <div class="top-bar">
              ${M?L`<div class="title">${M}</div>`:L`<div></div>`}
              <div class="top-pills">
                ${v&&void 0!==y?L`
                  <div
                    class="metric-pill"
                    title="Luftfeuchtigkeit"
                    @click=${t=>this._openMoreInfo(this.config.humidity_sensor||this.config.entity,t)}
                  >
                    <ha-icon icon="mdi:water-percent"></ha-icon>
                    <span>${Math.round(y)}%</span>
                  </div>
                `:""}
                ${v&&void 0!==_&&(0===this._cardWidth||this._cardWidth>=295)?L`
                  <div
                    class="metric-pill"
                    title="Wind"
                    @click=${t=>this._openMoreInfo(this.config.wind_sensor||this.config.entity,t)}
                  >
                    <ha-icon icon="mdi:weather-windy"></ha-icon>
                    <span>${Math.round(_)} ${b}</span>
                  </div>
                `:""}
                ${A?L`
                  <button
                    type="button"
                    class="metric-pill mode-btn"
                    title="${"daily"===this._activeMode?R?"Auf stündlich wechseln":"Switch to hourly":R?"Auf täglich wechseln":"Switch to daily"}"
                    @click=${t=>this._toggleMode(t)}
                  >
                    ${"daily"===this._activeMode?R?"Tage":"Daily":"24h"}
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
                ${T}<span class="temp-unit">°</span>
              </div>

              ${m?"":L`
                <div class="hero-status">
                  ${C?L`
                    <div class="condition-line">
                      <span class="dot" style="background: ${O};"></span>
                      <span class="condition-text">${C}</span>
                    </div>
                  `:""}
                  ${void 0!==E||void 0!==k?L`
                    <div class="hl-line">
                      ${void 0!==k?L`<span>↓ ${Math.round(k)}°</span>`:""}
                      ${void 0!==E?L`<span>↑ ${Math.round(E)}°</span>`:""}
                    </div>
                  `:""}
                </div>
              `}
            </div>

            <div class="hero-right">
              <ha-icon icon="${this._getIcon(c)}" class="main-icon"></ha-icon>
              ${!m||void 0===E&&void 0===k?"":L`
                <div class="hl-compact">
                  ${void 0!==k?`${Math.round(k)}°/`:""}${void 0!==E?`${Math.round(E)}°`:""}
                </div>
              `}
            </div>
          </div>

          ${A?L`
            <div class="forecast-panel ${g?"compact":""}">
              ${null===this._forecast?L`
                <div class="loading">${R?"Lade Vorhersage…":"Loading forecast…"}</div>
              `:0===x.length?L`
                <div class="loading">${R?"Keine Vorhersage":"No forecast"}</div>
              `:x.map((t,e)=>this._renderRow(t,e,S.min,S.max,u,N,F))}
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
    `,lt]}}customElements.get("slick-minimal-weather-card")||customElements.define("slick-minimal-weather-card",mt);class gt extends at{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){if(!this._config)return;const e={...this._config,...t.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return L``;return L`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${[{name:"entity",label:"Wetter-Entität",selector:{entity:{domain:"weather"}}},{name:"title",label:"Titel",selector:{text:{}}},{name:"lite",label:"Lite-Modus (einfarbig, ohne Animationen – für schwache Wandtablets)",selector:{boolean:{}}},{name:"mode",label:"Vorhersage-Modus",selector:{select:{mode:"dropdown",options:[{value:"daily",label:"Täglich"},{value:"hourly",label:"Stündlich"}]}}},{name:"show_forecast",label:"Vorhersage anzeigen",selector:{boolean:{}}},{name:"show_details",label:"Details (Luftfeuchte / Wind) anzeigen",selector:{boolean:{}}},{name:"temp_sensor",label:"Temperatur-Override (Sensor, optional)",selector:{entity:{domain:"sensor"}}},{name:"humidity_sensor",label:"Luftfeuchte-Override (Sensor, optional)",selector:{entity:{domain:"sensor"}}},{name:"wind_sensor",label:"Wind-Override (Sensor, optional)",selector:{entity:{domain:"sensor"}}},{name:"sun_entity",label:"Sonnen-Entität (für Tageszeit-Farben)",selector:{entity:{domain:"sun"}}}]}
        .computeLabel=${t=>t.label||t.name}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}customElements.get("slick-minimal-weather-card-editor")||customElements.define("slick-minimal-weather-card-editor",gt),window.customCards=window.customCards||[],window.customCards.push({type:"slick-minimal-weather-card",name:"Slick Minimal Weather",preview:!0,description:"Minimalist weather card with ambient sun/weather surfaces and daily/hourly forecast."});export{mt as MiniWeatherCard};
//# sourceMappingURL=minimal-weather-card.js.map
