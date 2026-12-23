var Qo=Object.defineProperty;var Jo=Object.getOwnPropertyDescriptor;var br=o=>{throw TypeError(o)};var s=(o,t,e,r)=>{for(var i=r>1?void 0:r?Jo(t,e):t,n=o.length-1,a;n>=0;n--)(a=o[n])&&(i=(r?a(t,e,i):a(i))||i);return r&&i&&Qo(t,e,i),i};var yr=(o,t,e)=>t.has(o)||br("Cannot "+e);var B=(o,t,e)=>(yr(o,t,"read from private field"),e?e.call(o):t.get(o)),N=(o,t,e)=>t.has(o)?br("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(o):t.set(o,e);var R=(o,t,e)=>(yr(o,t,"access private method"),e);var pt=globalThis,ht=pt.ShadowRoot&&(pt.ShadyCSS===void 0||pt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Bt=Symbol(),xr=new WeakMap,Fe=class{constructor(t,e,r){if(this._$cssResult$=!0,r!==Bt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(ht&&t===void 0){let r=e!==void 0&&e.length===1;r&&(t=xr.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&xr.set(e,t))}return t}toString(){return this.cssText}},$r=o=>new Fe(typeof o=="string"?o:o+"",void 0,Bt),te=(o,...t)=>{let e=o.length===1?o[0]:t.reduce((r,i,n)=>r+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+o[n+1],o[0]);return new Fe(e,o,Bt)},wr=(o,t)=>{if(ht)o.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let r=document.createElement("style"),i=pt.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=e.cssText,o.appendChild(r)}},qt=ht?o=>o:o=>o instanceof CSSStyleSheet?(t=>{let e="";for(let r of t.cssRules)e+=r.cssText;return $r(e)})(o):o;var{is:Xo,defineProperty:ei,getOwnPropertyDescriptor:ti,getOwnPropertyNames:ri,getOwnPropertySymbols:oi,getPrototypeOf:ii}=Object,mt=globalThis,Sr=mt.trustedTypes,ni=Sr?Sr.emptyScript:"",si=mt.reactiveElementPolyfillSupport,Ge=(o,t)=>o,Ke={toAttribute(o,t){switch(t){case Boolean:o=o?ni:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,t){let e=o;switch(t){case Boolean:e=o!==null;break;case Number:e=o===null?null:Number(o);break;case Object:case Array:try{e=JSON.parse(o)}catch{e=null}}return e}},ft=(o,t)=>!Xo(o,t),Er={attribute:!0,type:String,converter:Ke,reflect:!1,useDefault:!1,hasChanged:ft};Symbol.metadata??=Symbol("metadata"),mt.litPropertyMetadata??=new WeakMap;var ve=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Er){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let r=Symbol(),i=this.getPropertyDescriptor(t,r,e);i!==void 0&&ei(this.prototype,t,i)}}static getPropertyDescriptor(t,e,r){let{get:i,set:n}=ti(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:i,set(a){let p=i?.call(this);n?.call(this,a),this.requestUpdate(t,p,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Er}static _$Ei(){if(this.hasOwnProperty(Ge("elementProperties")))return;let t=ii(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Ge("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ge("properties"))){let e=this.properties,r=[...ri(e),...oi(e)];for(let i of r)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[r,i]of e)this.elementProperties.set(r,i)}this._$Eh=new Map;for(let[e,r]of this.elementProperties){let i=this._$Eu(e,r);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let r=new Set(t.flat(1/0).reverse());for(let i of r)e.unshift(qt(i))}else t!==void 0&&e.push(qt(t));return e}static _$Eu(t,e){let r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let r of e.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return wr(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,r){this._$AK(t,r)}_$ET(t,e){let r=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,r);if(i!==void 0&&r.reflect===!0){let n=(r.converter?.toAttribute!==void 0?r.converter:Ke).toAttribute(e,r.type);this._$Em=t,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(t,e){let r=this.constructor,i=r._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let n=r.getPropertyOptions(i),a=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:Ke;this._$Em=i;let p=a.fromAttribute(e,n.type);this[i]=p??this._$Ej?.get(i)??p,this._$Em=null}}requestUpdate(t,e,r,i=!1,n){if(t!==void 0){let a=this.constructor;if(i===!1&&(n=this[t]),r??=a.getPropertyOptions(t),!((r.hasChanged??ft)(n,e)||r.useDefault&&r.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,r))))return;this.C(t,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:r,reflect:i,wrapped:n},a){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),n!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[i,n]of r){let{wrapped:a}=n,p=this[i];a!==!0||this._$AL.has(i)||p===void 0||this.C(i,void 0,n,p)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};ve.elementStyles=[],ve.shadowRootOptions={mode:"open"},ve[Ge("elementProperties")]=new Map,ve[Ge("finalized")]=new Map,si?.({ReactiveElement:ve}),(mt.reactiveElementVersions??=[]).push("2.1.2");var Zt=globalThis,kr=o=>o,vt=Zt.trustedTypes,Ar=vt?vt.createPolicy("lit-html",{createHTML:o=>o}):void 0,Mr="$lit$",Se=`lit$${Math.random().toFixed(9).slice(2)}$`,Ir="?"+Se,ai=`<${Ir}>`,Le=document,Ye=()=>Le.createComment(""),Qe=o=>o===null||typeof o!="object"&&typeof o!="function",Yt=Array.isArray,li=o=>Yt(o)||typeof o?.[Symbol.iterator]=="function",Ot=`[ 	
\f\r]`,Ze=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Cr=/-->/g,_r=/>/g,Te=RegExp(`>|${Ot}(?:([^\\s"'>=/]+)(${Ot}*=${Ot}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Tr=/'/g,Rr=/"/g,Pr=/^(?:script|style|textarea|title)$/i,Qt=o=>(t,...e)=>({_$litType$:o,strings:t,values:e}),T=Qt(1),Ns=Qt(2),Hs=Qt(3),Me=Symbol.for("lit-noChange"),E=Symbol.for("lit-nothing"),Lr=new WeakMap,Re=Le.createTreeWalker(Le,129);function Dr(o,t){if(!Yt(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ar!==void 0?Ar.createHTML(t):t}var di=(o,t)=>{let e=o.length-1,r=[],i,n=t===2?"<svg>":t===3?"<math>":"",a=Ze;for(let p=0;p<e;p++){let c=o[p],$,S,b=-1,L=0;for(;L<c.length&&(a.lastIndex=L,S=a.exec(c),S!==null);)L=a.lastIndex,a===Ze?S[1]==="!--"?a=Cr:S[1]!==void 0?a=_r:S[2]!==void 0?(Pr.test(S[2])&&(i=RegExp("</"+S[2],"g")),a=Te):S[3]!==void 0&&(a=Te):a===Te?S[0]===">"?(a=i??Ze,b=-1):S[1]===void 0?b=-2:(b=a.lastIndex-S[2].length,$=S[1],a=S[3]===void 0?Te:S[3]==='"'?Rr:Tr):a===Rr||a===Tr?a=Te:a===Cr||a===_r?a=Ze:(a=Te,i=void 0);let D=a===Te&&o[p+1].startsWith("/>")?" ":"";n+=a===Ze?c+ai:b>=0?(r.push($),c.slice(0,b)+Mr+c.slice(b)+Se+D):c+Se+(b===-2?p:D)}return[Dr(o,n+(o[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},Je=class o{constructor({strings:t,_$litType$:e},r){let i;this.parts=[];let n=0,a=0,p=t.length-1,c=this.parts,[$,S]=di(t,e);if(this.el=o.createElement($,r),Re.currentNode=this.el.content,e===2||e===3){let b=this.el.content.firstChild;b.replaceWith(...b.childNodes)}for(;(i=Re.nextNode())!==null&&c.length<p;){if(i.nodeType===1){if(i.hasAttributes())for(let b of i.getAttributeNames())if(b.endsWith(Mr)){let L=S[a++],D=i.getAttribute(b).split(Se),fe=/([.?@])?(.*)/.exec(L);c.push({type:1,index:n,name:fe[2],strings:D,ctor:fe[1]==="."?jt:fe[1]==="?"?Ft:fe[1]==="@"?Gt:Ue}),i.removeAttribute(b)}else b.startsWith(Se)&&(c.push({type:6,index:n}),i.removeAttribute(b));if(Pr.test(i.tagName)){let b=i.textContent.split(Se),L=b.length-1;if(L>0){i.textContent=vt?vt.emptyScript:"";for(let D=0;D<L;D++)i.append(b[D],Ye()),Re.nextNode(),c.push({type:2,index:++n});i.append(b[L],Ye())}}}else if(i.nodeType===8)if(i.data===Ir)c.push({type:2,index:n});else{let b=-1;for(;(b=i.data.indexOf(Se,b+1))!==-1;)c.push({type:7,index:n}),b+=Se.length-1}n++}}static createElement(t,e){let r=Le.createElement("template");return r.innerHTML=t,r}};function ze(o,t,e=o,r){if(t===Me)return t;let i=r!==void 0?e._$Co?.[r]:e._$Cl,n=Qe(t)?void 0:t._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(o),i._$AT(o,e,r)),r!==void 0?(e._$Co??=[])[r]=i:e._$Cl=i),i!==void 0&&(t=ze(o,i._$AS(o,t.values),i,r)),t}var Wt=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:r}=this._$AD,i=(t?.creationScope??Le).importNode(e,!0);Re.currentNode=i;let n=Re.nextNode(),a=0,p=0,c=r[0];for(;c!==void 0;){if(a===c.index){let $;c.type===2?$=new Xe(n,n.nextSibling,this,t):c.type===1?$=new c.ctor(n,c.name,c.strings,this,t):c.type===6&&($=new Kt(n,this,t)),this._$AV.push($),c=r[++p]}a!==c?.index&&(n=Re.nextNode(),a++)}return Re.currentNode=Le,i}p(t){let e=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,e),e+=r.strings.length-2):r._$AI(t[e])),e++}},Xe=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,r,i){this.type=2,this._$AH=E,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=ze(this,t,e),Qe(t)?t===E||t==null||t===""?(this._$AH!==E&&this._$AR(),this._$AH=E):t!==this._$AH&&t!==Me&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):li(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==E&&Qe(this._$AH)?this._$AA.nextSibling.data=t:this.T(Le.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:r}=t,i=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=Je.createElement(Dr(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(e);else{let n=new Wt(i,this),a=n.u(this.options);n.p(e),this.T(a),this._$AH=n}}_$AC(t){let e=Lr.get(t.strings);return e===void 0&&Lr.set(t.strings,e=new Je(t)),e}k(t){Yt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,r,i=0;for(let n of t)i===e.length?e.push(r=new o(this.O(Ye()),this.O(Ye()),this,this.options)):r=e[i],r._$AI(n),i++;i<e.length&&(this._$AR(r&&r._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let r=kr(t).nextSibling;kr(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Ue=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,r,i,n){this.type=1,this._$AH=E,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=n,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=E}_$AI(t,e=this,r,i){let n=this.strings,a=!1;if(n===void 0)t=ze(this,t,e,0),a=!Qe(t)||t!==this._$AH&&t!==Me,a&&(this._$AH=t);else{let p=t,c,$;for(t=n[0],c=0;c<n.length-1;c++)$=ze(this,p[r+c],e,c),$===Me&&($=this._$AH[c]),a||=!Qe($)||$!==this._$AH[c],$===E?t=E:t!==E&&(t+=($??"")+n[c+1]),this._$AH[c]=$}a&&!i&&this.j(t)}j(t){t===E?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},jt=class extends Ue{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===E?void 0:t}},Ft=class extends Ue{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==E)}},Gt=class extends Ue{constructor(t,e,r,i,n){super(t,e,r,i,n),this.type=5}_$AI(t,e=this){if((t=ze(this,t,e,0)??E)===Me)return;let r=this._$AH,i=t===E&&r!==E||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,n=t!==E&&(r===E||i);i&&this.element.removeEventListener(this.name,this,r),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Kt=class{constructor(t,e,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){ze(this,t)}};var ci=Zt.litHtmlPolyfillSupport;ci?.(Je,Xe),(Zt.litHtmlVersions??=[]).push("3.3.3");var Nr=(o,t,e)=>{let r=e?.renderBefore??t,i=r._$litPart$;if(i===void 0){let n=e?.renderBefore??null;r._$litPart$=i=new Xe(t.insertBefore(Ye(),n),n,void 0,e??{})}return i._$AI(o),i};var Jt=globalThis,H=class extends ve{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Nr(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Me}};H._$litElement$=!0,H.finalized=!0,Jt.litElementHydrateSupport?.({LitElement:H});var ui=Jt.litElementPolyfillSupport;ui?.({LitElement:H});(Jt.litElementVersions??=[]).push("4.2.2");var se=o=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(o,t)}):customElements.define(o,t)};var pi={attribute:!0,type:String,converter:Ke,reflect:!1,hasChanged:ft},hi=(o=pi,t,e)=>{let{kind:r,metadata:i}=e,n=globalThis.litPropertyMetadata.get(i);if(n===void 0&&globalThis.litPropertyMetadata.set(i,n=new Map),r==="setter"&&((o=Object.create(o)).wrapped=!0),n.set(e.name,o),r==="accessor"){let{name:a}=e;return{set(p){let c=t.get.call(this);t.set.call(this,p),this.requestUpdate(a,c,o,!0,p)},init(p){return p!==void 0&&this.C(a,void 0,o,p),p}}}if(r==="setter"){let{name:a}=e;return function(p){let c=this[a];t.call(this,p),this.requestUpdate(a,c,o,!0,p)}}throw Error("Unsupported decorator location: "+r)};function A(o){return(t,e)=>typeof e=="object"?hi(o,t,e):((r,i,n)=>{let a=i.hasOwnProperty(n);return i.constructor.createProperty(n,r),a?Object.getOwnPropertyDescriptor(i,n):void 0})(o,t,e)}var bt=globalThis,yt=bt.ShadowRoot&&(bt.ShadyCSS===void 0||bt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Xt=Symbol(),Hr=new WeakMap,et=class{constructor(t,e,r){if(this._$cssResult$=!0,r!==Xt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(yt&&t===void 0){let r=e!==void 0&&e.length===1;r&&(t=Hr.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&Hr.set(e,t))}return t}toString(){return this.cssText}},f=o=>new et(typeof o=="string"?o:o+"",void 0,Xt),v=(o,...t)=>{let e=o.length===1?o[0]:t.reduce((r,i,n)=>r+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+o[n+1],o[0]);return new et(e,o,Xt)},zr=(o,t)=>{if(yt)o.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let r=document.createElement("style"),i=bt.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=e.cssText,o.appendChild(r)}},er=yt?o=>o:o=>o instanceof CSSStyleSheet?(t=>{let e="";for(let r of t.cssRules)e+=r.cssText;return f(e)})(o):o;var{is:mi,defineProperty:fi,getOwnPropertyDescriptor:vi,getOwnPropertyNames:gi,getOwnPropertySymbols:bi,getPrototypeOf:yi}=Object,xt=globalThis,Ur=xt.trustedTypes,xi=Ur?Ur.emptyScript:"",$i=xt.reactiveElementPolyfillSupport,tt=(o,t)=>o,rt={toAttribute(o,t){switch(t){case Boolean:o=o?xi:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,t){let e=o;switch(t){case Boolean:e=o!==null;break;case Number:e=o===null?null:Number(o);break;case Object:case Array:try{e=JSON.parse(o)}catch{e=null}}return e}},$t=(o,t)=>!mi(o,t),Vr={attribute:!0,type:String,converter:rt,reflect:!1,useDefault:!1,hasChanged:$t};Symbol.metadata??=Symbol("metadata"),xt.litPropertyMetadata??=new WeakMap;var ge=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Vr){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let r=Symbol(),i=this.getPropertyDescriptor(t,r,e);i!==void 0&&fi(this.prototype,t,i)}}static getPropertyDescriptor(t,e,r){let{get:i,set:n}=vi(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:i,set(a){let p=i?.call(this);n?.call(this,a),this.requestUpdate(t,p,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Vr}static _$Ei(){if(this.hasOwnProperty(tt("elementProperties")))return;let t=yi(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(tt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(tt("properties"))){let e=this.properties,r=[...gi(e),...bi(e)];for(let i of r)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[r,i]of e)this.elementProperties.set(r,i)}this._$Eh=new Map;for(let[e,r]of this.elementProperties){let i=this._$Eu(e,r);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let r=new Set(t.flat(1/0).reverse());for(let i of r)e.unshift(er(i))}else t!==void 0&&e.push(er(t));return e}static _$Eu(t,e){let r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let r of e.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return zr(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,r){this._$AK(t,r)}_$ET(t,e){let r=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,r);if(i!==void 0&&r.reflect===!0){let n=(r.converter?.toAttribute!==void 0?r.converter:rt).toAttribute(e,r.type);this._$Em=t,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(t,e){let r=this.constructor,i=r._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let n=r.getPropertyOptions(i),a=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:rt;this._$Em=i;let p=a.fromAttribute(e,n.type);this[i]=p??this._$Ej?.get(i)??p,this._$Em=null}}requestUpdate(t,e,r,i=!1,n){if(t!==void 0){let a=this.constructor;if(i===!1&&(n=this[t]),r??=a.getPropertyOptions(t),!((r.hasChanged??$t)(n,e)||r.useDefault&&r.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,r))))return;this.C(t,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:r,reflect:i,wrapped:n},a){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),n!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[i,n]of r){let{wrapped:a}=n,p=this[i];a!==!0||this._$AL.has(i)||p===void 0||this.C(i,void 0,n,p)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};ge.elementStyles=[],ge.shadowRootOptions={mode:"open"},ge[tt("elementProperties")]=new Map,ge[tt("finalized")]=new Map,$i?.({ReactiveElement:ge}),(xt.reactiveElementVersions??=[]).push("2.1.2");var ar=globalThis,Br=o=>o,wt=ar.trustedTypes,qr=wt?wt.createPolicy("lit-html",{createHTML:o=>o}):void 0,Kr="$lit$",Ee=`lit$${Math.random().toFixed(9).slice(2)}$`,Zr="?"+Ee,wi=`<${Zr}>`,De=document,it=()=>De.createComment(""),nt=o=>o===null||typeof o!="object"&&typeof o!="function",lr=Array.isArray,Si=o=>lr(o)||typeof o?.[Symbol.iterator]=="function",tr=`[ 	
\f\r]`,ot=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Or=/-->/g,Wr=/>/g,Ie=RegExp(`>|${tr}(?:([^\\s"'>=/]+)(${tr}*=${tr}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),jr=/'/g,Fr=/"/g,Yr=/^(?:script|style|textarea|title)$/i,dr=o=>(t,...e)=>({_$litType$:o,strings:t,values:e}),u=dr(1),Ca=dr(2),_a=dr(3),be=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),Gr=new WeakMap,Pe=De.createTreeWalker(De,129);function Qr(o,t){if(!lr(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return qr!==void 0?qr.createHTML(t):t}var Ei=(o,t)=>{let e=o.length-1,r=[],i,n=t===2?"<svg>":t===3?"<math>":"",a=ot;for(let p=0;p<e;p++){let c=o[p],$,S,b=-1,L=0;for(;L<c.length&&(a.lastIndex=L,S=a.exec(c),S!==null);)L=a.lastIndex,a===ot?S[1]==="!--"?a=Or:S[1]!==void 0?a=Wr:S[2]!==void 0?(Yr.test(S[2])&&(i=RegExp("</"+S[2],"g")),a=Ie):S[3]!==void 0&&(a=Ie):a===Ie?S[0]===">"?(a=i??ot,b=-1):S[1]===void 0?b=-2:(b=a.lastIndex-S[2].length,$=S[1],a=S[3]===void 0?Ie:S[3]==='"'?Fr:jr):a===Fr||a===jr?a=Ie:a===Or||a===Wr?a=ot:(a=Ie,i=void 0);let D=a===Ie&&o[p+1].startsWith("/>")?" ":"";n+=a===ot?c+wi:b>=0?(r.push($),c.slice(0,b)+Kr+c.slice(b)+Ee+D):c+Ee+(b===-2?p:D)}return[Qr(o,n+(o[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},st=class o{constructor({strings:t,_$litType$:e},r){let i;this.parts=[];let n=0,a=0,p=t.length-1,c=this.parts,[$,S]=Ei(t,e);if(this.el=o.createElement($,r),Pe.currentNode=this.el.content,e===2||e===3){let b=this.el.content.firstChild;b.replaceWith(...b.childNodes)}for(;(i=Pe.nextNode())!==null&&c.length<p;){if(i.nodeType===1){if(i.hasAttributes())for(let b of i.getAttributeNames())if(b.endsWith(Kr)){let L=S[a++],D=i.getAttribute(b).split(Ee),fe=/([.?@])?(.*)/.exec(L);c.push({type:1,index:n,name:fe[2],strings:D,ctor:fe[1]==="."?or:fe[1]==="?"?ir:fe[1]==="@"?nr:Be}),i.removeAttribute(b)}else b.startsWith(Ee)&&(c.push({type:6,index:n}),i.removeAttribute(b));if(Yr.test(i.tagName)){let b=i.textContent.split(Ee),L=b.length-1;if(L>0){i.textContent=wt?wt.emptyScript:"";for(let D=0;D<L;D++)i.append(b[D],it()),Pe.nextNode(),c.push({type:2,index:++n});i.append(b[L],it())}}}else if(i.nodeType===8)if(i.data===Zr)c.push({type:2,index:n});else{let b=-1;for(;(b=i.data.indexOf(Ee,b+1))!==-1;)c.push({type:7,index:n}),b+=Ee.length-1}n++}}static createElement(t,e){let r=De.createElement("template");return r.innerHTML=t,r}};function Ve(o,t,e=o,r){if(t===be)return t;let i=r!==void 0?e._$Co?.[r]:e._$Cl,n=nt(t)?void 0:t._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(o),i._$AT(o,e,r)),r!==void 0?(e._$Co??=[])[r]=i:e._$Cl=i),i!==void 0&&(t=Ve(o,i._$AS(o,t.values),i,r)),t}var rr=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:r}=this._$AD,i=(t?.creationScope??De).importNode(e,!0);Pe.currentNode=i;let n=Pe.nextNode(),a=0,p=0,c=r[0];for(;c!==void 0;){if(a===c.index){let $;c.type===2?$=new at(n,n.nextSibling,this,t):c.type===1?$=new c.ctor(n,c.name,c.strings,this,t):c.type===6&&($=new sr(n,this,t)),this._$AV.push($),c=r[++p]}a!==c?.index&&(n=Pe.nextNode(),a++)}return Pe.currentNode=De,i}p(t){let e=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,e),e+=r.strings.length-2):r._$AI(t[e])),e++}},at=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,r,i){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Ve(this,t,e),nt(t)?t===m||t==null||t===""?(this._$AH!==m&&this._$AR(),this._$AH=m):t!==this._$AH&&t!==be&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Si(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==m&&nt(this._$AH)?this._$AA.nextSibling.data=t:this.T(De.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:r}=t,i=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=st.createElement(Qr(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(e);else{let n=new rr(i,this),a=n.u(this.options);n.p(e),this.T(a),this._$AH=n}}_$AC(t){let e=Gr.get(t.strings);return e===void 0&&Gr.set(t.strings,e=new st(t)),e}k(t){lr(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,r,i=0;for(let n of t)i===e.length?e.push(r=new o(this.O(it()),this.O(it()),this,this.options)):r=e[i],r._$AI(n),i++;i<e.length&&(this._$AR(r&&r._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let r=Br(t).nextSibling;Br(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Be=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,r,i,n){this.type=1,this._$AH=m,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=n,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=m}_$AI(t,e=this,r,i){let n=this.strings,a=!1;if(n===void 0)t=Ve(this,t,e,0),a=!nt(t)||t!==this._$AH&&t!==be,a&&(this._$AH=t);else{let p=t,c,$;for(t=n[0],c=0;c<n.length-1;c++)$=Ve(this,p[r+c],e,c),$===be&&($=this._$AH[c]),a||=!nt($)||$!==this._$AH[c],$===m?t=m:t!==m&&(t+=($??"")+n[c+1]),this._$AH[c]=$}a&&!i&&this.j(t)}j(t){t===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},or=class extends Be{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===m?void 0:t}},ir=class extends Be{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==m)}},nr=class extends Be{constructor(t,e,r,i,n){super(t,e,r,i,n),this.type=5}_$AI(t,e=this){if((t=Ve(this,t,e,0)??m)===be)return;let r=this._$AH,i=t===m&&r!==m||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,n=t!==m&&(r===m||i);i&&this.element.removeEventListener(this.name,this,r),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},sr=class{constructor(t,e,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){Ve(this,t)}};var ki=ar.litHtmlPolyfillSupport;ki?.(st,at),(ar.litHtmlVersions??=[]).push("3.3.3");var Jr=(o,t,e)=>{let r=e?.renderBefore??t,i=r._$litPart$;if(i===void 0){let n=e?.renderBefore??null;r._$litPart$=i=new at(t.insertBefore(it(),n),n,void 0,e??{})}return i._$AI(o),i};var cr=globalThis,h=class extends ge{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Jr(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return be}};h._$litElement$=!0,h.finalized=!0,cr.litElementHydrateSupport?.({LitElement:h});var Ai=cr.litElementPolyfillSupport;Ai?.({LitElement:h});(cr.litElementVersions??=[]).push("4.2.2");var g=o=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(o,t)}):customElements.define(o,t)};var Ci={attribute:!0,type:String,converter:rt,reflect:!1,hasChanged:$t},_i=(o=Ci,t,e)=>{let{kind:r,metadata:i}=e,n=globalThis.litPropertyMetadata.get(i);if(n===void 0&&globalThis.litPropertyMetadata.set(i,n=new Map),r==="setter"&&((o=Object.create(o)).wrapped=!0),n.set(e.name,o),r==="accessor"){let{name:a}=e;return{set(p){let c=t.get.call(this);t.set.call(this,p),this.requestUpdate(a,c,o,!0,p)},init(p){return p!==void 0&&this.C(a,void 0,o,p),p}}}if(r==="setter"){let{name:a}=e;return function(p){let c=this[a];t.call(this,p),this.requestUpdate(a,c,o,!0,p)}}throw Error("Unsupported decorator location: "+r)};function l(o){return(t,e)=>typeof e=="object"?_i(o,t,e):((r,i,n)=>{let a=i.hasOwnProperty(n);return i.constructor.createProperty(n,r),a?Object.getOwnPropertyDescriptor(i,n):void 0})(o,t,e)}function M(o){return l({...o,state:!0,attribute:!1})}function _(o,t,e,r){if(!(typeof e=="string"&&r.includes(e)))throw new Error(`${o}: ${t} "${String(e)}" is not one of ${r.join(", ")}.`)}var ur=["neutral","primary","success","info","warning","error"];function C(o,t){class e extends o{constructor(...n){super(...n);this.color=t.value;t.reflect&&(this.color=t.value)}willUpdate(n){super.willUpdate(n),_(this.localName,"color",this.color,ur)}}return s([l({type:String,reflect:!0,useDefault:!0})],e.prototype,"color",2),e}var Ti=["comfortable","compact"],y=`
:host([density="comfortable"]) {
  --otai-density: 1;
}

:host([density="compact"]) {
  --otai-density: 0.625;
}
`;function x(o){class t extends o{constructor(...i){super(...i);this.density=null}willUpdate(i){super.willUpdate(i),this.density!==null&&_(this.localName,"density",this.density,Ti)}}return s([l({type:String,reflect:!0,useDefault:!0})],t.prototype,"density",2),t}var pr=["sm","md","lg"];function k(o,t){class e extends o{constructor(...n){super(...n);this.size=t}willUpdate(n){super.willUpdate(n),_(this.localName,"size",this.size,pr)}}return s([l({type:String,reflect:!0,useDefault:!0})],e.prototype,"size",2),e}var re=["solid","soft","outline"],Et=[...re,"ghost"],Xr=["info","warning","error","success"];function q(o,t,e){class r extends o{constructor(...a){super(...a);this.variant=e}willUpdate(a){super.willUpdate(a),_(this.localName,"variant",this.variant,t)}}return s([l({type:String,reflect:!0,useDefault:!0})],r.prototype,"variant",2),r}var I=`
:host,
:host([color="primary"]) {
  --ui-solid: var(--color-primary);
  --ui-solid-hover: var(--color-primary-dark);
  --ui-solid-line: transparent;
  --ui-on: var(--color-white);
  --ui-ink: var(--color-primary);
  --ui-line: var(--color-primary);
  --ui-line-soft: color-mix(in srgb, var(--color-primary) 20%, transparent);
  --ui-tint: color-mix(in srgb, var(--color-primary) 10%, transparent);
  --ui-ring: var(--color-primary);
}

:host([color="neutral"]) {
  --ui-solid: var(--color-surface-lighter);
  --ui-solid-hover: var(--color-surface-dark);
  --ui-solid-line: var(--color-border-dark);
  --ui-on: var(--color-text-1);
  --ui-ink: var(--color-text-1);
  --ui-line: var(--color-border-dark);
  --ui-line-soft: transparent;
  --ui-tint: var(--color-surface-dark);
  --ui-ring: var(--color-border-dark);
}

:host([color="success"]) {
  --ui-solid: var(--color-success);
  --ui-solid-hover: var(--color-success-dark);
  --ui-solid-line: transparent;
  --ui-on: var(--color-white);
  --ui-ink: var(--color-success);
  --ui-line: var(--color-success);
  --ui-line-soft: color-mix(in srgb, var(--color-success) 20%, transparent);
  --ui-tint: color-mix(in srgb, var(--color-success) 10%, transparent);
  --ui-ring: var(--color-success);
}

:host([color="info"]) {
  --ui-solid: var(--color-info);
  --ui-solid-hover: color-mix(in srgb, var(--color-info) 90%, transparent);
  --ui-solid-line: transparent;
  --ui-on: var(--color-white);
  --ui-ink: var(--color-info);
  --ui-line: var(--color-info);
  --ui-line-soft: color-mix(in srgb, var(--color-info) 20%, transparent);
  --ui-tint: color-mix(in srgb, var(--color-info) 10%, transparent);
  --ui-ring: var(--color-info);
}

:host([color="warning"]) {
  --ui-solid: var(--color-warning);
  --ui-solid-hover: var(--color-warning-dark);
  --ui-solid-line: transparent;
  --ui-on: var(--color-white);
  --ui-ink: var(--color-warning-dark);
  --ui-line: var(--color-warning-dark);
  --ui-line-soft: color-mix(in srgb, var(--color-warning) 15%, transparent);
  --ui-tint: color-mix(in srgb, var(--color-warning) 5%, transparent);
  --ui-ring: var(--color-warning-dark);
}

:host([color="error"]) {
  --ui-solid: var(--color-danger);
  --ui-solid-hover: var(--color-danger-dark);
  --ui-solid-line: transparent;
  --ui-on: var(--color-white);
  --ui-ink: var(--color-danger);
  --ui-line: var(--color-danger);
  --ui-line-soft: color-mix(in srgb, var(--color-danger) 20%, transparent);
  --ui-tint: color-mix(in srgb, var(--color-danger) 10%, transparent);
  --ui-ring: var(--color-danger);
}
`;var eo="otai";function w(o){return`${eo}-${o}`}var d={accordion:w("accordion"),accordionItem:w("accordion-item"),alert:w("alert"),badge:w("badge"),breadcrumbs:w("breadcrumbs"),button:w("button"),card:w("card"),cell:w("cell"),checkboxField:w("checkbox-field"),confirmDialog:w("confirm-dialog"),cookieBanner:w("cookie-banner"),copyField:w("copy-field"),input:w("input"),inputList:w("input-list"),link:w("link"),menuOptionButton:w("menu-option-button"),modal:w("modal"),modalTrigger:w("modal-trigger"),navBar:w("nav-bar"),pageLoadError:w("page-load-error"),radioGroup:w("radio-group"),radioGroupOption:w("radio-group-option"),row:w("row"),sectionCard:w("section-card"),segmentedControl:w("segmented-control"),select:w("select"),selectField:w("select-field"),spinner:w("spinner"),table:w("table"),tabs:w("tabs"),textarea:w("textarea"),textInputField:w("text-input-field"),tooltip:w("tooltip"),transitionFade:w("transition-fade"),transitionSlide:w("transition-slide")};var Ri=q(k(C(x(h),{value:"primary",reflect:!1}),"md"),re,"solid"),Li=v`
  :host {
    box-sizing: border-box;
    display: block;
    border-bottom: 1px solid var(--ui-line);
    color: var(--color-text-1);
    font-family: inherit;
  }

  button {
    box-sizing: border-box;
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: calc(0.75rem * var(--otai-density, 1));
    margin: 0;
    padding: calc(0.75rem * var(--otai-density, 1)) 0;
    border: 0;
    background: transparent;
    color: inherit;
    font-family: inherit;
    font-size: 1rem;
    font-weight: 600;
    line-height: 1.25;
    text-align: start;
    cursor: pointer;
  }

  button:hover {
    background: var(--ui-tint);
  }

  button:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--color-background-dark),
      0 0 0 4px var(--ui-ring);
  }

  .label {
    min-width: 0;
    color: var(--ui-ink);
  }

  .chevron {
    width: 1.25rem;
    height: 1.25rem;
    flex: none;
    color: var(--ui-ink);
    transition: transform 200ms;
  }

  :host([open]) .chevron {
    transform: rotate(180deg);
  }

  .panel {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 200ms ease;
  }

  :host([open]) .panel {
    grid-template-rows: 1fr;
  }

  .panel-inner {
    overflow: hidden;
  }

  .body {
    padding: 0 0 calc(1rem * var(--otai-density, 1));
    color: var(--color-text-dim);
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.5;
  }

  :host([variant="soft"]) {
    border-bottom: 0;
    margin-top: calc(0.5rem * var(--otai-density, 1));
  }

  :host([variant="soft"]:first-child) {
    margin-top: 0;
  }

  :host([variant="soft"]) button,
  :host([variant="soft"]) .body {
    padding-inline: calc(0.75rem * var(--otai-density, 1));
  }

  :host([variant="soft"]) button {
    border-radius: 0.5rem;
    background: var(--ui-tint);
  }

  :host([variant="outline"]) {
    border: 1px solid var(--ui-line);
    border-radius: 0.5rem;
    margin-top: calc(0.75rem * var(--otai-density, 1));
  }

  :host([variant="outline"]:first-child) {
    margin-top: 0;
  }

  :host([variant="outline"]) button,
  :host([variant="outline"]) .body {
    padding-inline: calc(1rem * var(--otai-density, 1));
  }

  :host([size="sm"]) button {
    padding-block: calc(0.5rem * var(--otai-density, 1));
    font-size: 0.875rem;
  }

  :host([size="lg"]) button {
    padding-block: calc(1rem * var(--otai-density, 1));
    font-size: 1.125rem;
  }

  :host([disabled]) button,
  button:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  @media (prefers-reduced-motion: reduce) {
    .panel,
    .chevron {
      transition: none;
    }
  }
`,to=0;function ro(o){return to+=1,`${o}-${String(to)}`}var G=class extends Ri{constructor(){super(...arguments);this.label=null;this.value=null;this.open=!1;this.disabled=!1;this.triggerId=ro(`${d.accordion}-trigger`);this.panelId=ro(`${d.accordion}-panel`);this.onTriggerClick=()=>{if(this.blocked())return;let e=this.group();if(e===null){this.open=!this.open,this.emitToggle();return}e.toggleItem(this)};this.onTriggerKeydown=e=>{this.group()?.moveFocus(this,e)}}connectedCallback(){super.connectedCallback(),this.group()?.requestUpdate()}willUpdate(e){this.inheritGroup(),super.willUpdate(e),this.header()}updated(e){if(super.updated(e),!e.has("open")||typeof e.get("open")!="boolean")return;let r=this.group();r!==null&&queueMicrotask(()=>{r.constrainOpen(this)})}render(){return u`<button
        id=${this.triggerId}
        type="button"
        aria-expanded=${this.open?"true":"false"}
        aria-controls=${this.panelId}
        ?disabled=${this.blocked()}
        @click=${this.onTriggerClick}
        @keydown=${this.onTriggerKeydown}
      >
        <span class="label">${this.header()}</span>
        <svg class="chevron" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 9l-7 7-7-7"
          ></path>
        </svg>
      </button>
      <div
        id=${this.panelId}
        class="panel"
        role="region"
        aria-labelledby=${this.triggerId}
        aria-hidden=${this.open?m:"true"}
        ?inert=${!this.open}
      >
        <div class="panel-inner">
          <div class="body"><slot></slot></div>
        </div>
      </div>`}itemValue(){let e=oo(this.value);return e!==null?e:this.header()}focusTrigger(){let e=this.renderRoot.querySelector("button");e instanceof HTMLButtonElement&&e.focus()}group(){let e=this.parentElement;return e!==null&&Mi(e)?e:null}inheritGroup(){let e=this.group();e!==null&&(this.color=e.color,this.variant=e.variant,this.size=e.size)}header(){let e=oo(this.label);if(e===null)throw new Error(`${this.localName}: label is empty.`);return e}blocked(){let e=this.group();return this.disabled||e?.disabled===!0}emitToggle(){this.dispatchEvent(new CustomEvent("toggle",{detail:{value:this.itemValue(),open:this.open},bubbles:!0,composed:!0}))}};G.styles=[f(I),f(y),Li],G.shadowRootOptions={...h.shadowRootOptions,delegatesFocus:!0},s([l({type:String,reflect:!0})],G.prototype,"label",2),s([l({type:String,reflect:!0})],G.prototype,"value",2),s([l({type:Boolean,reflect:!0,useDefault:!0})],G.prototype,"open",2),s([l({type:Boolean,reflect:!0,useDefault:!0})],G.prototype,"disabled",2),G=s([g(d.accordionItem)],G);function Mi(o){return o.tagName===d.accordion.toUpperCase()&&typeof o.toggleItem=="function"}function oo(o){return o===null||o.length===0?null:o}var io=["single","multiple"];var Ii=q(k(C(x(h),{value:"primary",reflect:!1}),"md"),re,"solid"),Pi=v`
  :host {
    display: block;
    width: 100%;
  }
`,ye=class extends Ii{constructor(){super(...arguments);this.type="single";this.collapsible=null;this.disabled=!1;this.applying=!1;this.hostWorkQueued=!1;this.paintQueued=!1}willUpdate(e){super.willUpdate(e),_(this.localName,"type",this.type,io),this.assertCollapsible(),this.assertUnique()}updated(e){super.updated(e);let r=e.has("color")||e.has("variant")||e.has("size")||e.has("disabled");this.queueHostWork(r)}render(){return u`<slot></slot>`}toggleItem(e){if(!(this.disabled||e.disabled||e.parentElement!==this)){if(this.type==="multiple"){e.open=!e.open,this.emitToggle(e);return}if(e.open){if(!this.isCollapsible())return;e.open=!1,this.emitToggle(e);return}for(let r of this.directItems())r.open=r===e;this.emitToggle(e)}}constrainOpen(e){if(!(this.applying||this.type==="multiple")){this.applying=!0;try{this.keepOneOpen(e)}finally{this.applying=!1}}}moveFocus(e,r){let i=this.focusableItems(),n=i.indexOf(e);if(n===-1)return;let a=Di(n,i.length,r.key);if(a===null)return;r.preventDefault();let p=i.at(a);p!==void 0&&p.focusTrigger()}keepOneOpen(e){let r=this.directItems(),i=r.filter(a=>a.open),n=e?.open===!0?e:i.at(0);if(n===void 0){!this.isCollapsible()&&e!==void 0&&(e.open=!0);return}for(let a of r)a.open=a===n}queueHostWork(e){this.paintQueued=this.paintQueued||e,!this.hostWorkQueued&&(this.hostWorkQueued=!0,queueMicrotask(()=>{let r=this.paintQueued;this.hostWorkQueued=!1,this.paintQueued=!1,r&&this.paintItems(),this.constrainOpen()}))}paintItems(){for(let e of this.directItems())e.requestUpdate()}focusableItems(){return this.disabled?[]:this.directItems().filter(e=>!e.disabled)}directItems(){return[...this.children].filter(e=>e instanceof G)}assertCollapsible(){let e=this.collapsible;if(!(e===null||e.length===0||e==="true"||e==="false"))throw new Error(`${this.localName}: collapsible "${e}" is not true or false.`)}isCollapsible(){return this.collapsible!=="false"}assertUnique(){let e=new Set;for(let r of this.directItems()){let i=r.itemValue();if(e.has(i))throw new Error(`${this.localName}: value "${i}" is used more than once.`);e.add(i)}}emitToggle(e){let r={value:e.itemValue(),open:e.open};this.dispatchEvent(new CustomEvent("toggle",{detail:r,bubbles:!0,composed:!0}))}};ye.styles=[f(I),f(y),Pi],s([l({type:String,reflect:!0,useDefault:!0})],ye.prototype,"type",2),s([l({reflect:!0})],ye.prototype,"collapsible",2),s([l({type:Boolean,reflect:!0,useDefault:!0})],ye.prototype,"disabled",2),ye=s([g(d.accordion)],ye);function Di(o,t,e){return e==="ArrowDown"?(o+1)%t:e==="ArrowUp"?(o-1+t)%t:e==="Home"?0:e==="End"?t-1:null}var Ni=q(C(x(h),{value:"primary",reflect:!1}),re,"solid"),hr="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z",Hi="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",zi="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z",Ui="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",Vi={neutral:hr,primary:hr,info:hr,success:Hi,warning:zi,error:Ui},Bi=v`
  :host {
    box-sizing: border-box;
    display: flex;
    align-items: flex-start;
    gap: calc(0.75rem * var(--otai-density, 1));
    padding: calc(1rem * var(--otai-density, 1));
    border-style: solid;
    border-width: 1px;
    border-radius: 0.5rem;
    border-color: var(--ui-solid-line);
    background: var(--ui-solid);
    color: var(--ui-on);
    font-family: inherit;
    font-size: 0.875rem;
    line-height: 1.5;
  }

  :host([variant="soft"]) {
    border-color: var(--ui-line-soft);
    background: var(--ui-tint);
    color: var(--ui-ink);
  }

  :host([variant="outline"]) {
    border-color: var(--ui-line);
    background: transparent;
    color: var(--ui-ink);
  }

  svg {
    display: block;
    flex: none;
    width: 1.5rem;
    height: 1.5rem;
    margin-top: 0.125rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  div {
    flex: 1;
    min-width: 0;
  }

  p {
    margin: 0 0 calc(0.25rem * var(--otai-density, 1));
    font-size: 1rem;
    font-weight: 600;
    line-height: 1.25;
  }

  footer {
    margin-top: calc(0.75rem * var(--otai-density, 1));
    border-top: 1px solid var(--ui-line-soft);
    padding-top: calc(0.75rem * var(--otai-density, 1));
  }
`,xe=class extends Ni{constructor(){super(...arguments);this.title="";this.description=null;this.hideIcon=!1;this.footerObserver=null}connectedCallback(){super.connectedCallback(),this.hasAttribute("role")||this.setAttribute("role","alert"),this.footerObserver??=new MutationObserver(()=>{this.requestUpdate()}),this.footerObserver.observe(this,{childList:!0})}disconnectedCallback(){this.footerObserver?.disconnect(),super.disconnectedCallback()}render(){let e=no(this.title);return u`${this.hideIcon?m:this.renderIcon()}
      <div>
        ${e===null?m:u`<p>${e}</p>`}
        <slot>${no(this.description)??m}</slot>
        <footer ?hidden=${!this.hasFooter()}>
          <slot name="footer"></slot>
        </footer>
      </div>`}renderIcon(){return u`<svg viewBox="0 0 24 24" aria-hidden="true">
      <path d=${Vi[this.color]}></path>
    </svg>`}hasFooter(){return[...this.children].some(e=>e.slot==="footer")}};xe.styles=[f(I),f(y),Bi],s([l({type:String})],xe.prototype,"title",2),s([l({type:String})],xe.prototype,"description",2),s([l({type:Boolean,reflect:!0,useDefault:!0,attribute:"hide-icon"})],xe.prototype,"hideIcon",2),xe=s([g(d.alert)],xe);function no(o){return o===null||o.length===0?null:o}var qi=q(k(C(x(h),{value:"primary",reflect:!1}),"md"),re,"solid"),Oi=v`
  :host {
    display: inline-block;
    vertical-align: middle;
  }

  span {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: calc(0.375rem * var(--otai-density, 1));
    margin: 0;
    padding: calc(0.25rem * var(--otai-density, 1))
      calc(0.625rem * var(--otai-density, 1));
    border-style: solid;
    border-width: 1px;
    border-radius: 0.5rem;
    border-color: var(--ui-solid-line);
    background: var(--ui-solid);
    color: var(--ui-on);
    font-family: inherit;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25;
    white-space: nowrap;
    transition:
      background-color 200ms,
      border-color 200ms,
      color 200ms;
  }

  :host([variant="soft"]) span {
    border-color: var(--ui-line-soft);
    background: var(--ui-tint);
    color: var(--ui-ink);
  }

  :host([variant="outline"]) span {
    border-color: var(--ui-line);
    background: transparent;
    color: var(--ui-ink);
  }

  :host([size="sm"]) span {
    gap: calc(0.25rem * var(--otai-density, 1));
    padding: calc(0.125rem * var(--otai-density, 1))
      calc(0.5rem * var(--otai-density, 1));
    border-radius: 0.375rem;
    font-size: 0.75rem;
  }

  :host([size="lg"]) span {
    gap: calc(0.5rem * var(--otai-density, 1));
    padding: calc(0.375rem * var(--otai-density, 1))
      calc(0.75rem * var(--otai-density, 1));
    border-radius: var(--radius-xl, 1rem);
    font-size: 1rem;
  }
`,qe=class extends qi{render(){return u`<span><slot></slot></span>`}};qe.styles=[f(I),f(y),Oi],qe=s([g(d.badge)],qe);var so=["text","email","password","number","date","time","datetime-local","url","tel","search"],ao=["button","submit","reset"];function ae(o){return o.attachInternals()}function oe(o,t){o.setFormValue(t)}function Oe(o,t,e,r){if(e&&r){o.setValidity({valueMissing:!0},"required",t);return}o.setValidity({})}function lo(o,t){if(so.includes(t))return t;throw new Error(`${o}: type "${t}" is not one of ${so.join(", ")}.`)}function co(o,t){if(ao.includes(t))return t;throw new Error(`${o}: type "${t}" is not one of ${ao.join(", ")}.`)}var Wi=q(k(C(x(h),{value:"primary",reflect:!1}),"md"),Et,"solid"),ji=v`
  :host {
    display: inline-block;
    vertical-align: middle;
  }

  :host([block]) {
    display: block;
    width: 100%;
  }

  button,
  a {
    box-sizing: border-box;
    display: inline-flex;
    width: 100%;
    align-items: center;
    justify-content: center;
    gap: calc(0.5rem * var(--otai-density, 1));
    margin: 0;
    padding: calc(0.5rem * var(--otai-density, 1))
      calc(1rem * var(--otai-density, 1));
    border-style: solid;
    border-width: 1px;
    border-radius: var(--radius-xl, 1rem);
    border-color: var(--ui-solid-line);
    background: var(--ui-solid);
    color: var(--ui-on);
    font-family: inherit;
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.25;
    text-decoration: none;
    cursor: pointer;
    transition:
      background-color 200ms,
      border-color 200ms,
      color 200ms,
      transform 200ms;
  }

  button:hover,
  a:hover {
    background: var(--ui-solid-hover);
  }

  button:active,
  a:active {
    transform: scale(0.98);
  }

  button:focus-visible,
  a:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--color-background-dark),
      0 0 0 4px var(--ui-ring);
  }

  :host([variant="soft"]) button,
  :host([variant="soft"]) a {
    border-color: var(--ui-line-soft);
    background: var(--ui-tint);
    color: var(--ui-ink);
  }

  :host([variant="soft"]) button:hover,
  :host([variant="soft"]) a:hover {
    background: var(--ui-tint);
  }

  :host([variant="outline"]) button,
  :host([variant="outline"]) a {
    border-color: var(--ui-line);
    background: transparent;
    color: var(--ui-ink);
  }

  :host([variant="outline"]) button:hover,
  :host([variant="outline"]) a:hover,
  :host([variant="ghost"]) button:hover,
  :host([variant="ghost"]) a:hover {
    background: var(--ui-tint);
  }

  :host([variant="ghost"]) button,
  :host([variant="ghost"]) a {
    border-color: transparent;
    background: transparent;
    color: var(--ui-ink);
  }

  :host([size="sm"]) button,
  :host([size="sm"]) a {
    gap: calc(0.375rem * var(--otai-density, 1));
    padding: calc(0.375rem * var(--otai-density, 1))
      calc(0.75rem * var(--otai-density, 1));
    font-size: 0.875rem;
  }

  :host([size="lg"]) button,
  :host([size="lg"]) a {
    gap: calc(0.625rem * var(--otai-density, 1));
    padding: calc(0.75rem * var(--otai-density, 1))
      calc(1.5rem * var(--otai-density, 1));
    font-size: 1.125rem;
  }

  :host([disabled]) button,
  :host([disabled]) a,
  :host([loading]) button,
  :host([loading]) a {
    cursor: not-allowed;
    opacity: 0.5;
  }

  :host([loading]) button,
  :host([loading]) a {
    cursor: wait;
  }

  :host([disabled]) button:active,
  :host([disabled]) a:active,
  :host([loading]) button:active,
  :host([loading]) a:active {
    transform: none;
  }
`,P=class extends Wi{constructor(){super();this.disabled=!1;this.loading=!1;this.block=!1;this.href=null;this.to=null;this.type="button";this.name="";this.value="";this.onLinkClick=e=>{this.inactive()&&(e.preventDefault(),e.stopPropagation())};this.onButtonClick=()=>{if(this.inactive())return;let e=this.internals.form;if(e!==null){if(this.type==="submit"){this.name.length>0&&oe(this.internals,this.value),e.requestSubmit();return}this.type==="reset"&&e.reset()}};this.internals=ae(this)}willUpdate(e){super.willUpdate(e),co(this.localName,this.type)}updated(e){super.updated(e),oe(this.internals,null)}render(){let e=this.destination();return e===null?this.renderButton():this.renderLink(e)}destination(){let e=uo(this.to);return e!==null?e:uo(this.href)}inactive(){return this.disabled||this.loading}renderButton(){let e=this.inactive();return u`<button
      type="button"
      ?disabled=${e}
      aria-busy=${this.loading?"true":m}
      @click=${this.onButtonClick}
    >
      <slot></slot>
    </button>`}renderLink(e){let r=this.inactive();return u`<a
      href=${r?m:e}
      aria-disabled=${r?"true":m}
      aria-busy=${this.loading?"true":m}
      tabindex=${r?"-1":m}
      @click=${this.onLinkClick}
    >
      <slot></slot>
    </a>`}};P.styles=[f(I),f(y),ji],P.formAssociated=!0,P.shadowRootOptions={...h.shadowRootOptions,delegatesFocus:!0},s([l({type:Boolean,reflect:!0,useDefault:!0})],P.prototype,"disabled",2),s([l({type:Boolean,reflect:!0,useDefault:!0})],P.prototype,"loading",2),s([l({type:Boolean,reflect:!0,useDefault:!0})],P.prototype,"block",2),s([l({type:String})],P.prototype,"href",2),s([l({type:String})],P.prototype,"to",2),s([l({type:String,reflect:!0,useDefault:!0})],P.prototype,"type",2),s([l({type:String,reflect:!0})],P.prototype,"name",2),s([l({type:String,reflect:!0})],P.prototype,"value",2),P=s([g(d.button)],P);function uo(o){return o===null||o.length===0?null:o}var Fi=["none","sm","md","lg"];function kt(o,t){class e extends o{constructor(...n){super(...n);this.elevation=t}willUpdate(n){super.willUpdate(n),_(this.localName,"elevation",this.elevation,Fi)}}return s([l({type:String,reflect:!0,useDefault:!0})],e.prototype,"elevation",2),e}var Gi=kt(q(k(C(x(h),{value:"primary",reflect:!1}),"md"),re,"solid"),"none"),Ki=v`
  :host {
    box-sizing: border-box;
    display: block;
    width: 100%;
    padding: calc(1.5rem * var(--otai-density, 1));
    border: 1px solid color-mix(in srgb, var(--ui-line) 50%, transparent);
    border-radius: var(--radius-xl, 1rem);
    background: var(--color-surface-dark);
    color: var(--color-text-1);
    font-family: inherit;
    font-size: 1rem;
    line-height: 1.5;
    transition:
      transform 200ms,
      box-shadow 200ms;
  }

  :host([color="neutral"]) {
    border-color: var(--color-border-dark);
  }

  :host([variant="soft"]) {
    background: var(--color-surface-lighter);
  }

  :host([variant="soft"][color="neutral"]) {
    border-color: color-mix(in srgb, var(--color-border-dark) 80%, transparent);
  }

  :host([variant="outline"]) {
    background: transparent;
  }

  :host([variant="outline"][color="neutral"]) {
    border-color: color-mix(in srgb, var(--color-border-dark) 60%, transparent);
  }

  :host([size="sm"]) {
    padding: calc(1rem * var(--otai-density, 1));
    font-size: 0.875rem;
  }

  :host([size="lg"]) {
    padding: calc(2rem * var(--otai-density, 1));
    font-size: 1.125rem;
  }

  :host([elevation="sm"]) {
    box-shadow: var(--shadow-sm);
  }

  :host([elevation="md"]) {
    box-shadow: var(--shadow-md);
  }

  :host([elevation="lg"]) {
    box-shadow: var(--shadow-lg);
  }

  :host([hoverable]:hover) {
    transform: translateY(-1px);
    box-shadow: var(--shadow-lg);
  }

  :host([actions-sticky]) {
    height: 100%;
  }

  .column {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  :host([actions-sticky]) .tail {
    margin-top: auto;
  }

  figure[hidden],
  header[hidden],
  .title[hidden],
  .actions[hidden],
  footer[hidden],
  .tail[hidden] {
    display: none;
  }

  figure {
    margin: calc(-1.5rem * var(--otai-density, 1))
      calc(-1.5rem * var(--otai-density, 1)) 0;
    overflow: hidden;
    border-top-left-radius: inherit;
    border-top-right-radius: inherit;
  }

  :host([size="sm"]) figure {
    margin: calc(-1rem * var(--otai-density, 1))
      calc(-1rem * var(--otai-density, 1)) 0;
  }

  :host([size="lg"]) figure {
    margin: calc(-2rem * var(--otai-density, 1))
      calc(-2rem * var(--otai-density, 1)) 0;
  }

  header {
    margin: 0 0 calc(1rem * var(--otai-density, 1));
  }

  :host([size="sm"]) header {
    margin-bottom: calc(0.5rem * var(--otai-density, 1));
  }

  .title {
    margin: 0 0 calc(0.5rem * var(--otai-density, 1));
    color: var(--color-text-1);
    font-size: 1.125rem;
    font-weight: 700;
    line-height: 1.25;
  }

  :host([size="sm"]) .title {
    margin-bottom: calc(0.25rem * var(--otai-density, 1));
  }

  :host([size="lg"]) .title {
    font-size: 1.25rem;
  }

  .body {
    margin: 0 0 calc(1rem * var(--otai-density, 1));
  }

  :host([size="sm"]) .body {
    margin-bottom: calc(0.5rem * var(--otai-density, 1));
  }

  .actions,
  footer {
    margin-top: calc(1rem * var(--otai-density, 1));
  }

  :host([size="sm"]) .actions,
  :host([size="sm"]) footer {
    margin-top: calc(0.5rem * var(--otai-density, 1));
  }

  footer {
    color: var(--color-text-dim);
  }
`,ke=class extends Gi{constructor(){super(...arguments);this.hoverable=!1;this.actionsSticky=!1;this.slotObserver=null}connectedCallback(){super.connectedCallback(),this.slotObserver??=new MutationObserver(()=>{this.requestUpdate()}),this.slotObserver.observe(this,{childList:!0})}disconnectedCallback(){this.slotObserver?.disconnect(),super.disconnectedCallback()}render(){return u`<div class="column">
      <figure ?hidden=${!this.hasSlot("image")}>
        <slot name="image"></slot>
      </figure>
      <header ?hidden=${!this.hasSlot("header")}>
        <slot name="header"></slot>
      </header>
      <div class="title" ?hidden=${!this.hasSlot("title")}>
        <slot name="title"></slot>
      </div>
      <div class="body"><slot></slot></div>
      <div class="tail" ?hidden=${!this.hasTail()}>
        <div class="actions" ?hidden=${!this.hasSlot("actions")}>
          <slot name="actions"></slot>
        </div>
        <footer ?hidden=${!this.hasSlot("footer")}>
          <slot name="footer"></slot>
        </footer>
      </div>
    </div>`}hasTail(){return this.hasSlot("actions")||this.hasSlot("footer")}hasSlot(e){return[...this.children].some(r=>r.slot===e)}};ke.styles=[f(I),f(y),Ki],s([l({type:Boolean,reflect:!0,useDefault:!0})],ke.prototype,"hoverable",2),s([l({type:Boolean,reflect:!0,useDefault:!0,attribute:"actions-sticky"})],ke.prototype,"actionsSticky",2),ke=s([g(d.card)],ke);var Zi="M4.25 5.5a.75.75 0 0 0-.75.75v8.5c0 .414.336.75.75.75h8.5a.75.75 0 0 0 .75-.75v-4a.75.75 0 0 1 1.5 0v4A2.25 2.25 0 0 1 12.75 17h-8.5A2.25 2.25 0 0 1 2 14.75v-8.5A2.25 2.25 0 0 1 4.25 4h5a.75.75 0 0 1 0 1.5h-5Z",Yi="M6.194 12.753a.75.75 0 0 0 1.06.053L16.5 4.44v2.81a.75.75 0 0 0 1.5 0v-4.5a.75.75 0 0 0-.75-.75h-4.5a.75.75 0 0 0 0 1.5h2.553l-9.056 8.194a.75.75 0 0 0-.053 1.06Z",Qi=v`
  :host {
    display: inline-block;
    vertical-align: middle;
  }

  a {
    box-sizing: border-box;
    font-family: inherit;
    cursor: pointer;
  }

  a:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--color-background-dark),
      0 0 0 4px var(--ui-ring);
  }

  .text {
    color: var(--color-primary);
    text-decoration: underline;
    transition: color 200ms;
  }

  .text:hover {
    color: var(--color-primary-light);
  }

  .external {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: calc(0.375rem * var(--otai-density, 1));
    margin: 0;
    padding: calc(0.375rem * var(--otai-density, 1))
      calc(0.75rem * var(--otai-density, 1));
    border-style: solid;
    border-width: 1px;
    border-radius: var(--radius-xl, 1rem);
    border-color: var(--ui-line);
    background: transparent;
    color: var(--ui-ink);
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25;
    text-decoration: none;
    transition:
      background-color 200ms,
      border-color 200ms,
      color 200ms,
      transform 200ms;
  }

  .external:hover {
    background: var(--ui-tint);
  }

  .external:active {
    transform: scale(0.98);
  }

  :host([icon-only]) .external {
    border-color: transparent;
    padding: calc(0.25rem * var(--otai-density, 1));
  }

  svg {
    width: 1rem;
    height: 1rem;
    flex: none;
    fill: currentColor;
  }
`,ie=class extends x(h){constructor(){super(...arguments);this.to="";this.external=!1;this.iconOnly=!1;this.label="";this.destination="";this.accessibleName=""}willUpdate(e){super.willUpdate(e);let r=this.to.trim();if(r.length===0)throw new Error(`${d.link} requires to`);if(this.iconOnly&&!this.external)throw new Error(`${d.link} icon-only requires external`);let i=this.label.trim();if(this.external&&i.length===0)throw new Error(`${d.link} requires label when external is set`);if(this.destination=r,this.accessibleName=i,this.external&&this.iconOnly){this.setAttribute("color","neutral");return}this.removeAttribute("color")}render(){return this.external?u`<a
      class="external"
      href=${this.destination}
      target="_blank"
      rel="noopener noreferrer"
      title=${this.accessibleName}
      aria-label=${this.accessibleName}
    >
      ${Ji()} ${this.iconOnly?m:this.accessibleName}
    </a>`:u`<a class="text" href=${this.destination}><slot></slot></a>`}};ie.styles=[f(I),f(y),Qi],ie.shadowRootOptions={...h.shadowRootOptions,delegatesFocus:!0},s([l({type:String})],ie.prototype,"to",2),s([l({type:Boolean,reflect:!0,useDefault:!0})],ie.prototype,"external",2),s([l({type:Boolean,reflect:!0,attribute:"icon-only",useDefault:!0})],ie.prototype,"iconOnly",2),s([l({type:String})],ie.prototype,"label",2),ie=s([g(d.link)],ie);function Ji(){return u`<svg viewBox="0 0 20 20" aria-hidden="true">
    <path fill-rule="evenodd" clip-rule="evenodd" d=${Zi}></path>
    <path fill-rule="evenodd" clip-rule="evenodd" d=${Yi}></path>
  </svg>`}var Xi=k(C(x(h),{value:"neutral",reflect:!0}),"md"),en=v`
  :host {
    display: block;
    color: var(--color-text-1);
    font-family: inherit;
  }

  dialog {
    padding: 0;
    border: none;
    background: transparent;
    color: inherit;
  }

  dialog[open] {
    box-sizing: border-box;
    display: flex;
    width: 100%;
    height: 100%;
    max-width: none;
    max-height: none;
    margin: 0;
    overflow: auto;
  }

  dialog::backdrop {
    background: rgb(0 0 0 / 0.8);
    backdrop-filter: blur(4px);
  }

  .panel {
    box-sizing: border-box;
    width: 100%;
    max-width: 42rem;
    margin: auto;
    overflow: hidden;
    padding: calc(2rem * var(--otai-density, 1));
    border: 1px solid var(--color-border-dark);
    border-radius: var(--radius-2xl, 1.5rem);
    background: var(--color-surface-dark);
    box-shadow:
      0 10px 15px -3px rgb(0 0 0 / 0.35),
      0 4px 6px -4px rgb(0 0 0 / 0.35);
    text-align: left;
    animation: rise 160ms ease;
  }

  :host([size="sm"]) .panel {
    max-width: 28rem;
  }

  :host([size="lg"]) .panel {
    max-width: 56rem;
  }

  :host([color="primary"]) .panel {
    border-color: color-mix(in srgb, var(--color-primary) 50%, transparent);
    background: color-mix(
      in srgb,
      var(--color-primary) 5%,
      var(--color-surface-dark)
    );
  }

  :host([color="success"]) .panel {
    border-color: color-mix(in srgb, var(--color-success) 50%, transparent);
    background: color-mix(
      in srgb,
      var(--color-success) 5%,
      var(--color-surface-dark)
    );
  }

  :host([color="info"]) .panel {
    border-color: color-mix(in srgb, var(--color-info) 50%, transparent);
    background: color-mix(
      in srgb,
      var(--color-info) 5%,
      var(--color-surface-dark)
    );
  }

  :host([color="warning"]) .panel {
    border-color: color-mix(in srgb, var(--color-warning) 50%, transparent);
    background: color-mix(
      in srgb,
      var(--color-warning) 5%,
      var(--color-surface-dark)
    );
  }

  :host([color="error"]) .panel {
    border-color: color-mix(in srgb, var(--color-danger) 50%, transparent);
    background: color-mix(
      in srgb,
      var(--color-danger) 5%,
      var(--color-surface-dark)
    );
  }

  header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: calc(1rem * var(--otai-density, 1));
    margin-bottom: calc(1.5rem * var(--otai-density, 1));
  }

  h2 {
    margin: 0;
    color: var(--color-text-1);
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.25;
  }

  button {
    box-sizing: border-box;
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: 0.375rem;
    border: 1px solid transparent;
    border-radius: var(--radius-lg, 0.75rem);
    background: transparent;
    color: var(--color-text-1);
    cursor: pointer;
  }

  button:hover {
    background: var(--color-surface-lighter);
  }

  button:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--color-background-dark),
      0 0 0 4px var(--color-border-dark);
  }

  svg {
    display: block;
    width: 1.5rem;
    height: 1.5rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .body {
    min-width: 0;
  }

  footer {
    margin-top: calc(1.5rem * var(--otai-density, 1));
    border-top: 1px solid
      color-mix(in srgb, var(--color-border-dark) 40%, transparent);
    padding-top: calc(1.5rem * var(--otai-density, 1));
  }

  @media (prefers-reduced-motion: reduce) {
    .panel {
      animation: none;
    }
  }

  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(0.5rem) scale(0.98);
    }

    to {
      opacity: 1;
      transform: none;
    }
  }
`,Q=class extends Xi{constructor(){super(...arguments);this.title="";this.closeLabel="Close";this.closeOnOverlay=!0;this.open=!1;this.closedByHost=!1;this.onFooterSlot=()=>{let e=this.renderRoot.querySelector("footer");e instanceof HTMLElement&&e.hidden!==!this.footerFromChildren()&&this.requestUpdate()};this.onDialogClick=e=>{e.target!==e.currentTarget||!this.closeOnOverlay||this.dismiss()};this.onDialogKeydown=e=>{e.key!=="Escape"||!this.open||(e.preventDefault(),this.dismiss())};this.onCloseClick=()=>{this.dismiss()};this.onDialogClose=()=>{if(this.closedByHost)return;let e=this.open;this.open=!1,e&&this.dispatchEvent(new Event("close",{bubbles:!0,composed:!0}))}}updated(e){super.updated(e),e.has("open")&&this.syncDialog(),this.watchFooterSlots()}render(){let e=tn(this.title);return u`<dialog
      aria-labelledby=${e===null?m:"title"}
      @click=${this.onDialogClick}
      @close=${this.onDialogClose}
      @keydown=${this.onDialogKeydown}
    >
      <div class="panel">
        ${e===null?m:u`<header>
              <h2 id="title">${e}</h2>
              <button
                type="button"
                aria-label=${this.closeLabel}
                @click=${this.onCloseClick}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 18 18 6M6 6l12 12"></path>
                </svg>
              </button>
            </header>`}
        <div class="body"><slot></slot></div>
        <footer ?hidden=${!this.footerFromChildren()}>
          <slot name="footer" @slotchange=${this.onFooterSlot}></slot>
        </footer>
      </div>
    </dialog>`}syncDialog(){let e=this.dialogElement();if(this.open){e.open||e.showModal();return}e.open&&(this.closedByHost=!0,e.close(),this.closedByHost=!1)}dialogElement(){let e=this.renderRoot.querySelector("dialog");if(e instanceof HTMLDialogElement)return e;throw new Error(`${this.localName} rendered no dialog`)}footerFromChildren(){return[...this.children].some(e=>e.slot!=="footer"?!1:e instanceof HTMLSlotElement?e.assignedNodes({flatten:!0}).some(rn):!0)}watchFooterSlots(){for(let e of this.children)e instanceof HTMLSlotElement&&e.slot==="footer"&&(e.removeEventListener("slotchange",this.onFooterSlot),e.addEventListener("slotchange",this.onFooterSlot))}dismiss(){let e=this.dialogElement();if(!e.open){this.open=!1;return}e.close()}};Q.styles=[f(y),en],s([l({type:String})],Q.prototype,"title",2),s([l({type:String,attribute:"close-label"})],Q.prototype,"closeLabel",2),s([l({type:Boolean,reflect:!0,attribute:"close-on-overlay"})],Q.prototype,"closeOnOverlay",2),s([l({type:Boolean,reflect:!0})],Q.prototype,"open",2),Q=s([g(d.modal)],Q);function tn(o){return o.length===0?null:o}function rn(o){return o instanceof HTMLElement?!0:(o.textContent??"").trim().length>0}var on=k(C(h,{value:"neutral",reflect:!1}),"md"),nn=v`
  :host {
    display: inline-block;
    vertical-align: middle;
  }
`,K=class extends on{constructor(){super(...arguments);this.title="";this.closeOnOverlay=!0;this.buttonText="Open Modal";this.buttonVariant="solid";this.buttonColor="primary";this.buttonSize="md";this.dialogOpen=!1;this.trigger=sn();this.dialog=an();this.onOpen=()=>{this.dialogOpen=!0};this.onModalClose=()=>{this.dialogOpen=!1}}connectedCallback(){super.connectedCallback(),this.trigger.removeEventListener("click",this.onOpen),this.trigger.addEventListener("click",this.onOpen),this.dialog.removeEventListener("close",this.onModalClose),this.dialog.addEventListener("close",this.onModalClose)}disconnectedCallback(){this.trigger.removeEventListener("click",this.onOpen),this.dialog.removeEventListener("close",this.onModalClose),super.disconnectedCallback()}willUpdate(e){super.willUpdate(e),_(this.localName,"button-variant",this.buttonVariant,Et),_(this.localName,"button-color",this.buttonColor,ur),_(this.localName,"button-size",this.buttonSize,pr),this.trigger.variant=this.buttonVariant,this.trigger.color=this.buttonColor,this.trigger.size=this.buttonSize,this.trigger.textContent=this.buttonText,this.dialog.title=this.title,this.dialog.color=this.color,this.dialog.size=this.size,this.dialog.closeOnOverlay=this.closeOnOverlay,this.dialog.open=this.dialogOpen}render(){return u`${this.trigger}${this.dialog}`}};K.styles=nn,s([l({type:String})],K.prototype,"title",2),s([l({type:Boolean,reflect:!0,attribute:"close-on-overlay"})],K.prototype,"closeOnOverlay",2),s([l({type:String,attribute:"button-text"})],K.prototype,"buttonText",2),s([l({type:String,reflect:!0,useDefault:!0,attribute:"button-variant"})],K.prototype,"buttonVariant",2),s([l({type:String,reflect:!0,useDefault:!0,attribute:"button-color"})],K.prototype,"buttonColor",2),s([l({type:String,reflect:!0,useDefault:!0,attribute:"button-size"})],K.prototype,"buttonSize",2),s([M()],K.prototype,"dialogOpen",2),K=s([g(d.modalTrigger)],K);function sn(){let o=document.createElement(d.button);if(!(o instanceof P))throw new Error(`${d.modalTrigger} could not create ${d.button}`);return o}function an(){let o=document.createElement(d.modal);if(!(o instanceof Q))throw new Error(`${d.modalTrigger} could not create ${d.modal}`);let t=document.createElement("slot"),e=document.createElement("slot");return e.name="footer",e.slot="footer",o.append(t,e),o}var ln=k(x(h),"md"),dn=v`
  :host {
    box-sizing: border-box;
    display: block;
    overflow: visible;
    border: 1px solid var(--color-border-dark);
    border-radius: var(--radius-xl, 1rem);
    background: var(--color-surface-dark);
    color: var(--color-text-1);
    font-family: inherit;
  }

  header {
    overflow: hidden;
    border-bottom: 1px solid var(--color-border-dark);
    border-radius: var(--radius-xl, 1rem) var(--radius-xl, 1rem) 0 0;
    background: color-mix(in srgb, var(--color-surface-2) 60%, transparent);
    padding: calc(1.25rem * var(--otai-density, 1))
      calc(1.5rem * var(--otai-density, 1));
  }

  header[hidden] {
    display: none;
  }

  :host([size="sm"]) header {
    padding: calc(0.75rem * var(--otai-density, 1))
      calc(1rem * var(--otai-density, 1));
  }

  h2 {
    margin: 0;
    color: var(--color-text-1);
    font-size: 1.125rem;
    font-weight: 600;
    letter-spacing: -0.025em;
  }

  :host([size="sm"]) h2 {
    font-size: 0.875rem;
  }

  p {
    margin: calc(0.375rem * var(--otai-density, 1)) 0 0;
    color: var(--color-text-2);
    font-size: 0.875rem;
    line-height: 1.625;
  }

  :host([size="sm"]) p {
    margin-top: calc(0.25rem * var(--otai-density, 1));
    font-size: 0.75rem;
  }

  .body {
    padding: calc(1.5rem * var(--otai-density, 1));
  }

  :host([size="sm"]) .body {
    padding: calc(1rem * var(--otai-density, 1));
  }

  :host([flush]) .body {
    padding: 0;
  }
`,le=class extends ln{constructor(){super(...arguments);this.title="";this.subtitle="";this.flush=!1;this.headerSlotted=!1;this.onHeaderSlot=e=>{let r=e.currentTarget;r instanceof HTMLSlotElement&&(this.headerSlotted=r.assignedNodes().some(i=>{if(i instanceof Element)return!0;let n=i.textContent;return n!==null&&n.trim().length>0}))}}render(){let e=this.title.length>0?u`<h2>${this.title}</h2>`:m,r=this.title.length>0&&this.subtitle.length>0?u`<p>${this.subtitle}</p>`:m;return u`<header ?hidden=${!this.showHeader()}>
        <slot name="header" @slotchange=${this.onHeaderSlot}
          >${e}${r}</slot
        >
      </header>
      <div class="body"><slot></slot></div>`}showHeader(){return this.title.length>0||this.headerSlotted}};le.styles=[f(y),dn],s([l({type:String})],le.prototype,"title",2),s([l({type:String})],le.prototype,"subtitle",2),s([l({type:Boolean,reflect:!0})],le.prototype,"flush",2),s([M()],le.prototype,"headerSlotted",2),le=s([g(d.sectionCard)],le);var cn=k(C(h,{value:"primary",reflect:!1}),"md"),un=v`
  :host {
    display: inline-block;
    vertical-align: middle;
    width: 1.5rem;
    height: 1.5rem;
  }

  span {
    box-sizing: border-box;
    display: block;
    width: 100%;
    height: 100%;
    border-style: solid;
    border-width: 2px;
    border-radius: 9999px;
    border-color: var(--ui-line-soft);
    border-top-color: var(--ui-ink);
    animation: spin 0.7s linear infinite;
  }

  :host([size="sm"]) {
    width: 1rem;
    height: 1rem;
  }

  :host([size="lg"]) {
    width: 2rem;
    height: 2rem;
  }

  @media (prefers-reduced-motion: reduce) {
    span {
      animation: none;
    }
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`,Ne=class extends cn{constructor(){super(...arguments);this.label=""}connectedCallback(){super.connectedCallback(),this.hasAttribute("role")||this.setAttribute("role","status"),this.setAttribute("aria-busy","true")}willUpdate(e){super.willUpdate(e);let r=this.label.trim();if(r.length===0)throw new Error(`${d.spinner} requires label`);this.setAttribute("aria-label",r)}render(){return u`<span aria-hidden="true"></span>`}};Ne.styles=[f(I),un],s([l({type:String})],Ne.prototype,"label",2),Ne=s([g(d.spinner)],Ne);var pn=q(h,Xr,"info"),hn={info:"i",warning:"!",error:"!",success:"\u2713"},po=0,mn=v`
  :host {
    position: relative;
    display: inline-block;
    flex-shrink: 0;
    vertical-align: middle;
    --tip-ink: var(--color-text-2);
    --tip-line: color-mix(in srgb, var(--color-border-dark) 60%, transparent);
    --tip-ink-hover: var(--color-brand-300);
    --tip-line-hover: var(--color-brand-400);
    --tip-ring: var(--color-brand-400);
    --tip-panel-line: var(--color-border-dark);
  }

  :host([variant="warning"]) {
    --tip-ink: var(--color-warning);
    --tip-line: color-mix(in srgb, var(--color-warning) 70%, transparent);
    --tip-ink-hover: var(--color-warning-dark);
    --tip-line-hover: var(--color-warning);
    --tip-ring: var(--color-warning);
    --tip-panel-line: color-mix(in srgb, var(--color-warning) 40%, transparent);
  }

  :host([variant="error"]) {
    --tip-ink: var(--color-danger);
    --tip-line: color-mix(in srgb, var(--color-danger) 70%, transparent);
    --tip-ink-hover: var(--color-danger);
    --tip-line-hover: var(--color-danger);
    --tip-ring: var(--color-danger);
    --tip-panel-line: color-mix(in srgb, var(--color-danger) 40%, transparent);
  }

  :host([variant="success"]) {
    --tip-ink: var(--color-success);
    --tip-line: color-mix(in srgb, var(--color-success) 70%, transparent);
    --tip-ink-hover: var(--color-success);
    --tip-line-hover: var(--color-success);
    --tip-ring: var(--color-success);
    --tip-panel-line: color-mix(in srgb, var(--color-success) 40%, transparent);
  }

  button {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.25rem;
    height: 1.25rem;
    margin: 0;
    padding: 0;
    border: 1px solid var(--tip-line);
    border-radius: 9999px;
    background: transparent;
    color: var(--tip-ink);
    font-family: inherit;
    font-size: 11px;
    font-weight: 600;
    line-height: 1;
    cursor: pointer;
  }

  button:hover {
    border-color: var(--tip-line-hover);
    color: var(--tip-ink-hover);
  }

  button:focus {
    outline: none;
  }

  button:focus-visible {
    outline: 2px solid var(--tip-ring);
    outline-offset: 2px;
  }

  div {
    display: none;
    pointer-events: none;
    position: absolute;
    top: 100%;
    right: 0;
    z-index: 30;
    box-sizing: border-box;
    width: 18rem;
    margin-top: 0.5rem;
    border: 1px solid var(--tip-panel-line);
    border-radius: 0.5rem;
    background: var(--color-bg-1);
    padding: 0.5rem 0.75rem;
    color: var(--color-text-1);
    font-family: inherit;
    font-size: 0.75rem;
    line-height: 1.625;
    text-align: left;
    box-shadow:
      0 20px 25px -5px rgb(0 0 0 / 0.5),
      0 8px 10px -6px rgb(0 0 0 / 0.5);
  }

  :host(:hover) div,
  :host(:focus-within) div {
    display: block;
  }
`,He=class extends pn{constructor(){super(...arguments);this.label="";this.panelId=fn()}willUpdate(e){if(super.willUpdate(e),this.label.length===0)throw new Error(`${this.localName}: label is required.`)}render(){return u`<button
        type="button"
        aria-label=${this.label}
        aria-describedby=${this.panelId}
      >
        ${hn[this.variant]}
      </button>
      <div id=${this.panelId} role="tooltip"><slot></slot></div>`}};He.styles=[mn],s([l({type:String})],He.prototype,"label",2),He=s([g(d.tooltip)],He);function fn(){return po+=1,`${d.tooltip}-${String(po)}`}var vn="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z",gn=v`
  :host {
    display: inline-flex;
    vertical-align: middle;
  }

  label {
    display: inline-flex;
    align-items: flex-start;
    gap: calc(0.5rem * var(--otai-density, 1));
    color: var(--color-text-2);
    font-family: inherit;
    font-size: 0.875rem;
    line-height: 1.25rem;
    cursor: pointer;
    user-select: none;
  }

  :host([disabled]) label {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .box {
    position: relative;
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 1rem;
    height: 1rem;
    margin-top: 0.125rem;
    border: 1px solid var(--color-border-dark);
    border-radius: 0.25rem;
    background: var(--color-surface-1);
    color: transparent;
    transition:
      background-color 200ms,
      border-color 200ms,
      color 200ms;
  }

  label:hover .box {
    border-color: color-mix(in srgb, var(--color-brand-400) 50%, transparent);
  }

  :host([checked]) .box {
    border-color: var(--color-brand-500);
    background: var(--color-brand-600);
    color: var(--color-white);
  }

  :host([checked]) label:hover .box {
    border-color: var(--color-brand-500);
  }

  .box:has(input:focus-visible) {
    box-shadow:
      0 0 0 2px var(--color-background-dark),
      0 0 0 4px color-mix(in srgb, var(--color-brand-500) 40%, transparent);
  }

  input {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  input:focus {
    outline: none;
  }

  svg {
    width: 0.75rem;
    height: 0.75rem;
    fill: currentColor;
    opacity: 0;
  }

  :host([checked]) svg {
    opacity: 1;
  }
`,J=class extends x(h){constructor(){super();this.checked=!1;this.disabled=!1;this.name="";this.value="on";this.onChange=e=>{let r=e.target;if(r instanceof HTMLInputElement){if(this.disabled){r.checked=this.checked;return}this.checked=r.checked,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}};this.internals=ae(this)}updated(e){super.updated(e);let r=this.input();r.checked=this.checked,r.disabled=this.disabled,oe(this.internals,this.checked&&!this.disabled?this.value:null)}render(){return u`<label>
      <span class="box">
        <input
          type="checkbox"
          name=${this.name.length===0?m:this.name}
          value=${this.value}
          ?disabled=${this.disabled}
          @change=${this.onChange}
        />
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path fill-rule="evenodd" clip-rule="evenodd" d=${vn}></path>
        </svg>
      </span>
      <span><slot></slot></span>
    </label>`}input(){let e=this.shadowRoot?.querySelector("input");if(e instanceof HTMLInputElement)return e;throw new Error(`${d.checkboxField} rendered no checkbox`)}};J.styles=[f(y),gn],J.formAssociated=!0,J.shadowRootOptions={...h.shadowRootOptions,delegatesFocus:!0},s([l({type:Boolean,reflect:!0})],J.prototype,"checked",2),s([l({type:Boolean,reflect:!0})],J.prototype,"disabled",2),s([l({type:String,reflect:!0})],J.prototype,"name",2),s([l({type:String,reflect:!0,useDefault:!0})],J.prototype,"value",2),J=s([g(d.checkboxField)],J);var bn="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z",yn=v`
  :host {
    display: block;
    font-family: inherit;
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: calc(0.5rem * var(--otai-density, 1));
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: flex;
    align-items: center;
    gap: calc(0.5rem * var(--otai-density, 1));
  }

  input {
    box-sizing: border-box;
    min-width: 0;
    flex: 1 1 auto;
    margin: 0;
    padding: calc(0.375rem * var(--otai-density, 1))
      calc(0.625rem * var(--otai-density, 1));
    border: 1px solid var(--color-border-dark);
    border-radius: 0.5rem;
    background: var(--color-surface-dark);
    color: var(--color-text-1);
    font-family: inherit;
    font-size: 0.875rem;
    transition:
      border-color 200ms,
      box-shadow 200ms;
  }

  input::placeholder {
    color: var(--color-text-dim);
  }

  input:focus {
    outline: none;
  }

  input:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--color-background-dark),
      0 0 0 4px var(--color-border-dark);
  }

  button {
    margin: 0;
    border: 1px solid var(--color-border-dark);
    background: transparent;
    color: var(--color-text-1);
    font-family: inherit;
    cursor: pointer;
  }

  button:focus {
    outline: none;
  }

  button:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--color-background-dark),
      0 0 0 4px var(--color-border-dark);
  }

  .remove {
    display: inline-flex;
    flex-shrink: 0;
    padding: calc(0.5rem * var(--otai-density, 1));
    border-radius: 0.375rem;
    color: var(--color-text-2);
  }

  .remove:hover {
    background: var(--color-surface-2);
    color: var(--color-text-1);
  }

  .remove svg {
    width: 1rem;
    height: 1rem;
    fill: currentColor;
  }

  .add {
    margin-top: calc(0.75rem * var(--otai-density, 1));
    padding: calc(0.375rem * var(--otai-density, 1))
      calc(0.75rem * var(--otai-density, 1));
    border-radius: 0.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;
  }

  .add:hover {
    background: var(--color-surface-dark);
  }
`,Z=class extends x(h){constructor(){super(...arguments);this.items=null;this.addLabel="";this.removeLabel="";this.placeholder="";this.itemAriaLabel=null;this.focusIndex=null;this.onInput=e=>{let r=e.currentTarget,i=fo(r);if(!(r instanceof HTMLInputElement)||i===null)return;e.stopPropagation();let n=lt(this.items).slice(),a=n.at(i);a===void 0||a===r.value||(n[i]=r.value,this.commit(n,null))};this.onAdd=()=>{let e=[...lt(this.items),""];this.commit(e,e.length-1)};this.onRemove=e=>{let r=fo(e.currentTarget);if(r===null)return;let i=lt(this.items).filter((n,a)=>a!==r);this.commit(i,null)}}willUpdate(e){super.willUpdate(e),ho("addLabel",this.addLabel),ho("removeLabel",this.removeLabel),mo(this.itemAriaLabel),lt(this.items)}updated(){let e=this.focusIndex;if(e===null)return;this.focusIndex=null;let r=this.shadowRoot?.querySelector(`input[data-index="${String(e)}"]`);r instanceof HTMLInputElement&&r.focus()}render(){let e=this.placeholder.length===0?m:this.placeholder;return u`<div>
      <ul>
        ${this.rows(e)}
      </ul>
      <button type="button" class="add" @click=${this.onAdd}>
        ${this.addLabel}
      </button>
    </div>`}rows(e){let r=lt(this.items),i=mo(this.itemAriaLabel);return r.map((n,a)=>this.row(n,a,e,i))}row(e,r,i,n){let a=xn(n,r);return u`<li>
      <input
        type="text"
        data-index=${r}
        .value=${e}
        placeholder=${i}
        aria-label=${a}
        @input=${this.onInput}
      />
      <button
        type="button"
        class="remove"
        data-index=${r}
        aria-label=${this.removeLabel}
        @click=${this.onRemove}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path fill-rule="evenodd" clip-rule="evenodd" d=${bn}></path>
        </svg>
      </button>
    </li>`}commit(e,r){this.items=e,this.focusIndex=r;let i={items:e};this.dispatchEvent(new CustomEvent("change",{detail:i,bubbles:!0,composed:!0}))}};Z.styles=[f(y),yn],Z.shadowRootOptions={...h.shadowRootOptions,delegatesFocus:!0},s([l({attribute:!1})],Z.prototype,"items",2),s([l({type:String,reflect:!0,useDefault:!0,attribute:"add-label"})],Z.prototype,"addLabel",2),s([l({type:String,reflect:!0,useDefault:!0,attribute:"remove-label"})],Z.prototype,"removeLabel",2),s([l({type:String,reflect:!0,useDefault:!0})],Z.prototype,"placeholder",2),s([l({attribute:!1})],Z.prototype,"itemAriaLabel",2),s([M()],Z.prototype,"focusIndex",2),Z=s([g(d.inputList)],Z);function ho(o,t){if(!(t.length>0))throw new Error(`${d.inputList} requires ${o}`)}function mo(o){if(typeof o=="function")return o;throw new Error(`${d.inputList} requires itemAriaLabel`)}function xn(o,t){let e=o(t+1);if(typeof e=="string"&&e.length>0)return e;throw new Error(`${d.inputList} itemAriaLabel(${String(t+1)}) must return a name`)}function lt(o){if(!Array.isArray(o))throw new Error(`${d.inputList} requires items`);return o.map((t,e)=>$n(t,e))}function $n(o,t){if(typeof o=="string")return o;throw new Error(`${d.inputList} items[${String(t)}] must be a string`)}function fo(o){if(!(o instanceof HTMLElement))return null;let t=o.dataset.index;if(t===void 0)return null;let e=Number(t);return!Number.isInteger(e)||e<0?null:e}var wn=v`
  :host {
    box-sizing: border-box;
    display: block;
    border: 1px solid var(--color-border-dark);
    border-radius: 0.5rem;
    background: var(--color-surface-dark);
    color: var(--color-text-1);
    font-family: inherit;
    font-size: 0.875rem;
    line-height: 1.25rem;
    cursor: pointer;
    user-select: none;
    transition:
      background-color 200ms,
      border-color 200ms,
      box-shadow 200ms;
  }

  :host([checked]) {
    border-color: color-mix(in srgb, var(--color-primary) 50%, transparent);
    background: color-mix(in srgb, var(--color-primary) 10%, transparent);
    box-shadow: 0 0 0 1px
      color-mix(in srgb, var(--color-primary) 40%, transparent);
  }

  :host(:focus-visible) {
    outline: none;
    box-shadow:
      0 0 0 2px var(--color-background-dark),
      0 0 0 4px var(--color-primary);
  }

  :host([disabled]) {
    cursor: not-allowed;
    opacity: 0.5;
    border-color: var(--color-border-dark);
    background: var(--color-surface-dark);
    box-shadow: none;
  }

  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: calc(1rem * var(--otai-density, 1));
    padding: calc(1rem * var(--otai-density, 1))
      calc(1.25rem * var(--otai-density, 1));
  }

  .copy {
    min-width: 0;
  }

  .label {
    font-weight: 500;
    color: var(--color-text-2);
  }

  :host([checked]) .label {
    color: var(--color-primary-light);
  }

  .description {
    margin-top: calc(0.25rem * var(--otai-density, 1));
    color: var(--color-text-dim);
    font-weight: 400;
  }

  .description[hidden] {
    display: none;
  }

  .mark {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 1.25rem;
    height: 1.25rem;
    border: 2px solid var(--color-border-dark);
    border-radius: 9999px;
    color: transparent;
  }

  :host([checked]) .mark {
    border-color: var(--color-primary);
    color: var(--color-primary);
  }

  .dot {
    width: 0.625rem;
    height: 0.625rem;
    border-radius: 9999px;
    background: currentColor;
  }
`,U=class extends x(h){constructor(){super();this.value="";this.label="";this.description="";this.checked=!1;this.disabled=!1;this.descriptionSlotted=!1;this.groupHost=null;this.onClick=()=>{let e=this.groupHost;e===null||e.disabled||(this.focus(),e.choose(this))};this.onKeydown=e=>{let r=this.groupHost;if(!(r===null||r.disabled)){if(e.key===" "){e.preventDefault(),r.choose(this);return}r.move(this,e.key)&&e.preventDefault()}};this.onDescriptionSlot=()=>{this.requestUpdate()};this.addEventListener("click",this.onClick),this.addEventListener("keydown",this.onKeydown)}connectedCallback(){super.connectedCallback();let e=this.group();if(e===null)throw new Error(`${d.radioGroupOption} must be inside ${d.radioGroup}.`);this.groupHost=e,this.setAttribute("role","radio"),e.requestUpdate()}disconnectedCallback(){let e=this.groupHost;this.groupHost=null,super.disconnectedCallback(),e?.isConnected===!0&&e.requestUpdate()}willUpdate(e){super.willUpdate(e),this.descriptionSlotted=[...this.children].some(i=>i.getAttribute("slot")!=="description"?!1:i.textContent.trim().length>0);let r=this.group()??this.groupHost;this.checked=r?.value===this.value,this.disabled=r?.disabled===!0,this.tabIndex=this.checked&&!this.disabled?0:-1,this.setAttribute("aria-checked",this.checked?"true":"false")}render(){let e=this.description.length>0?this.description:m;return u`<div class="row">
      <div class="copy">
        <div class="label">${this.label}</div>
        <div class="description" ?hidden=${!this.showDescription()}>
          <slot name="description" @slotchange=${this.onDescriptionSlot}
            >${e}</slot
          >
        </div>
      </div>
      <div class="mark" aria-hidden="true"><div class="dot"></div></div>
    </div>`}optionValue(){if(this.value.length===0)throw new Error(`${d.radioGroupOption}: value is empty.`);return this.value}showDescription(){return this.description.length>0||this.descriptionSlotted}group(){let e=this.parentElement;return e!==null&&Sn(e)?e:null}};U.styles=[f(y),wn],s([l({type:String,reflect:!0,useDefault:!0})],U.prototype,"value",2),s([l({type:String,reflect:!0,useDefault:!0})],U.prototype,"label",2),s([l({type:String,reflect:!0,useDefault:!0})],U.prototype,"description",2),s([l({type:Boolean,reflect:!0})],U.prototype,"checked",2),s([l({type:Boolean,reflect:!0})],U.prototype,"disabled",2),s([M()],U.prototype,"descriptionSlotted",2),U=s([g(d.radioGroupOption)],U);function Sn(o){return o.tagName===d.radioGroup.toUpperCase()&&typeof o.choose=="function"&&typeof o.move=="function"}var En=v`
  :host {
    display: block;
    font-family: inherit;
  }

  .label {
    display: block;
    margin: 0 0 calc(0.75rem * var(--otai-density, 1));
    color: var(--color-text-2);
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;
  }

  .description {
    margin: 0 0 calc(0.75rem * var(--otai-density, 1));
    color: var(--color-text-dim);
    font-size: 0.875rem;
    line-height: 1.25rem;
  }

  .description[hidden] {
    display: none;
  }

  .options {
    display: flex;
    flex-direction: column;
    gap: calc(0.5rem * var(--otai-density, 1));
  }
`,de=class extends x(h){constructor(){super(...arguments);this.label="";this.value="";this.disabled=!1;this.descriptionSlotted=!1;this.onDescriptionSlot=()=>{this.requestUpdate()};this.onOptionsSlot=()=>{this.requestUpdate()}}willUpdate(e){super.willUpdate(e),kn(this.label);let r=An(this);_n(this.value,r),this.descriptionSlotted=Rn(this)}updated(e){if(super.updated(e),!(!e.has("value")&&!e.has("disabled")))for(let r of mr(this))r.requestUpdate()}render(){return u`<div id="label" class="label">${this.label}</div>
      <div class="description" ?hidden=${!this.descriptionSlotted}>
        <slot name="description" @slotchange=${this.onDescriptionSlot}></slot>
      </div>
      <div
        class="options"
        role="radiogroup"
        aria-labelledby="label"
        aria-disabled=${this.disabled?"true":"false"}
      >
        <slot @slotchange=${this.onOptionsSlot}></slot>
      </div>`}choose(e){this.disabled||e.parentElement!==this||this.selectValue(e.optionValue())}move(e,r){if(this.disabled)return!1;let i=mr(this),n=i.indexOf(e),a=n<0?null:Tn(n,i.length,r),p=a===null?void 0:i[a];return p===void 0?!1:(this.selectValue(p.optionValue()),p.focus(),!0)}selectValue(e){if(this.value===e)return;this.value=e;let r={value:e};this.dispatchEvent(new CustomEvent("change",{detail:r,bubbles:!0,composed:!0}))}};de.styles=[f(y),En],s([l({type:String,reflect:!0,useDefault:!0})],de.prototype,"label",2),s([l({type:String,reflect:!0,useDefault:!0})],de.prototype,"value",2),s([l({type:Boolean,reflect:!0})],de.prototype,"disabled",2),s([M()],de.prototype,"descriptionSlotted",2),de=s([g(d.radioGroup)],de);function kn(o){if(o.length===0)throw new Error(`${d.radioGroup} requires label`)}function mr(o){return[...o.children].filter(t=>t instanceof U)}function An(o){for(let e of o.children)if(!(e instanceof U)&&e.getAttribute("slot")!=="description")throw new Error(`${d.radioGroup} child <${e.localName}> is not an option.`);let t=mr(o);if(t.length===0)throw new Error(`${d.radioGroup} requires options`);return t.forEach((e,r)=>{if(Cn(e,r),t.findIndex(n=>n.value===e.value)!==r)throw new Error(`${d.radioGroup} options[${String(r)}] repeats a value`)}),t}function Cn(o,t){if(o.value.length===0)throw new Error(`${d.radioGroup} options[${String(t)}] needs a value`);if(o.label.length===0)throw new Error(`${d.radioGroup} options[${String(t)}] needs a label`)}function _n(o,t){if(o.length===0)throw new Error(`${d.radioGroup} requires value`);if(!t.some(r=>r.optionValue()===o))throw new Error(`${d.radioGroup} value "${o}" is not an option.`)}function Tn(o,t,e){return t===0?null:e==="Home"?0:e==="End"?t-1:e==="ArrowRight"||e==="ArrowDown"?(o+1)%t:e==="ArrowLeft"||e==="ArrowUp"?(o-1+t)%t:null}function Rn(o){return[...o.children].some(t=>t.getAttribute("slot")!=="description"?!1:t.textContent.trim().length>0)}var Ln=k(x(h),"md"),Mn=v`
  :host {
    display: inline-flex;
    vertical-align: middle;
    font-family: inherit;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: calc(0.375rem * var(--otai-density, 1));
  }

  .label {
    color: var(--color-text-dim);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.025em;
    line-height: 1rem;
    text-transform: uppercase;
  }

  .track {
    display: inline-flex;
    flex-wrap: wrap;
    gap: calc(0.25rem * var(--otai-density, 1));
    padding: calc(0.25rem * var(--otai-density, 1));
    border: 1px solid var(--color-border-dark);
    border-radius: var(--radius-xl, 1rem);
    background: var(--color-surface-dark);
  }

  button {
    margin: 0;
    padding: calc(0.375rem * var(--otai-density, 1))
      calc(0.75rem * var(--otai-density, 1));
    border: 0;
    border-radius: 0.5rem;
    background: transparent;
    color: var(--color-text-dim);
    font-family: inherit;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;
    cursor: pointer;
    user-select: none;
    transition:
      background-color 150ms,
      color 150ms;
  }

  :host([size="sm"]) button {
    padding: calc(0.25rem * var(--otai-density, 1))
      calc(0.625rem * var(--otai-density, 1));
    font-size: 0.75rem;
    line-height: 1rem;
  }

  :host([size="lg"]) button {
    padding: calc(0.5rem * var(--otai-density, 1))
      calc(1rem * var(--otai-density, 1));
    font-size: 1rem;
    line-height: 1.5rem;
  }

  button:hover:not(:disabled):not([aria-checked="true"]) {
    background: var(--color-surface-lighter);
    color: var(--color-white);
  }

  button[aria-checked="true"] {
    background: var(--color-primary);
    color: var(--color-white);
    box-shadow: var(--shadow-sm);
  }

  button:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--color-background-dark),
      0 0 0 4px var(--color-primary);
  }

  button:disabled {
    cursor: not-allowed;
    opacity: 0.4;
  }

  button:disabled:hover {
    background: transparent;
    color: var(--color-text-dim);
  }
`,ce=class extends Ln{constructor(){super(...arguments);this.label="";this.options=null;this.value=null;this.focusIndex=null;this.onClick=e=>{let r=vo(e.currentTarget);r!==null&&this.select(r,!1)};this.onKeydown=e=>{let r=vo(e.currentTarget),i=this.options;if(r===null||i===null)return;let n=In(r,i,e.key);n!==null&&(e.preventDefault(),this.select(n,!0))}}willUpdate(e){super.willUpdate(e),Dn(this.label);let r=yo(this.options);Nn(this.value,r)}updated(){let e=this.focusIndex;if(e===null)return;this.focusIndex=null;let r=this.shadowRoot?.querySelector(`button[data-index="${String(e)}"]`);r instanceof HTMLButtonElement&&r.focus()}render(){let e=yo(this.options),r=Pn(e,this.value);return u`<div class="field">
      <div id="label" class="label">${this.label}</div>
      <div class="track" role="radiogroup" aria-labelledby="label">
        ${this.segments(e,r)}
      </div>
    </div>`}segments(e,r){return e.map((i,n)=>this.segment(i,n,r))}segment(e,r,i){let n=Object.is(e.value,this.value),a=e.disabled===!0,p=e.hint??m;return u`<button
      type="button"
      role="radio"
      data-index=${r}
      aria-checked=${n?"true":"false"}
      ?disabled=${a}
      tabindex=${r===i?"0":"-1"}
      title=${p}
      @click=${this.onClick}
      @keydown=${this.onKeydown}
    >
      ${e.label}
    </button>`}select(e,r){let i=this.options;if(i===null)return;let n=i.at(e);if(n===void 0||n.disabled===!0||(r&&(this.focusIndex=e),Object.is(n.value,this.value)))return;this.value=n.value;let a={value:n.value};this.dispatchEvent(new CustomEvent("change",{detail:a,bubbles:!0,composed:!0}))}};ce.styles=[f(y),Mn],ce.shadowRootOptions={...h.shadowRootOptions,delegatesFocus:!0},s([l({type:String,reflect:!0})],ce.prototype,"label",2),s([l({attribute:!1})],ce.prototype,"options",2),s([l({attribute:!1})],ce.prototype,"value",2),ce=s([g(d.segmentedControl)],ce);function vo(o){if(!(o instanceof HTMLButtonElement))return null;let t=o.dataset.index;if(t===void 0)return null;let e=Number(t);return Number.isInteger(e)?e:null}function In(o,t,e){return e==="Home"?go(t,0,1):e==="End"?go(t,t.length-1,-1):e==="ArrowRight"||e==="ArrowDown"?bo(t,o,1):e==="ArrowLeft"||e==="ArrowUp"?bo(t,o,-1):null}function go(o,t,e){let r=o.length;for(let i=0;i<r;i+=1){let n=t+e*i;if(fr(o,n))return n}return null}function bo(o,t,e){let r=o.length;for(let i=1;i<r;i+=1){let n=(t+e*i+r)%r;if(fr(o,n))return n}return null}function fr(o,t){let e=o.at(t);return e!==void 0&&e.disabled!==!0}function Pn(o,t){let e=o.findIndex(r=>Object.is(r.value,t));return fr(o,e)?e:o.findIndex(r=>r.disabled!==!0)}function Dn(o){if(o.length===0)throw new Error(`${d.segmentedControl} requires label`)}function yo(o){if(!Array.isArray(o)||o.length===0)throw new Error(`${d.segmentedControl} requires options`);let t=o.map((e,r)=>Hn(e,r));return qn(t),t}function Nn(o,t){if(typeof o!="string"&&(typeof o!="number"||!Number.isFinite(o)))throw new Error(`${d.segmentedControl} requires value`);if(!t.some(r=>Object.is(r.value,o)))throw new Error(`${d.segmentedControl} value "${String(o)}" is not an option.`)}function Hn(o,t){if(typeof o!="object"||o===null)throw new Error(`${d.segmentedControl} options[${String(t)}] is not an option`);if(!("value"in o)||!("label"in o))throw new Error(`${d.segmentedControl} options[${String(t)}] needs a value and a label`);let e={value:zn(o.value,t),label:Un(o.label,t)};return"hint"in o&&o.hint!==void 0&&(e.hint=Vn(o.hint,t)),"disabled"in o&&o.disabled!==void 0&&(e.disabled=Bn(o.disabled,t)),e}function zn(o,t){if(typeof o=="string"||typeof o=="number"&&Number.isFinite(o))return o;throw new Error(`${d.segmentedControl} options[${String(t)}] needs a value`)}function Un(o,t){if(typeof o!="string"||o.length===0)throw new Error(`${d.segmentedControl} options[${String(t)}] needs a label`);return o}function Vn(o,t){if(typeof o=="string"&&o.length>0)return o;throw new Error(`${d.segmentedControl} options[${String(t)}] hint must be text`)}function Bn(o,t){if(typeof o=="boolean")return o;throw new Error(`${d.segmentedControl} options[${String(t)}] disabled must be a boolean`)}function qn(o){o.forEach((t,e)=>{if(o.findIndex(i=>Object.is(i.value,t.value))!==e)throw new Error(`${d.segmentedControl} options[${String(e)}] repeats a value`)})}var xo={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},$o=o=>(...t)=>({_$litDirective$:o,values:t}),At=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,r){this._$Ct=t,this._$AM=e,this._$Ci=r}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var wo="important",On=" !"+wo,So=$o(class extends At{constructor(o){if(super(o),o.type!==xo.ATTRIBUTE||o.name!=="style"||o.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(o){return Object.keys(o).reduce((t,e)=>{let r=o[e];return r==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${r};`},"")}update(o,[t]){let{style:e}=o.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let r of this.ft)t[r]==null&&(this.ft.delete(r),r.includes("-")?e.removeProperty(r):e[r]=null);for(let r in t){let i=t[r];if(i!=null){this.ft.add(r);let n=typeof i=="string"&&i.endsWith(On);r.includes("-")||n?e.setProperty(r,n?i.slice(0,-11):i,n?wo:""):e[r]=i}}return be}});var Wn=12,jn="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z",Eo=0,Fn=v`
  :host {
    display: block;
    width: 100%;
    font-family: inherit;
    font-size: 0.875rem;
    line-height: 1.25rem;
  }

  .field {
    position: relative;
  }

  button {
    box-sizing: border-box;
    position: relative;
    display: block;
    width: 100%;
    margin: 0;
    padding: calc(0.5rem * var(--otai-density, 1))
      calc(2.5rem * var(--otai-density, 1))
      calc(0.5rem * var(--otai-density, 1))
      calc(0.75rem * var(--otai-density, 1));
    border: 1px solid var(--color-border-dark);
    border-radius: 0.5rem;
    background: var(--color-surface-1);
    color: var(--color-text-1);
    font-family: inherit;
    font-size: inherit;
    line-height: inherit;
    text-align: left;
    cursor: pointer;
  }

  button:focus {
    outline: none;
  }

  button:focus-visible {
    border-color: var(--color-brand-500);
    box-shadow: 0 0 0 2px
      color-mix(in srgb, var(--color-brand-500) 20%, transparent);
  }

  .open button {
    border-color: var(--color-brand-500);
    border-bottom-width: 0;
    border-radius: 0.5rem 0.5rem 0 0;
  }

  :host([disabled]) button {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .label {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .chevron {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    padding-right: calc(0.75rem * var(--otai-density, 1));
    pointer-events: none;
    color: var(--color-text-2);
  }

  svg {
    width: 1rem;
    height: 1rem;
    fill: currentColor;
    transition: transform 200ms;
  }

  .open svg {
    transform: rotate(180deg);
  }

  .menu {
    position: fixed;
    z-index: 80;
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    list-style: none;
    border: 1px solid var(--color-brand-500);
    border-top-width: 0;
    border-radius: 0 0 0.5rem 0.5rem;
    background: var(--color-surface-1);
    color: var(--color-text-1);
    box-shadow:
      0 10px 15px -3px
        color-mix(in srgb, var(--color-background-dark) 55%, transparent),
      0 4px 6px -4px
        color-mix(in srgb, var(--color-background-dark) 55%, transparent);
  }

  .menu.long {
    max-height: 20rem;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--color-text-dim) transparent;
  }

  .option {
    padding: calc(0.5rem * var(--otai-density, 1))
      calc(0.75rem * var(--otai-density, 1));
    cursor: pointer;
  }

  .option.active {
    background: var(--color-brand-600);
    color: var(--color-white);
  }

  .option.selected {
    background: color-mix(in srgb, var(--color-brand-600) 25%, transparent);
  }

  .option.disabled {
    color: var(--color-text-dim);
    cursor: not-allowed;
    opacity: 0.6;
  }
`,Y=class extends x(h){constructor(){super(...arguments);this.options=null;this.value="";this.disabled=!1;this.open=!1;this.activeIndex=0;this.menuBox={top:"0px",left:"0px",width:"0px"};this.fieldId=Gn();this.followFrame=0;this.onToggle=()=>{if(!this.disabled){if(this.open){this.open=!1;return}this.openMenu()}};this.onKeydown=e=>{if(!this.disabled){if(e.key==="ArrowDown"){e.preventDefault(),this.move(1);return}if(e.key==="ArrowUp"){e.preventDefault(),this.move(-1);return}if(e.key==="Home"&&this.open){e.preventDefault(),this.activeIndex=vr(Ae(this.options),"");return}if(e.key==="End"&&this.open){e.preventDefault(),this.activeIndex=Qn(Ae(this.options));return}if(e.key==="Escape"){this.open&&(e.preventDefault(),this.open=!1);return}if(e.key==="Tab"){this.open=!1;return}if(e.key==="Enter"||e.key===" "){if(e.preventDefault(),!this.open){this.openMenu();return}this.choose(this.activeIndex)}}};this.onOptionClick=e=>{let r=ko(e.currentTarget);r!==null&&this.choose(r)};this.onOptionHover=e=>{let r=ko(e.currentTarget);if(r===null)return;let i=Ct(Ae(this.options),r);i===void 0||i.disabled===!0||(this.activeIndex=r)};this.onPointerDown=e=>{!this.open||e.composedPath().includes(this)||(this.open=!1)};this.onViewport=()=>{!this.open||this.followFrame!==0||(this.followFrame=window.requestAnimationFrame(()=>{this.followFrame=0,this.open&&this.placeMenu()}))}}connectedCallback(){super.connectedCallback(),this.ownerDocument.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("scroll",this.onViewport,!0),window.addEventListener("resize",this.onViewport)}disconnectedCallback(){this.cancelFollow(),this.ownerDocument.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("scroll",this.onViewport,!0),window.removeEventListener("resize",this.onViewport),super.disconnectedCallback()}willUpdate(e){super.willUpdate(e);let r=Ae(this.options);if(typeof this.value!="string")throw new Error(`${d.selectField} value must be a string`);this.disabled&&this.open&&(this.open=!1),this.open&&!Ao(this.activeIndex,r.length)&&(this.activeIndex=vr(r,this.value))}render(){let e=Ae(this.options);return u`<div class=${this.open?"field open":"field"}>
      <button
        type="button"
        id=${this.fieldId}
        ?disabled=${this.disabled}
        aria-haspopup="listbox"
        aria-expanded=${this.open?"true":"false"}
        aria-controls=${this.open?this.listId():m}
        aria-activedescendant=${this.open?this.optionId(this.activeIndex):m}
        @click=${this.onToggle}
        @keydown=${this.onKeydown}
      >
        <span class="label">${Zn(e,this.value)}</span>
        <span class="chevron">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d=${jn}
            ></path>
          </svg>
        </span>
      </button>
      ${this.open?this.menu(e):m}
    </div>`}menu(e){let r=e.length>Wn;return u`<ul
      class=${r?"menu long":"menu"}
      id=${this.listId()}
      role="listbox"
      aria-labelledby=${this.fieldId}
      style=${So({top:this.menuBox.top,left:this.menuBox.left,width:this.menuBox.width})}
    >
      ${e.map((i,n)=>this.optionRow(i,n))}
    </ul>`}optionRow(e,r){return u`<li
      id=${this.optionId(r)}
      class=${Yn(e,r,this.activeIndex,this.value)}
      role="option"
      data-index=${r}
      aria-selected=${e.value===this.value?"true":"false"}
      aria-disabled=${e.disabled===!0?"true":"false"}
      title=${e.title??m}
      @pointerenter=${this.onOptionHover}
      @click=${this.onOptionClick}
    >
      ${e.label}
    </li>`}listId(){return`${this.fieldId}-list`}optionId(e){return`${this.fieldId}-option-${String(e)}`}openMenu(){let e=Ae(this.options);this.activeIndex=vr(e,this.value),this.placeMenu(),this.open=!0}move(e){let r=Ae(this.options);if(!this.open){this.openMenu();return}this.activeIndex=Jn(r,this.activeIndex,e)}choose(e){let r=Ct(Ae(this.options),e);r===void 0||r.disabled===!0||(this.open=!1,r.value!==this.value&&(this.value=r.value,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))))}placeMenu(){let e=this.renderRoot.querySelector("button");if(!(e instanceof HTMLButtonElement))return;let r=e.getBoundingClientRect(),i={top:`${String(r.bottom-1)}px`,left:`${String(r.left)}px`,width:`${String(r.width)}px`};this.menuBox.top===i.top&&this.menuBox.left===i.left&&this.menuBox.width===i.width||(this.menuBox=i)}cancelFollow(){this.followFrame!==0&&(window.cancelAnimationFrame(this.followFrame),this.followFrame=0)}};Y.styles=[f(y),Fn],Y.shadowRootOptions={...h.shadowRootOptions,delegatesFocus:!0},s([l({attribute:!1})],Y.prototype,"options",2),s([l()],Y.prototype,"value",2),s([l({type:Boolean,reflect:!0})],Y.prototype,"disabled",2),s([M()],Y.prototype,"open",2),s([M()],Y.prototype,"activeIndex",2),s([M()],Y.prototype,"menuBox",2),Y=s([g(d.selectField)],Y);function Gn(){return Eo+=1,`${d.selectField}-${String(Eo)}`}function Ae(o){if(!Array.isArray(o))throw new Error(`${d.selectField} requires options`);let t=new Set;return o.map((e,r)=>{let i=Kn(e,r);if(t.has(i.value))throw new Error(`${d.selectField} options[${String(r)}] repeats value "${i.value}"`);return t.add(i.value),i})}function Kn(o,t){if(typeof o!="object"||o===null)throw new Error(`${d.selectField} options[${String(t)}] is not an option`);if(!("value"in o)||typeof o.value!="string")throw new Error(`${d.selectField} options[${String(t)}] needs a value`);if(!("label"in o)||typeof o.label!="string")throw new Error(`${d.selectField} options[${String(t)}] needs a label`);let e={value:o.value,label:o.label};if("disabled"in o&&o.disabled!==void 0){if(typeof o.disabled!="boolean")throw new Error(`${d.selectField} options[${String(t)}] disabled must be a boolean`);e.disabled=o.disabled}if("title"in o&&o.title!==void 0){if(typeof o.title!="string")throw new Error(`${d.selectField} options[${String(t)}] title must be a string`);e.title=o.title}return e}function Zn(o,t){let e=o.find(r=>r.value===t);return e===void 0?t:e.label}function Yn(o,t,e,r){return o.disabled===!0?"option disabled":t===e?"option active":o.value===r?"option selected":"option"}function vr(o,t){let e=o.findIndex(i=>i.value===t&&i.disabled!==!0);if(e>=0)return e;let r=o.findIndex(i=>i.disabled!==!0);return r>=0?r:0}function Qn(o){for(let t=o.length-1;t>=0;t-=1){let e=Ct(o,t);if(e!==void 0&&e.disabled!==!0)return t}return 0}function Jn(o,t,e){let r=o.length;if(r===0)return 0;let i=t;for(let n=0;n<r;n+=1){i=(i+e+r)%r;let a=Ct(o,i);if(a!==void 0&&a.disabled!==!0)return i}return t}function Ct(o,t){if(Ao(t,o.length))return o[t]}function Ao(o,t){return o>=0&&o<t}function ko(o){if(!(o instanceof HTMLElement))return null;let t=Number(o.dataset.index);return Number.isInteger(t)?t:null}var Xn=k(C(x(h),{value:"neutral",reflect:!0}),"md"),es="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z",ts=v`
  :host {
    display: block;
    width: 100%;
    --field-border: var(--color-border-dark);
    --field-ring: var(--color-border-dark);
  }

  :host([color="primary"]) {
    --field-border: color-mix(in srgb, var(--color-primary) 50%, transparent);
    --field-ring: var(--color-primary);
  }

  :host([color="success"]) {
    --field-border: color-mix(in srgb, var(--color-success) 50%, transparent);
    --field-ring: var(--color-success);
  }

  :host([color="info"]) {
    --field-border: color-mix(in srgb, var(--color-info) 50%, transparent);
    --field-ring: var(--color-info);
  }

  :host([color="warning"]) {
    --field-border: color-mix(in srgb, var(--color-warning) 50%, transparent);
    --field-ring: var(--color-warning);
  }

  :host([color="error"]) {
    --field-border: color-mix(in srgb, var(--color-danger) 50%, transparent);
    --field-ring: var(--color-danger);
  }

  .field {
    position: relative;
    display: block;
  }

  select {
    box-sizing: border-box;
    display: block;
    width: 100%;
    margin: 0;
    padding: calc(0.5rem * var(--otai-density, 1))
      calc(2.25rem * var(--otai-density, 1))
      calc(0.5rem * var(--otai-density, 1))
      calc(0.75rem * var(--otai-density, 1));
    appearance: none;
    border: 1px solid var(--field-border);
    border-radius: 0.5rem;
    background: var(--color-surface-dark);
    color: var(--color-text-1);
    font-family: inherit;
    font-size: 1rem;
    cursor: pointer;
    transition:
      border-color 200ms,
      box-shadow 200ms,
      opacity 200ms;
  }

  select:focus {
    outline: none;
  }

  select:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 0.5rem var(--color-background-dark),
      0 0 0 calc(0.5rem + 2px) var(--field-ring);
  }

  :host([size="sm"]) select {
    padding: calc(0.375rem * var(--otai-density, 1))
      calc(2rem * var(--otai-density, 1))
      calc(0.375rem * var(--otai-density, 1))
      calc(0.625rem * var(--otai-density, 1));
    font-size: 0.875rem;
  }

  :host([size="lg"]) select {
    padding: calc(0.75rem * var(--otai-density, 1))
      calc(2.75rem * var(--otai-density, 1))
      calc(0.75rem * var(--otai-density, 1))
      calc(1rem * var(--otai-density, 1));
    font-size: 1.125rem;
  }

  :host([disabled]) select {
    cursor: not-allowed;
    opacity: 0.5;
  }

  svg {
    position: absolute;
    top: 50%;
    right: 0.75rem;
    width: 1.25rem;
    height: 1.25rem;
    transform: translateY(-50%);
    fill: currentColor;
    color: var(--color-text-dim);
    pointer-events: none;
  }
`,O=class extends Xn{constructor(){super();this.lightObserver=new MutationObserver(()=>{this.requestUpdate()});this.placeholder="";this.disabled=!1;this.value="";this.options=null;this.name="";this.required=!1;this.onChange=e=>{let r=e.currentTarget;if(r instanceof HTMLSelectElement){if(e.stopPropagation(),this.disabled){r.value=this.value;return}this.value=r.value,this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}};this.internals=ae(this)}connectedCallback(){super.connectedCallback(),this.lightObserver.observe(this,{childList:!0,subtree:!0,characterData:!0})}disconnectedCallback(){this.lightObserver.disconnect(),super.disconnectedCallback()}willUpdate(e){super.willUpdate(e);let r=this.choices();is(this.value,this.placeholder,r)}updated(e){super.updated(e);let r=this.field();r.value=this.value,r.disabled=this.disabled,oe(this.internals,this.disabled?null:this.value),Oe(this.internals,r,this.required&&!this.disabled,this.value.length===0)}render(){let e=this.choices();return u`<div class="field">
      <select
        name=${this.name.length===0?m:this.name}
        ?required=${this.required}
        ?disabled=${this.disabled}
        @change=${this.onChange}
      >
        ${this.placeholderOption()}${this.optionTags(e)}
      </select>
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path fill-rule="evenodd" clip-rule="evenodd" d=${es}></path>
      </svg>
    </div>`}choices(){return this.options!==null?Co(this.options):Co(rs(this))}placeholderOption(){return this.placeholder.length===0?m:u`<option value="" disabled>${this.placeholder}</option>`}optionTags(e){return e.map(r=>this.optionTag(r))}field(){let e=this.shadowRoot?.querySelector("select");if(e instanceof HTMLSelectElement)return e;throw new Error(`${d.select} rendered no select`)}optionTag(e){return u`<option value=${e.value}>${e.label}</option>`}};O.styles=[f(y),ts],O.formAssociated=!0,O.shadowRootOptions={...h.shadowRootOptions,delegatesFocus:!0},s([l({type:String,reflect:!0,useDefault:!0})],O.prototype,"placeholder",2),s([l({type:Boolean,reflect:!0,useDefault:!0})],O.prototype,"disabled",2),s([l({type:String})],O.prototype,"value",2),s([l({attribute:!1})],O.prototype,"options",2),s([l({type:String,reflect:!0})],O.prototype,"name",2),s([l({type:Boolean,reflect:!0,useDefault:!0})],O.prototype,"required",2),O=s([g(d.select)],O);function rs(o){return[...o.querySelectorAll(":scope > option")].map(t=>{if(!(t instanceof HTMLOptionElement))throw new Error(`${d.select} child is not an option`);return{value:t.value,label:t.label||t.textContent||""}})}function Co(o){if(!Array.isArray(o)||o.length===0)throw new Error(`${d.select} requires options`);let t=new Set;return o.map((e,r)=>os(e,r,t))}function os(o,t,e){let r=`${d.select} options[${String(t)}]`;if(typeof o!="object"||o===null)throw new Error(`${r} is not an option`);if(!("value"in o)||typeof o.value!="string")throw new Error(`${r} needs a value`);if(!("label"in o)||typeof o.label!="string")throw new Error(`${r} needs a label`);if(o.value.length>0&&o.label.length===0)throw new Error(`${r} needs a label`);if(e.has(o.value))throw new Error(`${d.select} options value "${o.value}" is repeated`);return e.add(o.value),{value:o.value,label:o.label}}function is(o,t,e){if(o.length===0){let r=e.some(i=>i.value.length===0);if(t.length===0&&!r)throw new Error(`${d.select} needs a placeholder when value is empty`);return}if(!e.some(r=>r.value===o))throw new Error(`${d.select} value "${o}" is not an option`)}var ns=["default","error","success"];function _t(o,t){class e extends o{constructor(...n){super(...n);this.validation=t}willUpdate(n){super.willUpdate(n),_(this.localName,"validation",this.validation,ns)}}return s([l({type:String,reflect:!0,useDefault:!0})],e.prototype,"validation",2),e}var ss=_t(k(C(x(h),{value:"neutral",reflect:!0}),"md"),"default"),as=v`
  :host {
    display: block;
    width: 100%;
    --field-border: var(--color-border-dark);
    --field-ring: var(--color-border-dark);
  }

  :host([color="primary"]) {
    --field-border: color-mix(in srgb, var(--color-primary) 50%, transparent);
    --field-ring: var(--color-primary);
  }

  :host([color="success"]) {
    --field-border: color-mix(in srgb, var(--color-success) 50%, transparent);
    --field-ring: var(--color-success);
  }

  :host([color="info"]) {
    --field-border: color-mix(in srgb, var(--color-info) 50%, transparent);
    --field-ring: var(--color-info);
  }

  :host([color="warning"]) {
    --field-border: color-mix(in srgb, var(--color-warning) 50%, transparent);
    --field-ring: var(--color-warning);
  }

  :host([color="error"]) {
    --field-border: color-mix(in srgb, var(--color-danger) 50%, transparent);
    --field-ring: var(--color-danger);
  }

  :host([validation="error"]) {
    --field-border: var(--color-danger);
    --field-ring: var(--color-danger);
  }

  :host([validation="success"]) {
    --field-border: var(--color-success);
    --field-ring: var(--color-success);
  }

  input {
    box-sizing: border-box;
    display: block;
    width: 100%;
    margin: 0;
    padding: calc(0.5rem * var(--otai-density, 1))
      calc(0.75rem * var(--otai-density, 1));
    border: 1px solid var(--field-border);
    border-radius: 0.5rem;
    background: var(--color-surface-dark);
    color: var(--color-text-1);
    font-family: inherit;
    font-size: 1rem;
    transition:
      border-color 200ms,
      box-shadow 200ms,
      opacity 200ms;
  }

  input::placeholder {
    color: var(--color-text-dim);
  }

  input:focus {
    outline: none;
  }

  input:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 0.5rem var(--color-background-dark),
      0 0 0 calc(0.5rem + 2px) var(--field-ring);
  }

  :host([size="sm"]) input {
    padding: calc(0.375rem * var(--otai-density, 1))
      calc(0.625rem * var(--otai-density, 1));
    font-size: 0.875rem;
  }

  :host([size="lg"]) input {
    padding: calc(0.75rem * var(--otai-density, 1))
      calc(1rem * var(--otai-density, 1));
    font-size: 1.125rem;
  }

  :host([disabled]) input {
    cursor: not-allowed;
    opacity: 0.5;
  }
`,V=class extends ss{constructor(){super();this.placeholder="";this.disabled=!1;this.value="";this.type="text";this.name="";this.required=!1;this.autocomplete="";this.onInput=e=>{this.applyField(e,"input")};this.onChange=e=>{this.applyField(e,"change")};this.onKeydown=e=>{if(e.key!=="Enter"||this.disabled)return;let r=this.internals.form;r!==null&&(e.preventDefault(),r.requestSubmit())};this.internals=ae(this)}willUpdate(e){super.willUpdate(e),lo(this.localName,this.type)}updated(e){super.updated(e);let r=this.field();oe(this.internals,this.disabled?null:this.value),Oe(this.internals,r,this.required&&!this.disabled,this.value.length===0)}render(){let e=this.placeholder.length===0?m:this.placeholder,r=this.autocomplete.length===0?m:this.autocomplete;return u`<input
      type=${this.type}
      name=${this.name.length===0?m:this.name}
      .value=${this.value}
      placeholder=${e}
      autocomplete=${r}
      ?required=${this.required}
      ?disabled=${this.disabled}
      @input=${this.onInput}
      @change=${this.onChange}
      @keydown=${this.onKeydown}
    />`}field(){let e=this.shadowRoot?.querySelector("input");if(e instanceof HTMLInputElement)return e;throw new Error(`${d.textInputField} rendered no input`)}applyField(e,r){let i=e.currentTarget;if(i instanceof HTMLInputElement){if(e.stopPropagation(),this.disabled){i.value=this.value;return}this.value=i.value,this.dispatchEvent(new Event(r,{bubbles:!0,composed:!0}))}}};V.styles=[f(y),as],V.formAssociated=!0,V.shadowRootOptions={...h.shadowRootOptions,delegatesFocus:!0},s([l({type:String,reflect:!0,useDefault:!0})],V.prototype,"placeholder",2),s([l({type:Boolean,reflect:!0,useDefault:!0})],V.prototype,"disabled",2),s([l({type:String})],V.prototype,"value",2),s([l({type:String,reflect:!0,useDefault:!0})],V.prototype,"type",2),s([l({type:String,reflect:!0})],V.prototype,"name",2),s([l({type:Boolean,reflect:!0,useDefault:!0})],V.prototype,"required",2),s([l({type:String,reflect:!0})],V.prototype,"autocomplete",2),V=s([g(d.textInputField)],V);var ls=_t(k(C(x(h),{value:"neutral",reflect:!0}),"md"),"default"),ds=v`
  :host {
    display: block;
    width: 100%;
    --field-border: var(--color-border-dark);
    --field-ring: var(--color-border-dark);
  }

  :host([color="primary"]) {
    --field-border: color-mix(in srgb, var(--color-primary) 50%, transparent);
    --field-ring: var(--color-primary);
  }

  :host([color="success"]) {
    --field-border: color-mix(in srgb, var(--color-success) 50%, transparent);
    --field-ring: var(--color-success);
  }

  :host([color="info"]) {
    --field-border: color-mix(in srgb, var(--color-info) 50%, transparent);
    --field-ring: var(--color-info);
  }

  :host([color="warning"]) {
    --field-border: color-mix(in srgb, var(--color-warning) 50%, transparent);
    --field-ring: var(--color-warning);
  }

  :host([color="error"]) {
    --field-border: color-mix(in srgb, var(--color-danger) 50%, transparent);
    --field-ring: var(--color-danger);
  }

  :host([validation="error"]) {
    --field-border: var(--color-danger);
    --field-ring: var(--color-danger);
  }

  :host([validation="success"]) {
    --field-border: var(--color-success);
    --field-ring: var(--color-success);
  }

  textarea {
    box-sizing: border-box;
    display: block;
    width: 100%;
    min-height: 5rem;
    margin: 0;
    padding: calc(0.5rem * var(--otai-density, 1))
      calc(0.75rem * var(--otai-density, 1));
    resize: vertical;
    border: 1px solid var(--field-border);
    border-radius: 0.5rem;
    background: var(--color-surface-dark);
    color: var(--color-text-1);
    font-family: inherit;
    font-size: 1rem;
    transition:
      border-color 200ms,
      box-shadow 200ms,
      opacity 200ms;
  }

  textarea::placeholder {
    color: var(--color-text-dim);
  }

  textarea:focus {
    outline: none;
  }

  textarea:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 0.5rem var(--color-background-dark),
      0 0 0 calc(0.5rem + 2px) var(--field-ring);
  }

  :host([size="sm"]) textarea {
    padding: calc(0.375rem * var(--otai-density, 1))
      calc(0.625rem * var(--otai-density, 1));
    font-size: 0.875rem;
  }

  :host([size="lg"]) textarea {
    padding: calc(0.75rem * var(--otai-density, 1))
      calc(1rem * var(--otai-density, 1));
    font-size: 1.125rem;
  }

  :host([disabled]) textarea {
    cursor: not-allowed;
    opacity: 0.5;
  }
`,W=class extends ls{constructor(){super();this.placeholder="";this.rows=3;this.disabled=!1;this.value="";this.name="";this.required=!1;this.onInput=e=>{let r=this.readField(e);r!==null&&(this.value=r.value,this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})))};this.onChange=e=>{let r=this.readField(e);r!==null&&(this.value=r.value,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))};this.internals=ae(this)}willUpdate(e){if(super.willUpdate(e),!Number.isInteger(this.rows)||this.rows<1)throw new Error(`${this.localName}: rows "${String(this.rows)}" must be an integer of at least 1.`)}updated(e){super.updated(e);let r=this.field();oe(this.internals,this.disabled?null:this.value),Oe(this.internals,r,this.required&&!this.disabled,this.value.length===0)}render(){let e=this.placeholder.length===0?m:this.placeholder;return u`<textarea
      name=${this.name.length===0?m:this.name}
      .value=${this.value}
      .rows=${this.rows}
      placeholder=${e}
      ?required=${this.required}
      ?disabled=${this.disabled}
      @input=${this.onInput}
      @change=${this.onChange}
    ></textarea>`}field(){let e=this.shadowRoot?.querySelector("textarea");if(e instanceof HTMLTextAreaElement)return e;throw new Error(`${d.textarea} rendered no textarea`)}readField(e){let r=e.target;return r instanceof HTMLTextAreaElement?(e.stopPropagation(),this.disabled?(r.value=this.value,null):r):null}};W.styles=[f(y),ds],W.formAssociated=!0,W.shadowRootOptions={...h.shadowRootOptions,delegatesFocus:!0},s([l({type:String,reflect:!0,useDefault:!0})],W.prototype,"placeholder",2),s([l({type:Number,reflect:!0,useDefault:!0})],W.prototype,"rows",2),s([l({type:Boolean,reflect:!0,useDefault:!0})],W.prototype,"disabled",2),s([l({type:String})],W.prototype,"value",2),s([l({type:String,reflect:!0})],W.prototype,"name",2),s([l({type:Boolean,reflect:!0,useDefault:!0})],W.prototype,"required",2),W=s([g(d.textarea)],W);var cs=v`
  :host {
    display: block;
    font-family: inherit;
    font-size: 0.875rem;
    line-height: 1.25;
  }

  ol {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: calc(0.25rem * var(--otai-density, 1));
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: flex;
    align-items: center;
    gap: calc(0.25rem * var(--otai-density, 1));
  }

  a,
  span {
    border-radius: 0.375rem;
    padding: calc(0.125rem * var(--otai-density, 1))
      calc(0.375rem * var(--otai-density, 1));
    color: var(--color-text-dim);
  }

  a {
    text-decoration: none;
  }

  a:hover {
    background: var(--color-surface-lighter);
    color: var(--color-white);
  }

  a:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--color-background-dark),
      0 0 0 4px var(--color-primary);
  }

  span[aria-current="page"] {
    font-weight: 600;
    color: var(--color-white);
  }

  svg {
    width: 1rem;
    height: 1rem;
    flex-shrink: 0;
    fill: currentColor;
    color: var(--color-text-dim);
  }
`,Ce=class extends x(h){constructor(){super(...arguments);this.items=null}willUpdate(e){super.willUpdate(e),_o(this.items)}render(){return u`<nav aria-label="Breadcrumb">
      <ol>
        ${this.crumbs()}
      </ol>
    </nav>`}crumbs(){let e=_o(this.items),r=e.length-1;return e.map((i,n)=>this.crumb(i,n,n===r))}crumb(e,r,i){let n=r>0?us():m;return i?u`<li>${n}<span aria-current="page">${e.label}</span></li>`:e.href!==void 0?u`<li>${n}<a href=${e.href}>${e.label}</a></li>`:u`<li>${n}<span>${e.label}</span></li>`}};Ce.styles=[f(y),cs],Ce.shadowRootOptions={...h.shadowRootOptions,delegatesFocus:!0},s([l({attribute:!1})],Ce.prototype,"items",2),Ce=s([g(d.breadcrumbs)],Ce);function us(){return u`<svg viewBox="0 0 20 20" aria-hidden="true">
    <path
      fill-rule="evenodd"
      d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z"
      clip-rule="evenodd"
    ></path>
  </svg>`}function _o(o){if(!Array.isArray(o))throw new Error(`${d.breadcrumbs} requires items`);return o.map((t,e)=>ps(t,e))}function ps(o,t){if(typeof o!="object"||o===null)throw new Error(`${d.breadcrumbs} items[${String(t)}] is not a crumb`);if(!("label"in o)||typeof o.label!="string"||o.label.length===0)throw new Error(`${d.breadcrumbs} items[${String(t)}] needs a label`);if(!("href"in o)||o.href===void 0)return{label:o.label};if(typeof o.href!="string"||o.href.length===0)throw new Error(`${d.breadcrumbs} items[${String(t)}] href must be a URL`);return{label:o.label,href:o.href}}var hs=v`
  :host {
    display: block;
    position: sticky;
    top: 0;
    z-index: 50;
    font-family: inherit;
    color: var(--color-text-1);
  }

  .bar {
    border-bottom: 1px solid var(--color-border-dark);
    background: color-mix(in srgb, var(--color-background-dark) 80%, transparent);
    backdrop-filter: blur(12px);
  }

  .inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-sizing: border-box;
    height: 4rem;
    max-width: 80rem;
    margin: 0 auto;
    padding: 0 calc(1rem * var(--otai-density, 1));
    gap: calc(1rem * var(--otai-density, 1));
  }

  .brand {
    display: flex;
    align-items: center;
    gap: calc(0.75rem * var(--otai-density, 1));
    min-width: 0;
  }

  img {
    width: 2.5rem;
    height: 2.5rem;
    object-fit: contain;
  }

  .wordmark {
    font-size: 1.125rem;
    font-weight: 700;
    letter-spacing: -0.025em;
    line-height: 1.25;
    background: linear-gradient(to right, var(--color-primary), #22d3ee);
    background-clip: text;
    color: transparent;
  }

  .links {
    display: none;
  }

  .cta {
    display: none;
    flex-shrink: 0;
  }

  .opener,
  .closer,
  .disclosure,
  .mobile-disclosure {
    margin: 0;
    border: 0;
    background: transparent;
    color: var(--color-text-2);
    font: inherit;
    cursor: pointer;
  }

  .opener,
  .closer {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 0.5rem;
    padding: calc(0.5rem * var(--otai-density, 1));
  }

  .opener:hover,
  .closer:hover,
  .disclosure:hover,
  .mobile-disclosure:hover,
  .link:hover,
  .child:hover,
  .mobile-link:hover {
    color: var(--color-text-1);
  }

  .opener:focus-visible,
  .closer:focus-visible,
  .disclosure:focus-visible,
  .mobile-disclosure:focus-visible,
  .link:focus-visible,
  .child:focus-visible,
  .mobile-link:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--color-background-dark),
      0 0 0 4px var(--color-primary);
  }

  .link,
  .disclosure {
    display: inline-flex;
    align-items: center;
    gap: calc(0.25rem * var(--otai-density, 1));
    border-radius: 0.5rem;
    padding: calc(0.25rem * var(--otai-density, 1))
      calc(0.5rem * var(--otai-density, 1));
    color: var(--color-text-2);
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25;
    text-decoration: none;
  }

  .link[aria-current="page"],
  .disclosure[aria-current="true"] {
    color: var(--color-text-1);
  }

  .menu {
    position: relative;
  }

  .panel {
    position: absolute;
    left: 0;
    z-index: 20;
    box-sizing: border-box;
    width: 14rem;
    margin-top: calc(0.5rem * var(--otai-density, 1));
    padding: calc(0.25rem * var(--otai-density, 1));
    border: 1px solid var(--color-border-dark);
    border-radius: 0.5rem;
    background: var(--color-surface-dark);
    box-shadow: 0 10px 15px rgb(0 0 0 / 15%);
  }

  .panel[hidden] {
    display: none;
  }

  .child {
    display: flex;
    border-radius: 0.5rem;
    padding: calc(0.5rem * var(--otai-density, 1))
      calc(0.75rem * var(--otai-density, 1));
    color: var(--color-text-2);
    font-size: 0.875rem;
    font-weight: 500;
    text-decoration: none;
  }

  .child[aria-current="page"],
  .mobile-link[aria-current="page"],
  .mobile-disclosure[aria-current="true"] {
    background: color-mix(in srgb, var(--color-primary) 20%, transparent);
    color: var(--color-text-1);
  }

  .child:hover,
  .mobile-link:hover,
  .mobile-disclosure:hover {
    background: var(--color-surface-lighter);
  }

  svg {
    width: 1.5rem;
    height: 1.5rem;
    flex-shrink: 0;
    fill: none;
    stroke: currentColor;
  }

  .chevron {
    width: 1rem;
    height: 1rem;
    transition: transform 200ms;
  }

  [aria-expanded="true"] .chevron {
    transform: rotate(180deg);
  }

  dialog {
    width: 100%;
    max-width: none;
    height: 100%;
    max-height: none;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
  }

  dialog::backdrop {
    background: color-mix(in srgb, var(--color-background-dark) 95%, transparent);
    backdrop-filter: blur(12px);
  }

  .sheet {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    height: 100%;
    border: 4px solid color-mix(in srgb, var(--color-primary) 30%, transparent);
    background: var(--color-surface-dark);
    box-shadow: 0 0 40px color-mix(in srgb, var(--color-primary) 30%, transparent);
  }

  .sheet-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-sizing: border-box;
    height: 4rem;
    padding: 0 calc(1rem * var(--otai-density, 1));
    border-bottom: 1px solid color-mix(in srgb, var(--color-primary) 20%, transparent);
    background: var(--color-surface-lighter);
  }

  .mobile-nav {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: calc(0.25rem * var(--otai-density, 1));
    overflow-y: auto;
    padding: calc(1rem * var(--otai-density, 1));
  }

  .mobile-link,
  .mobile-disclosure {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-radius: 0.75rem;
    padding: calc(1rem * var(--otai-density, 1))
      calc(1.25rem * var(--otai-density, 1));
    color: var(--color-text-2);
    font-size: 1.125rem;
    font-weight: 500;
    text-decoration: none;
  }

  .mobile-children {
    display: flex;
    flex-direction: column;
    gap: calc(0.25rem * var(--otai-density, 1));
    margin-left: calc(1rem * var(--otai-density, 1));
    padding-left: calc(1rem * var(--otai-density, 1));
    border-left: 2px solid color-mix(in srgb, var(--color-primary) 30%, transparent);
  }

  .mobile-children[hidden] {
    display: none;
  }

  .mobile-cta {
    padding: calc(1rem * var(--otai-density, 1));
    border-top: 1px solid color-mix(in srgb, var(--color-primary) 20%, transparent);
  }

  @media (min-width: 40rem) {
    .inner {
      padding-inline: calc(1.5rem * var(--otai-density, 1));
    }
  }

  @media (min-width: 48rem) {
    .links {
      display: flex;
      flex: 1;
      justify-content: center;
      gap: calc(0.75rem * var(--otai-density, 1));
      min-width: 0;
    }

    .opener {
      display: none;
    }
  }

  @media (min-width: 64rem) {
    .inner {
      padding-inline: calc(2rem * var(--otai-density, 1));
    }

    .links {
      gap: calc(1.25rem * var(--otai-density, 1));
    }

    .cta {
      display: block;
    }
  }

  @media (min-width: 80rem) {
    .links {
      gap: calc(2rem * var(--otai-density, 1));
    }
  }
`,j=class extends x(h){constructor(){super(...arguments);this.ctaLabel=null;this.ctaUrl=null;this.logoUrl=null;this.links=null;this.openId=null;this.mobileOpen=!1;this.mobileSections=new Set;this.onOpenMobile=()=>{this.openId=null,this.mobileOpen=!0};this.onCloseMobile=()=>{this.mobileOpen=!1,this.mobileSections=new Set};this.onDialogClose=()=>{this.mobileOpen&&(this.mobileOpen=!1,this.mobileSections=new Set)};this.onDialogClick=e=>{e.target===e.currentTarget&&this.onCloseMobile()};this.onDesktopToggle=e=>{let r=Mo(e.currentTarget);r!==null&&(this.openId=this.openId===r?null:r)};this.onMobileToggle=e=>{let r=Mo(e.currentTarget);if(r===null)return;let i=new Set(this.mobileSections);i.has(r)?i.delete(r):i.add(r),this.mobileSections=i};this.onPointerDown=e=>{if(this.openId===null)return;let r=this.openId;e.composedPath().some(n=>n instanceof HTMLElement&&n.dataset.navMenu===r)||(this.openId=null)};this.onPopState=()=>{this.requestUpdate()}}connectedCallback(){super.connectedCallback(),document.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("popstate",this.onPopState)}disconnectedCallback(){document.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("popstate",this.onPopState),super.disconnectedCallback()}willUpdate(e){super.willUpdate(e);let r=Do(this.links);Rt(this.ctaLabel,"cta-label"),Rt(this.ctaUrl,"cta-url"),Po(this.logoUrl),this.openId!==null&&!r.some(i=>i.id===this.openId)&&(this.openId=null)}updated(){let e=this.dialogElement();if(e!==null){if(this.mobileOpen&&!e.open){e.showModal();return}!this.mobileOpen&&e.open&&e.close()}}render(){let e=Do(this.links),r=Rt(this.ctaLabel,"cta-label"),i=Rt(this.ctaUrl,"cta-url"),n=window.location.pathname;return u`<header class="bar">
        <div class="inner">
          ${this.brand(!0)}
          <nav class="links" aria-label="Primary">${this.desktopItems(e,n)}</nav>
          <div class="cta">${To(r,i,!1)}</div>
          <button class="opener" type="button" aria-label="Open menu" @click=${this.onOpenMobile}>
            ${ms()}
          </button>
        </div>
      </header>
      <dialog aria-label="Menu" @click=${this.onDialogClick} @close=${this.onDialogClose}>
        <div class="sheet">
          <div class="sheet-bar">
            ${this.brand(!1)}
            <button class="closer" type="button" aria-label="Close menu" @click=${this.onCloseMobile}>
              ${fs()}
            </button>
          </div>
          <nav class="mobile-nav" aria-label="Primary">
            ${this.mobileItems(e,n)}
          </nav>
          <div class="mobile-cta">${To(r,i,!0)}</div>
        </div>
      </dialog>`}brand(e){let r=Po(this.logoUrl),i=r.length===0?m:u`<img src=${r} alt="Company logo" />`;return e?u`<div class="brand">${i}<span class="wordmark"><slot name="brand"></slot></span></div>`:u`<div class="brand">${i}</div>`}desktopItems(e,r){return e.map(i=>this.desktopItem(i,r))}desktopItem(e,r){return Ro(e)?this.desktopMenu(e,r):u`<a class="link" href=${e.url} aria-current=${Tt(r,e.url)}
      >${e.label}</a
    >`}desktopMenu(e,r){let i=this.openId===e.id,n=e.children.some(a=>gr(r,a.url));return u`<div class="menu" data-nav-menu=${e.id}>
      <button
        class="disclosure"
        type="button"
        aria-expanded=${i?"true":"false"}
        aria-controls=${Lo(e.id)}
        aria-current=${n?"true":m}
        @click=${this.onDesktopToggle}
        data-id=${e.id}
      >
        ${e.label} ${Io()}
      </button>
      <div class="panel" id=${Lo(e.id)} ?hidden=${!i}>
        ${this.childLinks(e.children,r)}
      </div>
    </div>`}childLinks(e,r){return e.map(i=>u`<a class="child" href=${i.url} aria-current=${Tt(r,i.url)}
          >${i.label}</a
        >`)}mobileItems(e,r){return e.map(i=>this.mobileItem(i,r))}mobileItem(e,r){return Ro(e)?this.mobileMenu(e,r):u`<a
      class="mobile-link"
      href=${e.url}
      aria-current=${Tt(r,e.url)}
      @click=${this.onCloseMobile}
      >${e.label}</a
    >`}mobileMenu(e,r){let i=this.mobileSections.has(e.id),n=e.children.some(a=>gr(r,a.url));return u`<div>
      <button
        class="mobile-disclosure"
        type="button"
        aria-expanded=${i?"true":"false"}
        aria-current=${n?"true":m}
        data-id=${e.id}
        @click=${this.onMobileToggle}
      >
        <span>${e.label}</span>
        ${Io()}
      </button>
      <div class="mobile-children" ?hidden=${!i}>${this.mobileChildren(e.children,r)}</div>
    </div>`}mobileChildren(e,r){return e.map(i=>u`<a
          class="mobile-link"
          href=${i.url}
          aria-current=${Tt(r,i.url)}
          @click=${this.onCloseMobile}
          >${i.label}</a
        >`)}dialogElement(){let e=this.shadowRoot?.querySelector("dialog");return e instanceof HTMLDialogElement?e:null}};j.styles=[f(y),hs],j.shadowRootOptions={...h.shadowRootOptions,delegatesFocus:!0},s([l({type:String,attribute:"cta-label"})],j.prototype,"ctaLabel",2),s([l({type:String,attribute:"cta-url"})],j.prototype,"ctaUrl",2),s([l({type:String,attribute:"logo-url"})],j.prototype,"logoUrl",2),s([l({attribute:!1})],j.prototype,"links",2),s([M()],j.prototype,"openId",2),s([M()],j.prototype,"mobileOpen",2),s([M()],j.prototype,"mobileSections",2),j=s([g(d.navBar)],j);function To(o,t,e){let r=document.createElement(d.button);return r.setAttribute("href",t),r.setAttribute("variant","soft"),r.setAttribute("color","primary"),r.setAttribute("size",e?"lg":"md"),e&&r.setAttribute("block",""),r.textContent=o,u`${r}`}function Tt(o,t){return gr(o,t)?"page":m}function gr(o,t){if(o===t)return!0;let e=t.endsWith("/")?t:`${t}/`;return o.startsWith(e)}function Ro(o){return o.children!==void 0}function Lo(o){return`nav-menu-${o}`}function Mo(o){if(!(o instanceof HTMLElement))return null;let t=o.dataset.id;return t===void 0||t.length===0?null:t}function Io(){return u`<svg class="chevron" viewBox="0 0 24 24" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m6 9 6 6 6-6"></path>
  </svg>`}function ms(){return u`<svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="1.5"
      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
    ></path>
  </svg>`}function fs(){return u`<svg viewBox="0 0 24 24" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18 18 6M6 6l12 12"></path>
  </svg>`}function Po(o){if(o===null)throw new Error(`${d.navBar} requires logo-url`);return o}function Rt(o,t){if(o===null||o.length===0)throw new Error(`${d.navBar} requires ${t}`);return o}function Do(o){if(!Array.isArray(o))throw new Error(`${d.navBar} requires links`);let t=o.map((r,i)=>vs(r,i)),e=new Set;for(let r of t){if(e.has(r.id))throw new Error(`${d.navBar} duplicate link id "${r.id}"`);e.add(r.id)}return t}function vs(o,t){let e=ys(o,t),r=No(e,"id",t),i=No(e,"label",t),n=dt(e,"url"),a=dt(e,"children"),p=n!==void 0;if(p===(a!==void 0))throw new Error(`${d.navBar} links[${String(t)}] needs a url or children`);if(p){if(typeof n!="string"||n.length===0)throw new Error(`${d.navBar} links[${String(t)}] url must be a URL`);return{id:r,label:i,url:n}}return{id:r,label:i,children:gs(a,t)}}function gs(o,t){if(!Array.isArray(o)||o.length===0)throw new Error(`${d.navBar} links[${String(t)}] needs children`);return o.map((e,r)=>bs(e,t,r))}function bs(o,t,e){if(typeof o!="object"||o===null)throw new Error(`${d.navBar} links[${String(t)}].children[${String(e)}] is not a link`);let r=dt(o,"label"),i=dt(o,"url");if(typeof r!="string"||r.length===0)throw new Error(`${d.navBar} links[${String(t)}].children[${String(e)}] needs a label`);if(typeof i!="string"||i.length===0)throw new Error(`${d.navBar} links[${String(t)}].children[${String(e)}] url must be a URL`);return{label:r,url:i}}function ys(o,t){if(typeof o!="object"||o===null)throw new Error(`${d.navBar} links[${String(t)}] is not a link`);return o}function No(o,t,e){let r=dt(o,t);if(typeof r!="string"||r.length===0)throw new Error(`${d.navBar} links[${String(e)}] needs ${t}`);return r}function dt(o,t){return Object.hasOwn(o,t)?Reflect.get(o,t):void 0}var Ho=["underline","pill"];var xs=k(C(x(h),{value:"primary",reflect:!1}),"md"),$s=v`
  :host {
    display: block;
    font-family: inherit;
    color: var(--color-text-1);
  }

  .shell {
    display: block;
  }

  :host([vertical]) .shell {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
  }

  .list {
    display: flex;
    gap: calc(0.25rem * var(--otai-density, 1));
    border-bottom: 1px solid var(--color-border-dark);
  }

  :host([vertical]) .list {
    flex-direction: column;
    border-bottom: 0;
    border-right: 1px solid var(--color-border-dark);
  }

  :host([tab-style="pill"]) .list {
    border: 0;
    padding: calc(0.25rem * var(--otai-density, 1));
    border-radius: var(--radius-xl, 1rem);
    background: var(--color-surface-dark);
  }

  button {
    margin: 0;
    padding: calc(0.5rem * var(--otai-density, 1))
      calc(1rem * var(--otai-density, 1));
    border: 0;
    border-bottom: 2px solid transparent;
    background: transparent;
    color: var(--color-text-dim);
    font: inherit;
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.25;
    cursor: pointer;
    transition:
      background-color 200ms,
      border-color 200ms,
      color 200ms;
  }

  :host([vertical]) button {
    border-bottom: 0;
    border-right: 2px solid transparent;
  }

  button:hover {
    color: var(--color-text-1);
  }

  button[aria-selected="true"] {
    color: var(--ui-ink);
    border-bottom-color: currentColor;
  }

  :host([vertical]) button[aria-selected="true"] {
    border-bottom-color: transparent;
    border-right-color: currentColor;
  }

  :host([tab-style="pill"]) button {
    border: 0;
    border-radius: 0.5rem;
  }

  :host([tab-style="pill"]) button:hover,
  :host([tab-style="pill"]) button[aria-selected="true"] {
    background: var(--color-surface-lighter);
  }

  button:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--color-background-dark),
      0 0 0 4px var(--ui-ring);
  }

  :host([size="sm"]) button {
    padding: calc(0.375rem * var(--otai-density, 1))
      calc(0.75rem * var(--otai-density, 1));
    font-size: 0.875rem;
  }

  :host([size="lg"]) button {
    padding: calc(0.625rem * var(--otai-density, 1))
      calc(1.25rem * var(--otai-density, 1));
    font-size: 1.125rem;
  }

  :host([vertical]) .panels {
    flex: 1;
    min-width: 0;
  }

  .panel {
    margin-top: calc(1rem * var(--otai-density, 1));
  }

  :host([vertical]) .panel {
    margin-top: 0;
  }

  .panel[hidden] {
    display: none;
  }
`,ne=class extends xs{constructor(){super(...arguments);this.tabStyle="underline";this.vertical=!1;this.value=0;this.tabs=null;this.focusIndex=null;this.onClick=e=>{let r=Vo(e.currentTarget);r!==null&&this.select(r,!1)};this.onKeydown=e=>{let r=Vo(e.currentTarget),i=this.tabs;if(r===null||i===null)return;let n=ws(r,i.length,e.key,this.vertical);n!==null&&(e.preventDefault(),this.select(n,!0))}}willUpdate(e){super.willUpdate(e),_(this.localName,"tab-style",this.tabStyle,Ho);let r=Bo(this.tabs);Es(this.value,r.length)}updated(){let e=this.focusIndex;if(e===null)return;this.focusIndex=null;let r=this.shadowRoot?.querySelector(`button[data-index="${String(e)}"]`);r instanceof HTMLButtonElement&&r.focus()}render(){let e=Bo(this.tabs);return u`<div class="shell">
      <div
        class="list"
        role="tablist"
        aria-label="Tabs"
        aria-orientation=${this.orientation()}
      >
        ${this.triggers(e)}
      </div>
      <div class="panels">${this.panels(e)}</div>
    </div>`}orientation(){return this.vertical?"vertical":"horizontal"}triggers(e){return e.map((r,i)=>this.trigger(r,i))}panels(e){return e.map((r,i)=>this.panel(i))}trigger(e,r){let i=r===this.value;return u`<button
      type="button"
      role="tab"
      id=${zo(r)}
      data-index=${r}
      aria-selected=${i?"true":"false"}
      aria-controls=${Uo(r)}
      tabindex=${i?"0":"-1"}
      @click=${this.onClick}
      @keydown=${this.onKeydown}
    >
      ${e}
    </button>`}panel(e){let r=e===this.value;return u`<div
      class="panel"
      role="tabpanel"
      id=${Uo(e)}
      aria-labelledby=${zo(e)}
      ?hidden=${!r}
      tabindex=${r?"0":m}
    >
      <slot name=${`tab-${String(e)}`}></slot>
    </div>`}select(e,r){if(e===this.value)return;this.value=e,r&&(this.focusIndex=e);let i={value:e};this.dispatchEvent(new CustomEvent(d.tabs,{detail:i,bubbles:!0,composed:!0}))}};ne.styles=[f(I),f(y),$s],ne.shadowRootOptions={...h.shadowRootOptions,delegatesFocus:!0},s([l({type:String,reflect:!0,attribute:"tab-style",useDefault:!0})],ne.prototype,"tabStyle",2),s([l({type:Boolean,reflect:!0,useDefault:!0})],ne.prototype,"vertical",2),s([l({type:Number,reflect:!0,useDefault:!0})],ne.prototype,"value",2),s([l({attribute:!1})],ne.prototype,"tabs",2),ne=s([g(d.tabs)],ne);function zo(o){return`tab-${String(o)}`}function Uo(o){return`panel-${String(o)}`}function Vo(o){if(!(o instanceof HTMLButtonElement))return null;let t=o.dataset.index;if(t===void 0)return null;let e=Number(t);return Number.isInteger(e)?e:null}function ws(o,t,e,r){let i=r?"ArrowDown":"ArrowRight",n=r?"ArrowUp":"ArrowLeft";return e===i?(o+1)%t:e===n?(o-1+t)%t:e==="Home"?0:e==="End"?t-1:null}function Bo(o){if(!Array.isArray(o)||o.length===0)throw new Error(`${d.tabs} requires tabs`);return o.map((t,e)=>Ss(t,e))}function Ss(o,t){if(typeof o!="string"||o.length===0)throw new Error(`${d.tabs} tabs[${String(t)}] needs a label`);return o}function Es(o,t){if(!(Number.isInteger(o)&&o>=0&&o<t))throw new Error(`${d.tabs} value "${String(o)}" is not a tab index.`)}var qo=["left","center","right"];var ks=v`
  :host {
    box-sizing: border-box;
    display: block;
    min-width: 0;
    padding: calc(0.875rem * var(--otai-density, 1))
      calc(1.5rem * var(--otai-density, 1));
    color: var(--color-text-dim);
    font-weight: 400;
    text-align: left;
  }

  :host([align="center"]) {
    text-align: center;
  }

  :host([align="right"]) {
    text-align: right;
  }

  :host([header]) {
    color: var(--color-text-1);
    font-weight: 600;
  }
`,ue=class extends x(h){constructor(){super(...arguments);this.header=!1;this.align="left"}willUpdate(e){super.willUpdate(e),_(this.localName,"align",this.align,qo),this.role=this.header?"columnheader":"cell"}render(){return u`<slot></slot>`}};ue.styles=[f(y),ks],s([l({type:Boolean,reflect:!0,useDefault:!0})],ue.prototype,"header",2),s([l({type:String,reflect:!0,useDefault:!0})],ue.prototype,"align",2),ue=s([g(d.cell)],ue);var As=v`
  :host {
    box-sizing: border-box;
    display: grid;
    grid-column: 1 / -1;
    grid-template-columns: subgrid;
    transition:
      background-color 200ms ease,
      box-shadow 200ms ease;
  }

  :host([bordered]:not(:last-child)) {
    border-bottom: 1px solid var(--color-border-dark);
  }

  :host([striped]:not([bordered]):nth-child(even)) {
    background: color-mix(
      in srgb,
      var(--color-surface-lighter) 20%,
      transparent
    );
  }

  :host([striped][bordered]:nth-child(odd)) {
    background: var(--color-surface-dark);
  }

  :host([striped][bordered]:nth-child(even)) {
    background: color-mix(
      in srgb,
      var(--color-surface-lighter) 35%,
      transparent
    );
  }

  :host([hover-effect]:hover) {
    background: color-mix(in srgb, var(--color-primary) 15%, transparent);
    box-shadow: var(--shadow-sm);
  }

  slot {
    display: contents;
  }
`,X=class extends x(h){constructor(){super(...arguments);this.striped=!1;this.bordered=!1;this.hoverEffect=!1}willUpdate(e){super.willUpdate(e),this.role="row"}render(){return u`<slot></slot>`}};X.styles=[f(y),As],s([l({type:Boolean,reflect:!0,useDefault:!0})],X.prototype,"striped",2),s([l({type:Boolean,reflect:!0,useDefault:!0})],X.prototype,"bordered",2),s([l({type:Boolean,reflect:!0,useDefault:!0,attribute:"hover-effect"})],X.prototype,"hoverEffect",2),X=s([g(d.row)],X);var Oo=["full","stretch","auto"];var Cs=kt(x(h),"sm"),_s=v`
  :host {
    box-sizing: border-box;
    display: block;
    width: 100%;
    overflow-x: auto;
    color: var(--color-text-dim);
    font-family: inherit;
    font-size: 0.875rem;
    line-height: 1.25;
  }

  :host([width="auto"]) {
    display: inline-block;
    width: auto;
  }

  :host([bordered]) {
    border-style: solid;
    border-width: 1px;
    border-color: var(--color-border-dark);
    border-radius: var(--radius-xl, 1rem);
    background: var(--color-surface-dark);
    box-shadow: var(--shadow-sm);
  }

  :host([bordered][elevation="none"]) {
    box-shadow: none;
  }

  :host([bordered][elevation="md"]) {
    box-shadow: var(--shadow-md);
  }

  :host([bordered][elevation="lg"]) {
    box-shadow: var(--shadow-lg);
  }

  .frame {
    display: grid;
    grid-template-columns: repeat(var(--otai-cols, 1), minmax(0, 1fr));
    min-width: 100%;
  }

  :host([width="auto"]) .frame {
    width: max-content;
    min-width: max-content;
    grid-template-columns: repeat(var(--otai-cols, 1), max-content);
  }

  slot {
    display: contents;
  }
`,pe=class extends Cs{constructor(){super(...arguments);this.bordered=!1;this.striped=!1;this.hoverEffect=!1;this.width="full";this.onSlotChange=()=>{this.paintRows()}}willUpdate(e){super.willUpdate(e),_(this.localName,"width",this.width,Oo),this.paintRows()}render(){return u`<div class="frame" role="table">
      <slot @slotchange=${this.onSlotChange}></slot>
    </div>`}paintRows(){this.style.setProperty("--otai-cols",String(this.columnCount()));for(let e of this.children)e instanceof X&&(e.striped=this.striped,e.bordered=this.bordered,e.hoverEffect=this.hoverEffect)}columnCount(){let e=0;for(let r of this.children){if(!(r instanceof X))continue;let i=0;for(let n of r.children)n instanceof ue&&(i+=1);i>e&&(e=i)}return e===0?1:e}};pe.styles=[f(y),_s],s([l({type:Boolean,reflect:!0,useDefault:!0})],pe.prototype,"bordered",2),s([l({type:Boolean,reflect:!0,useDefault:!0})],pe.prototype,"striped",2),s([l({type:Boolean,reflect:!0,useDefault:!0,attribute:"hover-effect"})],pe.prototype,"hoverEffect",2),s([l({type:String,reflect:!0,useDefault:!0})],pe.prototype,"width",2),pe=s([g(d.table)],pe);var Ts="otai-ts";function ct(o){return`${Ts}-${o}`}var ee={classificationCard:ct("classification-card"),reviewCard:ct("review-card"),adminTile:ct("admin-tile"),agentEditor:ct("agent-editor"),descriptionField:ct("description-field")};var $e=class extends H{constructor(){super(...arguments);this.label="";this.status="";this.href=""}render(){return T`
      <otai-section-card title=${this.label} subtitle=${this.status}>
        <otai-link to=${this.href}>Open</otai-link>
      </otai-section-card>
    `}};$e.styles=te`
    :host {
      display: block;
    }
  `,s([A()],$e.prototype,"label",2),s([A()],$e.prototype,"status",2),s([A()],$e.prototype,"href",2),$e=s([se(ee.adminTile)],$e);var Wo=["ticket_created","notes","subject","queue","priority"],Rs={active:!1,floor:.75,triggers:[],extra_information:"",provider:"",model_id:"",options:[]},Mt,It,Pt,z,Lt,We,jo,Fo,he=class extends H{constructor(){super(...arguments);N(this,z);this.target="";this.error="";this.preview="";this.draft=Rs;N(this,Mt,()=>{R(this,z,Lt).call(this,"save")});N(this,It,()=>{R(this,z,Lt).call(this,"sync")});N(this,Pt,()=>{R(this,z,Lt).call(this,"publish")})}render(){return this.error!==""?T`<otai-alert color="error" title="Studio is not configured">${this.error}</otai-alert>`:T`
      <otai-section-card title=${this.target}>
        <otai-checkbox-field data-field="active" ?checked=${this.draft.active}
          >Active</otai-checkbox-field
        >
        <otai-text-input-field
          data-field="floor"
          .value=${String(this.draft.floor)}
        ></otai-text-input-field>
        ${Wo.map(e=>T`
            <otai-checkbox-field
              data-trigger=${e}
              ?checked=${this.draft.triggers.includes(e)}
              >${e}</otai-checkbox-field
            >
          `)}
        <otai-textarea data-field="extra" .value=${this.draft.extra_information}></otai-textarea>
        <otai-text-input-field
          data-field="provider"
          .value=${this.draft.provider}
        ></otai-text-input-field>
        <otai-text-input-field
          data-field="model"
          .value=${this.draft.model_id}
        ></otai-text-input-field>
        ${this.draft.options.map(e=>R(this,z,Fo).call(this,e))}
        ${this.preview===""?E:T`<otai-alert title="Prompt preview">${this.preview}</otai-alert>`}
        <div class="actions">
          <otai-button variant="outline" @click=${B(this,It)}>Sync</otai-button>
          <otai-button variant="outline" @click=${B(this,Mt)}>Save</otai-button>
          <otai-button @click=${B(this,Pt)}>Publish</otai-button>
        </div>
      </otai-section-card>
    `}};Mt=new WeakMap,It=new WeakMap,Pt=new WeakMap,z=new WeakSet,Lt=function(e){this.dispatchEvent(new CustomEvent("otai-ts-agent",{bubbles:!0,composed:!0,detail:{action:e,draft:R(this,z,jo).call(this)}}))},We=function(e,r){let i=this.shadowRoot?.querySelector(e);return i!=null&&"value"in i&&typeof i.value=="string"?i.value:r},jo=function(){let e=this.shadowRoot?.querySelector("otai-checkbox-field[data-field='active']"),r=R(this,z,We).call(this,"otai-text-input-field[data-field='floor']",String(this.draft.floor)),i=Number(r);if(!Number.isFinite(i))throw new Error(`${ee.agentEditor} floor must be a number`);let n=Wo.filter(p=>{let c=this.shadowRoot?.querySelector(`otai-checkbox-field[data-trigger='${p}']`);return c!=null&&"checked"in c?!!c.checked:this.draft.triggers.includes(p)}),a=this.draft.options.map(p=>{let c=this.shadowRoot?.querySelector(`otai-checkbox-field[data-id='${p.external_id}']`),$=R(this,z,We).call(this,`otai-textarea[data-id='${p.external_id}']`,p.description);return{external_id:p.external_id,name:p.name,description:$,enabled:c!=null&&"checked"in c?!!c.checked:p.enabled}});return{active:e!=null&&"checked"in e?!!e.checked:this.draft.active,floor:i,triggers:n,extra_information:R(this,z,We).call(this,"otai-textarea[data-field='extra']",this.draft.extra_information),provider:R(this,z,We).call(this,"otai-text-input-field[data-field='provider']",this.draft.provider),model_id:R(this,z,We).call(this,"otai-text-input-field[data-field='model']",this.draft.model_id),options:a}},Fo=function(e){return T`
      <div class="option" data-id=${e.external_id}>
        <otai-checkbox-field data-id=${e.external_id} ?checked=${e.enabled}
          >${e.name}</otai-checkbox-field
        >
        <otai-textarea data-id=${e.external_id} .value=${e.description}></otai-textarea>
      </div>
    `},he.styles=te`
    :host {
      display: block;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 1rem;
    }

    .option {
      display: grid;
      gap: 0.5rem;
      margin: 0.75rem 0;
    }
  `,s([A()],he.prototype,"target",2),s([A()],he.prototype,"error",2),s([A()],he.prototype,"preview",2),s([A({attribute:!1})],he.prototype,"draft",2),he=s([se(ee.agentEditor)],he);var Dt,je,Go,Ko,_e=class extends H{constructor(){super(...arguments);N(this,je);this.heading="Ticket Information";this.rows=[];N(this,Dt,e=>{let r=e.currentTarget;if(!(r instanceof HTMLElement))return;let i=r.dataset.key;i===void 0||i===""||this.dispatchEvent(new CustomEvent("otai-ts-accept",{bubbles:!0,composed:!0,detail:{key:i}}))})}render(){return T`
      <otai-card>
        <span slot="title">${this.heading}</span>
        ${this.rows.map(e=>R(this,je,Go).call(this,e))}
      </otai-card>
    `}};Dt=new WeakMap,je=new WeakSet,Go=function(e){return T`
      <div class="row" data-label=${e.label}>
        <div class="label">${e.label}</div>
        <div class="value">
          <span>${e.text}</span>
          ${e.badge===void 0?E:T`<otai-badge color="success" variant="soft">${e.badge}</otai-badge>`}
        </div>
        ${e.suggestion===void 0?E:R(this,je,Ko).call(this,e)}
      </div>
    `},Ko=function(e){let r=e.suggestion;return r===void 0?T`${E}`:T`
      <div class="value">
        <otai-badge color="warning" variant="soft"
          >${r.value} ${r.percent}</otai-badge
        >
        ${r.canReview?T`<otai-link to=${r.href}>Review</otai-link>`:E}
        ${r.canAccept?T`<otai-button size="sm" data-key=${e.label} @click=${B(this,Dt)}
              >Accept</otai-button
            >`:E}
      </div>
    `},_e.styles=te`
    :host {
      display: block;
    }

    .row {
      display: grid;
      gap: 0.25rem;
      padding: 0.75rem 0;
      border-bottom: 1px solid var(--color-border-dark, #e2e8f0);
    }

    .row:last-child {
      border-bottom: 0;
    }

    .label {
      color: var(--color-text-2, #64748b);
      font-size: 0.75rem;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    .value {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
      font-weight: 600;
    }
  `,s([A()],_e.prototype,"heading",2),s([A({attribute:!1})],_e.prototype,"rows",2),_e=s([se(ee.classificationCard)],_e);var ut,we=class extends H{constructor(){super(...arguments);this.label="AI classification description";this.value="";this.name="OTAIDescription";N(this,ut,e=>{let r=e.currentTarget;if(!(r instanceof HTMLElement)||!("value"in r))return;let i=typeof r.value=="string"?r.value:"";this.value=i,this.dispatchEvent(new CustomEvent("otai-ts-description",{bubbles:!0,composed:!0,detail:{value:i}}))})}render(){return T`
      <label>
        ${this.label}
        <otai-textarea
          rows="4"
          .value=${this.value}
          @input=${B(this,ut)}
          @change=${B(this,ut)}
        ></otai-textarea>
      </label>
      <input type="hidden" name=${this.name} .value=${this.value} />
    `}};ut=new WeakMap,we.styles=te`
    :host {
      display: block;
    }
  `,s([A()],we.prototype,"label",2),s([A()],we.prototype,"value",2),s([A()],we.prototype,"name",2),we=s([se(ee.descriptionField)],we);var Ht,zt,Ut,Vt,me,Zo,Nt,Yo,F=class extends H{constructor(){super(...arguments);N(this,me);this.attribute="";this.label="";this.current="";this.predicted="";this.percent="";this.canAccept=!1;this.options=[];this.selectedId="";N(this,Ht,()=>{R(this,me,Nt).call(this,"accept",this.selectedId)});N(this,zt,()=>{R(this,me,Nt).call(this,"choose",R(this,me,Zo).call(this))});N(this,Ut,()=>{R(this,me,Nt).call(this,"keep",this.selectedId)});N(this,Vt,e=>{let r=e.currentTarget;!(r instanceof HTMLElement)||!("value"in r)||typeof r.value=="string"&&(this.selectedId=r.value)})}render(){return T`
      <otai-section-card title=${this.label}>
        <p>Current value: ${this.current}</p>
        ${this.predicted===""?E:T`<p>
              AI predicted
              <otai-badge color="warning" variant="soft"
                >${this.predicted} ${this.percent}</otai-badge
              >
            </p>`}
        <otai-select-field
          .options=${R(this,me,Yo).call(this)}
          .value=${this.selectedId}
          @change=${B(this,Vt)}
        ></otai-select-field>
        <div class="actions">
          ${this.predicted!==""&&this.canAccept?T`<otai-button @click=${B(this,Ht)}>Accept prediction</otai-button>`:E}
          <otai-button variant="outline" @click=${B(this,zt)}>Set value</otai-button>
          <otai-button variant="ghost" @click=${B(this,Ut)}>Keep</otai-button>
        </div>
      </otai-section-card>
    `}};Ht=new WeakMap,zt=new WeakMap,Ut=new WeakMap,Vt=new WeakMap,me=new WeakSet,Zo=function(){let e=this.shadowRoot?.querySelector("otai-select-field");return e!=null&&"value"in e&&typeof e.value=="string"?e.value:this.selectedId},Nt=function(e,r){this.dispatchEvent(new CustomEvent("otai-ts-review",{bubbles:!0,composed:!0,detail:{attribute:this.attribute,decision:e,valueId:r}}))},Yo=function(){return this.options.map(e=>({value:e.id,label:e.label}))},F.styles=te`
    :host {
      display: block;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 1rem;
    }
  `,s([A()],F.prototype,"attribute",2),s([A()],F.prototype,"label",2),s([A()],F.prototype,"current",2),s([A()],F.prototype,"predicted",2),s([A()],F.prototype,"percent",2),s([A({type:Boolean})],F.prototype,"canAccept",2),s([A({attribute:!1})],F.prototype,"options",2),s([A()],F.prototype,"selectedId",2),F=s([se(ee.reviewCard)],F);export{$e as OtaiTsAdminTile,he as OtaiTsAgentEditor,_e as OtaiTsClassificationCard,we as OtaiTsDescriptionField,F as OtaiTsReviewCard,ee as tags};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
