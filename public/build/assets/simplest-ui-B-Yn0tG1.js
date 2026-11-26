function e(e){return e.hasAttribute(`disabled`)||e.hasAttribute(`hidden`)||e.getAttribute(`aria-hidden`)===`true`||e.getAttribute(`tabindex`)===`-1`?!1:e.matches(`button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])`)}function t(t){let n=[],r=t=>{for(let i of Array.from(t.children)){let t=i;t.shadowRoot&&r(t.shadowRoot),e(t)&&n.push(t),r(t)}},i=t;return i.shadowRoot&&r(i.shadowRoot),r(t),n}function n(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function r(e,t){let n=t;for(;n;){if(n===e)return!0;let t=n;n=n.parentNode??t.host??null}return!1}function i(e,i){let a=t(i);if(!a.length){e.preventDefault();return}let o=a[0],s=a[a.length-1],c=n(),l=r(i,c);e.shiftKey&&(c===o||!l)?(e.preventDefault(),s.focus()):e.shiftKey||c!==s&&l||(e.preventDefault(),o.focus())}var a=0,o=``;function s(){a++>0||(o=document.body.style.overflow,document.body.style.overflow=`hidden`)}function c(){a!==0&&(a--,a===0&&(document.body.style.overflow=o))}var l=Symbol.for(`simplest-ui.id-counter`);function u(e){let t=globalThis.crypto?.randomUUID,n=globalThis;return`${e}-${typeof t==`function`?t.call(globalThis.crypto):`${Date.now().toString(36)}-${n[l]=(n[l]??0)+1}`}`}var d=[],ee=!1;function te(e){if(e.key!==`Escape`||d.length===0)return;let t=d[d.length-1];e.preventDefault(),t.close(`escape`)}function ne(){ee||=(document.addEventListener(`keydown`,te),!0)}function re(){ee&&=(document.removeEventListener(`keydown`,te),!1)}function ie(e){f(e),d.push(e),ne()}function f(e){let t=d.indexOf(e);t!==-1&&d.splice(t,1),d.length===0&&re()}function p(e){return d[d.length-1]===e}function ae(e,t,n,r){let i=[],a=0;if(!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches&&typeof t.animate==`function`){let r=getComputedStyle(t),o=r.animationDuration.split(`,`)[0].trim(),s=r.animationTimingFunction.split(/,(?![^()]*\))/)[0].trim(),c={duration:o.endsWith(`ms`)?parseFloat(o):parseFloat(o)*1e3,easing:s,fill:`forwards`};if(Number.isFinite(c.duration)&&c.duration>0){a=c.duration;let r=getComputedStyle(t);i.push(t.animate([{transform:r.transform,opacity:r.opacity},n===`drawer`?{transform:`translateX(100%)`,opacity:1}:{transform:`translateY(var(--sui-space-4))`,opacity:0}],c)),i.push(e.animate([{backgroundColor:getComputedStyle(e).backgroundColor},{backgroundColor:`transparent`}],c))}}if(!i.length)return r(),()=>{};let o=0,s=!1,c=!1,l=()=>{s||c||(s=!0,window.clearTimeout(o),r())};return o=window.setTimeout(()=>{i.forEach(e=>e.cancel()),l()},a+100),Promise.all(i.map(e=>e.finished)).then(l).catch(l),()=>{c=!0,window.clearTimeout(o),i.forEach(e=>e.cancel())}}function m(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var h=globalThis,g=h.ShadowRoot&&(h.ShadyCSS===void 0||h.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,_=Symbol(),oe=new WeakMap,se=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==_)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(g&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=oe.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&oe.set(t,e))}return e}toString(){return this.cssText}},ce=e=>new se(typeof e==`string`?e:e+``,void 0,_),v=(e,...t)=>new se(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,_),le=(e,t)=>{if(g)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=h.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},ue=g?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return ce(t)})(e):e,{is:de,defineProperty:fe,getOwnPropertyDescriptor:pe,getOwnPropertyNames:me,getOwnPropertySymbols:he,getPrototypeOf:ge}=Object,y=globalThis,_e=y.trustedTypes,ve=_e?_e.emptyScript:``,ye=y.reactiveElementPolyfillSupport,b=(e,t)=>e,x={toAttribute(e,t){switch(t){case Boolean:e=e?ve:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},S=(e,t)=>!de(e,t),be={attribute:!0,type:String,converter:x,reflect:!1,useDefault:!1,hasChanged:S};Symbol.metadata??=Symbol(`metadata`),y.litPropertyMetadata??=new WeakMap;var C=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=be){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&fe(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=pe(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??be}static _$Ei(){if(this.hasOwnProperty(b(`elementProperties`)))return;let e=ge(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(b(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b(`properties`))){let e=this.properties,t=[...me(e),...he(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(ue(e))}else e!==void 0&&t.push(ue(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return le(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?x:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?x:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??S)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};C.elementStyles=[],C.shadowRootOptions={mode:`open`},C[b(`elementProperties`)]=new Map,C[b(`finalized`)]=new Map,ye?.({ReactiveElement:C}),(y.reactiveElementVersions??=[]).push(`2.1.2`);var w=globalThis,xe=e=>e,T=w.trustedTypes,Se=T?T.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,Ce=`$lit$`,E=`lit$${Math.random().toFixed(9).slice(2)}$`,we=`?`+E,Te=`<${we}>`,D=document,O=()=>D.createComment(``),k=e=>e===null||typeof e!=`object`&&typeof e!=`function`,A=Array.isArray,Ee=e=>A(e)||typeof e?.[Symbol.iterator]==`function`,j=`[ 	
\f\r]`,M=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,De=/-->/g,Oe=/>/g,N=RegExp(`>|${j}(?:([^\\s"'>=/]+)(${j}*=${j}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),ke=/'/g,Ae=/"/g,je=/^(?:script|style|textarea|title)$/i,P=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),F=Symbol.for(`lit-noChange`),I=Symbol.for(`lit-nothing`),Me=new WeakMap,L=D.createTreeWalker(D,129);function Ne(e,t){if(!A(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return Se===void 0?t:Se.createHTML(t)}var Pe=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=M;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===M?c[1]===`!--`?o=De:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=N):(je.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=N):o=Oe:o===N?c[0]===`>`?(o=i??M,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?N:c[3]===`"`?Ae:ke):o===Ae||o===ke?o=N:o===De||o===Oe?o=M:(o=N,i=void 0);let d=o===N&&e[t+1].startsWith(`/>`)?` `:``;a+=o===M?n+Te:l>=0?(r.push(s),n.slice(0,l)+Ce+n.slice(l)+E+d):n+E+(l===-2?t:d)}return[Ne(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},R=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=Pe(t,n);if(this.el=e.createElement(l,r),L.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=L.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(Ce)){let t=u[o++],n=i.getAttribute(e).split(E),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?Ie:r[1]===`?`?Le:r[1]===`@`?Re:V}),i.removeAttribute(e)}else e.startsWith(E)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(je.test(i.tagName)){let e=i.textContent.split(E),t=e.length-1;if(t>0){i.textContent=T?T.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],O()),L.nextNode(),c.push({type:2,index:++a});i.append(e[t],O())}}}else if(i.nodeType===8){if(i.data===we)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(E,e+1))!==-1;)c.push({type:7,index:a}),e+=E.length-1}}a++}}static createElement(e,t){let n=D.createElement(`template`);return n.innerHTML=e,n}};function z(e,t,n=e,r){if(t===F)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=k(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=z(e,i._$AS(e,t.values),i,r)),t}var Fe=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??D).importNode(t,!0);L.currentNode=r;let i=L.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new B(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new ze(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=L.nextNode(),a++)}return L.currentNode=D,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},B=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=I,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=z(this,e,t),k(e)?e===I||e==null||e===``?(this._$AH!==I&&this._$AR(),this._$AH=I):e!==this._$AH&&e!==F&&this._(e):e._$litType$===void 0?e.nodeType===void 0?Ee(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==I&&k(this._$AH)?this._$AA.nextSibling.data=e:this.T(D.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=R.createElement(Ne(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new Fe(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=Me.get(e.strings);return t===void 0&&Me.set(e.strings,t=new R(e)),t}k(t){A(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(O()),this.O(O()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=xe(e).nextSibling;xe(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},V=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=I,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=I}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=z(this,e,t,0),a=!k(e)||e!==this._$AH&&e!==F,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=z(this,r[n+o],t,o),s===F&&(s=this._$AH[o]),a||=!k(s)||s!==this._$AH[o],s===I?e=I:e!==I&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===I?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},Ie=class extends V{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===I?void 0:e}},Le=class extends V{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==I)}},Re=class extends V{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=z(this,e,t,0)??I)===F)return;let n=this._$AH,r=e===I&&n!==I||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==I&&(n===I||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ze=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){z(this,e)}},Be=w.litHtmlPolyfillSupport;Be?.(R,B),(w.litHtmlVersions??=[]).push(`3.3.3`);var Ve=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new B(t.insertBefore(O(),e),e,void 0,n??{})}return i._$AI(e),i},H=globalThis,U=class extends C{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ve(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}};U._$litElement$=!0,U.finalized=!0,H.litElementHydrateSupport?.({LitElement:U});var He=H.litElementPolyfillSupport;He?.({LitElement:U}),(H.litElementVersions??=[]).push(`4.2.2`);var W=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},Ue={attribute:!0,type:String,converter:x,reflect:!1,hasChanged:S},We=(e=Ue,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function G(e){return(t,n)=>typeof n==`object`?We(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function K(e){return G({...e,state:!0,attribute:!1})}var Ge=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function Ke(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return Ge(n,r,{get(){let n=e.call(this);return n===void 0&&(n=a(this),(n!==null||this.hasUpdated)&&t.call(this,n)),n}})}return Ge(n,r,{get(){return a(this)}})}}var q=class extends U{constructor(...e){super(...e),this.uid=u(`sui-modal`),this.overlay={close:e=>this.close(e)},this.open=!1,this.label=``,this.closeLabel=`Close`,this.disableBackdropClose=!1,this.hideCloseButton=!1,this.previouslyFocused=null,this.holdsScrollLock=!1,this.retained=!1,this.handleKeydown=e=>{this.holdsScrollLock&&p(this.overlay)&&e.key===`Tab`&&i(e,this)},this.handleBackdropClick=e=>{e.target!==e.currentTarget||this.disableBackdropClose||this.close(`backdrop`)},this.handleCancel=e=>{e.preventDefault(),p(this.overlay)&&this.close(`escape`)}}static{this.styles=v`
    :host {
      display: none;
    }
    :host([open]), :host([data-closing]) {
      display: block;
    }
    .backdrop {
      position: fixed;
      inset: 0;
      box-sizing: border-box;
      width: auto;
      height: auto;
      max-width: none;
      max-height: none;
      margin: 0;
      border: 0;
      overflow: hidden;
      background: var(--sui-color-backdrop);
      backdrop-filter: blur(var(--sui-blur-backdrop));
      -webkit-backdrop-filter: blur(var(--sui-blur-backdrop));
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: var(--sui-z-modal);
      padding: var(--sui-space-4);
    }
    .backdrop::backdrop { background: transparent; }
    .panel {
      background: var(--sui-color-surface-raised);
      color: var(--sui-color-text);
      border: 1px solid var(--sui-color-border);
      border-radius: var(--sui-radius-xl);
      box-shadow: var(--sui-shadow-modal);
      backdrop-filter: blur(var(--sui-blur-lg));
      -webkit-backdrop-filter: blur(var(--sui-blur-lg));
      width: var(--sui-modal-width, 380px);
      max-width: 100%;
      max-height: 90vh;
      overflow: auto;
      padding: var(--sui-space-5-5);
      outline: none;
    }
    @media (prefers-reduced-motion: no-preference) {
      .backdrop[open] { animation: sui-modal-backdrop-enter var(--sui-duration-normal) var(--sui-easing-standard); }
      .backdrop[open] .panel { animation: sui-modal-enter var(--sui-duration-normal) var(--sui-easing-standard); }
      @keyframes sui-modal-backdrop-enter { from { background-color: transparent; } to { background-color: var(--sui-color-backdrop); } }
      @keyframes sui-modal-enter { from { opacity: 0; transform: translateY(var(--sui-space-4)); } to { opacity: 1; transform: translateY(0); } }
    }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--sui-space-3);
      margin-bottom: var(--sui-space-2);
    }
    .title {
      font-size: var(--sui-font-size-base);
      font-weight: var(--sui-font-weight-semibold);
      margin: 0;
    }
    .close {
      background: transparent;
      border: 0;
      font-size: var(--sui-font-size-xl);
      line-height: 1;
      color: var(--sui-color-text-muted);
      padding: var(--sui-space-0-5);
      border-radius: var(--sui-radius-xs);
      cursor: pointer;
    }
    .close:hover {
      color: var(--sui-color-text);
    }
    .close:focus-visible {
      outline: none;
      box-shadow: var(--sui-focus-ring);
    }
    .body {
      font-size: var(--sui-font-size-sm);
      color: var(--sui-color-text-muted);
      margin-bottom: var(--sui-space-4-5);
    }
    .footer {
      display: flex;
      justify-content: flex-end;
      gap: var(--sui-space-2);
    }
  `}get titleId(){return`${this.uid}-title`}get bodyId(){return`${this.uid}-body`}willUpdate(e){e.has(`open`)&&!this.open&&this.retained&&this.setAttribute(`data-closing`,``)}updated(e){if(!e.has(`open`))return;let t=e.get(`open`),n=t===!0,r=t===!1;if(this.open){let e=!!this.cancelExit;this.cancelExit?.(),this.cancelExit=void 0,this.removeAttribute(`data-closing`),this.retained=!0,this.closeReason=void 0,!e&&(r||t===void 0)&&(this.previouslyFocused=document.activeElement),this.isConnected&&this.acquireOverlay(),this.showDialog(),r&&!e&&this.dispatchEvent(new CustomEvent(`sui-open`,{bubbles:!0,composed:!0})),this.isConnected&&this.focusInitial()}else if(n&&this.retained){let e=()=>{let e=this.closeReason??`programmatic`,t=p(this.overlay),n=this.previouslyFocused;this.cancelExit=void 0,this.renderRoot.querySelector(`dialog`)?.close(),this.retained=!1,this.removeAttribute(`data-closing`),this.releaseOverlay(),this.previouslyFocused=null,this.closeReason=void 0,this.requestUpdate(),t&&n?.focus?.(),this.dispatchEvent(new CustomEvent(`sui-close`,{detail:{reason:e},bubbles:!0,composed:!0}))},t=this.renderRoot.querySelector(`dialog`),n=this.renderRoot.querySelector(`.panel`);if(t&&n&&this.isConnected){let r=!1,i=ae(t,n,`modal`,()=>{r=!0,e()});r||(this.cancelExit=i)}else e()}}focusInitial(){let e=t(this);e.length?e[0].focus():this.renderRoot.querySelector(`.panel`)?.focus()}showDialog(){let e=this.renderRoot.querySelector(`dialog`);this.isConnected&&e&&!e.open&&e.showModal()}openModal(){this.open=!0}close(e=`programmatic`){this.open&&=(this.closeReason=e,!1)}connectedCallback(){super.connectedCallback(),document.addEventListener(`keydown`,this.handleKeydown),this.open&&(this.acquireOverlay(),this.updateComplete.then(()=>{this.open&&this.showDialog()}))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`keydown`,this.handleKeydown),this.cancelExit?.(),this.cancelExit=void 0,this.retained=this.open,this.removeAttribute(`data-closing`),this.renderRoot.querySelector(`dialog`)?.close(),this.releaseOverlay(),this.open||(this.closeReason=void 0,this.previouslyFocused=null,this.requestUpdate())}acquireOverlay(){this.holdsScrollLock||(this.holdsScrollLock=!0,s(),ie(this.overlay))}releaseOverlay(){this.holdsScrollLock&&(this.holdsScrollLock=!1,c(),f(this.overlay))}render(){if(!this.open&&!this.retained)return I;let e=this.label?I:this.titleId;return P`
      <dialog class="backdrop" role="dialog" aria-modal="true"
        aria-label=${this.label||I} aria-labelledby=${e}
        aria-describedby=${this.bodyId} @click=${this.handleBackdropClick} @cancel=${this.handleCancel}>
        <div
          class="panel"
          tabindex="-1"
        >
          <div class="header">
            <div class="title" id=${this.titleId}><slot name="title"></slot></div>
            ${this.hideCloseButton?I:P`<button class="close" type="button" aria-label=${this.closeLabel} @click=${()=>this.close(`dismiss`)}>×</button>`}
          </div>
          <div class="body" id=${this.bodyId}><slot></slot></div>
          <div class="footer"><slot name="footer"></slot></div>
        </div>
      </dialog>
    `}};m([G({type:Boolean,reflect:!0})],q.prototype,`open`,void 0),m([G({type:String})],q.prototype,`label`,void 0),m([G({type:String,attribute:`close-label`})],q.prototype,`closeLabel`,void 0),m([G({type:Boolean,attribute:`disable-backdrop-close`})],q.prototype,`disableBackdropClose`,void 0),m([G({type:Boolean,reflect:!0,attribute:`hide-close-button`})],q.prototype,`hideCloseButton`,void 0),q=m([W(`sui-modal`)],q);var J=class extends U{constructor(...e){super(...e),this.uid=u(`sui-drawer`),this.overlay={close:e=>this.close(e)},this.previouslyFocused=null,this.holdsScrollLock=!1,this.retained=!1,this.open=!1,this.label=``,this.closeLabel=`Close`,this.disableBackdropClose=!1,this.hideCloseButton=!1,this.handleKeydown=e=>{this.holdsScrollLock&&p(this.overlay)&&e.key===`Tab`&&i(e,this)},this.handleBackdropClick=e=>{e.target!==e.currentTarget||this.disableBackdropClose||this.close(`backdrop`)},this.handleCancel=e=>{e.preventDefault(),p(this.overlay)&&this.close(`escape`)}}static{this.styles=v`
    :host { display: none; }
    :host([open]), :host([data-closing]) { display: block; }

    .backdrop {
      position: fixed;
      inset: 0;
      box-sizing: border-box;
      width: auto;
      height: auto;
      max-width: none;
      max-height: none;
      margin: 0;
      padding: 0;
      border: 0;
      /* A hidden overflow box can be scrolled by the browser when initial focus
         lands in the off-screen animated panel. Clip without creating a
         scroll container so focusing cannot shift the drawer's entry. */
      overflow: clip;
      display: flex;
      justify-content: flex-end;
      background: var(--sui-color-backdrop);
      backdrop-filter: blur(var(--sui-blur-backdrop));
      -webkit-backdrop-filter: blur(var(--sui-blur-backdrop));
      z-index: var(--sui-z-drawer-backdrop);
    }

    .backdrop::backdrop { background: transparent; }

    .panel {
      display: flex;
      flex-direction: column;
      width: var(--sui-drawer-width, 320px);
      max-width: 100%;
      height: 100%;
      color: var(--sui-color-text);
      background: var(--sui-color-surface-raised);
      border-left: 1px solid var(--sui-color-border);
      box-shadow: var(--sui-shadow-drawer);
      backdrop-filter: blur(var(--sui-blur-lg));
      -webkit-backdrop-filter: blur(var(--sui-blur-lg));
      outline: none;
    }

    @media (prefers-reduced-motion: no-preference) {
      .backdrop[open] { animation: sui-drawer-backdrop-enter var(--sui-duration-normal) var(--sui-easing-standard); }
      .backdrop[open] .panel { animation: sui-drawer-enter var(--sui-duration-normal) var(--sui-easing-standard); }
      @keyframes sui-drawer-backdrop-enter { from { background-color: transparent; } to { background-color: var(--sui-color-backdrop); } }
      @keyframes sui-drawer-enter { from { transform: translateX(100%); } to { transform: translateX(0); } }
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--sui-space-3);
      padding: var(--sui-space-4);
      border-bottom: 1px solid var(--sui-color-border);
    }

    .title {
      min-width: 0;
      font-size: var(--sui-font-size-md);
      font-weight: var(--sui-font-weight-semibold);
    }

    .close {
      flex: none;
      padding: var(--sui-space-0-5);
      color: var(--sui-color-text-muted);
      background: transparent;
      border: 0;
      border-radius: var(--sui-radius-xs);
      font-size: var(--sui-font-size-xl);
      line-height: 1;
      cursor: pointer;
    }

    .close:hover { color: var(--sui-color-text); }
    .close:focus-visible { outline: none; box-shadow: var(--sui-focus-ring); }

    .body {
      flex: 1;
      min-height: 0;
      padding: var(--sui-space-4);
      overflow: auto;
      color: var(--sui-color-text-muted);
      font-size: var(--sui-font-size-sm);
    }

    .footer {
      display: flex;
      flex-shrink: 0;
      min-height: var(--sui-drawer-footer-min-height, 0px);
      box-sizing: border-box;
      justify-content: flex-end;
      gap: var(--sui-space-2);
      padding: var(--sui-space-4);
      border-top: 1px solid var(--sui-color-border);
    }
  `}get titleId(){return`${this.uid}-title`}get bodyId(){return`${this.uid}-body`}willUpdate(e){e.has(`open`)&&!this.open&&this.retained&&this.setAttribute(`data-closing`,``)}updated(e){if(!e.has(`open`))return;let t=e.get(`open`),n=t===!0,r=t===!1;if(this.open){let e=!!this.cancelExit;this.cancelExit?.(),this.cancelExit=void 0,this.removeAttribute(`data-closing`),this.retained=!0,this.closeReason=void 0,!e&&(r||t===void 0)&&(this.previouslyFocused=document.activeElement),this.isConnected&&this.acquireOverlay(),this.showDialog(),r&&!e&&this.dispatchEvent(new CustomEvent(`sui-open`,{bubbles:!0,composed:!0})),this.isConnected&&this.focusInitial()}else if(n&&this.retained){let e=()=>{let e=this.closeReason??`programmatic`,t=p(this.overlay),n=this.previouslyFocused;this.cancelExit=void 0,this.renderRoot.querySelector(`dialog`)?.close(),this.retained=!1,this.removeAttribute(`data-closing`),this.releaseOverlay(),this.previouslyFocused=null,this.closeReason=void 0,this.requestUpdate(),t&&n?.focus?.(),this.dispatchEvent(new CustomEvent(`sui-close`,{detail:{reason:e},bubbles:!0,composed:!0}))},t=this.renderRoot.querySelector(`dialog`),n=this.renderRoot.querySelector(`.panel`);if(t&&n&&this.isConnected){let r=!1,i=ae(t,n,`drawer`,()=>{r=!0,e()});r||(this.cancelExit=i)}else e()}}focusInitial(){let e=this.renderRoot.querySelector(`.close`),t=this.querySelector(`[slot="footer"] button, button[slot="footer"]`);(e??t??this.renderRoot.querySelector(`.panel`))?.focus()}showDialog(){let e=this.renderRoot.querySelector(`dialog`);this.isConnected&&e&&!e.open&&e.showModal()}openDrawer(){this.open=!0}close(e=`programmatic`){this.open&&=(this.closeReason=e,!1)}connectedCallback(){super.connectedCallback(),document.addEventListener(`keydown`,this.handleKeydown),this.open&&(this.acquireOverlay(),this.updateComplete.then(()=>{this.open&&this.showDialog()}))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`keydown`,this.handleKeydown),this.cancelExit?.(),this.cancelExit=void 0,this.retained=this.open,this.removeAttribute(`data-closing`),this.renderRoot.querySelector(`dialog`)?.close(),this.releaseOverlay(),this.open||(this.closeReason=void 0,this.previouslyFocused=null,this.requestUpdate())}acquireOverlay(){this.holdsScrollLock||(this.holdsScrollLock=!0,s(),ie(this.overlay))}releaseOverlay(){this.holdsScrollLock&&(this.holdsScrollLock=!1,c(),f(this.overlay))}render(){if(!this.open&&!this.retained)return I;let e=this.label?I:this.titleId;return P`
      <dialog class="backdrop" role="dialog" aria-modal="true"
        aria-label=${this.label||I} aria-labelledby=${e}
        aria-describedby=${this.bodyId} @click=${this.handleBackdropClick} @cancel=${this.handleCancel}>
        <aside
          class="panel"
          tabindex="-1"
        >
          <div class="header">
            <div class="title" id=${this.titleId}><slot name="title"></slot></div>
            ${this.hideCloseButton?I:P`<button class="close" type="button" aria-label=${this.closeLabel} @click=${()=>this.close(`dismiss`)}>×</button>`}
          </div>
          <div class="body" id=${this.bodyId}><slot></slot></div>
          <div class="footer"><slot name="footer"></slot></div>
        </aside>
      </dialog>
    `}};m([G({type:Boolean,reflect:!0})],J.prototype,`open`,void 0),m([G({type:String})],J.prototype,`label`,void 0),m([G({type:String,attribute:`close-label`})],J.prototype,`closeLabel`,void 0),m([G({type:Boolean,attribute:`disable-backdrop-close`})],J.prototype,`disableBackdropClose`,void 0),m([G({type:Boolean,reflect:!0,attribute:`hide-close-button`})],J.prototype,`hideCloseButton`,void 0),J=m([W(`sui-drawer`)],J);function qe(e,t,n=8){let r=window.innerHeight-e.bottom-n,i=e.top-n,a=t.height>r&&i>r?`top`:`bottom`,o=window.innerWidth-e.left-n,s=e.right-t.width>=n;return{side:a,align:t.width>o&&s?`end`:`start`}}var Je=`[role="menuitem"], button, a`,Y=class extends U{constructor(...e){super(...e),this.uid=u(`sui-dropdown`),this.open=!1,this.align=`start`,this.side=`bottom`,this.startFromEnd=!1,this.handleTriggerClick=e=>{e.stopPropagation(),this.toggle()},this.handleTriggerKeydown=e=>{switch(e.key){case`ArrowDown`:case`Enter`:case` `:e.preventDefault(),this.startFromEnd=!1,this.setOpen(!0);break;case`ArrowUp`:e.preventDefault(),this.startFromEnd=!0,this.setOpen(!0)}},this.handleMenuKeydown=e=>{let t=this.enabledItems;if(!t.length)return;let n=t.indexOf(document.activeElement);switch(e.key){case`ArrowDown`:e.preventDefault(),this.focusItem(n+1);break;case`ArrowUp`:e.preventDefault(),this.focusItem(n<0?-1:n-1);break;case`Home`:e.preventDefault(),this.focusItem(0);break;case`End`:e.preventDefault(),this.focusItem(t.length-1);break;case`Escape`:e.preventDefault(),e.stopPropagation(),this.setOpen(!1,!0);break;case`Tab`:this.setOpen(!1)}},this.handleDocumentClick=e=>{this.open&&!e.composedPath().includes(this)&&this.setOpen(!1)},this.handleFocusOut=e=>{let t=e.relatedTarget;this.open&&t&&!this.contains(t)&&this.setOpen(!1)},this.handleMenuClick=e=>{let t=e.composedPath()[0]?.closest?.(Je);if(!t||t.hasAttribute(`disabled`)||t.getAttribute(`aria-disabled`)===`true`)return;let n=t.getAttribute(`data-value`)??t.textContent?.trim()??``;this.setOpen(!1,!0),this.dispatchEvent(new CustomEvent(`sui-select`,{detail:{value:n},bubbles:!0,composed:!0}))},this.handleSlotChange=()=>{this.open&&this.prepareItems()}}static{this.styles=v`
    :host {
      display: inline-block;
      position: relative;
    }
    :host([open]) {
      z-index: var(--sui-z-dropdown);
    }
    .trigger {
      background: var(--sui-color-surface-raised);
      border: 1px solid var(--sui-color-border);
      border-radius: var(--sui-radius-full);
      height: var(--sui-control-height-md);
      padding: 0 var(--sui-space-3);
      font-size: var(--sui-font-size-sm);
      color: var(--sui-color-text);
      backdrop-filter: blur(var(--sui-blur-sm));
      -webkit-backdrop-filter: blur(var(--sui-blur-sm));
      cursor: pointer;
      transition: background var(--sui-duration-fast) var(--sui-easing-standard),
                  border-color var(--sui-duration-fast) var(--sui-easing-standard),
                  color var(--sui-duration-fast) var(--sui-easing-standard);
    }
    .trigger:hover {
      background: var(--sui-color-surface-muted);
      border-color: var(--sui-color-primary-hover);
      color: var(--sui-color-primary-hover);
    }
    .trigger:focus-visible {
      outline: none;
      box-shadow: var(--sui-focus-ring);
    }
    .menu {
      position: absolute;
      top: calc(100% + var(--sui-space-1-5));
      left: 0;
      min-width: var(--sui-dropdown-min-width, 170px);
      max-height: min(var(--sui-dropdown-max-height, 320px), 60vh);
      overflow-y: auto;
      overscroll-behavior: contain;
      background: var(--sui-color-surface-raised);
      border: 1px solid var(--sui-color-border);
      border-radius: var(--sui-radius-xl);
      box-shadow: var(--sui-shadow-menu);
      backdrop-filter: blur(var(--sui-blur-md));
      -webkit-backdrop-filter: blur(var(--sui-blur-md));
      padding: var(--sui-space-1-5);
      z-index: var(--sui-z-dropdown);
      display: none;
    }
    .menu--top {
      top: auto;
      bottom: calc(100% + var(--sui-space-1-5));
    }
    .menu--end {
      left: auto;
      right: 0;
    }
    :host([open]) .menu {
      display: block;
      animation: sui-dropdown-in var(--sui-duration-fast) var(--sui-easing-standard);
    }
    ::slotted(button),
    ::slotted(a),
    ::slotted([role="menuitem"]) {
      display: block;
      width: 100%;
      text-align: left;
      padding: var(--sui-space-1-5) var(--sui-space-2-5);
      border: 0;
      background: transparent;
      border-radius: var(--sui-radius-sm);
      font-size: var(--sui-font-size-sm);
      color: var(--sui-color-text);
      cursor: pointer;
      text-decoration: none;
      transition: background var(--sui-duration-fast) var(--sui-easing-standard),
                  color var(--sui-duration-fast) var(--sui-easing-standard);
    }
    ::slotted(button:hover),
    ::slotted(a:hover),
    ::slotted([role="menuitem"]:hover),
    ::slotted(button:focus-visible),
    ::slotted(a:focus-visible),
    ::slotted([role="menuitem"]:focus-visible) {
      background: var(--sui-color-surface-muted);
      color: var(--sui-color-primary-hover);
      outline: none;
    }
    ::slotted(button:disabled),
    ::slotted([aria-disabled="true"]) {
      opacity: 0.5;
      cursor: not-allowed;
    }
    @keyframes sui-dropdown-in {
      from { opacity: 0; transform: translateY(-4px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @media (prefers-reduced-motion: reduce) {
      :host([open]) .menu {
        animation: none;
      }
    }
  `}get triggerId(){return`sui-dropdown-trigger-${this.uid}`}get menuId(){return`sui-dropdown-menu-${this.uid}`}get enabledItems(){return this.allItems.filter(e=>!e.hasAttribute(`disabled`)&&e.getAttribute(`aria-disabled`)!==`true`)}get allItems(){return Array.from(this.querySelectorAll(Je)).filter(e=>!e.closest(`[slot="trigger"]`))}updated(e){if(!e.has(`open`))return;let t=e.get(`open`),n=typeof t==`boolean`&&t!==this.open;n&&this.dispatchEvent(new CustomEvent(`sui-toggle`,{detail:{open:this.open},bubbles:!0,composed:!0})),this.open?(this.prepareItems(),n&&this.dispatchEvent(new CustomEvent(`sui-open`,{bubbles:!0,composed:!0})),this.updateComplete.then(()=>{this.measure(),this.focusItem(this.startFromEnd?this.enabledItems.length-1:0)})):n&&this.dispatchEvent(new CustomEvent(`sui-close`,{bubbles:!0,composed:!0}))}prepareItems(){for(let e of this.allItems)e.hasAttribute(`role`)||e.setAttribute(`role`,`menuitem`),e.setAttribute(`tabindex`,`-1`)}measure(){let e=this.trigger?.getBoundingClientRect(),t=this.menu?.getBoundingClientRect();if(!e||!t)return;let n=qe(e,t);this.side=n.side,this.align=n.align}focusItem(e){let t=this.enabledItems;t.length&&t[(e%t.length+t.length)%t.length].focus()}setOpen(e,t=!1){this.open!==e&&(this.open=e,!e&&t&&this.trigger?.focus())}toggle(e=!1){this.startFromEnd=!1,this.setOpen(!this.open,e)}connectedCallback(){super.connectedCallback(),document.addEventListener(`click`,this.handleDocumentClick),this.addEventListener(`click`,this.handleMenuClick),this.addEventListener(`keydown`,this.handleMenuKeydown),this.addEventListener(`focusout`,this.handleFocusOut)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`click`,this.handleDocumentClick),this.removeEventListener(`click`,this.handleMenuClick),this.removeEventListener(`keydown`,this.handleMenuKeydown),this.removeEventListener(`focusout`,this.handleFocusOut)}render(){let e=[`menu`,this.side===`top`?`menu--top`:``,this.align===`end`?`menu--end`:``].filter(Boolean).join(` `);return P`
      <button
        class="trigger"
        id=${this.triggerId}
        type="button"
        aria-haspopup="menu"
        aria-expanded=${this.open?`true`:`false`}
        aria-controls=${this.menuId}
        @click=${this.handleTriggerClick}
        @keydown=${this.handleTriggerKeydown}
      >
        <slot name="trigger">Opciones</slot>
      </button>
      <div
        class=${e}
        id=${this.menuId}
        role="menu"
        aria-labelledby=${this.triggerId}
      >
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};m([G({type:Boolean,reflect:!0})],Y.prototype,`open`,void 0),m([K()],Y.prototype,`align`,void 0),m([K()],Y.prototype,`side`,void 0),m([Ke(`.trigger`)],Y.prototype,`trigger`,void 0),m([Ke(`.menu`)],Y.prototype,`menu`,void 0),Y=m([W(`sui-dropdown`)],Y);var X=class extends U{constructor(...e){super(...e),this.uid=u(`sui-tabs`),this.value=``,this.variant=`pill`,this.tabs=[],this.lastSignature=``,this.labelObserver=new MutationObserver(()=>this.collectTabs()),this.handleSlotChange=()=>{this.collectTabs()},this.handleKeydown=e=>{let t=this.tabs.map((e,t)=>e.disabled?-1:t).filter(e=>e>=0);if(!t.length)return;let n=Math.max(this.selectedIndex,0),r=t.indexOf(n),i=r>=0?r:0,a=i;switch(e.key){case`ArrowRight`:a=(i+1)%t.length;break;case`ArrowLeft`:a=(i-1+t.length)%t.length;break;case`Home`:a=0;break;case`End`:a=t.length-1;break;default:return}e.preventDefault();let o=t[a];this.select(this.tabs[o].id),this.updateComplete.then(()=>{this.renderRoot.querySelectorAll(`.tabs-pill`)[o]?.focus()})}}static{this.styles=v`
    :host {
      display: block;
    }
    .list {
      display: flex;
      gap: var(--sui-space-1);
      background: var(--sui-color-surface-raised);
      border: 1px solid var(--sui-color-border);
      border-radius: var(--sui-radius-full);
      padding: var(--sui-space-1);
      width: fit-content;
      max-width: 100%;
      overflow-x: auto;
      scrollbar-width: none;
      backdrop-filter: blur(var(--sui-blur-sm));
      -webkit-backdrop-filter: blur(var(--sui-blur-sm));
    }
    .list::-webkit-scrollbar {
      display: none;
    }
    .tabs-pill {
      padding: var(--sui-space-1-5) var(--sui-space-3-5);
      font-size: var(--sui-font-size-xs);
      font-weight: var(--sui-font-weight-medium);
      color: var(--sui-color-text-muted);
      background: transparent;
      border: 0;
      border-radius: var(--sui-radius-full);
      cursor: pointer;
      transition: background var(--sui-duration-fast) var(--sui-easing-standard),
                  color var(--sui-duration-fast) var(--sui-easing-standard),
                  filter var(--sui-duration-fast) var(--sui-easing-standard);
    }
    .tabs-pill:hover {
      color: var(--sui-color-text);
    }
    .tabs-pill[aria-selected="true"] {
      background: var(--sui-gradient-primary);
      color: var(--sui-color-primary-contrast);
    }
    .tabs-pill[aria-selected="true"]:hover {
      background: var(--sui-gradient-primary-hover);
    }
    .tabs-pill:focus-visible {
      outline: none;
      box-shadow: var(--sui-focus-ring);
    }
    .tabs-pill:disabled,
    .tabs-pill[aria-disabled="true"] {
      opacity: 0.5;
      cursor: not-allowed;
    }

    :host([variant="box"]) .list {
      background: var(--sui-color-surface-muted);
      border: 1px solid var(--sui-color-border);
      border-radius: var(--sui-radius-lg);
      padding: var(--sui-space-0-5);
      gap: var(--sui-space-0-5);
      width: fit-content;
    }

    :host([variant="box"]) .tabs-pill {
      min-height: 2rem;
      padding: 0 var(--sui-space-2);
      color: var(--sui-color-text-muted);
      background: transparent;
      border: 0;
      border-radius: var(--sui-radius-md);
      font-size: var(--sui-font-size-xs);
    }

    :host([variant="box"]) .tabs-pill:hover {
      color: var(--sui-color-text);
    }

    :host([variant="box"]) .tabs-pill[aria-selected="true"] {
      color: var(--sui-color-primary-text);
      background: var(--sui-color-surface-raised);
      box-shadow: var(--sui-shadow-sm);
    }

    :host([variant="box"]) .tabs-pill[aria-selected="true"]:hover {
      background: var(--sui-color-surface-raised);
    }

    :host([variant="box"]) .tabs-pill:disabled,
    :host([variant="box"]) .tabs-pill[aria-disabled="true"] {
      opacity: 0.5;
      cursor: not-allowed;
    }

    :host([variant="box"]) ::slotted([data-tab]) {
      display: none;
      margin: 0;
    }
    :host(:not([data-ready])) ::slotted([data-tab]) {
      display: none;
    }
    ::slotted([data-tab]) {
      display: block;
      margin-top: var(--sui-space-3);
      padding: var(--sui-space-1) var(--sui-space-0-5);
      font-size: var(--sui-font-size-sm);
      color: var(--sui-color-text-muted);
    }
    ::slotted([data-tab][hidden]) {
      display: none;
    }
  `}get selectedIndex(){return this.tabs.findIndex(e=>e.id===this.value)}connectedCallback(){super.connectedCallback(),this.labelObserver.observe(this,{attributes:!0,attributeFilter:[`label`,`disabled`,`data-tab`],subtree:!0}),this.collectTabs(),queueMicrotask(()=>{this.isConnected&&this.collectTabs()})}disconnectedCallback(){this.labelObserver.disconnect(),super.disconnectedCallback()}willUpdate(e){if(!e.has(`value`))return;let t=this.tabs.filter(e=>!e.disabled);if(!t.length)return;let n=this.tabs.find(e=>e.id===this.value);!n||n.disabled?this.value=t[0].id:this.tabs.some(e=>e.id===this.value)||(this.value=t[0].id)}updated(e){e.has(`value`)&&this.applySelection()}collectTabs(){let e=Array.from(this.children).filter(e=>e instanceof HTMLElement&&e.hasAttribute(`data-tab`)),t=e.map(e=>`${e.getAttribute(`data-tab`)}|${e.getAttribute(`label`)}|${e.hasAttribute(`disabled`)}`).join(`~`);t===this.lastSignature?this.applySelection():(this.lastSignature=t,this.tabs=e.map((e,t)=>{let n=e.getAttribute(`data-tab`)??String(t);return e.id||=`sui-tabpanel-${this.uid}-${t}`,e.setAttribute(`role`,`tabpanel`),{id:n,label:e.getAttribute(`label`)??n,panel:e,disabled:e.hasAttribute(`disabled`)}}),this.value&&this.tabs.some(e=>e.id===this.value)||(this.value=this.tabs[0]?.id??``),this.applySelection(),this.setAttribute(`data-ready`,``))}applySelection(){for(let e of this.tabs)e.panel.hidden=e.id!==this.value}select(e){let t=this.tabs.find(t=>t.id===e);t&&!t.disabled&&this.value!==e&&(this.value=e,this.dispatchEvent(new CustomEvent(`sui-change`,{detail:{value:e},bubbles:!0,composed:!0})))}tabId(e){return`sui-tab-${this.uid}-${e}`}render(){return P`
      <div
        class="list"
        role="tablist"
        aria-orientation="horizontal"
        @keydown=${this.handleKeydown}
      >
        ${this.tabs.map((e,t)=>{let n=e.id===this.value;return P`
            <button
              class="tabs-pill"
              type="button"
              role="tab"
              id=${this.tabId(t)}
              aria-selected=${n?`true`:`false`}
              aria-disabled=${e.disabled?`true`:`false`}
              ?disabled=${e.disabled}
              tabindex=${n&&!e.disabled?0:-1}
              @click=${()=>this.select(e.id)}
            >${e.label}</button>
          `})}
      </div>
      <slot @slotchange=${this.handleSlotChange}></slot>
    `}};m([G({type:String})],X.prototype,`value`,void 0),m([G({type:String,reflect:!0})],X.prototype,`variant`,void 0),m([K()],X.prototype,`tabs`,void 0),X=m([W(`sui-tabs`)],X);var Ye=`.ui-accordion__item`,Z=`.ui-accordion__trigger`,Xe=class extends HTMLElement{constructor(...e){super(...e),this.suppressEvents=!1,this.observer=new MutationObserver(()=>this.upgradeItems()),this.handleClick=e=>{let t=e.target.closest(Z);if(!t||!this.contains(t)||t.disabled)return;let n=t.closest(Ye);n?.hasAttribute(`disabled`)||n&&this.toggle(n)},this.handleKeydown=e=>{let t=e.target.closest(Z);if(!t)return;let n=this.triggers,r=n.indexOf(t);if(r<0)return;let i;switch(e.key){case`ArrowDown`:i=n[(r+1)%n.length];break;case`ArrowUp`:i=n[(r-1+n.length)%n.length];break;case`Home`:i=n[0];break;case`End`:i=n[n.length-1];break;default:return}e.preventDefault(),i?.focus()}}static get observedAttributes(){return[`multiple`]}get multiple(){return this.hasAttribute(`multiple`)}set multiple(e){this.toggleAttribute(`multiple`,e)}connectedCallback(){this.classList.add(`ui-accordion`),this.setAttribute(`role`,`presentation`),this.upgradeItems(),this.observer.observe(this,{childList:!0,subtree:!0}),queueMicrotask(()=>this.upgradeItems()),this.addEventListener(`click`,this.handleClick),this.addEventListener(`keydown`,this.handleKeydown)}disconnectedCallback(){this.observer.disconnect(),this.removeEventListener(`click`,this.handleClick),this.removeEventListener(`keydown`,this.handleKeydown)}attributeChangedCallback(){this.isConnected&&this.ensureSingleOpen()}get items(){return Array.from(this.children).filter(e=>e instanceof HTMLElement&&e.matches(Ye))}get triggers(){return this.items.map(e=>e.querySelector(Z)).filter(e=>!!e&&!e.disabled)}upgradeItems(){this.suppressEvents=!0,this.items.forEach(e=>{let t=e.querySelector(Z),n=e.querySelector(`.ui-accordion__content`);if(!t||!n)return;t.type=`button`,e.id||=u(`sui-accordion-item`),n.id||=u(`sui-accordion-panel`),t.id||=`sui-accordion-trigger-${n.id}`,t.setAttribute(`aria-controls`,n.id),n.setAttribute(`role`,`region`),n.setAttribute(`aria-labelledby`,t.id);let r=e.hasAttribute(`disabled`)||t.disabled;t.disabled=r,r?t.setAttribute(`aria-disabled`,`true`):t.removeAttribute(`aria-disabled`),this.setItemOpen(e,e.classList.contains(`open`)&&!r,!1)}),this.ensureSingleOpen(),this.suppressEvents=!1}ensureSingleOpen(){if(this.multiple)return;let e=this.items.find(e=>e.classList.contains(`open`));for(let t of this.items)t!==e&&t.classList.contains(`open`)&&this.setItemOpen(t,!1,!1)}setItemOpen(e,t,n=!0){let r=e.querySelector(Z),i=e.querySelector(`.ui-accordion__content`);r&&i&&(e.classList.toggle(`open`,t),r.setAttribute(`aria-expanded`,String(t)),i.hidden=!t,n&&!this.suppressEvents&&this.dispatchEvent(new CustomEvent(`sui-change`,{detail:{open:this.items.filter(e=>e.classList.contains(`open`)).map(e=>e.id)},bubbles:!0,composed:!0})))}toggle(e){if(e.hasAttribute(`disabled`)||e.querySelector(Z)?.disabled)return;let t=!e.classList.contains(`open`);t&&!this.multiple&&this.items.forEach(t=>{t!==e&&this.setItemOpen(t,!1,!1)}),this.setItemOpen(e,t)}};customElements.get(`sui-accordion`)||customElements.define(`sui-accordion`,Xe);var Ze=class extends HTMLElement{constructor(...t){super(...t),this.observer=new MutationObserver(()=>this.upgrade()),this.panelId=u(`sui-popover`),this.previousOpen=!1,this.hasSynced=!1,this.activeTrigger=null,this.activePanel=null,this.focusWasInside=!1,this.handleFocusIn=e=>{this.focusWasInside=!!(this.activePanel&&r(this.activePanel,e.target))},this.handleClick=e=>{let t=this.activeTrigger;if(!t)return;let n=e.target;(n===t||t.contains(n))&&(e.preventDefault(),this.open=!this.open)},this.handleDocumentClick=e=>{this.open&&!e.composedPath().includes(this)&&this.close()},this.handleKeydown=t=>{if(t.key===`Escape`&&this.open)t.preventDefault(),this.close(!0);else if(t.key===`Tab`&&this.open)queueMicrotask(()=>{r(this,document.activeElement)||this.close()});else if((t.key===`ArrowDown`||t.key===`Enter`||t.key===` `)&&t.target===this.activeTrigger){t.preventDefault(),this.open=!0;let n=this.activePanel;requestAnimationFrame(()=>{n&&Array.from(n.querySelectorAll(`*`)).find(e)?.focus()})}}}static get observedAttributes(){return[`open`,`label`]}get open(){return this.hasAttribute(`open`)}set open(e){this.toggleAttribute(`open`,e)}get label(){return this.getAttribute(`label`)??``}set label(e){e?this.setAttribute(`label`,e):this.removeAttribute(`label`)}connectedCallback(){this.classList.add(`ui-popover`),this.upgrade(),this.observer.observe(this,{childList:!0,subtree:!0}),queueMicrotask(()=>this.upgrade()),this.addEventListener(`click`,this.handleClick),document.addEventListener(`focusin`,this.handleFocusIn),document.addEventListener(`click`,this.handleDocumentClick),document.addEventListener(`keydown`,this.handleKeydown)}disconnectedCallback(){this.observer.disconnect(),this.removeEventListener(`click`,this.handleClick),document.removeEventListener(`focusin`,this.handleFocusIn),document.removeEventListener(`click`,this.handleDocumentClick),document.removeEventListener(`keydown`,this.handleKeydown)}attributeChangedCallback(){this.isConnected&&this.upgrade()}resolvePanel(){return this.querySelector(`[slot='content'], .ui-popover__content, [data-popover-content]`)}resolveTrigger(e){return this.querySelector(`[slot='trigger']`)||Array.from(this.querySelectorAll(`[data-popover-trigger]`)).find(t=>!e?.contains(t))||(Array.from(this.querySelectorAll(`button, a[href], input, [tabindex]`)).find(t=>!e?.contains(t))??null)}upgrade(){let e=this.resolvePanel(),t=this.resolveTrigger(e);if(!t)this.clearReferences();else if(e)this.activeTrigger&&this.activeTrigger!==t&&this.clearTrigger(this.activeTrigger),this.activeTrigger=t,this.activePanel=e,t instanceof HTMLButtonElement&&(t.type=t.type||`button`),e.classList.add(`ui-popover__content`),e.id||=this.panelId,t.setAttribute(`aria-haspopup`,`dialog`),t.setAttribute(`aria-controls`,e.id),e.setAttribute(`role`,`dialog`),this.sync();else{let e=this.focusWasInside||!!(this.activePanel&&r(this.activePanel,document.activeElement)),n=this.activeTrigger??t,i=this.open;this.clearReferences(),i&&(this.open=!1,this.previousOpen=!1,this.hasSynced=!0,this.classList.remove(`open`,`ui-popover--top`,`ui-popover--end`),this.dispatchEvent(new CustomEvent(`sui-close`,{bubbles:!0,composed:!0})),e&&n.focus()),this.focusWasInside=!1}}sync(){let e=this.activeTrigger,t=this.activePanel;if(!e||!t)return;this.classList.toggle(`open`,this.open),e.setAttribute(`aria-expanded`,String(this.open)),t.hidden=!this.open;let n=this.label.trim();t.setAttribute(`aria-label`,n||e.textContent?.trim()||`Popover`);let r=this.hasSynced&&this.open!==this.previousOpen;this.previousOpen=this.open,this.hasSynced=!0,this.open?(requestAnimationFrame(()=>this.measure()),r&&this.dispatchEvent(new CustomEvent(`sui-open`,{bubbles:!0,composed:!0}))):(this.classList.remove(`ui-popover--top`,`ui-popover--end`),r&&this.dispatchEvent(new CustomEvent(`sui-close`,{bubbles:!0,composed:!0})))}clearTrigger(e){e.removeAttribute(`aria-haspopup`),e.removeAttribute(`aria-controls`),e.removeAttribute(`aria-expanded`)}clearReferences(){this.activeTrigger&&this.clearTrigger(this.activeTrigger),this.activeTrigger=null,this.activePanel=null}measure(){let e=this.activeTrigger?.getBoundingClientRect(),t=this.activePanel?.getBoundingClientRect();if(!this.open||!e||!t)return;let{side:n,align:r}=qe(e,t);this.classList.toggle(`ui-popover--top`,n===`top`),this.classList.toggle(`ui-popover--end`,r===`end`)}close(e=!1){if(!this.open)return;let t=this.activeTrigger;this.open=!1,e&&t?.focus()}};customElements.get(`sui-popover`)||customElements.define(`sui-popover`,Ze);var Qe=class extends HTMLElement{constructor(...e){super(...e),this.observer=new MutationObserver(()=>this.upgrade()),this.contentId=u(`sui-tooltip`),this.generated=null,this.currentContent=null,this.activeTrigger=null,this.describedTrigger=null,this.describedToken=null,this.resizeObserver=null,this.tracking=!1,this.positioned=null,this.showTooltip=()=>{this.currentContent&&this.activeTrigger&&(this.isDisabled(this.activeTrigger)||(this.classList.contains(`ui-tooltip--visible`)||(this.savePosition(),this.currentContent.style.setProperty(`left`,`${-this.getBoundingClientRect().left}px`,`important`)),this.classList.add(`ui-tooltip--visible`),this.positionContent(),this.startPositioning()))},this.hideTooltip=()=>{this.classList.remove(`ui-tooltip--visible`),this.stopPositioning()},this.schedulePosition=()=>{this.tracking&&this.positionFrame===void 0&&(this.positionFrame=requestAnimationFrame(()=>{this.positionFrame=void 0,this.positionContent()}))}}static get observedAttributes(){return[`content`]}get content(){return this.getAttribute(`content`)??``}set content(e){e?this.setAttribute(`content`,e):this.removeAttribute(`content`)}connectedCallback(){this.classList.add(`ui-tooltip`),this.upgrade(),this.observer.observe(this,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:[`disabled`,`aria-disabled`]}),queueMicrotask(()=>this.upgrade())}disconnectedCallback(){this.observer.disconnect(),this.detachTrigger(),this.classList.remove(`ui-tooltip--visible`)}attributeChangedCallback(){this.isConnected&&this.upgrade()}upgrade(){let e=this.getAttribute(`content`),t=this.querySelector(`[slot='content']`);t&&this.generated&&(this.generated.remove(),this.generated=null),this.generated&&!e&&(this.generated.remove(),this.generated=null);let n=t??this.generated;if(n||=this.querySelector(`.ui-tooltip__content`),!n&&e&&(this.generated=document.createElement(`span`),this.generated.setAttribute(`data-sui-tooltip-generated`,``),this.generated.textContent=e,this.append(this.generated),n=this.generated),!n){this.currentContent=null,this.detachTrigger(),this.classList.remove(`ui-tooltip--visible`);return}n!==this.currentContent&&this.stopPositioning(),this.currentContent=n,n.classList.add(`ui-tooltip__content`),n===this.generated&&e&&n.textContent!==e&&(n.textContent=e),n.setAttribute(`role`,`tooltip`),n.id||(n.id=this.contentId);let r=this.resolveTrigger(n);r!==this.activeTrigger&&this.detachTrigger(),this.attachTrigger(r),this.describe(r,n.id),this.isDisabled(r)?this.hideTooltip():this.classList.contains(`ui-tooltip--visible`)&&(this.positionContent(),this.startPositioning())}resolveTrigger(e){return this.querySelector(`[slot='trigger']`)||Array.from(this.querySelectorAll(`button, a, input, [tabindex]`)).find(t=>!e.contains(t))||(this.hasAttribute(`tabindex`)||(this.tabIndex=0),this)}attachTrigger(e){this.activeTrigger=e,e.setAttribute(`data-sui-tooltip-trigger`,``),e.addEventListener(`pointerenter`,this.showTooltip),e.addEventListener(`focusin`,this.showTooltip),e.addEventListener(`pointerleave`,this.hideTooltip),e.addEventListener(`focusout`,this.hideTooltip)}detachTrigger(){this.hideTooltip();let e=this.activeTrigger;e&&(e.removeEventListener(`pointerenter`,this.showTooltip),e.removeEventListener(`focusin`,this.showTooltip),e.removeEventListener(`pointerleave`,this.hideTooltip),e.removeEventListener(`focusout`,this.hideTooltip),e.removeAttribute(`data-sui-tooltip-trigger`),this.removeToken(e,this.describedToken),this.activeTrigger=null,this.describedTrigger=null,this.describedToken=null,this.classList.remove(`ui-tooltip--visible`))}describe(e,t){this.describedTrigger&&this.describedTrigger!==e&&this.removeToken(this.describedTrigger,this.describedToken),this.describedTrigger===e&&this.describedToken!==t&&this.removeToken(e,this.describedToken);let n=$e(e.getAttribute(`aria-describedby`));n.includes(t)||n.push(t),e.setAttribute(`aria-describedby`,n.join(` `)),this.describedTrigger=e,this.describedToken=t}removeToken(e,t){if(!e||!t)return;let n=$e(e.getAttribute(`aria-describedby`)).filter(e=>e!==t);n.length?e.setAttribute(`aria-describedby`,n.join(` `)):e.removeAttribute(`aria-describedby`)}isDisabled(e){return e.hasAttribute(`disabled`)||e.getAttribute(`aria-disabled`)===`true`}startPositioning(){!this.tracking&&this.currentContent&&this.activeTrigger&&(this.tracking=!0,window.addEventListener(`resize`,this.schedulePosition),window.addEventListener(`scroll`,this.schedulePosition,!0),typeof ResizeObserver<`u`&&(this.resizeObserver=new ResizeObserver(this.schedulePosition),this.resizeObserver.observe(this.currentContent),this.resizeObserver.observe(this.activeTrigger)))}stopPositioning(){this.tracking=!1,window.removeEventListener(`resize`,this.schedulePosition),window.removeEventListener(`scroll`,this.schedulePosition,!0),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.positionFrame!==void 0&&cancelAnimationFrame(this.positionFrame),this.positionFrame=void 0,this.restorePosition()}restorePosition(){if(this.positioned){for(let{name:e,value:t,priority:n}of this.positioned.styles)t?this.positioned.element.style.setProperty(e,t,n):this.positioned.element.style.removeProperty(e);this.positioned=null}}savePosition(){let e=this.currentContent;e&&this.positioned?.element!==e&&(this.restorePosition(),this.positioned={element:e,styles:[`left`,`max-width`].map(t=>({name:t,value:e.style.getPropertyValue(t),priority:e.style.getPropertyPriority(t)}))})}positionContent(){let e=this.currentContent,t=this.activeTrigger;if(!e||!t||!this.classList.contains(`ui-tooltip--visible`))return;if(this.isDisabled(t)){this.hideTooltip();return}this.savePosition();let n=this.positioned.styles.find(({name:e})=>e===`max-width`);n.value?e.style.setProperty(`max-width`,n.value,n.priority):e.style.removeProperty(`max-width`);let r=getComputedStyle(e),i=parseFloat(r.paddingLeft)||0,a=document.documentElement.clientWidth,o=Math.max(0,a-2*i),s=r.maxWidth===`none`?`${o}px`:`min(${r.maxWidth}, ${o}px)`;e.style.setProperty(`max-width`,s,`important`);let c=e.getBoundingClientRect(),l=t.getBoundingClientRect(),u=(l.left+l.right-c.width)/2,d=Math.max(i,Math.min(u,a-i-c.width))-c.left;if(d){let t=parseFloat(getComputedStyle(e).left)||0;e.style.setProperty(`left`,`${t+d}px`,`important`)}}};function $e(e){return(e??``).split(/\s+/).filter(Boolean)}customElements.get(`sui-tooltip`)||customElements.define(`sui-tooltip`,Qe);var et=class extends HTMLElement{constructor(...e){super(...e),this.generated=null,this.ownedVariant=``,this.ownsRole=!1}static get observedAttributes(){return[`title`,`message`,`variant`,`duration`]}get duration(){let e=Number(this.getAttribute(`duration`)??5e3);return Number.isFinite(e)?Math.max(0,e):5e3}set duration(e){let t=Number(e);Number.isFinite(t)&&t>=0?this.setAttribute(`duration`,String(t)):this.removeAttribute(`duration`)}get message(){return this.getAttribute(`message`)??``}set message(e){e?this.setAttribute(`message`,e):this.removeAttribute(`message`)}get variant(){let e=this.getAttribute(`variant`);return e===`success`||e===`warning`||e===`danger`?e:`default`}set variant(e){!e||e==="default"?this.removeAttribute(`variant`):this.setAttribute(`variant`,e)}connectedCallback(){this.classList.add(`ui-toast`),this.closest(`sui-toast-container`)?(this.ownsRole&&this.getAttribute(`role`)===`status`&&this.removeAttribute(`role`),this.ownsRole=!1):this.hasAttribute(`role`)||(this.setAttribute(`role`,`status`),this.ownsRole=!0),this.closest(`sui-toast-container`)?this.render():(this.generated?.remove(),this.generated=null,this.renderTimer=window.setTimeout(()=>{this.renderTimer=void 0,this.isConnected&&(this.render(),this.scheduleDismiss())},100)),this.renderTimer===void 0&&this.scheduleDismiss()}disconnectedCallback(){window.clearTimeout(this.dismissTimer),window.clearTimeout(this.renderTimer),this.renderTimer=void 0}attributeChangedCallback(){this.isConnected&&this.renderTimer===void 0&&(this.render(),this.scheduleDismiss())}dismiss(){window.clearTimeout(this.dismissTimer),this.dispatchEvent(new CustomEvent(`sui-dismiss`,{bubbles:!0,composed:!0})),this.remove()}render(){let e=this.getAttribute(`variant`)??`default`;this.ownedVariant&&this.classList.remove(this.ownedVariant),this.ownedVariant=e!=="default"&&/^(success|warning|danger)$/.test(e)?`ui-toast--${e}`:``,this.ownedVariant&&this.classList.add(this.ownedVariant);let t=this.getAttribute(`title`),n=this.getAttribute(`message`);if(this.generated?.remove(),this.generated=null,!t&&!n)return;let r=document.createElement(`div`);if(t){let e=document.createElement(`div`);e.className=`ui-toast__title`,e.textContent=t,r.append(e)}if(n){let e=document.createElement(`div`);e.className=`ui-toast__body`,e.textContent=n,r.append(e)}this.generated=r,this.append(r)}scheduleDismiss(){window.clearTimeout(this.dismissTimer),this.duration>0&&(this.dismissTimer=window.setTimeout(()=>this.dismiss(),this.duration))}static show(e){let t=document.querySelector(`sui-toast-container`);t||(t=document.createElement(`sui-toast-container`),document.body.append(t));let n=document.createElement(`sui-toast`);return e.title&&n.setAttribute(`title`,e.title),e.message&&n.setAttribute(`message`,e.message),e.variant&&e.variant!=="default"&&n.setAttribute(`variant`,e.variant),e.duration!==void 0&&n.setAttribute(`duration`,String(e.duration)),t.append(n),n}},tt=class extends HTMLElement{connectedCallback(){this.classList.add(`ui-toast-container`),this.setAttribute(`aria-live`,this.getAttribute(`aria-live`)??`polite`),this.setAttribute(`aria-relevant`,`additions`)}};customElements.get(`sui-toast`)||customElements.define(`sui-toast`,et),customElements.get(`sui-toast-container`)||customElements.define(`sui-toast-container`,tt);var nt=class extends HTMLElement{constructor(...e){super(...e),this.observer=null}static get observedAttributes(){return[`variant`]}get variant(){return this.getAttribute(`variant`)??``}set variant(e){e?this.setAttribute(`variant`,e):this.removeAttribute(`variant`)}connectedCallback(){this.classList.add(`ui-tag`),this.upgrade(),this.observer=new ResizeObserver(()=>this.updateGeometry()),this.observer.observe(this),queueMicrotask(()=>this.updateGeometry())}disconnectedCallback(){this.observer?.disconnect(),this.observer=null}attributeChangedCallback(){this.isConnected&&this.applyVariant()}upgrade(){if(!this.querySelector(`svg`)){let e=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);e.setAttribute(`viewBox`,`0 0 400 100`),e.setAttribute(`preserveAspectRatio`,`xMinYMid meet`);let t=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);e.append(t),this.prepend(e)}if(!this.querySelector(`:scope > span`)){let e=Array.from(this.childNodes).filter(e=>e.nodeType===Node.TEXT_NODE).map(e=>e.textContent??``).join(``).trim();Array.from(this.childNodes).filter(e=>e.nodeType===Node.TEXT_NODE).forEach(e=>e.remove());let t=document.createElement(`span`);t.textContent=e,this.append(t)}this.applyVariant(),this.updateGeometry()}applyVariant(){let e=[`primary`,`success`,`warning`,`danger`,`info`,`outline`];e.forEach(e=>this.classList.remove(`ui-tag--${e}`));let t=this.getAttribute(`variant`);t&&e.includes(t)&&this.classList.add(`ui-tag--${t}`)}updateGeometry(){let e=this.querySelector(`svg`),t=this.querySelector(`svg path`);if(!e||!t)return;let n=this.getBoundingClientRect();if(n.height===0)return;let r=n.width/n.height*100,i=Math.max(10,r-67.36),a=i+28.88,o=`M19.54,99.07c-10.77,0-19.53-8.76-19.53-19.53V19.54C0,8.77,8.77,0,19.54,0h${i.toFixed(2)}c5.51,0,10.8,2.35,14.49,6.44l27.11,30c6.75,7.47,6.75,18.73,0,26.19l-27.11,30c-3.7,4.09-8.98,6.44-14.49,6.44H19.54ZM${a.toFixed(2)},31.32c-10.05,0-18.22,8.17-18.22,18.22s8.17,18.22,18.22,18.22,18.22-8.17,18.22-18.22-8.17-18.22-18.22-18.22Z`;t.setAttribute(`d`,o),e.setAttribute(`viewBox`,`0 0 ${r.toFixed(2)} 100`)}};customElements.get(`sui-tag`)||customElements.define(`sui-tag`,nt);var Q=class extends U{constructor(...e){super(...e),this.open=!1,this.showNames=!1,this.label=`Team members`,this.members=[],this.observer=new MutationObserver(()=>this.collectMembers()),this.pinned=!1,this.suppressed=!1,this.pointerInside=!1,this.pointerDown=!1,this.memberAnimations=[],this.animationVersion=0,this.positionSurface=()=>{let e=this.renderRoot.querySelector(`.surface`);if(!this.hasAttribute(`data-expanded`)||!e?.matches(`:popover-open`))return;let t=this.getBoundingClientRect(),n=e.getBoundingClientRect();e.style.left=`${Math.max(8,Math.min(t.left,window.innerWidth-n.width-8))}px`,e.style.top=`${Math.max(8,Math.min(t.top,window.innerHeight-n.height-8))}px`},this.onScroll=e=>{let t=this.renderRoot.querySelector(`.surface`);t&&e.composedPath().includes(t)||(this.open?(this.positionSurface(),this.pinned=!1,this.suppressed=!0,this.pointerInside=!1,this.open=!1):this.hasAttribute(`data-expanded`)&&this.positionSurface())},this.onEnter=e=>{e.pointerType!==`touch`&&(this.pointerInside=!0,this.suppressed||(this.open=!0))},this.onLeave=e=>{e.pointerType!==`touch`&&(this.pointerInside=!1,this.suppressed=!1,!this.pinned&&!this.matches(`:focus-within`)&&(this.open=!1))},this.onClick=e=>{this.pointerDown=!1,e.detail===0?(this.pinned=!1,this.suppressed=this.open,this.open=!this.open):this.pinned?(this.pinned=!1,this.suppressed=!0,this.open=!1):(this.pinned=!0,this.suppressed=!1,this.open=!0)},this.onFocus=()=>{!this.pointerDown&&!this.suppressed&&(this.open=!0)},this.onBlur=()=>queueMicrotask(()=>{this.isConnected&&(this.shadowRoot?.activeElement||this.matches(`:focus-within`)||this.pointerInside||(this.pinned=!1,this.open=!1))}),this.onSurfaceKeyDown=e=>{let t=this.renderRoot.querySelector(`.surface`);t&&(!this.open||t.scrollHeight<=t.clientHeight||(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),t.scrollTop+=(e.key===`ArrowDown`?1:-1)*t.clientHeight/4))},this.onDocumentPointerDown=e=>{this.open&&!e.composedPath().includes(this)&&(this.pinned=!1,this.open=!1)},this.onDocumentKeyDown=e=>{this.open&&e.key===`Escape`&&(this.pointerInside||e.composedPath().includes(this))&&(e.preventDefault(),e.stopPropagation(),this.pinned=!1,this.suppressed=!0,this.open=!1)}}static{this.styles=v`
    :host { display: inline-block; position: relative; vertical-align: middle; }
    * { box-sizing: border-box; }
    .spacer, .surface { display: inline-flex; align-items: center; }
    .spacer { visibility: hidden; pointer-events: none; padding: var(--sui-space-0-5); border: 1px solid transparent; }
    .surface {
      position: absolute; top: 0; left: 0; z-index: 1;
      flex-wrap: wrap; width: max-content; max-width: min(28rem, calc(100vw - 16px));
      max-height: calc(100vh - 16px); overflow: auto;
      padding: var(--sui-space-0-5); margin: 0; border: 1px solid transparent;
      border-radius: var(--sui-radius-full); background: transparent; color: var(--sui-color-text);
      font: inherit; text-align: left; cursor: pointer;
      transition: transform var(--sui-duration-normal) var(--sui-easing-standard),
        background-color var(--sui-duration-normal) var(--sui-easing-standard),
        border-color var(--sui-duration-normal) var(--sui-easing-standard),
        box-shadow var(--sui-duration-normal) var(--sui-easing-standard);
    }
    :host([data-expanded]) .surface {
      z-index: var(--sui-z-popover); padding: var(--sui-space-0-5);
      background: var(--sui-color-surface-raised); border-color: var(--sui-color-border);
      border-radius: var(--sui-radius-full); box-shadow: var(--sui-shadow-floating);
    }
    .trigger {
      position: absolute; inset: 0; z-index: 1; width: 100%; height: 100%;
      padding: 0; border: 0; border-radius: inherit; background: transparent; cursor: pointer;
    }
    .trigger:focus-visible { outline: none; box-shadow: var(--sui-focus-ring); }
    .member { display: inline-flex; align-items: center; flex: none; min-width: 0; }
    .avatar {
      display: inline-flex; align-items: center; justify-content: center; flex: none;
      width: var(--sui-avatar-size, 36px); height: var(--sui-avatar-size, 36px);
      overflow: hidden; border: 2px solid var(--sui-color-surface-raised);
      border-radius: var(--sui-radius-full); background: var(--sui-gradient-primary);
      color: var(--sui-color-primary-contrast); font-size: var(--sui-font-size-sm);
      font-weight: var(--sui-font-weight-semibold);
    }
    .avatar.sm { --sui-avatar-size: 24px; font-size: var(--sui-font-size-3xs); }
    .avatar.lg { --sui-avatar-size: 48px; font-size: var(--sui-font-size-base); }
    .avatar img { width: 100%; height: 100%; object-fit: cover; }
    .spacer .member:not(:first-child), .surface .member:not(:first-child) {
      margin-left: calc(var(--sui-space-2) * -1);
    }
    .surface .extra {
      max-width: 0; opacity: 0; overflow: hidden; margin: 0 !important;
      transition: opacity var(--sui-duration-normal) var(--sui-easing-standard);
    }
    :host([data-expanded]) .surface .member:not(:first-child) { margin-left: var(--sui-space-2); }
    :host([data-expanded]) .surface .extra { max-width: 20rem; opacity: 1; margin-left: var(--sui-space-2) !important; }
    .count { overflow: hidden; max-width: 5rem; opacity: 1; }
    :host([data-expanded]) .surface .member.count { position: absolute; opacity: 0; margin: 0; pointer-events: none; }
    .name { max-width: 0; overflow: hidden; opacity: 0; white-space: nowrap; font-size: var(--sui-font-size-sm);
    }
    :host([data-expanded][show-names]) .name { max-width: 12rem; opacity: 1; padding-left: var(--sui-space-2); }
    :host([data-expanded][show-names]) .surface {
      flex-direction: column; flex-wrap: nowrap; align-items: stretch;
      border-radius: var(--sui-radius-md); padding: var(--sui-space-1);
      max-height: min(calc(var(--sui-avatar-group-visible-rows, 5) * 48px + 2 * var(--sui-space-1) + 2px), calc(100vh - 16px));
    }
    :host([data-expanded][show-names]) .surface .member:not(.count) {
      min-height: 48px; margin: 0 !important;
    }
    :host([data-expanded][show-names]) .surface .member.count { display: none; }
    :host([data-expanded][show-names]) .name { max-width: min(12rem, calc(100vw - 90px)); text-overflow: ellipsis; }
    .surface:popover-open { position: fixed; inset: auto; margin: 0; }
    .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
      overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
    @media (prefers-reduced-motion: reduce) {
      .surface, .surface .member, .surface .extra, .count, .name { transition: none !important; }
    }
  `}connectedCallback(){super.connectedCallback(),this.collectMembers(),this.observer.observe(this,{childList:!0,subtree:!0,attributes:!0,characterData:!0}),queueMicrotask(()=>{this.isConnected&&this.collectMembers()}),document.addEventListener(`pointerdown`,this.onDocumentPointerDown),document.addEventListener(`keydown`,this.onDocumentKeyDown,!0),window.addEventListener(`resize`,this.positionSurface),window.addEventListener(`scroll`,this.onScroll,!0)}disconnectedCallback(){super.disconnectedCallback(),this.animationVersion++,this.animation?.cancel(),this.memberAnimations.forEach(e=>e.cancel()),this.observer.disconnect(),document.removeEventListener(`pointerdown`,this.onDocumentPointerDown),document.removeEventListener(`keydown`,this.onDocumentKeyDown,!0),window.removeEventListener(`resize`,this.positionSurface),window.removeEventListener(`scroll`,this.onScroll,!0)}updated(e){e.has(`open`)&&!this.open&&(this.pinned=!1);let t=this.renderRoot.querySelector(`.surface`);if(t){if(e.has(`open`)){let e=++this.animationVersion;if(this.animation?.cancel(),this.memberAnimations.forEach(e=>e.cancel()),this.memberAnimations=[],this.open)this.setAttribute(`data-expanded`,``),typeof t.showPopover==`function`&&!t.matches(`:popover-open`)&&(t.setAttribute(`popover`,`manual`),t.showPopover()),this.positionSurface(),this.animateSurface(t,!0);else if(this.hasAttribute(`data-expanded`)){let n=this.animateSurface(t,!1);n?n.finished.catch(()=>{}).then(()=>{e===this.animationVersion&&!this.open&&this.finishClose(t)}):this.finishClose(t)}}else this.open&&this.positionSurface()}}finishClose(e){this.removeAttribute(`data-expanded`),this.animation?.cancel(),this.memberAnimations.forEach(e=>e.cancel()),this.memberAnimations=[];let t=e.querySelector(`.member.count`);t?.style.removeProperty(`left`),t?.style.removeProperty(`top`),e.hasAttribute(`popover`)&&(e.hidePopover(),e.removeAttribute(`popover`),e.style.removeProperty(`left`),e.style.removeProperty(`top`))}animateSurface(e,t){if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||typeof e.animate!=`function`)return;let n=getComputedStyle(this).getPropertyValue(`--sui-duration-normal`).trim(),r=Number.parseFloat(n)*(n.endsWith(`ms`)?1:1e3);if(!Number.isFinite(r)||r<=0)return;let i=this.getBoundingClientRect(),a=e.getBoundingClientRect(),o=Math.max(0,a.width-i.width),s=Math.max(0,a.height-i.height),c=this.showNames?{opacity:0,transform:`translateY(-4px)`}:{clipPath:`inset(0px ${o}px ${s}px 0px round 999px)`,transform:`translateY(0px)`},l=this.showNames?{opacity:1,transform:`translateY(0px)`}:{clipPath:`inset(0px 0px 0px 0px round 999px)`,transform:`translateY(0px)`};if(!this.showNames){let n=[...this.renderRoot.querySelectorAll(`.spacer .member:not(.count)`)];[...e.querySelectorAll(`.member:not(.count)`)].forEach((e,i)=>{let a=n[Math.min(i,n.length-1)];if(!a)return;let o=a.getBoundingClientRect(),s=e.getBoundingClientRect(),c={transform:`translate(${o.left-s.left}px, ${o.top-s.top}px)`,opacity:i>=3?0:1},l={transform:`translate(0, 0)`,opacity:1},u=e.animate(t?[{...c,offset:0},{...c,offset:.2},{...l,offset:1}]:[{...l,offset:0},{...c,offset:.8},{...c,offset:1}],{duration:r,easing:`ease`,fill:`both`});this.memberAnimations.push(u),t&&u.finished.then(()=>u.cancel()).catch(()=>{})});let i=this.renderRoot.querySelector(`.spacer .count`),o=e.querySelector(`.member.count`);if(i&&o){let n=i.getBoundingClientRect();o.style.left=`${n.left-a.left-e.clientLeft}px`,o.style.top=`${n.top-a.top-e.clientTop}px`;let s=o.animate(t?[{opacity:1,offset:0},{opacity:0,offset:.4},{opacity:0,offset:1}]:[{opacity:0,offset:0},{opacity:0,offset:.6},{opacity:1,offset:1}],{duration:r,easing:`ease`,fill:`both`});this.memberAnimations.push(s),t&&s.finished.then(()=>s.cancel()).catch(()=>{})}}let u={...c},d=this.showNames?t?[c,l]:[l,c]:t?[{...c,offset:0},{...u,offset:.2},{...l,offset:1}]:[{...l,offset:0},{...u,offset:.8},{...c,offset:1}];if(this.animation=e.animate(d,{duration:r,easing:`ease`,fill:`both`}),t){let e=this.animation;e.finished.then(()=>e.cancel()).catch(()=>{})}return this.animation}collectMembers(){this.members=Array.from(this.children).map(e=>{let t=e instanceof HTMLImageElement?e:e.querySelector(`img`);return{name:e.getAttribute(`aria-label`)?.trim()||t?.alt.trim()||e.textContent?.trim()||``,initials:t?``:e.textContent?.trim()||``,image:t?.getAttribute(`src`)||``,size:e.classList.contains(`ui-avatar--sm`)?`sm`:e.classList.contains(`ui-avatar--lg`)?`lg`:``}}).filter(e=>!!e.name)}avatar(e){return P`<span class="avatar ${e.size}">${e.image?P`<img src=${e.image} alt="" />`:e.initials}</span>`}compact(){return P`${this.members.slice(0,3).map(e=>P`<span class="member">${this.avatar(e)}</span>`)}
      ${this.members.length>3?P`<span class="member count"><span class="avatar">+${this.members.length-3}</span></span>`:I}`}render(){return P`
      <span class="spacer" aria-hidden="true">${this.compact()}</span>
      <div class="surface" @pointerenter=${this.onEnter} @pointerleave=${this.onLeave}>
        ${this.members.map((e,t)=>P`<span class="member ${t>=3?`extra`:``}" aria-hidden="true">${this.avatar(e)}${this.showNames?P`<span class="name">${e.name}</span>`:I}</span>`)}
        ${this.members.length>3?P`<span class="member count" aria-hidden="true"><span class="avatar">+${this.members.length-3}</span></span>`:I}
        <button class="trigger" type="button" aria-label=${this.label} aria-expanded=${String(this.open)}
          aria-controls="members" @pointerdown=${()=>{this.pointerDown=!0}}
          @pointercancel=${()=>{this.pointerDown=!1}}
          @click=${this.onClick} @focus=${this.onFocus} @blur=${this.onBlur} @keydown=${this.onSurfaceKeyDown}></button>
      </div>
      <ul id="members" class="sr-only" aria-label=${this.label}>
        ${this.members.map(e=>P`<li>${e.name}</li>`)}
      </ul>
    `}};m([G({type:Boolean,reflect:!0})],Q.prototype,`open`,void 0),m([G({type:Boolean,reflect:!0,attribute:`show-names`})],Q.prototype,`showNames`,void 0),m([G({type:String})],Q.prototype,`label`,void 0),m([K()],Q.prototype,`members`,void 0),Q=m([W(`sui-avatar-group`)],Q);var $=new Map,rt=(e,t)=>{let n=e.detail?.id;if(typeof n!=`string`||!n)return;let r=document.getElementById(n);r&&[`sui-drawer`,`sui-modal`].includes(r.localName)&&customElements.get(r.localName)&&(t===`open`?r.open=!0:typeof r.close==`function`&&r.close())};document.addEventListener(`sui:overlay-open`,e=>rt(e,`open`)),document.addEventListener(`sui:overlay-close`,e=>rt(e,`close`));var it=()=>{$.forEach((e,t)=>{t.isConnected||(e(),$.delete(t))}),document.querySelectorAll(`[data-sui-mobile-navigation]:not([data-sui-navigation-ready])`).forEach(e=>{let t=e.querySelector(`[data-sui-navigation-sidebar]`),n=e.querySelector(`[data-sui-navigation-content]`),r=e.querySelector(`[data-sui-navigation-drawer-content]`),i=e.querySelector(`[data-sui-navigation-drawer]`),a=e.querySelector(`[data-sui-navigation-trigger]`),o=e.querySelector(`[data-sui-navigation-close]`);if(!t||!n||!r||!i||!a||!o)return;let s=window.matchMedia(`(max-width: 767px)`),c=!1,l=()=>{s.matches?r.append(n):(i.open&&(c=!0,i.close(`dismiss`)),t.append(n),document.activeElement===a&&n.querySelector(`a, button, [tabindex]:not([tabindex="-1"])`)?.focus())};a.addEventListener(`click`,()=>{a.focus(),i.open=!0}),o.addEventListener(`click`,()=>i.close(`dismiss`)),i.addEventListener(`sui-open`,()=>a.setAttribute(`aria-expanded`,`true`)),i.addEventListener(`sui-close`,()=>{a.setAttribute(`aria-expanded`,`false`),c&&!s.matches&&(c=!1,setTimeout(()=>{s.matches||n.querySelector(`a, button, [tabindex]:not([tabindex="-1"])`)?.focus()},0))}),r.addEventListener(`click`,e=>{e.target instanceof Element&&e.target.closest(`a[href]:not([aria-disabled="true"])`)&&i.close(`dismiss`)}),s.addEventListener(`change`,l),$.set(e,()=>s.removeEventListener(`change`,l)),l(),i.hidden=!1,e.setAttribute(`data-sui-navigation-ready`,``)})},at=()=>{document.querySelectorAll(`[data-sui-floating-header]`).forEach(e=>{e.classList.toggle(`ui-app-shell__header--scrolled`,window.scrollY>0)})},ot=()=>{at(),customElements.whenDefined(`sui-drawer`).then(it)};window.addEventListener(`scroll`,at,{passive:!0}),document.addEventListener(`livewire:navigated`,ot),document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,ot,{once:!0}):ot();