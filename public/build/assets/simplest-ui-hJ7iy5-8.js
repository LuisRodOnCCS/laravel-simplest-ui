function e(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var t=globalThis,n=t.ShadowRoot&&(t.ShadyCSS===void 0||t.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,r=Symbol(),i=new WeakMap,a=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(n&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=i.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&i.set(t,e))}return e}toString(){return this.cssText}},o=e=>new a(typeof e==`string`?e:e+``,void 0,r),s=(e,...t)=>new a(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,r),c=(e,r)=>{if(n)e.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of r){let r=document.createElement(`style`),i=t.litNonce;i!==void 0&&r.setAttribute(`nonce`,i),r.textContent=n.cssText,e.appendChild(r)}},l=n?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return o(t)})(e):e,{is:u,defineProperty:d,getOwnPropertyDescriptor:ee,getOwnPropertyNames:te,getOwnPropertySymbols:ne,getPrototypeOf:re}=Object,f=globalThis,ie=f.trustedTypes,ae=ie?ie.emptyScript:``,oe=f.reactiveElementPolyfillSupport,p=(e,t)=>e,m={toAttribute(e,t){switch(t){case Boolean:e=e?ae:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},h=(e,t)=>!u(e,t),g={attribute:!0,type:String,converter:m,reflect:!1,useDefault:!1,hasChanged:h};Symbol.metadata??=Symbol(`metadata`),f.litPropertyMetadata??=new WeakMap;var _=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=g){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&d(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=ee(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??g}static _$Ei(){if(this.hasOwnProperty(p(`elementProperties`)))return;let e=re(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(p(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(p(`properties`))){let e=this.properties,t=[...te(e),...ne(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(l(e))}else e!==void 0&&t.push(l(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return c(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?m:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?m:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??h)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};_.elementStyles=[],_.shadowRootOptions={mode:`open`},_[p(`elementProperties`)]=new Map,_[p(`finalized`)]=new Map,oe?.({ReactiveElement:_}),(f.reactiveElementVersions??=[]).push(`2.1.2`);var v=globalThis,se=e=>e,y=v.trustedTypes,ce=y?y.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,le=`$lit$`,b=`lit$${Math.random().toFixed(9).slice(2)}$`,x=`?`+b,ue=`<${x}>`,S=document,C=()=>S.createComment(``),w=e=>e===null||typeof e!=`object`&&typeof e!=`function`,T=Array.isArray,de=e=>T(e)||typeof e?.[Symbol.iterator]==`function`,E=`[ 	
\f\r]`,D=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,fe=/-->/g,pe=/>/g,O=RegExp(`>|${E}(?:([^\\s"'>=/]+)(${E}*=${E}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),me=/'/g,he=/"/g,ge=/^(?:script|style|textarea|title)$/i,k=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),A=Symbol.for(`lit-noChange`),j=Symbol.for(`lit-nothing`),_e=new WeakMap,M=S.createTreeWalker(S,129);function ve(e,t){if(!T(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ce===void 0?t:ce.createHTML(t)}var ye=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=D;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===D?c[1]===`!--`?o=fe:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=O):(ge.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=O):o=pe:o===O?c[0]===`>`?(o=i??D,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?O:c[3]===`"`?he:me):o===he||o===me?o=O:o===fe||o===pe?o=D:(o=O,i=void 0);let d=o===O&&e[t+1].startsWith(`/>`)?` `:``;a+=o===D?n+ue:l>=0?(r.push(s),n.slice(0,l)+le+n.slice(l)+b+d):n+b+(l===-2?t:d)}return[ve(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},N=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=ye(t,n);if(this.el=e.createElement(l,r),M.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=M.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(le)){let t=u[o++],n=i.getAttribute(e).split(b),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?xe:r[1]===`?`?Se:r[1]===`@`?Ce:I}),i.removeAttribute(e)}else e.startsWith(b)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(ge.test(i.tagName)){let e=i.textContent.split(b),t=e.length-1;if(t>0){i.textContent=y?y.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],C()),M.nextNode(),c.push({type:2,index:++a});i.append(e[t],C())}}}else if(i.nodeType===8){if(i.data===x)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(b,e+1))!==-1;)c.push({type:7,index:a}),e+=b.length-1}}a++}}static createElement(e,t){let n=S.createElement(`template`);return n.innerHTML=e,n}};function P(e,t,n=e,r){if(t===A)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=w(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=P(e,i._$AS(e,t.values),i,r)),t}var be=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??S).importNode(t,!0);M.currentNode=r;let i=M.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new F(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new we(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=M.nextNode(),a++)}return M.currentNode=S,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},F=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=j,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=P(this,e,t),w(e)?e===j||e==null||e===``?(this._$AH!==j&&this._$AR(),this._$AH=j):e!==this._$AH&&e!==A&&this._(e):e._$litType$===void 0?e.nodeType===void 0?de(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==j&&w(this._$AH)?this._$AA.nextSibling.data=e:this.T(S.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=N.createElement(ve(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new be(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=_e.get(e.strings);return t===void 0&&_e.set(e.strings,t=new N(e)),t}k(t){T(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(C()),this.O(C()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=se(e).nextSibling;se(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},I=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=j,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=j}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=P(this,e,t,0),a=!w(e)||e!==this._$AH&&e!==A,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=P(this,r[n+o],t,o),s===A&&(s=this._$AH[o]),a||=!w(s)||s!==this._$AH[o],s===j?e=j:e!==j&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===j?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},xe=class extends I{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===j?void 0:e}},Se=class extends I{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==j)}},Ce=class extends I{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=P(this,e,t,0)??j)===A)return;let n=this._$AH,r=e===j&&n!==j||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==j&&(n===j||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},we=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){P(this,e)}},Te=v.litHtmlPolyfillSupport;Te?.(N,F),(v.litHtmlVersions??=[]).push(`3.3.3`);var Ee=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new F(t.insertBefore(C(),e),e,void 0,n??{})}return i._$AI(e),i},L=globalThis,R=class extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ee(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return A}};R._$litElement$=!0,R.finalized=!0,L.litElementHydrateSupport?.({LitElement:R});var De=L.litElementPolyfillSupport;De?.({LitElement:R}),(L.litElementVersions??=[]).push(`4.2.2`);var z=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},Oe={attribute:!0,type:String,converter:m,reflect:!1,hasChanged:h},ke=(e=Oe,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function B(e){return(t,n)=>typeof n==`object`?ke(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function V(e){return B({...e,state:!0,attribute:!1})}var Ae=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function je(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return Ae(n,r,{get(){let n=e.call(this);return n===void 0&&(n=a(this),(n!==null||this.hasUpdated)&&t.call(this,n)),n}})}return Ae(n,r,{get(){return a(this)}})}}var H,Me=`button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])`,U=class extends R{static{H=this}constructor(...e){super(...e),this.uid=++H.instanceCount,this.open=!1,this.label=``,this.closeLabel=`Close`,this.disableBackdropClose=!1,this.previouslyFocused=null,this.holdsScrollLock=!1,this.handleKeydown=e=>{if(!this.open)return;if(e.key===`Escape`){e.preventDefault(),this.close(`escape`);return}if(e.key!==`Tab`)return;let t=this.getFocusable();if(!t.length){e.preventDefault();return}let n=t[0],r=t[t.length-1],i=this.getDeepActiveElement();e.shiftKey&&(i===n||!this.contains(i))?(e.preventDefault(),r.focus()):e.shiftKey||i!==r&&this.contains(i)||(e.preventDefault(),n.focus())},this.handleBackdropClick=e=>{e.target!==e.currentTarget||this.disableBackdropClose||this.close(`backdrop`)}}static{this.instanceCount=0}static{this.scrollLocks=0}static{this.previousOverflow=``}static{this.styles=s`
    :host {
      display: none;
    }
    :host([open]) {
      display: block;
    }
    .backdrop {
      position: fixed;
      inset: 0;
      background: var(--sui-color-backdrop);
      backdrop-filter: blur(var(--sui-blur-backdrop));
      -webkit-backdrop-filter: blur(var(--sui-blur-backdrop));
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: var(--sui-z-modal);
      padding: var(--sui-space-4);
    }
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
  `}get titleId(){return`sui-modal-title-${this.uid}`}get bodyId(){return`sui-modal-body-${this.uid}`}updated(e){if(!e.has(`open`))return;let t=e.get(`open`),n=t===!0,r=t===!1;this.open?(this.closeReason=void 0,this.previouslyFocused=document.activeElement,H.lockScroll(),this.holdsScrollLock=!0,r&&this.dispatchEvent(new CustomEvent(`sui-open`,{bubbles:!0,composed:!0})),this.updateComplete.then(()=>this.focusInitial())):(this.releaseScrollLock(),n&&(this.dispatchEvent(new CustomEvent(`sui-close`,{detail:{reason:this.closeReason??`programmatic`},bubbles:!0,composed:!0})),this.previouslyFocused?.focus?.(),this.previouslyFocused=null),this.closeReason=void 0)}static lockScroll(){H.scrollLocks++>0||(H.previousOverflow=document.body.style.overflow,document.body.style.overflow=`hidden`)}static unlockScroll(){H.scrollLocks!==0&&(H.scrollLocks--,H.scrollLocks===0&&(document.body.style.overflow=H.previousOverflow))}getFocusable(){let e=Array.from(this.renderRoot.querySelectorAll(Me)),t=Array.from(this.querySelectorAll(Me));return[...e,...t].filter(e=>!e.hasAttribute(`disabled`))}focusInitial(){let e=this.getFocusable();e.length?e[0].focus():this.renderRoot.querySelector(`.panel`)?.focus()}getDeepActiveElement(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}openModal(){this.open=!0}close(e=`programmatic`){this.open&&=(this.closeReason=e,!1)}connectedCallback(){super.connectedCallback(),document.addEventListener(`keydown`,this.handleKeydown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`keydown`,this.handleKeydown),this.releaseScrollLock()}releaseScrollLock(){this.holdsScrollLock&&=(H.unlockScroll(),!1)}render(){if(!this.open)return j;let e=this.label?j:this.titleId;return k`
      <div class="backdrop" @click=${this.handleBackdropClick}>
        <div
          class="panel"
          role="dialog"
          aria-modal="true"
          aria-label=${this.label||j}
          aria-labelledby=${e}
          aria-describedby=${this.bodyId}
          tabindex="-1"
        >
          <div class="header">
            <div class="title" id=${this.titleId}><slot name="title"></slot></div>
            <button class="close" type="button" aria-label=${this.closeLabel} @click=${()=>this.close(`dismiss`)}>×</button>
          </div>
          <div class="body" id=${this.bodyId}><slot></slot></div>
          <div class="footer"><slot name="footer"></slot></div>
        </div>
      </div>
    `}};e([B({type:Boolean,reflect:!0})],U.prototype,`open`,void 0),e([B({type:String})],U.prototype,`label`,void 0),e([B({type:String,attribute:`close-label`})],U.prototype,`closeLabel`,void 0),e([B({type:Boolean,attribute:`disable-backdrop-close`})],U.prototype,`disableBackdropClose`,void 0),U=H=e([z(`sui-modal`)],U);function Ne(e){return e.hasAttribute(`disabled`)||e.hasAttribute(`hidden`)||e.getAttribute(`aria-hidden`)===`true`||e.getAttribute(`tabindex`)===`-1`?!1:e.matches(`button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])`)}function Pe(e){let t=[],n=e=>{for(let r of Array.from(e.children)){let e=r;e.shadowRoot&&n(e.shadowRoot),Ne(e)&&t.push(e),n(e)}},r=e;return r.shadowRoot&&n(r.shadowRoot),n(e),t}function Fe(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function Ie(e,t){let n=t;for(;n;){if(n===e)return!0;let t=n;n=n.parentNode??t.host??null}return!1}function Le(e,t){let n=Pe(t);if(!n.length){e.preventDefault();return}let r=n[0],i=n[n.length-1],a=Fe(),o=Ie(t,a);e.shiftKey&&(a===r||!o)?(e.preventDefault(),i.focus()):e.shiftKey||a!==i&&o||(e.preventDefault(),r.focus())}var W=0,Re=``;function ze(){W++>0||(Re=document.body.style.overflow,document.body.style.overflow=`hidden`)}function Be(){W!==0&&(W--,W===0&&(document.body.style.overflow=Re))}var G,K=class extends R{static{G=this}constructor(...e){super(...e),this.uid=++G.instanceCount,this.previouslyFocused=null,this.holdsScrollLock=!1,this.open=!1,this.label=``,this.closeLabel=`Close`,this.disableBackdropClose=!1,this.hideCloseButton=!1,this.handleKeydown=e=>{this.open&&(e.key===`Escape`?(e.preventDefault(),this.close(`escape`)):e.key===`Tab`&&Le(e,this))},this.handleBackdropClick=e=>{e.target!==e.currentTarget||this.disableBackdropClose||this.close(`backdrop`)}}static{this.instanceCount=0}static{this.styles=s`
    :host { display: none; }
    :host([open]) { display: block; }

    .backdrop {
      position: fixed;
      inset: 0;
      display: flex;
      justify-content: flex-end;
      background: var(--sui-color-backdrop);
      backdrop-filter: blur(var(--sui-blur-backdrop));
      -webkit-backdrop-filter: blur(var(--sui-blur-backdrop));
      z-index: var(--sui-z-drawer-backdrop);
    }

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
      .panel { animation: sui-drawer-enter var(--sui-duration-normal) var(--sui-easing-standard); }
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
  `}get titleId(){return`sui-drawer-title-${this.uid}`}get bodyId(){return`sui-drawer-body-${this.uid}`}updated(e){if(!e.has(`open`))return;let t=e.get(`open`),n=t===!0,r=t===!1;this.open?(this.closeReason=void 0,this.previouslyFocused=document.activeElement,ze(),this.holdsScrollLock=!0,r&&this.dispatchEvent(new CustomEvent(`sui-open`,{bubbles:!0,composed:!0})),this.updateComplete.then(()=>this.focusInitial())):(this.releaseScrollLock(),n&&(this.dispatchEvent(new CustomEvent(`sui-close`,{detail:{reason:this.closeReason??`programmatic`},bubbles:!0,composed:!0})),this.previouslyFocused?.focus?.(),this.previouslyFocused=null),this.closeReason=void 0)}focusInitial(){let e=this.renderRoot.querySelector(`.close`),t=this.querySelector(`[slot="footer"] button, button[slot="footer"]`);(e??t??this.renderRoot.querySelector(`.panel`))?.focus()}openDrawer(){this.open=!0}close(e=`programmatic`){this.open&&=(this.closeReason=e,!1)}connectedCallback(){super.connectedCallback(),document.addEventListener(`keydown`,this.handleKeydown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`keydown`,this.handleKeydown),this.releaseScrollLock()}releaseScrollLock(){this.holdsScrollLock&&=(Be(),!1)}render(){if(!this.open)return j;let e=this.label?j:this.titleId;return k`
      <div class="backdrop" @click=${this.handleBackdropClick}>
        <aside
          class="panel"
          role="dialog"
          aria-modal="true"
          aria-label=${this.label||j}
          aria-labelledby=${e}
          aria-describedby=${this.bodyId}
          tabindex="-1"
        >
          <div class="header">
            <div class="title" id=${this.titleId}><slot name="title"></slot></div>
            ${this.hideCloseButton?j:k`<button class="close" type="button" aria-label=${this.closeLabel} @click=${()=>this.close(`dismiss`)}>×</button>`}
          </div>
          <div class="body" id=${this.bodyId}><slot></slot></div>
          <div class="footer"><slot name="footer"></slot></div>
        </aside>
      </div>
    `}};e([B({type:Boolean,reflect:!0})],K.prototype,`open`,void 0),e([B({type:String})],K.prototype,`label`,void 0),e([B({type:String,attribute:`close-label`})],K.prototype,`closeLabel`,void 0),e([B({type:Boolean,attribute:`disable-backdrop-close`})],K.prototype,`disableBackdropClose`,void 0),e([B({type:Boolean,attribute:`hide-close-button`})],K.prototype,`hideCloseButton`,void 0),K=G=e([z(`sui-drawer`)],K);function q(e,t,n=8){let r=window.innerHeight-e.bottom-n,i=e.top-n,a=t.height>r&&i>r?`top`:`bottom`,o=window.innerWidth-e.left-n,s=e.right-t.width>=n;return{side:a,align:t.width>o&&s?`end`:`start`}}var J,Ve=`[role="menuitem"], button, a`,Y=class extends R{static{J=this}constructor(...e){super(...e),this.uid=++J.instanceCount,this.open=!1,this.align=`start`,this.side=`bottom`,this.startFromEnd=!1,this.handleTriggerClick=e=>{e.stopPropagation(),this.toggle()},this.handleTriggerKeydown=e=>{switch(e.key){case`ArrowDown`:case`Enter`:case` `:e.preventDefault(),this.startFromEnd=!1,this.setOpen(!0);break;case`ArrowUp`:e.preventDefault(),this.startFromEnd=!0,this.setOpen(!0)}},this.handleMenuKeydown=e=>{let t=this.enabledItems;if(!t.length)return;let n=t.indexOf(document.activeElement);switch(e.key){case`ArrowDown`:e.preventDefault(),this.focusItem(n+1);break;case`ArrowUp`:e.preventDefault(),this.focusItem(n<0?-1:n-1);break;case`Home`:e.preventDefault(),this.focusItem(0);break;case`End`:e.preventDefault(),this.focusItem(t.length-1);break;case`Escape`:e.preventDefault(),e.stopPropagation(),this.setOpen(!1,!0);break;case`Tab`:this.setOpen(!1)}},this.handleDocumentClick=e=>{this.open&&!e.composedPath().includes(this)&&this.setOpen(!1)},this.handleFocusOut=e=>{let t=e.relatedTarget;this.open&&t&&!this.contains(t)&&this.setOpen(!1)},this.handleMenuClick=e=>{let t=e.composedPath()[0]?.closest?.(Ve);if(!t||t.hasAttribute(`disabled`)||t.getAttribute(`aria-disabled`)===`true`)return;let n=t.getAttribute(`data-value`)??t.textContent?.trim()??``;this.setOpen(!1,!0),this.dispatchEvent(new CustomEvent(`sui-select`,{detail:{value:n},bubbles:!0,composed:!0}))},this.handleSlotChange=()=>{this.open&&this.prepareItems()}}static{this.instanceCount=0}static{this.styles=s`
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
  `}get triggerId(){return`sui-dropdown-trigger-${this.uid}`}get menuId(){return`sui-dropdown-menu-${this.uid}`}get enabledItems(){return this.allItems.filter(e=>!e.hasAttribute(`disabled`)&&e.getAttribute(`aria-disabled`)!==`true`)}get allItems(){return Array.from(this.querySelectorAll(Ve)).filter(e=>!e.closest(`[slot="trigger"]`))}updated(e){if(!e.has(`open`))return;let t=e.get(`open`),n=typeof t==`boolean`&&t!==this.open;n&&this.dispatchEvent(new CustomEvent(`sui-toggle`,{detail:{open:this.open},bubbles:!0,composed:!0})),this.open?(this.prepareItems(),n&&this.dispatchEvent(new CustomEvent(`sui-open`,{bubbles:!0,composed:!0})),this.updateComplete.then(()=>{this.measure(),this.focusItem(this.startFromEnd?this.enabledItems.length-1:0)})):n&&this.dispatchEvent(new CustomEvent(`sui-close`,{bubbles:!0,composed:!0}))}prepareItems(){for(let e of this.allItems)e.hasAttribute(`role`)||e.setAttribute(`role`,`menuitem`),e.setAttribute(`tabindex`,`-1`)}measure(){let e=this.trigger?.getBoundingClientRect(),t=this.menu?.getBoundingClientRect();if(!e||!t)return;let n=q(e,t);this.side=n.side,this.align=n.align}focusItem(e){let t=this.enabledItems;t.length&&t[(e%t.length+t.length)%t.length].focus()}setOpen(e,t=!1){this.open!==e&&(this.open=e,!e&&t&&this.trigger?.focus())}toggle(e=!1){this.startFromEnd=!1,this.setOpen(!this.open,e)}connectedCallback(){super.connectedCallback(),document.addEventListener(`click`,this.handleDocumentClick),this.addEventListener(`click`,this.handleMenuClick),this.addEventListener(`keydown`,this.handleMenuKeydown),this.addEventListener(`focusout`,this.handleFocusOut)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`click`,this.handleDocumentClick),this.removeEventListener(`click`,this.handleMenuClick),this.removeEventListener(`keydown`,this.handleMenuKeydown),this.removeEventListener(`focusout`,this.handleFocusOut)}render(){let e=[`menu`,this.side===`top`?`menu--top`:``,this.align===`end`?`menu--end`:``].filter(Boolean).join(` `);return k`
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
    `}};e([B({type:Boolean,reflect:!0})],Y.prototype,`open`,void 0),e([V()],Y.prototype,`align`,void 0),e([V()],Y.prototype,`side`,void 0),e([je(`.trigger`)],Y.prototype,`trigger`,void 0),e([je(`.menu`)],Y.prototype,`menu`,void 0),Y=J=e([z(`sui-dropdown`)],Y);var X,Z=class extends R{static{X=this}constructor(...e){super(...e),this.uid=++X.instanceCount,this.value=``,this.variant=`pill`,this.tabs=[],this.lastSignature=``,this.labelObserver=new MutationObserver(()=>this.collectTabs()),this.handleSlotChange=()=>{this.collectTabs()},this.handleKeydown=e=>{let t=this.tabs.map((e,t)=>e.disabled?-1:t).filter(e=>e>=0);if(!t.length)return;let n=Math.max(this.selectedIndex,0),r=t.indexOf(n),i=r>=0?r:0,a=i;switch(e.key){case`ArrowRight`:a=(i+1)%t.length;break;case`ArrowLeft`:a=(i-1+t.length)%t.length;break;case`Home`:a=0;break;case`End`:a=t.length-1;break;default:return}e.preventDefault();let o=t[a];this.select(this.tabs[o].id),this.updateComplete.then(()=>{this.renderRoot.querySelectorAll(`.tabs-pill`)[o]?.focus()})}}static{this.instanceCount=0}static{this.styles=s`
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
  `}get selectedIndex(){return this.tabs.findIndex(e=>e.id===this.value)}connectedCallback(){super.connectedCallback(),this.labelObserver.observe(this,{attributes:!0,attributeFilter:[`label`],subtree:!0}),this.collectTabs(),queueMicrotask(()=>{this.isConnected&&this.collectTabs()})}disconnectedCallback(){this.labelObserver.disconnect(),super.disconnectedCallback()}willUpdate(e){if(!e.has(`value`))return;let t=this.tabs.filter(e=>!e.disabled);if(!t.length)return;let n=this.tabs.find(e=>e.id===this.value);!n||n.disabled?this.value=t[0].id:this.tabs.some(e=>e.id===this.value)||(this.value=t[0].id)}updated(e){e.has(`value`)&&this.applySelection()}collectTabs(){let e=Array.from(this.children).filter(e=>e instanceof HTMLElement&&e.hasAttribute(`data-tab`)),t=e.map(e=>`${e.getAttribute(`data-tab`)}|${e.getAttribute(`label`)}|${e.hasAttribute(`disabled`)}`).join(`~`);t===this.lastSignature?this.applySelection():(this.lastSignature=t,this.tabs=e.map((e,t)=>{let n=e.getAttribute(`data-tab`)??String(t);return e.id||=`sui-tabpanel-${this.uid}-${t}`,e.setAttribute(`role`,`tabpanel`),{id:n,label:e.getAttribute(`label`)??n,panel:e,disabled:e.hasAttribute(`disabled`)}}),this.value&&this.tabs.some(e=>e.id===this.value)||(this.value=this.tabs[0]?.id??``),this.applySelection(),this.setAttribute(`data-ready`,``))}applySelection(){for(let e of this.tabs)e.panel.hidden=e.id!==this.value}select(e){let t=this.tabs.find(t=>t.id===e);t&&!t.disabled&&this.value!==e&&(this.value=e,this.dispatchEvent(new CustomEvent(`sui-change`,{detail:{value:e},bubbles:!0,composed:!0})))}tabId(e){return`sui-tab-${this.uid}-${e}`}render(){return k`
      <div
        class="list"
        role="tablist"
        aria-orientation="horizontal"
        @keydown=${this.handleKeydown}
      >
        ${this.tabs.map((e,t)=>{let n=e.id===this.value;return k`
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
    `}};e([B({type:String})],Z.prototype,`value`,void 0),e([B({type:String})],Z.prototype,`variant`,void 0),e([V()],Z.prototype,`tabs`,void 0),Z=X=e([z(`sui-tabs`)],Z);var Q=`.ui-accordion__item`,$=`.ui-accordion__trigger`,He=class extends HTMLElement{constructor(...e){super(...e),this.suppressEvents=!1,this.observer=new MutationObserver(()=>this.upgradeItems()),this.handleClick=e=>{let t=e.target.closest($);if(!t||!this.contains(t)||t.disabled)return;let n=t.closest(Q);n?.hasAttribute(`disabled`)||n&&this.toggle(n)},this.handleKeydown=e=>{let t=e.target.closest($);if(!t)return;let n=this.triggers,r=n.indexOf(t);if(r<0)return;let i;switch(e.key){case`ArrowDown`:i=n[(r+1)%n.length];break;case`ArrowUp`:i=n[(r-1+n.length)%n.length];break;case`Home`:i=n[0];break;case`End`:i=n[n.length-1];break;default:return}e.preventDefault(),i?.focus()}}static get observedAttributes(){return[`multiple`]}get multiple(){return this.hasAttribute(`multiple`)}connectedCallback(){this.classList.add(`ui-accordion`),this.setAttribute(`role`,`presentation`),this.upgradeItems(),this.observer.observe(this,{childList:!0,subtree:!0}),queueMicrotask(()=>this.upgradeItems()),this.addEventListener(`click`,this.handleClick),this.addEventListener(`keydown`,this.handleKeydown)}disconnectedCallback(){this.observer.disconnect(),this.removeEventListener(`click`,this.handleClick),this.removeEventListener(`keydown`,this.handleKeydown)}attributeChangedCallback(){this.isConnected&&this.ensureSingleOpen()}get items(){return Array.from(this.children).filter(e=>e instanceof HTMLElement&&e.matches(Q))}get triggers(){return this.items.map(e=>e.querySelector($)).filter(e=>!!e&&!e.disabled)}upgradeItems(){this.suppressEvents=!0,this.items.forEach((e,t)=>{let n=e.querySelector($),r=e.querySelector(`.ui-accordion__content`);if(!n||!r)return;n.type=`button`,r.id||=`sui-accordion-panel-${crypto.randomUUID?.()??`${Date.now()}-${t}`}`,n.id||=`sui-accordion-trigger-${r.id}`,n.setAttribute(`aria-controls`,r.id),r.setAttribute(`role`,`region`),r.setAttribute(`aria-labelledby`,n.id);let i=e.hasAttribute(`disabled`)||n.disabled;n.disabled=i,i?n.setAttribute(`aria-disabled`,`true`):n.removeAttribute(`aria-disabled`),this.setItemOpen(e,e.classList.contains(`open`)&&!i,!1)}),this.ensureSingleOpen(),this.suppressEvents=!1}ensureSingleOpen(){if(this.multiple)return;let e=this.items.find(e=>e.classList.contains(`open`));for(let t of this.items)t!==e&&t.classList.contains(`open`)&&this.setItemOpen(t,!1,!1)}setItemOpen(e,t,n=!0){let r=e.querySelector($),i=e.querySelector(`.ui-accordion__content`);r&&i&&(e.classList.toggle(`open`,t),r.setAttribute(`aria-expanded`,String(t)),i.hidden=!t,n&&!this.suppressEvents&&this.dispatchEvent(new CustomEvent(`sui-change`,{detail:{open:this.items.filter(e=>e.classList.contains(`open`)).map(e=>e.id)},bubbles:!0,composed:!0})))}toggle(e){if(e.hasAttribute(`disabled`)||e.querySelector($)?.disabled)return;let t=!e.classList.contains(`open`);t&&!this.multiple&&this.items.forEach(t=>{t!==e&&this.setItemOpen(t,!1,!1)}),this.setItemOpen(e,t)}};customElements.get(`sui-accordion`)||customElements.define(`sui-accordion`,He);var Ue=class e extends HTMLElement{constructor(...t){super(...t),this.uid=++e.instanceCount,this.observer=new MutationObserver(()=>this.upgrade()),this.previousOpen=!1,this.hasSynced=!1,this.handleClick=e=>{let t=this.trigger,n=e.target.closest(`[slot='trigger'], button, [data-popover-trigger]`);t&&n===t&&(e.preventDefault(),this.open=!this.open)},this.handleDocumentClick=e=>{this.open&&!e.composedPath().includes(this)&&this.close()},this.handleKeydown=e=>{e.key===`Escape`&&this.open?(e.preventDefault(),this.close(!0)):e.key===`Tab`&&this.open?queueMicrotask(()=>{Ie(this,document.activeElement)||this.close()}):(e.key===`ArrowDown`||e.key===`Enter`||e.key===` `)&&e.target===this.trigger&&(e.preventDefault(),this.open=!0,requestAnimationFrame(()=>this.panel&&Array.from(this.panel.querySelectorAll(`*`)).find(Ne)?.focus()))}}static{this.instanceCount=0}static get observedAttributes(){return[`open`,`label`]}get open(){return this.hasAttribute(`open`)}set open(e){this.toggleAttribute(`open`,e)}get label(){return this.getAttribute(`label`)??``}connectedCallback(){this.classList.add(`ui-popover`),this.upgrade(),this.observer.observe(this,{childList:!0,subtree:!0}),queueMicrotask(()=>this.upgrade()),this.addEventListener(`click`,this.handleClick),document.addEventListener(`click`,this.handleDocumentClick),document.addEventListener(`keydown`,this.handleKeydown)}disconnectedCallback(){this.observer.disconnect(),this.removeEventListener(`click`,this.handleClick),document.removeEventListener(`click`,this.handleDocumentClick),document.removeEventListener(`keydown`,this.handleKeydown)}attributeChangedCallback(){this.isConnected&&this.sync()}get trigger(){return this.querySelector(`[slot='trigger'], button, [data-popover-trigger]`)}get panel(){return this.querySelector(`[slot='content'], .ui-popover__content, [data-popover-content]`)}upgrade(){let e=this.trigger,t=this.panel;e&&t&&(e.type=e.type||`button`,t.classList.add(`ui-popover__content`),t.id||=`sui-popover-${this.uid}`,e.setAttribute(`aria-haspopup`,`dialog`),e.setAttribute(`aria-controls`,t.id),t.setAttribute(`role`,`dialog`),t.setAttribute(`aria-label`,this.label||e.textContent?.trim()||`Popover`),this.sync())}sync(){let e=this.trigger,t=this.panel;if(!e||!t)return;this.classList.toggle(`open`,this.open),e.setAttribute(`aria-expanded`,String(this.open)),t.hidden=!this.open;let n=this.hasSynced&&this.open!==this.previousOpen;this.previousOpen=this.open,this.hasSynced=!0,this.open?(requestAnimationFrame(()=>this.measure()),n&&this.dispatchEvent(new CustomEvent(`sui-open`,{bubbles:!0,composed:!0}))):(this.classList.remove(`ui-popover--top`,`ui-popover--end`),n&&this.dispatchEvent(new CustomEvent(`sui-close`,{bubbles:!0,composed:!0})))}measure(){let e=this.trigger?.getBoundingClientRect(),t=this.panel?.getBoundingClientRect();if(!this.open||!e||!t)return;let{side:n,align:r}=q(e,t);this.classList.toggle(`ui-popover--top`,n===`top`),this.classList.toggle(`ui-popover--end`,r===`end`)}close(e=!1){this.open&&(this.open=!1,e&&this.trigger?.focus())}};customElements.get(`sui-popover`)||customElements.define(`sui-popover`,Ue);var We=class e extends HTMLElement{constructor(...t){super(...t),this.uid=++e.instanceCount}static{this.instanceCount=0}static get observedAttributes(){return[`content`]}connectedCallback(){this.classList.add(`ui-tooltip`),this.upgrade()}attributeChangedCallback(){this.isConnected&&this.upgrade()}upgrade(){let e=this.querySelector(`[slot='content'], .ui-tooltip__content`);if(!e&&this.getAttribute(`content`)&&(e=document.createElement(`span`),e.textContent=this.getAttribute(`content`),this.append(e)),!e)return;e.classList.add(`ui-tooltip__content`),e.setAttribute(`role`,`tooltip`),e.id||(e.id=`sui-tooltip-${this.uid}`);let t=this.querySelector(`[slot='trigger'], button, a, input, [tabindex]`)??this;t===this&&!this.hasAttribute(`tabindex`)&&(this.tabIndex=0),t.setAttribute(`aria-describedby`,e.id)}};customElements.get(`sui-tooltip`)||customElements.define(`sui-tooltip`,We);var Ge=class extends HTMLElement{constructor(...e){super(...e),this.generated=!1}static get observedAttributes(){return[`title`,`message`,`variant`,`duration`]}get duration(){let e=Number(this.getAttribute(`duration`)??5e3);return Number.isFinite(e)?Math.max(0,e):5e3}connectedCallback(){this.classList.add(`ui-toast`),this.setAttribute(`role`,this.getAttribute(`role`)??`status`),this.setAttribute(`aria-live`,this.getAttribute(`aria-live`)??`polite`),this.render(),this.scheduleDismiss()}disconnectedCallback(){window.clearTimeout(this.dismissTimer)}attributeChangedCallback(){this.isConnected&&(this.render(),this.scheduleDismiss())}dismiss(){window.clearTimeout(this.dismissTimer),this.dispatchEvent(new CustomEvent(`sui-dismiss`,{bubbles:!0,composed:!0})),this.remove()}render(){let e=this.getAttribute(`variant`)??`default`;if(this.className=`ui-toast${e==="default"?``:` ui-toast--${e}`}`,!this.getAttribute(`title`)){this.generated&&this.replaceChildren();return}if(this.children.length&&!this.generated)return;this.generated&&this.replaceChildren();let t=document.createElement(`div`),n=document.createElement(`div`);n.className=`ui-toast__title`,n.textContent=this.getAttribute(`title`),t.append(n),this.generated=!0;let r=this.getAttribute(`message`);if(r){let e=document.createElement(`div`);e.className=`ui-toast__body`,e.textContent=r,t.append(e)}this.append(t)}scheduleDismiss(){window.clearTimeout(this.dismissTimer),this.duration>0&&(this.dismissTimer=window.setTimeout(()=>this.dismiss(),this.duration))}static show(e){let t=document.querySelector(`sui-toast-container`);t||(t=document.createElement(`sui-toast-container`),document.body.append(t));let n=document.createElement(`sui-toast`);return n.setAttribute(`title`,e.title),e.message&&n.setAttribute(`message`,e.message),e.variant&&e.variant!=="default"&&n.setAttribute(`variant`,e.variant),e.duration!==void 0&&n.setAttribute(`duration`,String(e.duration)),t.append(n),n}},Ke=class extends HTMLElement{connectedCallback(){this.classList.add(`ui-toast-container`),this.setAttribute(`aria-live`,this.getAttribute(`aria-live`)??`polite`),this.setAttribute(`aria-relevant`,`additions`)}};customElements.get(`sui-toast`)||customElements.define(`sui-toast`,Ge),customElements.get(`sui-toast-container`)||customElements.define(`sui-toast-container`,Ke);var qe=class extends HTMLElement{constructor(...e){super(...e),this.observer=null}static get observedAttributes(){return[`variant`]}get variant(){return this.getAttribute(`variant`)??``}set variant(e){e?this.setAttribute(`variant`,e):this.removeAttribute(`variant`)}connectedCallback(){this.classList.add(`ui-tag`),this.upgrade(),this.observer=new ResizeObserver(()=>this.updateGeometry()),this.observer.observe(this),queueMicrotask(()=>this.updateGeometry())}disconnectedCallback(){this.observer?.disconnect(),this.observer=null}attributeChangedCallback(){this.isConnected&&this.applyVariant()}upgrade(){if(!this.querySelector(`svg`)){let e=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);e.setAttribute(`viewBox`,`0 0 400 100`),e.setAttribute(`preserveAspectRatio`,`xMinYMid meet`);let t=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);e.append(t),this.prepend(e)}if(!this.querySelector(`:scope > span`)){let e=Array.from(this.childNodes).filter(e=>e.nodeType===Node.TEXT_NODE).map(e=>e.textContent??``).join(``).trim();Array.from(this.childNodes).filter(e=>e.nodeType===Node.TEXT_NODE).forEach(e=>e.remove());let t=document.createElement(`span`);t.textContent=e,this.append(t)}this.applyVariant(),this.updateGeometry()}applyVariant(){let e=[`primary`,`success`,`warning`,`danger`,`info`,`outline`];e.forEach(e=>this.classList.remove(`ui-tag--${e}`));let t=this.getAttribute(`variant`);t&&e.includes(t)&&this.classList.add(`ui-tag--${t}`)}updateGeometry(){let e=this.querySelector(`svg`),t=this.querySelector(`svg path`);if(!e||!t)return;let n=this.getBoundingClientRect();if(n.height===0)return;let r=n.width/n.height*100,i=Math.max(10,r-67.36),a=i+28.88,o=`M19.54,99.07c-10.77,0-19.53-8.76-19.53-19.53V19.54C0,8.77,8.77,0,19.54,0h${i.toFixed(2)}c5.51,0,10.8,2.35,14.49,6.44l27.11,30c6.75,7.47,6.75,18.73,0,26.19l-27.11,30c-3.7,4.09-8.98,6.44-14.49,6.44H19.54ZM${a.toFixed(2)},31.32c-10.05,0-18.22,8.17-18.22,18.22s8.17,18.22,18.22,18.22,18.22-8.17,18.22-18.22-8.17-18.22-18.22-18.22Z`;t.setAttribute(`d`,o),e.setAttribute(`viewBox`,`0 0 ${r.toFixed(2)} 100`)}};customElements.get(`sui-tag`)||customElements.define(`sui-tag`,qe);