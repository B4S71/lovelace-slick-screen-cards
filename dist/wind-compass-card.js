/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let n=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const o=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new n(s,t,i)},a=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new n("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:r,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:h,getOwnPropertySymbols:d,getPrototypeOf:p}=Object,u=globalThis,m=u.trustedTypes,f=m?m.emptyScript:"",g=u.reactiveElementPolyfillSupport,_=(t,e)=>t,b={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},y=(t,e)=>!r(t,e),$={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:y};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let v=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:n}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);n?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(_("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(_("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_("properties"))){const t=this.properties,e=[...h(t),...d(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),n=t.litNonce;void 0!==n&&s.setAttribute("nonce",n),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:b).toAttribute(e,i.type);this._$Em=t,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:b;this._$Em=s;const o=n.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,n){if(void 0!==t){const o=this.constructor;if(!1===s&&(n=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??y)(n,e)||i.useDefault&&i.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:n},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==n||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};v.elementStyles=[],v.shadowRootOptions={mode:"open"},v[_("elementProperties")]=new Map,v[_("finalized")]=new Map,g?.({ReactiveElement:v}),(u.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const w=globalThis,x=t=>t,A=w.trustedTypes,k=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+E,M=`<${C}>`,O=document,N=()=>O.createComment(""),z=t=>null===t||"object"!=typeof t&&"function"!=typeof t,W=Array.isArray,P="[ \t\n\f\r]",H=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,T=/-->/g,U=/>/g,D=RegExp(`>|${P}(?:([^\\s"'>=/]+)(${P}*=${P}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),R=/'/g,F=/"/g,I=/^(?:script|style|textarea|title)$/i,L=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),q=Symbol.for("lit-noChange"),j=Symbol.for("lit-nothing"),B=new WeakMap,G=O.createTreeWalker(O,129);function V(t,e){if(!W(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==k?k.createHTML(e):e}const X=(t,e)=>{const i=t.length-1,s=[];let n,o=2===e?"<svg>":3===e?"<math>":"",a=H;for(let e=0;e<i;e++){const i=t[e];let r,l,c=-1,h=0;for(;h<i.length&&(a.lastIndex=h,l=a.exec(i),null!==l);)h=a.lastIndex,a===H?"!--"===l[1]?a=T:void 0!==l[1]?a=U:void 0!==l[2]?(I.test(l[2])&&(n=RegExp("</"+l[2],"g")),a=D):void 0!==l[3]&&(a=D):a===D?">"===l[0]?(a=n??H,c=-1):void 0===l[1]?c=-2:(c=a.lastIndex-l[2].length,r=l[1],a=void 0===l[3]?D:'"'===l[3]?F:R):a===F||a===R?a=D:a===T||a===U?a=H:(a=D,n=void 0);const d=a===D&&t[e+1].startsWith("/>")?" ":"";o+=a===H?i+M:c>=0?(s.push(r),i.slice(0,c)+S+i.slice(c)+E+d):i+E+(-2===c?e:d)}return[V(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class K{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,o=0;const a=t.length-1,r=this.parts,[l,c]=X(t,e);if(this.el=K.createElement(l,i),G.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=G.nextNode())&&r.length<a;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(S)){const e=c[o++],i=s.getAttribute(t).split(E),a=/([.?@])?(.*)/.exec(e);r.push({type:1,index:n,name:a[2],strings:i,ctor:"."===a[1]?tt:"?"===a[1]?et:"@"===a[1]?it:Y}),s.removeAttribute(t)}else t.startsWith(E)&&(r.push({type:6,index:n}),s.removeAttribute(t));if(I.test(s.tagName)){const t=s.textContent.split(E),e=t.length-1;if(e>0){s.textContent=A?A.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],N()),G.nextNode(),r.push({type:2,index:++n});s.append(t[e],N())}}}else if(8===s.nodeType)if(s.data===C)r.push({type:2,index:n});else{let t=-1;for(;-1!==(t=s.data.indexOf(E,t+1));)r.push({type:7,index:n}),t+=E.length-1}n++}}static createElement(t,e){const i=O.createElement("template");return i.innerHTML=t,i}}function J(t,e,i=t,s){if(e===q)return e;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const o=z(e)?void 0:e._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),void 0===o?n=void 0:(n=new o(t),n._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(e=J(t,n._$AS(t,e.values),n,s)),e}class Z{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??O).importNode(e,!0);G.currentNode=s;let n=G.nextNode(),o=0,a=0,r=i[0];for(;void 0!==r;){if(o===r.index){let e;2===r.type?e=new Q(n,n.nextSibling,this,t):1===r.type?e=new r.ctor(n,r.name,r.strings,this,t):6===r.type&&(e=new st(n,this,t)),this._$AV.push(e),r=i[++a]}o!==r?.index&&(n=G.nextNode(),o++)}return G.currentNode=O,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=j,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=J(this,t,e),z(t)?t===j||null==t||""===t?(this._$AH!==j&&this._$AR(),this._$AH=j):t!==this._$AH&&t!==q&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>W(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==j&&z(this._$AH)?this._$AA.nextSibling.data=t:this.T(O.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=K.createElement(V(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Z(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=B.get(t.strings);return void 0===e&&B.set(t.strings,e=new K(t)),e}k(t){W(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const n of t)s===e.length?e.push(i=new Q(this.O(N()),this.O(N()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class Y{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=j,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=j}_$AI(t,e=this,i,s){const n=this.strings;let o=!1;if(void 0===n)t=J(this,t,e,0),o=!z(t)||t!==this._$AH&&t!==q,o&&(this._$AH=t);else{const s=t;let a,r;for(t=n[0],a=0;a<n.length-1;a++)r=J(this,s[i+a],e,a),r===q&&(r=this._$AH[a]),o||=!z(r)||r!==this._$AH[a],r===j?t=j:t!==j&&(t+=(r??"")+n[a+1]),this._$AH[a]=r}o&&!s&&this.j(t)}j(t){t===j?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends Y{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===j?void 0:t}}class et extends Y{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==j)}}class it extends Y{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=J(this,t,e,0)??j)===q)return;const i=this._$AH,s=t===j&&i!==j||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==j&&(i===j||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class st{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){J(this,t)}}const nt=w.litHtmlPolyfillSupport;nt?.(K,Q),(w.litHtmlVersions??=[]).push("3.3.2");const ot=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class at extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let n=s._$litPart$;if(void 0===n){const t=i?.renderBefore??null;s._$litPart$=n=new Q(e.insertBefore(N(),t),t,void 0,i??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}}at._$litElement$=!0,at.finalized=!0,ot.litElementHydrateSupport?.({LitElement:at});const rt=ot.litElementPolyfillSupport;rt?.({LitElement:at}),(ot.litElementVersions??=[]).push("4.2.2");const lt=/^[a-z_]+\.[a-z0-9_]+$/;function ct(t,e=new Set){return"string"==typeof t?lt.test(t)&&e.add(t):Array.isArray(t)?t.forEach(t=>ct(t,e)):t&&"object"==typeof t&&Object.values(t).forEach(t=>ct(t,e)),e}const ht=3e5;console.info("%c WIND-COMPASS-CARD %c 0.3.0 ","color: white; background: #607d8b; font-weight: 700;","color: #607d8b; background: white; font-weight: 700;");const dt={calm:{base:"#1f3340",primaryGlow:"#2c6c82",primaryOpacity:.62,accentGlow:"#245263",accentOpacity:.35,dotColor:"#8fe3b0"},moderate:{base:"#1d364c",primaryGlow:"#2f7da3",primaryOpacity:.72,accentGlow:"#2c5d85",accentOpacity:.48,dotColor:"#7cb5ff"},strong:{base:"#1c324a",primaryGlow:"#3b82b8",primaryOpacity:.78,accentGlow:"#4d6ea8",accentOpacity:.58,dotColor:"#5be3d8"},warn:{base:"#3e3326",primaryGlow:"#c47b27",primaryOpacity:.76,accentGlow:"#91561c",accentOpacity:.58,dotColor:"#ffd56b"},alert:{base:"#4a2026",primaryGlow:"#cf3c32",primaryOpacity:.82,accentGlow:"#9e2822",accentOpacity:.68,dotColor:"#ff8a7a"}};function pt(t){return(t%360+360)%360}class ut extends at{constructor(){super(...arguments),this._bucketSize=5,this._bucketCount=72,this._historyData=[],this._historyFetchedAt=0,this._historyFetchInFlight=!1,this._entityIds=new Set,this._lastValidValues=new Map,this._displayAvgDeg=null,this._width=0,this._height=0,this._onVisibilityChange=()=>{!document.hidden&&this.isConnected&&this.hass&&this.config&&this._maybeFetchHistory()}}static get properties(){return{hass:{attribute:!1},config:{state:!0},_historyData:{state:!0},_width:{state:!0},_height:{state:!0}}}static getConfigElement(){return document.createElement("slick-wind-compass-editor")}static getStubConfig(){return{type:"custom:slick-wind-compass-card",title:"Wind",direction_entity:"",speed_entity:"",max_speed:60,show_history:!0}}getCardSize(){return 3}getGridOptions(){return{rows:3,columns:6,min_rows:2,min_columns:3}}getLayoutOptions(){return{grid_rows:3,grid_columns:2,grid_min_rows:2,grid_min_columns:1}}setConfig(t){if(!t)throw new Error("Invalid configuration");const e={title:"Wind",bucket_size:5,warn_multiplier:.9,max_speed:30,simple_mode:!1,show_history:!0,...t};if(void 0!==e.bucket_size&&"number"!=typeof e.bucket_size)throw new Error("bucket_size must be a number");if(void 0!==e.max_speed&&"number"!=typeof e.max_speed)throw new Error("max_speed must be a number");if(void 0!==e.warn_multiplier&&"number"!=typeof e.warn_multiplier)throw new Error("warn_multiplier must be a number");const i=!this.config||this.config.direction_entity!==e.direction_entity||this.config.speed_entity!==e.speed_entity;this.config=e,this._entityIds=ct(this.config),this._recalcBuckets(i)}_recalcBuckets(t=!1){var e;let i=void 0!==(null===(e=this.config)||void 0===e?void 0:e.bucket_size)?Number(this.config.bucket_size):5;for((!Number.isFinite(i)||i<1)&&(i=5),i>90&&(i=90),i=Math.round(i);360%i!=0;)i++;(t||this._bucketSize!==i||this._historyData.length!==Math.floor(360/i))&&(this._bucketSize=i,this._bucketCount=Math.floor(360/this._bucketSize),this._historyData=Array.from({length:this._bucketCount},()=>({duration:0,totalSpeed:0})),this._historyFetchedAt=0)}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibilityChange),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const t=Math.round(e.contentRect.width),i=Math.round(e.contentRect.height);if(t<=0||i<=0)continue;const s=this._layoutMode(this._width,this._height),n=this._layoutMode(t,i);(0===this._width||s!==n||Math.abs(t-this._width)>=18)&&(this._width=t,this._height=i)}}),this._resizeObserver.observe(this)}disconnectedCallback(){var t;document.removeEventListener("visibilitychange",this._onVisibilityChange),null===(t=this._resizeObserver)||void 0===t||t.disconnect(),this._resizeObserver=void 0,super.disconnectedCallback()}shouldUpdate(t){return function(t,e,i){if(1!==t.size||!t.has("hass"))return!0;const s=t.get("hass");if(!s||!e)return!0;if(s.localize!==e.localize||s.themes!==e.themes)return!0;for(const t of i)if(s.states[t]!==e.states[t])return!0;return!1}(t,this.hass,this._entityIds)}updated(t){super.updated(t),this.hass&&this.config&&!document.hidden&&this._maybeFetchHistory()}_layoutMode(t,e){return e>0&&(e<120||t<200)?"tiny":e>0&&e<185?"small":"large"}_readNumeric(t,e){var i,s,n;if(!t)return e;const o=null===(s=null===(i=this.hass)||void 0===i?void 0:i.states)||void 0===s?void 0:s[t];if(o){const e=parseFloat(String(o.state));if(Number.isFinite(e))return this._lastValidValues.set(t,e),e}return null!==(n=this._lastValidValues.get(t))&&void 0!==n?n:e}_updateUnwrappedAvgDeg(t){const e=pt(t);if(null===this._displayAvgDeg)return this._displayAvgDeg=e,e;const i=(e-pt(this._displayAvgDeg)+540)%360-180;let s=this._displayAvgDeg+i;return s<-90&&(s+=360),s>450&&(s-=360),this._displayAvgDeg=s,s}_entryTime(t){const e=t.last_changed||t.last_updated||t.lc||t.lu;return"number"==typeof e?e<1e12?1e3*e:e:new Date(e).getTime()}_maybeFetchHistory(){!1!==this.config.show_history&&this.config.direction_entity&&this.config.speed_entity&&(this._historyFetchInFlight||Date.now()-this._historyFetchedAt<ht||this._fetchHistory(this.config.direction_entity,this.config.speed_entity))}async _fetchHistory(t,e){if(!this.hass||"function"!=typeof this.hass.callApi)return;this._historyFetchInFlight=!0;const i=new Date,s=new Date(i.getTime()-864e5);try{const n=t===e?[t]:[t,e],o=await this.hass.callApi("GET",`history/period/${s.toISOString()}?filter_entity_id=${encodeURIComponent(n.join(","))}&end_time=${i.toISOString()}&minimal_response&no_attributes`);if(Array.isArray(o)&&o.length>0){const s=t=>o.find(e=>e.length>0&&e[0].entity_id===t)||[],n=s(t)||(1===o.length?o[0]:[]),a=t===e?n:s(e);n.length>0&&a.length>0&&this._processHistoryData(n,a,i.getTime())}this._historyFetchedAt=Date.now()}catch(t){console.error("WindCompass: History fetch failed",t),this._historyFetchedAt=Date.now()-24e4}finally{this._historyFetchInFlight=!1}}_processHistoryData(t,e,i){const s=t=>t.map(t=>{var e;return{time:this._entryTime(t),value:parseFloat(String(null!==(e=t.state)&&void 0!==e?e:t.s))}}).filter(t=>Number.isFinite(t.time)&&Number.isFinite(t.value)),n=s(t),o=s(e);if(!n.length||!o.length)return;const a=Array.from({length:this._bucketCount},()=>({duration:0,totalSpeed:0}));let r=0;for(let t=0;t<n.length;t++){const e=n[t],s=t+1<n.length?n[t+1].time:i,l=Math.max(0,(s-e.time)/6e4);if(l<=0)continue;for(;r+1<o.length&&o[r+1].time<=e.time;)r++;const c=Math.max(0,o[r].value),h=pt(e.value),d=Math.min(this._bucketCount-1,Math.floor(h/360*this._bucketCount));a[d].duration+=l,a[d].totalSpeed+=c*l}this._historyData=a}_openMoreInfo(t,e){var i,s;null==e||e.stopPropagation();const n=t||(null===(i=this.config)||void 0===i?void 0:i.speed_entity)||(null===(s=this.config)||void 0===s?void 0:s.direction_entity);n&&this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:n}}))}_handleKeyDown(t,e){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._openMoreInfo(e,t))}_resolveWindLevel(t,e,i,s,n){const o=Math.max(t,e);if(null!==s&&o>=s)return"alert";if(null!==s&&o>=s*n)return"warn";const a=i>0?t/i:0;return a>=.65||e>=.8*i?"strong":a>=.25||t>=12?"moderate":"calm"}_windStatusText(t,e,i){switch(t){case"alert":return i?"Limit erreicht":"Limit reached";case"warn":return i?"Warnung":"Warning";case"strong":return i?"Stark":"Strong";case"moderate":return i?"Mäßig":"Moderate";default:return e<3?i?"Windstill":"Calm":i?"Ruhig":"Light"}}_renderTapeItems(t,e,i){let s=0,n=0;if(!1!==this.config.show_history)for(const t of this._historyData)if(t.duration>0){t.duration>s&&(s=t.duration);const e=t.totalSpeed/t.duration;e>n&&(n=e)}s<=0&&(s=1),n<=0&&(n=1);const o=null!==t?t*e:null,a=i?{0:"N",90:"O",180:"S",270:"W"}:{0:"N",90:"E",180:"S",270:"W"},r=i?{45:"NO",135:"SO",225:"SW",315:"NW"}:{45:"NE",135:"SE",225:"SW",315:"NW"},l=[],c=this._bucketSize/360*100;for(let e=-270;e<=630;e+=this._bucketSize){const i=e/360*100,h=pt(e);if(!1!==this.config.show_history){const e=Math.floor(h/this._bucketSize),a=this._historyData[e];if(a&&a.duration>0){const e=a.totalSpeed/a.duration,r=Math.max(8,e/n*62),h=a.duration/s,d=null!==t&&e>=t,p=!d&&null!==o&&e>=o,u=d?"hist-alert":p?"hist-warn":"hist-normal",m=d||p?.95:.3+.65*h;l.push(L`
            <div
              class="hist-bar ${u}"
              style="left: calc(${i.toFixed(3)}% + 1px); width: max(2px, calc(${c.toFixed(3)}% - 2px)); height: ${r.toFixed(1)}%; opacity: ${m.toFixed(2)};"
            ></div>
          `)}}h%90==0?l.push(L`
          <span class="compass-label cardinal" style="left: ${i.toFixed(3)}%;">${a[h]}</span>
        `):h%45==0?l.push(L`
          <span class="compass-label intercardinal" style="left: ${i.toFixed(3)}%;">${r[h]}</span>
          <span class="compass-tick tick-med" style="left: ${i.toFixed(3)}%;"></span>
        `):h%15==0&&l.push(L`
          <span class="compass-tick tick-min" style="left: ${i.toFixed(3)}%;"></span>
        `)}return l}render(){var t,e,i,s,n,o,a,r,l,c;if(!this.config)return L``;const h=this.config.direction_entity,d=this.config.instant_direction_entity||h,p=this.config.speed_entity,u=this.config.gust_entity,m=this.config.raffstore_limit_entity,f=this.config.rollo_limit_entity,g=this.config.max_speed&&this.config.max_speed>0?this.config.max_speed:30,_=void 0!==this.config.warn_multiplier?Number(this.config.warn_multiplier):.9,b=null!==(t=this._readNumeric(h,0))&&void 0!==t?t:0,y=null!==(e=this._readNumeric(d,b))&&void 0!==e?e:b,$=this._readNumeric(p),v=null!=$?$:0,w=null!==(i=this._readNumeric(u,0))&&void 0!==i?i:0,x=null!==(s=this._readNumeric(m,0))&&void 0!==s?s:0,A=null!==(n=this._readNumeric(f,0))&&void 0!==n?n:0,k=(null===(l=null===(r=null===(a=null===(o=this.hass)||void 0===o?void 0:o.states)||void 0===a?void 0:a[p])||void 0===r?void 0:r.attributes)||void 0===l?void 0:l.unit_of_measurement)||"km/h",S=((null===(c=this.hass)||void 0===c?void 0:c.language)||navigator.language||"de").toLowerCase().startsWith("de"),E=this._updateUnwrappedAvgDeg(b),C=(pt(y)-pt(b)+540)%360-180,M=[x,A].filter(t=>t>0),O=M.length>0?Math.min(...M):null,N=this._resolveWindLevel(v,w,g,O,_),z=dt[N],W=this._windStatusText(N,v,S),P=Math.min(100,Math.max(0,v/g*100)),H=Math.min(100,Math.max(0,w/g*100)),T=x>0?Math.min(100,x/g*100):null,U=A>0?Math.min(100,A/g*100):null,D=this._layoutMode(this._width,this._height),R="tiny"===D,F="small"===D,I=Boolean(this.config.simple_mode),q=function(t,e){return(e?["N","NNO","NO","ONO","O","OSO","SO","SSO","S","SSW","SW","WSW","W","WNW","NW","NNW"]:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"])[Math.round(pt(t)/22.5)%16]}(b,S),j=Math.round(pt(b)),B=-E/360*100,G=50+C/360*100;return L`
      <ha-card
        class="wind-card ${D} ${I?"simple-mode":""} level-${N}"
        role="button"
        tabindex="0"
        aria-label="${this.config.title||"Wind"}"
        @click=${t=>this._openMoreInfo(p||h,t)}
        @keydown=${t=>this._handleKeyDown(t,p||h)}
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
          ${R||I?"":L`
            <div class="header">
              <div class="title">${this.config.title||"Wind"}</div>
              <div class="header-right">
                <div
                  class="metric-pill"
                  title="${S?"Windrichtung":"Wind direction"}"
                  @click=${t=>this._openMoreInfo(h,t)}
                >
                  <ha-icon icon="mdi:compass-outline"></ha-icon>
                  <span>${q} · ${j}°</span>
                </div>
                <div class="wind-status">
                  <span class="dot" style="background: ${z.dotColor};"></span>
                  <span class="status-label">${W}</span>
                </div>
              </div>
            </div>
          `}

          ${I?L`
            <div class="simple-top">
              <div class="speed-reading">
                <span class="speed-val">${void 0!==$?Math.round(v):"--"}</span>
                <span class="speed-unit">${k}</span>
                ${w>0?L`
                  <span class="gust-badge">(${Math.round(w)})</span>
                `:""}
              </div>
              <div class="metric-pill">
                <span class="dot mini-dot" style="background: ${z.dotColor};"></span>
                <span>${q} · ${j}°</span>
              </div>
            </div>
          `:""}

          <!-- Linear Compass Tape Panel -->
          <div
            class="compass-panel"
            @click=${t=>this._openMoreInfo(h,t)}
          >
            <div class="compass-viewport">
              <div class="compass-center-line"></div>
              <div class="compass-marker" style="left: ${G.toFixed(2)}%;"></div>
              <div class="compass-tape" style="transform: translateX(${B.toFixed(3)}%);">
                ${this._renderTapeItems(O,_,S)}
              </div>
            </div>
          </div>

          ${I?"":L`
            <div class="speed-section" @click=${t=>this._openMoreInfo(p,t)}>
              <div class="speed-bar-track">
                ${w>v?L`
                  <div class="speed-bar-gust" style="width: ${H.toFixed(1)}%;"></div>
                `:""}
                <div class="speed-bar-fill fill-${N}" style="width: ${P.toFixed(1)}%;"></div>
                ${null!==T?L`
                  <div
                    class="limit-marker marker-raff ${Math.max(v,w)>=x?"breached":""}"
                    style="left: ${T.toFixed(1)}%;"
                    title="Raffstore: ${Math.round(x)} ${k}"
                  ></div>
                `:""}
                ${null!==U?L`
                  <div
                    class="limit-marker marker-rollo ${Math.max(v,w)>=A?"breached":""}"
                    style="left: ${U.toFixed(1)}%;"
                    title="Rollo: ${Math.round(A)} ${k}"
                  ></div>
                `:""}
              </div>

              <div class="speed-footer">
                <div class="speed-meta">
                  ${w>0?L`
                    <div class="meta-chip" @click=${t=>this._openMoreInfo(u,t)}>
                      <span class="meta-key">${S?"Böen":"Gust"}</span>
                      <span class="meta-val">${Math.round(w)} ${k}</span>
                    </div>
                  `:""}
                  ${!R&&!F&&x>0?L`
                    <div
                      class="meta-chip ${Math.max(v,w)>=x?"chip-alert":""}"
                      @click=${t=>this._openMoreInfo(m,t)}
                    >
                      <span class="meta-key">Raff</span>
                      <span class="meta-val">${Math.round(x)}</span>
                    </div>
                  `:""}
                  ${!R&&!F&&A>0?L`
                    <div
                      class="meta-chip ${Math.max(v,w)>=A?"chip-alert":""}"
                      @click=${t=>this._openMoreInfo(f,t)}
                    >
                      <span class="meta-key">Rollo</span>
                      <span class="meta-val">${Math.round(A)}</span>
                    </div>
                  `:""}
                </div>

                <div class="speed-reading">
                  <span class="speed-val">${void 0!==$?Math.round(v):"--"}</span>
                  <span class="speed-unit">${k}</span>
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
    `}}customElements.get("slick-wind-compass-card")||customElements.define("slick-wind-compass-card",ut);class mt extends at{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){if(!this._config||!this.hass)return;const e={...this._config,...t.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return L``;return L`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${[{name:"title",label:"Titel",selector:{text:{}}},{name:"direction_entity",label:"Windrichtung (Durchschnitt, °)",selector:{entity:{domain:"sensor"}}},{name:"instant_direction_entity",label:"Windrichtung (Aktuell, optional)",selector:{entity:{domain:"sensor"}}},{name:"speed_entity",label:"Windgeschwindigkeit",selector:{entity:{domain:"sensor"}}},{name:"gust_entity",label:"Windböen (optional)",selector:{entity:{domain:"sensor"}}},{name:"max_speed",label:"Skala Maximum",selector:{number:{mode:"box",min:1}}},{name:"raffstore_limit_entity",label:"Raffstore-Limit (optional)",selector:{entity:{domain:["sensor","input_number","number"]}}},{name:"rollo_limit_entity",label:"Rollo-Limit (optional)",selector:{entity:{domain:["sensor","input_number","number"]}}},{name:"warn_multiplier",label:"Warnschwelle (z. B. 0.9 = 90 %)",selector:{number:{mode:"box",min:.1,max:1,step:.05}}},{name:"bucket_size",label:"Historien-Raster (Grad, z. B. 5 oder 10)",selector:{number:{mode:"box",min:5,max:45,step:5}}},{name:"show_history",label:"24h-Windhistorie anzeigen",selector:{boolean:{}}},{name:"simple_mode",label:"Kompakt-Modus (Simple Mode)",selector:{boolean:{}}}]}
        .computeLabel=${t=>t.label||t.name}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}customElements.get("slick-wind-compass-editor")||customElements.define("slick-wind-compass-editor",mt),window.customCards=window.customCards||[],window.customCards.push({type:"slick-wind-compass-card",name:"Slick Wind Compass",preview:!0,description:"Slick linear wind direction compass with 24h history, gust bar, and blind limit alerts."});export{ut as WindCompassCard};
//# sourceMappingURL=wind-compass-card.js.map
