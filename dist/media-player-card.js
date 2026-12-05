/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let o=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const r=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new o(s,t,i)},n=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:a,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:p}=Object,u=globalThis,g=u.trustedTypes,m=g?g.emptyScript:"",b=u.reactiveElementPolyfillSupport,f=(t,e)=>t,_={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!a(t,e),y={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:v};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=y){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:o}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const r=s?.call(this);o?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??y}static _$Ei(){if(this.hasOwnProperty(f("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(f("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(f("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),o=t.litNonce;void 0!==o&&s.setAttribute("nonce",o),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:_).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:_;this._$Em=s;const r=o.fromAttribute(e,t.type);this[s]=r??this._$Ej?.get(s)??r,this._$Em=null}}requestUpdate(t,e,i,s=!1,o){if(void 0!==t){const r=this.constructor;if(!1===s&&(o=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??v)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:o},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==o||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[f("elementProperties")]=new Map,$[f("finalized")]=new Map,b?.({ReactiveElement:$}),(u.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const w=globalThis,x=t=>t,k=w.trustedTypes,A=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,P="?"+E,M=`<${P}>`,C=document,O=()=>C.createComment(""),T=t=>null===t||"object"!=typeof t&&"function"!=typeof t,R=Array.isArray,z="[ \t\n\f\r]",U=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,V=/-->/g,N=/>/g,I=RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,B=/"/g,H=/^(?:script|style|textarea|title)$/i,L=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),j=Symbol.for("lit-noChange"),F=Symbol.for("lit-nothing"),q=new WeakMap,G=C.createTreeWalker(C,129);function W(t,e){if(!R(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(e):e}const K=(t,e)=>{const i=t.length-1,s=[];let o,r=2===e?"<svg>":3===e?"<math>":"",n=U;for(let e=0;e<i;e++){const i=t[e];let a,l,c=-1,d=0;for(;d<i.length&&(n.lastIndex=d,l=n.exec(i),null!==l);)d=n.lastIndex,n===U?"!--"===l[1]?n=V:void 0!==l[1]?n=N:void 0!==l[2]?(H.test(l[2])&&(o=RegExp("</"+l[2],"g")),n=I):void 0!==l[3]&&(n=I):n===I?">"===l[0]?(n=o??U,c=-1):void 0===l[1]?c=-2:(c=n.lastIndex-l[2].length,a=l[1],n=void 0===l[3]?I:'"'===l[3]?B:D):n===B||n===D?n=I:n===V||n===N?n=U:(n=I,o=void 0);const h=n===I&&t[e+1].startsWith("/>")?" ":"";r+=n===U?i+M:c>=0?(s.push(a),i.slice(0,c)+S+i.slice(c)+E+h):i+E+(-2===c?e:h)}return[W(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class Q{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let o=0,r=0;const n=t.length-1,a=this.parts,[l,c]=K(t,e);if(this.el=Q.createElement(l,i),G.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=G.nextNode())&&a.length<n;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(S)){const e=c[r++],i=s.getAttribute(t).split(E),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:o,name:n[2],strings:i,ctor:"."===n[1]?tt:"?"===n[1]?et:"@"===n[1]?it:X}),s.removeAttribute(t)}else t.startsWith(E)&&(a.push({type:6,index:o}),s.removeAttribute(t));if(H.test(s.tagName)){const t=s.textContent.split(E),e=t.length-1;if(e>0){s.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],O()),G.nextNode(),a.push({type:2,index:++o});s.append(t[e],O())}}}else if(8===s.nodeType)if(s.data===P)a.push({type:2,index:o});else{let t=-1;for(;-1!==(t=s.data.indexOf(E,t+1));)a.push({type:7,index:o}),t+=E.length-1}o++}}static createElement(t,e){const i=C.createElement("template");return i.innerHTML=t,i}}function Y(t,e,i=t,s){if(e===j)return e;let o=void 0!==s?i._$Co?.[s]:i._$Cl;const r=T(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(t),o._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=o:i._$Cl=o),void 0!==o&&(e=Y(t,o._$AS(t,e.values),o,s)),e}class Z{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??C).importNode(e,!0);G.currentNode=s;let o=G.nextNode(),r=0,n=0,a=i[0];for(;void 0!==a;){if(r===a.index){let e;2===a.type?e=new J(o,o.nextSibling,this,t):1===a.type?e=new a.ctor(o,a.name,a.strings,this,t):6===a.type&&(e=new st(o,this,t)),this._$AV.push(e),a=i[++n]}r!==a?.index&&(o=G.nextNode(),r++)}return G.currentNode=C,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class J{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=F,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Y(this,t,e),T(t)?t===F||null==t||""===t?(this._$AH!==F&&this._$AR(),this._$AH=F):t!==this._$AH&&t!==j&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>R(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==F&&T(this._$AH)?this._$AA.nextSibling.data=t:this.T(C.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Q.createElement(W(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Z(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=q.get(t.strings);return void 0===e&&q.set(t.strings,e=new Q(t)),e}k(t){R(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const o of t)s===e.length?e.push(i=new J(this.O(O()),this.O(O()),this,this.options)):i=e[s],i._$AI(o),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class X{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,o){this.type=1,this._$AH=F,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=F}_$AI(t,e=this,i,s){const o=this.strings;let r=!1;if(void 0===o)t=Y(this,t,e,0),r=!T(t)||t!==this._$AH&&t!==j,r&&(this._$AH=t);else{const s=t;let n,a;for(t=o[0],n=0;n<o.length-1;n++)a=Y(this,s[i+n],e,n),a===j&&(a=this._$AH[n]),r||=!T(a)||a!==this._$AH[n],a===F?t=F:t!==F&&(t+=(a??"")+o[n+1]),this._$AH[n]=a}r&&!s&&this.j(t)}j(t){t===F?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends X{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===F?void 0:t}}class et extends X{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==F)}}class it extends X{constructor(t,e,i,s,o){super(t,e,i,s,o),this.type=5}_$AI(t,e=this){if((t=Y(this,t,e,0)??F)===j)return;const i=this._$AH,s=t===F&&i!==F||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==F&&(i===F||s);s&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class st{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Y(this,t)}}const ot=w.litHtmlPolyfillSupport;ot?.(Q,J),(w.litHtmlVersions??=[]).push("3.3.2");const rt=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class nt extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let o=s._$litPart$;if(void 0===o){const t=i?.renderBefore??null;s._$litPart$=o=new J(e.insertBefore(O(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}}nt._$litElement$=!0,nt.finalized=!0,rt.litElementHydrateSupport?.({LitElement:nt});const at=rt.litElementPolyfillSupport;at?.({LitElement:nt}),(rt.litElementVersions??=[]).push("4.2.2");const lt=/^[a-z_]+\.[a-z0-9_]+$/;function ct(t,e=new Set){return"string"==typeof t?lt.test(t)&&e.add(t):Array.isArray(t)?t.forEach(t=>ct(t,e)):t&&"object"==typeof t&&Object.values(t).forEach(t=>ct(t,e)),e}const dt=new Map,ht=new Map;function pt(t,e,i){const s=t/255,o=e/255,r=i/255,n=Math.max(s,o,r),a=Math.min(s,o,r),l=(n+a)/2;if(n===a)return[0,0,l];const c=n-a;let d=0;return d=n===s?((o-r)/c+(o<r?6:0))/6:n===o?((r-s)/c+2)/6:((s-o)/c+4)/6,[360*d,l>.5?c/(2-n-a):c/(n+a),l]}function ut(t,e,i){const[s,o]=pt(t,e,i),r=Math.round(s),n=(r+26)%360,a=o<.08,l=a?10:Math.round(Math.min(48,Math.max(22,100*o*.65))),c=a?12:Math.round(Math.min(78,Math.max(42,100*o*1.08))),d=a?10:Math.round(Math.min(62,Math.max(28,100*o*.85))),h=a?8:Math.round(Math.min(82,Math.max(46,100*o*1.12))),p=a?8:Math.round(Math.min(62,Math.max(28,100*o*.85))),u=a?12:Math.round(Math.min(80,Math.max(44,100*o))),g=a?14:Math.round(Math.min(88,Math.max(58,100*o*1.15)));return{surface:`hsl(${r}, ${l}%, 17%)`,primaryGlow:`hsl(${r}, ${c}%, 42%)`,secondaryGlow:`hsl(${n}, ${d}%, 32%)`,accent:`hsl(${r}, ${g}%, 68%)`,iconBg:`hsl(${r}, ${h}%, 44%)`,pillBg:`hsla(${r}, ${p}%, 19%, 0.88)`,pillBorder:`hsla(${r}, ${u}%, 62%, 0.56)`,dotColor:`hsl(${r}, ${g}%, 72%)`}}function gt(t,e){var i;if(!t)return null;if(dt.has(t))return null!==(i=dt.get(t))&&void 0!==i?i:null;const s=ht.get(t);if(s)return s.add(e),null;const o=new Set([e]);ht.set(t,o);const r=new Image;t.startsWith("/")||t.startsWith("data:")||(r.crossOrigin="anonymous");const n=e=>{const i=ht.get(t);if(ht.delete(t),dt.size>=24){const t=dt.keys().next().value;void 0!==t&&dt.delete(t)}dt.set(t,e),e&&i&&i.forEach(t=>t())};return r.onload=()=>{try{n(function(t){const e=24,i=document.createElement("canvas");i.width=e,i.height=e;const s=i.getContext("2d",{willReadFrequently:!0});if(!s)return null;s.drawImage(t,0,0,e,e);const o=s.getImageData(0,0,e,e).data,r=new Map;let n=0,a=0,l=0,c=0;for(let t=0;t<o.length;t+=4){if(o[t+3]<128)continue;const e=o[t],i=o[t+1],s=o[t+2];n+=e,a+=i,l+=s,c+=1;const[,d,h]=pt(e,i,s);if(h<.08||h>.92)continue;const p=e>>4<<8|i>>4<<4|s>>4,u=r.get(p);u?(u.count+=1,u.r+=e,u.g+=i,u.b+=s,u.satSum+=d):r.set(p,{count:1,r:e,g:i,b:s,satSum:d})}let d=-1,h=null;for(const t of r.values()){const e=t.satSum/t.count,i=t.count*(.35+2.4*e);i>d&&(d=i,h=t)}return h?ut(Math.round(h.r/h.count),Math.round(h.g/h.count),Math.round(h.b/h.count)):c>0?ut(Math.round(n/c),Math.round(a/c),Math.round(l/c)):null}(r))}catch{n(null)}},r.onerror=()=>n(null),r.src=t,null}console.info("%c MEDIA-PLAYER-CARD %c 0.3.0 ","color: white; background: #1db954; font-weight: 700;","color: #1db954; background: white; font-weight: 700;");const mt=1,bt=2,ft=4,_t=8,vt=16,yt=32,$t=128,wt=256,xt=1024,kt=2048,At=4096,St=16384,Et=32768,Pt=262144,Mt={base:"#19332b",primaryGlow:"#247a5b",primaryOpacity:.78,secondaryGlow:"#205963",secondaryOpacity:.55,accent:"#6be3a8",dotColor:"#8fe3b0"},Ct={base:"#1f2630",primaryGlow:"#324052",primaryOpacity:.65,secondaryGlow:"#273342",secondaryOpacity:.45,accent:"#cfd8e3",dotColor:"#cfd8e3"},Ot={base:"#333a43",primaryGlow:"#596575",primaryOpacity:.64,secondaryGlow:"#434d5b",secondaryOpacity:.45,accent:"#cfd8e3",dotColor:"#cfd8e3"},Tt={base:"#1b2128",primaryGlow:"#2d3744",primaryOpacity:.52,secondaryGlow:"#222b36",secondaryOpacity:.36,accent:"#7c8b9c",dotColor:"rgba(255, 255, 255, 0.42)"};function Rt(t){if(!Number.isFinite(t)||t<0)return"0:00";const e=Math.floor(t),i=Math.floor(e/3600),s=Math.floor(e%3600/60),o=e%60;return i>0?`${i}:${String(s).padStart(2,"0")}:${String(o).padStart(2,"0")}`:`${s}:${String(o).padStart(2,"0")}`}function zt(t,e,i){return Math.min(i,Math.max(e,t))}class Ut extends nt{constructor(){super(...arguments),this._selectedEntity="",this._entityIds=new Set,this._artTick=0,this._sourceMenuOpen=!1,this._width=0,this._height=0,this._progressFillEl=null,this._progressKnobEl=null,this._elapsedEl=null,this._remainingEl=null,this._scrubbing=!1,this._scrubPct=0,this._draggingVolume=!1,this._dragVolumeVal=0,this._lastVolumeSentAt=0,this._onVisibilityChange=()=>{document.hidden?this._stopProgressTimer():this.isConnected&&(this._syncProgressDom(),this._scheduleProgressTick())}}static get properties(){return{hass:{attribute:!1},config:{state:!0},_selectedEntity:{state:!0},_artTick:{state:!0},_sourceMenuOpen:{state:!0},_width:{state:!0},_height:{state:!0},_scrubbing:{state:!0},_scrubPct:{state:!0},_draggingVolume:{state:!0},_dragVolumeVal:{state:!0}}}static getConfigElement(){return document.createElement("slick-media-player-card-editor")}static getStubConfig(t){let e="";if(null==t?void 0:t.states){const i=Object.keys(t.states).filter(t=>t.startsWith("media_player."));e=i.find(e=>"playing"===t.states[e].state)||i.find(e=>"unavailable"!==t.states[e].state)||i[0]||""}return{type:"custom:slick-media-player-card",entity:e,use_art_colors:!0,show_progress:!0,show_volume:!0,show_controls:!0,show_source:!0}}getCardSize(){return 4}getGridOptions(){return{rows:4,columns:12,min_rows:2,min_columns:4}}getLayoutOptions(){return{grid_rows:4,grid_columns:4,grid_min_rows:2,grid_min_columns:2}}setConfig(t){var e;if(!t||!t.entity&&!(Array.isArray(t.entities)&&t.entities.length>0))throw new Error("You need to define a media_player entity");const i=t.entity||(null===(e=t.entities)||void 0===e?void 0:e[0])||"",s={use_art_colors:!0,show_progress:!0,show_volume:!0,show_controls:!0,show_source:!0,...t,entity:i},o=this._playerListFromConfig(s);this._selectedEntity&&o.includes(this._selectedEntity)||(this._selectedEntity=i),this.config=s,this._entityIds=ct(this.config)}_playerListFromConfig(t){const e=new Set;if(t.entity&&e.add(t.entity),Array.isArray(t.entities))for(const i of t.entities)"string"==typeof i&&i.includes(".")&&e.add(i);return[...e]}_activeEntityId(){var t;return this._selectedEntity||(null===(t=this.config)||void 0===t?void 0:t.entity)||""}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibilityChange),this._resizeObserver=new ResizeObserver(t=>{for(const e of t){const t=Math.round(e.contentRect.width),i=Math.round(e.contentRect.height);if(t<=0||i<=0)continue;const s=this._layoutMode(this._width,this._height),o=this._layoutMode(t,i);(0===this._width||s!==o||Math.abs(t-this._width)>=24)&&(this._width=t,this._height=i)}}),this._resizeObserver.observe(this)}disconnectedCallback(){var t;document.removeEventListener("visibilitychange",this._onVisibilityChange),this._stopProgressTimer(),null===(t=this._resizeObserver)||void 0===t||t.disconnect(),this._resizeObserver=void 0,super.disconnectedCallback()}shouldUpdate(t){return function(t,e,i){if(1!==t.size||!t.has("hass"))return!0;const s=t.get("hass");if(!s||!e)return!0;if(s.localize!==e.localize||s.themes!==e.themes)return!0;for(const t of i)if(s.states[t]!==e.states[t])return!0;return!1}(t,this.hass,this._entityIds)}updated(){this._progressFillEl=this.renderRoot.querySelector("#progress-fill"),this._progressKnobEl=this.renderRoot.querySelector("#progress-knob"),this._elapsedEl=this.renderRoot.querySelector("#time-elapsed"),this._remainingEl=this.renderRoot.querySelector("#time-remaining"),this._syncProgressDom(),this._scheduleProgressTick()}_layoutMode(t,e){return e>0&&(e<115||t<210)?"tiny":e>0&&e<210?"small":"large"}_computeCurrentPosition(t){if(!(null==t?void 0:t.attributes))return{pos:0,duration:0};const e=Number(t.attributes.media_duration);if(!Number.isFinite(e)||e<=0)return{pos:0,duration:0};const i=Number(t.attributes.media_position);let s=Number.isFinite(i)?i:0;if("playing"===t.state&&"string"==typeof t.attributes.media_position_updated_at){const e=Date.parse(t.attributes.media_position_updated_at);Number.isFinite(e)&&(s+=Math.max(0,(Date.now()-e)/1e3))}return{pos:zt(s,0,e),duration:e}}_syncProgressDom(){var t,e;if(this._scrubbing)return;const i=null===(e=null===(t=this.hass)||void 0===t?void 0:t.states)||void 0===e?void 0:e[this._activeEntityId()],{pos:s,duration:o}=this._computeCurrentPosition(i);if(o<=0)return;const r=zt(s/o*100,0,100);this._progressFillEl&&(this._progressFillEl.style.width=`${r.toFixed(2)}%`),this._progressKnobEl&&(this._progressKnobEl.style.left=`${r.toFixed(2)}%`),this._elapsedEl&&(this._elapsedEl.textContent=Rt(s)),this._remainingEl&&(this._remainingEl.textContent=`-${Rt(Math.max(0,o-s))}`)}_stopProgressTimer(){void 0!==this._progressTimer&&(window.clearTimeout(this._progressTimer),this._progressTimer=void 0)}_scheduleProgressTick(){var t,e,i,s;if(this._stopProgressTimer(),!this.isConnected||document.hidden||this._scrubbing||!1===(null===(t=this.config)||void 0===t?void 0:t.show_progress))return;const o=null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[this._activeEntityId()];if(!o||"playing"!==o.state)return;const r=Number(null===(s=o.attributes)||void 0===s?void 0:s.media_duration);if(!Number.isFinite(r)||r<=0)return;const n=1e3-Date.now()%1e3+20;this._progressTimer=window.setTimeout(()=>{this._syncProgressDom(),this._scheduleProgressTick()},Math.max(80,n))}_resolveArtworkUrl(t){var e,i;const s=null===(e=null==t?void 0:t.attributes)||void 0===e?void 0:e.entity_picture_local;if("string"==typeof s&&""!==s.trim())return s.trim();const o=null===(i=null==t?void 0:t.attributes)||void 0===i?void 0:i.entity_picture;return"string"==typeof o&&""!==o.trim()?o.trim():""}_resolveSurface(t,e){if("playing"===t||"buffering"===t){const t=!1!==this.config.use_art_colors&&Boolean(e),i=t?gt(e,()=>{this.isConnected&&(this._artTick+=1)}):null;return i?{base:i.surface,primaryGlow:i.primaryGlow,primaryOpacity:.82,secondaryGlow:i.secondaryGlow,secondaryOpacity:.56,accent:i.accent,dotColor:i.dotColor}:t?Ct:Mt}return"paused"===t?Ot:Tt}_callMediaService(t,e={},i){null==i||i.stopPropagation();const s=this._activeEntityId();this.hass&&s&&this.hass.callService("media_player",t,{entity_id:s,...e})}_openMoreInfo(t,e){null==e||e.stopPropagation();const i=t||this._activeEntityId();i&&this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:i}}))}_handleKeyDown(t,e){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),e())}_togglePlayPause(t,e){var i;null==e||e.stopPropagation();const s=Number(null===(i=t.attributes)||void 0===i?void 0:i.supported_features)||0;"playing"===t.state?s&mt?this._callMediaService("media_pause"):s&At?this._callMediaService("media_stop"):this._callMediaService("media_play_pause"):s&St?this._callMediaService("media_play"):this._callMediaService("media_play_pause")}_cycleRepeat(t,e){var i;null==e||e.stopPropagation();const s=String((null===(i=t.attributes)||void 0===i?void 0:i.repeat)||"off"),o="off"===s?"all":"all"===s?"one":"off";this._callMediaService("repeat_set",{repeat:o})}_toggleShuffle(t,e){var i;null==e||e.stopPropagation();const s=Boolean(null===(i=t.attributes)||void 0===i?void 0:i.shuffle);this._callMediaService("shuffle_set",{shuffle:!s})}_togglePower(t,e){null==e||e.stopPropagation();const i="off"===t.state||"standby"===t.state;this._callMediaService(i?"turn_on":"turn_off")}_selectSource(t,e){e.stopPropagation(),this._sourceMenuOpen=!1,this._callMediaService("select_source",{source:t})}_toggleGroupMember(t,e,i){var s;i.stopPropagation();const o=this._activeEntityId();if(!o||t===o)return;(Array.isArray(null===(s=e.attributes)||void 0===s?void 0:s.group_members)?e.attributes.group_members:[]).includes(t)?this.hass.callService("media_player","unjoin",{entity_id:t}):this.hass.callService("media_player","join",{entity_id:o,group_members:[t]})}_runPreset(t,e){if(e.stopPropagation(),this.hass){if(t.service){const[e,i]=t.service.split(".");return void(e&&i&&this.hass.callService(e,i,{entity_id:this._activeEntityId(),...t.service_data||{}}))}t.media_content_id&&this._callMediaService("play_media",{media_content_id:t.media_content_id,media_content_type:t.media_content_type||"music"})}}_pctFromPointer(t,e){const i=e.getBoundingClientRect();return i.width<=0?0:zt((t.clientX-i.left)/i.width*100,0,100)}_onProgressDown(t,e){var i;if(!e)return;t.stopPropagation();const s=t.currentTarget;null===(i=s.setPointerCapture)||void 0===i||i.call(s,t.pointerId),this._scrubbing=!0,this._stopProgressTimer(),this._scrubPct=this._pctFromPointer(t,s)}_onProgressMove(t){if(!this._scrubbing)return;t.stopPropagation();const e=t.currentTarget;this._scrubPct=this._pctFromPointer(t,e)}_onProgressUp(t,e){var i;if(!this._scrubbing)return;t.stopPropagation();const s=t.currentTarget,o=this._pctFromPointer(t,s);if(null===(i=s.releasePointerCapture)||void 0===i||i.call(s,t.pointerId),this._scrubbing=!1,this._scrubPct=o,e>0){const t=o/100*e;this._callMediaService("media_seek",{seek_position:Math.round(10*t)/10})}this._scheduleProgressTick()}_onVolumeDown(t){var e;t.stopPropagation();const i=t.currentTarget;null===(e=i.setPointerCapture)||void 0===e||e.call(i,t.pointerId);const s=this._pctFromPointer(t,i)/100;this._draggingVolume=!0,this._dragVolumeVal=s,this._sendVolumeThrottled(s,!0)}_onVolumeMove(t){if(!this._draggingVolume)return;t.stopPropagation();const e=t.currentTarget,i=this._pctFromPointer(t,e)/100;this._dragVolumeVal=i,this._sendVolumeThrottled(i,!1)}_onVolumeUp(t){var e;if(!this._draggingVolume)return;t.stopPropagation();const i=t.currentTarget,s=this._pctFromPointer(t,i)/100;null===(e=i.releasePointerCapture)||void 0===e||e.call(i,t.pointerId),this._draggingVolume=!1,this._dragVolumeVal=s,this._sendVolumeThrottled(s,!0)}_sendVolumeThrottled(t,e){const i=Date.now();!e&&i-this._lastVolumeSentAt<120||(this._lastVolumeSentAt=i,this._callMediaService("volume_set",{volume_level:Math.round(100*zt(t,0,1))/100}))}_stateLabel(t,e){switch(t){case"playing":return e?"Spielt":"Playing";case"paused":return e?"Pausiert":"Paused";case"buffering":return e?"Lädt…":"Buffering…";case"off":return e?"Aus":"Off";case"standby":return"Standby";case"unavailable":return e?"Nicht verfügbar":"Unavailable";default:return e?"Bereit":"Idle"}}_volumeIcon(t,e){return e||t<=.001?"mdi:volume-off":t<.35?"mdi:volume-low":t<.7?"mdi:volume-medium":"mdi:volume-high"}render(){var t,e,i,s,o,r,n,a,l,c,d,h,p;if(!this.config||!this.hass)return L``;const u=this._activeEntityId(),g=u?this.hass.states[u]:void 0,m=(this.hass.language||navigator.language||"de").toLowerCase().startsWith("de"),b=(null==g?void 0:g.state)||"unavailable",f="playing"===b,_="paused"===b,v=f||_||"buffering"===b,y=Number(null===(t=null==g?void 0:g.attributes)||void 0===t?void 0:t.supported_features)||0,$=this._resolveArtworkUrl(g),w=this._resolveSurface(b,$),x=this._playerListFromConfig(this.config),k=this.config.name||String((null===(e=null==g?void 0:g.attributes)||void 0===e?void 0:e.friendly_name)||u.replace(/^media_player\./,"").replace(/_/g," ")),A="string"==typeof(null===(i=null==g?void 0:g.attributes)||void 0===i?void 0:i.media_title)?g.attributes.media_title.trim():"",S="string"==typeof(null===(s=null==g?void 0:g.attributes)||void 0===s?void 0:s.media_artist)?g.attributes.media_artist.trim():"",E="string"==typeof(null===(o=null==g?void 0:g.attributes)||void 0===o?void 0:o.media_album_name)?g.attributes.media_album_name.trim():"",P="string"==typeof(null===(r=null==g?void 0:g.attributes)||void 0===r?void 0:r.source)?g.attributes.source.trim():"string"==typeof(null===(n=null==g?void 0:g.attributes)||void 0===n?void 0:n.app_name)?g.attributes.app_name.trim():"",M=Array.isArray(null===(a=null==g?void 0:g.attributes)||void 0===a?void 0:a.source_list)?g.attributes.source_list.filter(t=>"string"==typeof t&&""!==t.trim()):[],{pos:C,duration:O}=this._computeCurrentPosition(g),T=this._scrubbing?this._scrubPct/100*O:C,R=this._scrubbing?this._scrubPct:O>0?zt(C/O*100,0,100):0,z=Boolean(y&bt)&&O>0,U=Boolean(y&vt),V=Boolean(y&yt),N=Boolean(y&(St|mt|At)),I=Boolean(y&Et),D=Boolean(y&Pt),B=Boolean(y&ft),H=Boolean(y&xt),j=Boolean(y&_t),F=Boolean(y&($t|wt)),q=Boolean(y&kt)&&M.length>0,G="number"==typeof(null===(l=null==g?void 0:g.attributes)||void 0===l?void 0:l.volume_level)?zt(g.attributes.volume_level,0,1):0,W=this._draggingVolume?this._dragVolumeVal:G,K=Boolean(null===(c=null==g?void 0:g.attributes)||void 0===c?void 0:c.is_volume_muted),Q=Boolean(null===(d=null==g?void 0:g.attributes)||void 0===d?void 0:d.shuffle),Y=String((null===(h=null==g?void 0:g.attributes)||void 0===h?void 0:h.repeat)||"off"),Z=this._layoutMode(this._width,this._height),J="tiny"===Z,X="small"===Z,tt=!1!==this.config.show_progress&&O>0&&!J,et=!1!==this.config.show_controls&&!J,it=!1!==this.config.show_volume&&(B||H)&&!J,st=!1!==this.config.show_source&&(Boolean(P)||q),ot=(this.config.group_entities||[]).filter(t=>t!==u&&Boolean(this.hass.states[t])),rt=Array.isArray(null===(p=null==g?void 0:g.attributes)||void 0===p?void 0:p.group_members)?g.attributes.group_members:[],nt=Array.isArray(this.config.presets)?this.config.presets:[],at=!J&&!X&&(ot.length>0||nt.length>0),lt=A||(v?k:this._stateLabel(b,m)),ct=A?[S,J||X?"":E].filter(Boolean).join(" · "):v?"":k;return L`
      <ha-card
        class="media-card ${Z} state-${f?"playing":_?"paused":"inactive"}"
        style="--media-accent: ${w.accent};"
      >
        <div class="bg-layer" style="background-color: ${w.base};">
          <div
            class="glow glow-primary"
            style="background-color: ${w.primaryGlow}; opacity: ${w.primaryOpacity};"
          ></div>
          <div
            class="glow glow-secondary"
            style="background-color: ${w.secondaryGlow}; opacity: ${w.secondaryOpacity};"
          ></div>
        </div>

        <div class="container">
          <!-- TOP HEADER BAR -->
          ${J?"":L`
            <div class="header">
              <div class="header-left">
                ${x.length>1?L`
                  <div class="player-switcher">
                    ${x.map(t=>{var e;const i=this.hass.states[t],s="playing"===(null==i?void 0:i.state),o=String((null===(e=null==i?void 0:i.attributes)||void 0===e?void 0:e.friendly_name)||t.replace(/^media_player\./,""));return L`
                        <button
                          type="button"
                          class="player-pill ${t===u?"selected":""}"
                          @click=${e=>{e.stopPropagation(),this._selectedEntity=t,this._sourceMenuOpen=!1}}
                        >
                          ${s?L`<span class="mini-live-dot"></span>`:""}
                          <span>${o}</span>
                        </button>
                      `})}
                  </div>
                `:L`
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
                ${st&&(P||q)?L`
                  <button
                    type="button"
                    class="metric-pill ${q?"clickable":""}"
                    title="${m?"Quelle wählen":"Select source"}"
                    @click=${t=>{t.stopPropagation(),q&&(this._sourceMenuOpen=!this._sourceMenuOpen)}}
                  >
                    <ha-icon icon="mdi:cast-audio"></ha-icon>
                    <span>${P||(m?"Quelle":"Source")}</span>
                  </button>
                `:""}

                <div class="media-status">
                  <span class="dot" style="background: ${w.dotColor};"></span>
                  <span>${this._stateLabel(b,m)}</span>
                </div>

                ${F?L`
                  <button
                    type="button"
                    class="icon-btn power-btn ${"off"===b?"is-off":""}"
                    title="${"off"===b?m?"Einschalten":"Turn on":m?"Ausschalten":"Turn off"}"
                    aria-label="${"off"===b?"Turn on":"Turn off"}"
                    @click=${t=>g&&this._togglePower(g,t)}
                  >
                    <ha-icon icon="mdi:power"></ha-icon>
                  </button>
                `:""}
              </div>
            </div>
          `}

          <!-- SOURCE PICKER OVERLAY (on tap of source pill) -->
          ${this._sourceMenuOpen&&q?L`
            <div class="source-drawer" @click=${t=>t.stopPropagation()}>
              ${M.map(t=>L`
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
              class="artwork ${$?"has-art":"no-art"} ${f?"playing":""}"
              role="button"
              tabindex="0"
              aria-label="${lt}"
              @click=${t=>this._openMoreInfo(u,t)}
              @keydown=${t=>this._handleKeyDown(t,()=>this._openMoreInfo(u))}
            >
              ${$?L`
                <img class="artwork-img" src="${$}" alt="" loading="lazy" />
              `:L`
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
              ${ct?L`<div class="track-sub">${ct}</div>`:""}
            </div>

            ${J&&g&&N?L`
              <div class="tiny-actions">
                <button
                  type="button"
                  class="play-btn tiny-play"
                  aria-label="${f?"Pause":"Play"}"
                  @click=${t=>this._togglePlayPause(g,t)}
                >
                  <ha-icon icon="${f?"mdi:pause":"mdi:play"}"></ha-icon>
                </button>
                ${V?L`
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

          <!-- LIVE SEEKABLE PROGRESS BAR -->
          ${tt?L`
            <div class="progress-wrap">
              <div
                class="progress-track ${z?"seekable":""}"
                @pointerdown=${t=>this._onProgressDown(t,z)}
                @pointermove=${t=>this._onProgressMove(t)}
                @pointerup=${t=>this._onProgressUp(t,O)}
                @pointercancel=${t=>this._onProgressUp(t,O)}
              >
                <div class="progress-rail">
                  <div class="progress-fill" id="progress-fill" style="width: ${R.toFixed(2)}%;"></div>
                </div>
                ${z?L`
                  <div class="progress-knob ${this._scrubbing?"active":""}" id="progress-knob" style="left: ${R.toFixed(2)}%;"></div>
                `:""}
              </div>
              <div class="progress-times">
                <span id="time-elapsed">${Rt(T)}</span>
                <span id="time-remaining">-${Rt(Math.max(0,O-T))}</span>
              </div>
            </div>
          `:""}

          <!-- GLASS CONTROL DECK (Transport + Volume) -->
          ${(et||it)&&g?L`
            <div class="control-deck ${X?"compact":""}">
              ${et?L`
                <div class="transport-row">
                  ${I&&!X?L`
                    <button
                      type="button"
                      class="icon-btn sub-btn ${Q?"is-active":""}"
                      title="Shuffle"
                      aria-label="Shuffle"
                      @click=${t=>this._toggleShuffle(g,t)}
                    >
                      <ha-icon icon="${Q?"mdi:shuffle-variant":"mdi:shuffle-disabled"}"></ha-icon>
                    </button>
                  `:""}

                  ${U?L`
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

                  ${N?L`
                    <button
                      type="button"
                      class="play-btn ${f?"is-playing":""}"
                      title="${f?"Pause":"Play"}"
                      aria-label="${f?"Pause":"Play"}"
                      @click=${t=>this._togglePlayPause(g,t)}
                    >
                      <ha-icon icon="${f?"mdi:pause":"mdi:play"}"></ha-icon>
                    </button>
                  `:""}

                  ${V?L`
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

                  ${D&&!X?L`
                    <button
                      type="button"
                      class="icon-btn sub-btn ${"off"!==Y?"is-active":""}"
                      title="Repeat"
                      aria-label="Repeat"
                      @click=${t=>this._cycleRepeat(g,t)}
                    >
                      <ha-icon icon="${"one"===Y?"mdi:repeat-once":"all"===Y?"mdi:repeat":"mdi:repeat-off"}"></ha-icon>
                    </button>
                  `:""}
                </div>
              `:""}

              ${et&&it?L`<div class="deck-divider"></div>`:""}

              ${it?L`
                <div class="volume-row">
                  <button
                    type="button"
                    class="icon-btn vol-btn ${K?"is-muted":""}"
                    title="${K?m?"Ton an":"Unmute":m?"Stumm":"Mute"}"
                    aria-label="Mute"
                    @click=${t=>j&&this._callMediaService("volume_mute",{is_volume_muted:!K},t)}
                  >
                    <ha-icon icon="${this._volumeIcon(W,K)}"></ha-icon>
                  </button>

                  ${B?L`
                    <div
                      class="vol-track"
                      role="slider"
                      aria-label="Volume"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-valuenow="${Math.round(100*W)}"
                      @pointerdown=${t=>this._onVolumeDown(t)}
                      @pointermove=${t=>this._onVolumeMove(t)}
                      @pointerup=${t=>this._onVolumeUp(t)}
                      @pointercancel=${t=>this._onVolumeUp(t)}
                    >
                      <div class="vol-rail">
                        <div class="vol-fill ${K?"muted":""}" style="width: ${(100*W).toFixed(1)}%;"></div>
                      </div>
                      <div class="vol-knob ${this._draggingVolume?"active":""}" style="left: ${(100*W).toFixed(1)}%;"></div>
                    </div>
                    <span class="vol-pct">${Math.round(100*W)}%</span>
                  `:L`
                    <div class="vol-steps">
                      <button type="button" class="icon-btn" aria-label="Volume down" @click=${t=>this._callMediaService("volume_down",{},t)}>
                        <ha-icon icon="mdi:minus"></ha-icon>
                      </button>
                      <button type="button" class="icon-btn" aria-label="Volume up" @click=${t=>this._callMediaService("volume_up",{},t)}>
                        <ha-icon icon="mdi:plus"></ha-icon>
                      </button>
                    </div>
                  `}
                </div>
              `:""}
            </div>
          `:""}

          <!-- OPTIONAL FOOTER: SPEAKER GROUPS & QUICK PRESETS -->
          ${at&&g?L`
            <div class="extras-row">
              ${ot.map(t=>{var e;const i=this.hass.states[t],s=String((null===(e=null==i?void 0:i.attributes)||void 0===e?void 0:e.friendly_name)||t.replace(/^media_player\./,"")),o=rt.includes(t);return L`
                  <button
                    type="button"
                    class="extra-chip ${o?"joined":""}"
                    @click=${e=>this._toggleGroupMember(t,g,e)}
                  >
                    <ha-icon icon="${o?"mdi:speaker-multiple":"mdi:speaker"}"></ha-icon>
                    <span>${s}</span>
                  </button>
                `})}
              ${nt.map(t=>L`
                <button
                  type="button"
                  class="extra-chip preset-chip"
                  @click=${e=>this._runPreset(t,e)}
                >
                  ${t.icon?L`<ha-icon icon="${t.icon}"></ha-icon>`:""}
                  <span>${t.name}</span>
                </button>
              `)}
            </div>
          `:""}
        </div>
      </ha-card>
    `}static get styles(){return r`
      :host {
        display: block;
        width: 100%;
        height: 100%;
        isolation: isolate;
      }

      ha-card.media-card {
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
        container-type: inline-size;
      }

      /* Surface & layered radial glow masks (aligned with Slick suite) */
      .bg-layer {
        position: absolute;
        inset: 0;
        z-index: 0;
        transition: background-color 0.65s ease;
      }
      .bg-layer::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.24));
      }
      .glow {
        position: absolute;
        inset: 0;
        transition: background-color 0.65s ease, opacity 0.65s ease;
      }
      .glow-primary {
        -webkit-mask-image: radial-gradient(74% 66% at 14% 12%, #000 12%, transparent 100%);
        mask-image: radial-gradient(74% 66% at 14% 12%, #000 12%, transparent 100%);
      }
      .glow-secondary {
        -webkit-mask-image: radial-gradient(70% 60% at 90% 92%, #000 10%, transparent 100%);
        mask-image: radial-gradient(70% 60% at 90% 92%, #000 10%, transparent 100%);
      }

      .container {
        position: relative;
        z-index: 1;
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

      /* Dead-center <ha-icon> everywhere */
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
        font-size: clamp(0.78rem, 3.2cqi, 1.02rem);
        font-weight: 500;
        opacity: 0.92;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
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
        transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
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
        gap: 7px;
        flex: 0 0 auto;
      }
      .metric-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 8px;
        border-radius: 999px;
        border: none;
        background: rgba(0, 0, 0, 0.24);
        color: rgba(255, 255, 255, 0.88);
        font-family: inherit;
        font-size: clamp(0.58rem, 2cqi, 0.72rem);
        font-weight: 400;
        white-space: nowrap;
        max-width: 110px;
      }
      .metric-pill span {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .metric-pill.clickable {
        cursor: pointer;
      }
      .metric-pill.clickable:hover {
        background: rgba(255, 255, 255, 0.16);
      }
      .metric-pill ha-icon {
        --mdc-icon-size: 13px;
        width: 13px;
        height: 13px;
        opacity: 0.8;
      }
      .media-status {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: clamp(0.64rem, 2.2cqi, 0.8rem);
        font-weight: 500;
        white-space: nowrap;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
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
        background: rgba(0, 0, 0, 0.36);
        border: 1px solid rgba(255, 255, 255, 0.14);
        max-height: 88px;
        overflow-y: auto;
      }
      .source-chip {
        padding: 4px 10px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.08);
        color: rgba(255, 255, 255, 0.86);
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
        min-height: 0;
        min-width: 0;
        overflow: hidden;
      }
      .artwork {
        position: relative;
        height: 100%;
        max-height: clamp(48px, 16cqi, 70px);
        width: auto;
        aspect-ratio: 1 / 1;
        border-radius: 13px;
        flex: 0 0 auto;
        overflow: hidden;
        cursor: pointer;
        background: rgba(0, 0, 0, 0.28);
        border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: 0 5px 14px rgba(0, 0, 0, 0.34);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.25s ease, box-shadow 0.3s ease;
      }
      .artwork.playing {
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.42);
      }
      .artwork-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .artwork-placeholder {
        --mdc-icon-size: clamp(22px, 7cqi, 32px);
        width: clamp(22px, 7cqi, 32px);
        height: clamp(22px, 7cqi, 32px);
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
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.32);
      }
      .track-title {
        font-size: clamp(0.95rem, 4.2cqi, 1.34rem);
        font-weight: 400;
        line-height: 1.2;
        letter-spacing: -0.015em;
        color: rgba(255, 255, 255, 0.98);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .track-sub {
        font-size: clamp(0.7rem, 2.6cqi, 0.88rem);
        font-weight: 300;
        color: rgba(255, 255, 255, 0.78);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* Live Seekable Progress Bar */
      .progress-wrap {
        display: flex;
        flex-direction: column;
        gap: 2px;
        flex: 0 0 auto;
      }
      .progress-track {
        position: relative;
        height: 12px;
        display: flex;
        align-items: center;
        touch-action: none;
      }
      .progress-track.seekable {
        cursor: pointer;
      }
      .progress-rail {
        width: 100%;
        height: 4px;
        border-radius: 2px;
        background: rgba(255, 255, 255, 0.18);
        overflow: hidden;
      }
      .progress-fill {
        height: 100%;
        background: var(--media-accent, #8fe3b0);
        border-radius: 2px;
        will-change: width;
      }
      .progress-knob {
        position: absolute;
        top: 50%;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
        transform: translate(-50%, -50%) scale(0.85);
        transition: transform 0.15s ease;
        pointer-events: none;
      }
      .progress-track:hover .progress-knob,
      .progress-knob.active {
        transform: translate(-50%, -50%) scale(1.15);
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

      /* Translucent Glass Control Deck (matches SimpleClimate / EnergyFlow tiles) */
      .control-deck {
        display: flex;
        flex-direction: column;
        gap: 6px;
        background: rgba(0, 0, 0, 0.24);
        border-radius: 15px;
        padding: 7px clamp(10px, 3cqi, 14px);
        flex: 0 0 auto;
      }
      .control-deck.compact {
        flex-direction: row;
        align-items: center;
        gap: 10px;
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
        gap: 4px;
      }

      .deck-divider {
        width: 100%;
        height: 1px;
        background: linear-gradient(
          to right,
          rgba(255, 255, 255, 0.03),
          rgba(255, 255, 255, 0.22) 25%,
          rgba(255, 255, 255, 0.22) 75%,
          rgba(255, 255, 255, 0.03)
        );
      }
      .control-deck.compact .deck-divider {
        width: 1px;
        height: 26px;
        background: linear-gradient(
          to bottom,
          rgba(255, 255, 255, 0.03),
          rgba(255, 255, 255, 0.24) 25%,
          rgba(255, 255, 255, 0.24) 75%,
          rgba(255, 255, 255, 0.03)
        );
      }

      .icon-btn {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: none;
        background: transparent;
        color: rgba(255, 255, 255, 0.88);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
        transition: background-color 0.16s ease, color 0.16s ease, transform 0.14s ease;
      }
      .icon-btn:hover {
        background: rgba(255, 255, 255, 0.12);
        color: #ffffff;
      }
      .icon-btn:active {
        transform: scale(0.92);
      }
      .icon-btn ha-icon {
        --mdc-icon-size: 21px;
        width: 21px;
        height: 21px;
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
        width: 38px;
        height: 38px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(255, 255, 255, 0.16);
        color: #ffffff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.28);
        transition: transform 0.15s ease, background-color 0.35s ease, filter 0.16s ease;
      }
      .play-btn.is-playing {
        background: var(--media-accent, #8fe3b0);
        color: #101820;
        border-color: transparent;
      }
      .play-btn:hover {
        filter: brightness(1.08);
      }
      .play-btn:active {
        transform: scale(0.92);
      }
      .play-btn ha-icon {
        --mdc-icon-size: 22px;
        width: 22px;
        height: 22px;
      }
      .control-deck.compact .play-btn {
        width: 36px;
        height: 36px;
      }
      .control-deck.compact .play-btn ha-icon {
        --mdc-icon-size: 21px;
        width: 21px;
        height: 21px;
      }

      /* Volume Row */
      .volume-row {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1 1 auto;
        min-width: 0;
      }
      .vol-btn {
        width: 28px;
        height: 28px;
        flex: 0 0 auto;
      }
      .vol-btn ha-icon {
        --mdc-icon-size: 18px;
        width: 18px;
        height: 18px;
      }
      .vol-btn.is-muted {
        color: #ff8a7a;
      }
      .vol-track {
        position: relative;
        flex: 1 1 auto;
        height: 20px;
        display: flex;
        align-items: center;
        cursor: pointer;
        touch-action: none;
        min-width: 48px;
      }
      .vol-rail {
        width: 100%;
        height: 5px;
        border-radius: 3px;
        background: rgba(255, 255, 255, 0.16);
        overflow: hidden;
      }
      .vol-fill {
        height: 100%;
        border-radius: 3px;
        background: var(--media-accent, #8fe3b0);
      }
      .vol-fill.muted {
        background: rgba(255, 255, 255, 0.32);
      }
      .vol-knob {
        position: absolute;
        top: 50%;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
        transform: translate(-50%, -50%);
        transition: transform 0.14s ease;
        pointer-events: none;
      }
      .vol-knob.active {
        transform: translate(-50%, -50%) scale(1.22);
      }
      .vol-pct {
        flex: 0 0 auto;
        min-width: 2.6em;
        text-align: right;
        font-size: clamp(0.64rem, 2.2cqi, 0.76rem);
        font-weight: 500;
        opacity: 0.8;
        font-variant-numeric: tabular-nums;
      }
      .vol-steps {
        display: inline-flex;
        gap: 4px;
        margin-left: auto;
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
        color: rgba(255, 255, 255, 0.82);
        font-family: inherit;
        font-size: clamp(0.6rem, 2cqi, 0.72rem);
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        flex: 0 0 auto;
        transition: background-color 0.2s ease, border-color 0.2s ease;
      }
      .extra-chip:hover {
        background: rgba(255, 255, 255, 0.14);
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
        max-height: 48px;
        border-radius: 11px;
      }
      ha-card.small .track-title {
        font-size: clamp(0.9rem, 4cqi, 1.15rem);
        -webkit-line-clamp: 1;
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
        -webkit-line-clamp: 1;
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
    `}}customElements.get("slick-media-player-card")||customElements.define("slick-media-player-card",Ut);class Vt extends nt{static get properties(){return{hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}_valueChanged(t){if(!this._config||!this.hass)return;const e={...this._config,...t.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return L``;return L`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${[{name:"entity",label:"Media-Player Entität",selector:{entity:{domain:"media_player"}}},{name:"name",label:"Titel (optional)",selector:{text:{}}},{name:"entities",label:"Weitere Player zum Umschalten (optional)",selector:{entity:{domain:"media_player",multiple:!0}}},{name:"group_entities",label:"Lautsprecher-Gruppe (optional)",selector:{entity:{domain:"media_player",multiple:!0}}},{name:"use_art_colors",label:"Farben aus Album-Cover ableiten",selector:{boolean:{}}},{name:"show_progress",label:"Fortschrittsbalken anzeigen",selector:{boolean:{}}},{name:"show_controls",label:"Wiedergabe-Steuerung anzeigen",selector:{boolean:{}}},{name:"show_volume",label:"Lautstärkeregler anzeigen",selector:{boolean:{}}},{name:"show_source",label:"Quellen-Auswahl anzeigen",selector:{boolean:{}}}]}
        .computeLabel=${t=>t.label||t.name}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}customElements.get("slick-media-player-card-editor")||customElements.define("slick-media-player-card-editor",Vt),window.customCards=window.customCards||[],window.customCards.push({type:"slick-media-player-card",name:"Slick Media Player",preview:!0,description:"Slick media player card with album-art ambient colors, live seek bar, volume slider, and speaker grouping."});export{Ut as MediaPlayerCard};
//# sourceMappingURL=media-player-card.js.map
