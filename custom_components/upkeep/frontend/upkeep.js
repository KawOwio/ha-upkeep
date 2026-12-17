var Q=globalThis,X=Q.ShadowRoot&&(Q.ShadyCSS===void 0||Q.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,me=Symbol(),Ae=new WeakMap,B=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==me)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(X&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=Ae.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&Ae.set(e,t))}return t}toString(){return this.cssText}},De=i=>new B(typeof i=="string"?i:i+"",void 0,me),_=(i,...t)=>{let e=i.length===1?i[0]:t.reduce((s,a,n)=>s+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+i[n+1],i[0]);return new B(e,i,me)},Ce=(i,t)=>{if(X)i.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),a=Q.litNonce;a!==void 0&&s.setAttribute("nonce",a),s.textContent=e.cssText,i.appendChild(s)}},ge=X?i=>i:i=>i instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return De(e)})(i):i;var{is:bt,defineProperty:xt,getOwnPropertyDescriptor:yt,getOwnPropertyNames:$t,getOwnPropertySymbols:kt,getPrototypeOf:wt}=Object,ee=globalThis,Me=ee.trustedTypes,St=Me?Me.emptyScript:"",Et=ee.reactiveElementPolyfillSupport,j=(i,t)=>i,fe={toAttribute(i,t){switch(t){case Boolean:i=i?St:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,t){let e=i;switch(t){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},ze=(i,t)=>!bt(i,t),Oe={attribute:!0,type:String,converter:fe,reflect:!1,useDefault:!1,hasChanged:ze};Symbol.metadata??=Symbol("metadata"),ee.litPropertyMetadata??=new WeakMap;var w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Oe){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),a=this.getPropertyDescriptor(t,s,e);a!==void 0&&xt(this.prototype,t,a)}}static getPropertyDescriptor(t,e,s){let{get:a,set:n}=yt(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:a,set(r){let l=a?.call(this);n?.call(this,r),this.requestUpdate(t,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Oe}static _$Ei(){if(this.hasOwnProperty(j("elementProperties")))return;let t=wt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(j("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(j("properties"))){let e=this.properties,s=[...$t(e),...kt(e)];for(let a of s)this.createProperty(a,e[a])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,a]of e)this.elementProperties.set(s,a)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let a=this._$Eu(e,s);a!==void 0&&this._$Eh.set(a,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let a of s)e.unshift(ge(a))}else t!==void 0&&e.push(ge(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ce(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),a=this.constructor._$Eu(t,s);if(a!==void 0&&s.reflect===!0){let n=(s.converter?.toAttribute!==void 0?s.converter:fe).toAttribute(e,s.type);this._$Em=t,n==null?this.removeAttribute(a):this.setAttribute(a,n),this._$Em=null}}_$AK(t,e){let s=this.constructor,a=s._$Eh.get(t);if(a!==void 0&&this._$Em!==a){let n=s.getPropertyOptions(a),r=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:fe;this._$Em=a;let l=r.fromAttribute(e,n.type);this[a]=l??this._$Ej?.get(a)??l,this._$Em=null}}requestUpdate(t,e,s,a=!1,n){if(t!==void 0){let r=this.constructor;if(a===!1&&(n=this[t]),s??=r.getPropertyOptions(t),!((s.hasChanged??ze)(n,e)||s.useDefault&&s.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:a,wrapped:n},r){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),n!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),a===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[a,n]of this._$Ep)this[a]=n;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[a,n]of s){let{wrapped:r}=n,l=this[a];r!==!0||this._$AL.has(a)||l===void 0||this.C(a,void 0,n,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[j("elementProperties")]=new Map,w[j("finalized")]=new Map,Et?.({ReactiveElement:w}),(ee.reactiveElementVersions??=[]).push("2.1.2");var ke=globalThis,Le=i=>i,te=ke.trustedTypes,Ne=te?te.createPolicy("lit-html",{createHTML:i=>i}):void 0,Fe="$lit$",T=`lit$${Math.random().toFixed(9).slice(2)}$`,Ye="?"+T,Tt=`<${Ye}>`,M=document,G=()=>M.createComment(""),K=i=>i===null||typeof i!="object"&&typeof i!="function",we=Array.isArray,At=i=>we(i)||typeof i?.[Symbol.iterator]=="function",ve=`[ 	
\f\r]`,W=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ie=/-->/g,He=/>/g,D=RegExp(`>|${ve}(?:([^\\s"'>=/]+)(${ve}*=${ve}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ue=/'/g,Pe=/"/g,Be=/^(?:script|style|textarea|title)$/i,Se=i=>(t,...e)=>({_$litType$:i,strings:t,values:e}),o=Se(1),jt=Se(2),Wt=Se(3),O=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Re=new WeakMap,C=M.createTreeWalker(M,129);function je(i,t){if(!we(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ne!==void 0?Ne.createHTML(t):t}var Dt=(i,t)=>{let e=i.length-1,s=[],a,n=t===2?"<svg>":t===3?"<math>":"",r=W;for(let l=0;l<e;l++){let c=i[l],p,h,u=-1,m=0;for(;m<c.length&&(r.lastIndex=m,h=r.exec(c),h!==null);)m=r.lastIndex,r===W?h[1]==="!--"?r=Ie:h[1]!==void 0?r=He:h[2]!==void 0?(Be.test(h[2])&&(a=RegExp("</"+h[2],"g")),r=D):h[3]!==void 0&&(r=D):r===D?h[0]===">"?(r=a??W,u=-1):h[1]===void 0?u=-2:(u=r.lastIndex-h[2].length,p=h[1],r=h[3]===void 0?D:h[3]==='"'?Pe:Ue):r===Pe||r===Ue?r=D:r===Ie||r===He?r=W:(r=D,a=void 0);let g=r===D&&i[l+1].startsWith("/>")?" ":"";n+=r===W?c+Tt:u>=0?(s.push(p),c.slice(0,u)+Fe+c.slice(u)+T+g):c+T+(u===-2?l:g)}return[je(i,n+(i[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},q=class i{constructor({strings:t,_$litType$:e},s){let a;this.parts=[];let n=0,r=0,l=t.length-1,c=this.parts,[p,h]=Dt(t,e);if(this.el=i.createElement(p,s),C.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(a=C.nextNode())!==null&&c.length<l;){if(a.nodeType===1){if(a.hasAttributes())for(let u of a.getAttributeNames())if(u.endsWith(Fe)){let m=h[r++],g=a.getAttribute(u).split(T),v=/([.?@])?(.*)/.exec(m);c.push({type:1,index:n,name:v[2],strings:g,ctor:v[1]==="."?be:v[1]==="?"?xe:v[1]==="@"?ye:L}),a.removeAttribute(u)}else u.startsWith(T)&&(c.push({type:6,index:n}),a.removeAttribute(u));if(Be.test(a.tagName)){let u=a.textContent.split(T),m=u.length-1;if(m>0){a.textContent=te?te.emptyScript:"";for(let g=0;g<m;g++)a.append(u[g],G()),C.nextNode(),c.push({type:2,index:++n});a.append(u[m],G())}}}else if(a.nodeType===8)if(a.data===Ye)c.push({type:2,index:n});else{let u=-1;for(;(u=a.data.indexOf(T,u+1))!==-1;)c.push({type:7,index:n}),u+=T.length-1}n++}}static createElement(t,e){let s=M.createElement("template");return s.innerHTML=t,s}};function z(i,t,e=i,s){if(t===O)return t;let a=s!==void 0?e._$Co?.[s]:e._$Cl,n=K(t)?void 0:t._$litDirective$;return a?.constructor!==n&&(a?._$AO?.(!1),n===void 0?a=void 0:(a=new n(i),a._$AT(i,e,s)),s!==void 0?(e._$Co??=[])[s]=a:e._$Cl=a),a!==void 0&&(t=z(i,a._$AS(i,t.values),a,s)),t}var _e=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,a=(t?.creationScope??M).importNode(e,!0);C.currentNode=a;let n=C.nextNode(),r=0,l=0,c=s[0];for(;c!==void 0;){if(r===c.index){let p;c.type===2?p=new V(n,n.nextSibling,this,t):c.type===1?p=new c.ctor(n,c.name,c.strings,this,t):c.type===6&&(p=new $e(n,this,t)),this._$AV.push(p),c=s[++l]}r!==c?.index&&(n=C.nextNode(),r++)}return C.currentNode=M,a}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},V=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,a){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=z(this,t,e),K(t)?t===d||t==null||t===""?(this._$AH!==d&&this._$AR(),this._$AH=d):t!==this._$AH&&t!==O&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):At(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==d&&K(this._$AH)?this._$AA.nextSibling.data=t:this.T(M.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,a=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=q.createElement(je(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===a)this._$AH.p(e);else{let n=new _e(a,this),r=n.u(this.options);n.p(e),this.T(r),this._$AH=n}}_$AC(t){let e=Re.get(t.strings);return e===void 0&&Re.set(t.strings,e=new q(t)),e}k(t){we(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,a=0;for(let n of t)a===e.length?e.push(s=new i(this.O(G()),this.O(G()),this,this.options)):s=e[a],s._$AI(n),a++;a<e.length&&(this._$AR(s&&s._$AB.nextSibling,a),e.length=a)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=Le(t).nextSibling;Le(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},L=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,a,n){this.type=1,this._$AH=d,this._$AN=void 0,this.element=t,this.name=e,this._$AM=a,this.options=n,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=d}_$AI(t,e=this,s,a){let n=this.strings,r=!1;if(n===void 0)t=z(this,t,e,0),r=!K(t)||t!==this._$AH&&t!==O,r&&(this._$AH=t);else{let l=t,c,p;for(t=n[0],c=0;c<n.length-1;c++)p=z(this,l[s+c],e,c),p===O&&(p=this._$AH[c]),r||=!K(p)||p!==this._$AH[c],p===d?t=d:t!==d&&(t+=(p??"")+n[c+1]),this._$AH[c]=p}r&&!a&&this.j(t)}j(t){t===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},be=class extends L{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===d?void 0:t}},xe=class extends L{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==d)}},ye=class extends L{constructor(t,e,s,a,n){super(t,e,s,a,n),this.type=5}_$AI(t,e=this){if((t=z(this,t,e,0)??d)===O)return;let s=this._$AH,a=t===d&&s!==d||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,n=t!==d&&(s===d||a);a&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},$e=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){z(this,t)}};var Ct=ke.litHtmlPolyfillSupport;Ct?.(q,V),(ke.litHtmlVersions??=[]).push("3.3.3");var We=(i,t,e)=>{let s=e?.renderBefore??t,a=s._$litPart$;if(a===void 0){let n=e?.renderBefore??null;s._$litPart$=a=new V(t.insertBefore(G(),n),n,void 0,e??{})}return a._$AI(i),a};var Ee=globalThis,f=class extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=We(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return O}};f._$litElement$=!0,f.finalized=!0,Ee.litElementHydrateSupport?.({LitElement:f});var Mt=Ee.litElementPolyfillSupport;Mt?.({LitElement:f});(Ee.litElementVersions??=[]).push("4.2.2");function se(i,t){let e=new Map;return i.connection.subscribeMessage(s=>{if(s.action==="initial"){e.clear();for(let a of s.tasks)e.set(a.id,a)}else s.action==="removed"?e.delete(s.task.id):e.set(s.task.id,s.task);t([...e.values()])},{type:"upkeep/tasks/subscribe"})}var Ge=(i,t)=>i.callWS({type:"upkeep/tasks/create",...t}),Ke=(i,t,e)=>i.callWS({type:"upkeep/tasks/update",task_id:t,...e}),qe=(i,t)=>i.callWS({type:"upkeep/tasks/delete",task_id:t}),Ve=(i,t,e=!0)=>i.callWS({type:"upkeep/tasks/archive",task_id:t,archived:e}),ae=(i,t,e={})=>i.callWS({type:"upkeep/tasks/complete",task_id:t,...e}),ie=(i,t,e)=>i.callWS({type:"upkeep/tasks/snooze",task_id:t,until:e}),Je=(i,t)=>i.callWS({type:"upkeep/tasks/skip",task_id:t}),Ze=async(i,t)=>(await i.callWS({type:"upkeep/tasks/history",task_id:t})).history,Qe=async i=>(await i.callWS({type:"upkeep/version"})).version;async function re(i){try{return await i.callWS({type:"config/label_registry/list"})}catch{return[]}}var A=_`
  :host {
    --upkeep-overdue: var(--error-color, #db4437);
    --upkeep-due: var(--warning-color, #ffa600);
    --upkeep-upcoming: var(--info-color, #039be5);
    --upkeep-ok: var(--success-color, #43a047);
    --upkeep-muted: var(--secondary-text-color, #727272);
  }
  button {
    font: inherit;
    cursor: pointer;
  }
  .btn {
    border: 1px solid var(--divider-color, #e0e0e0);
    background: none;
    color: var(--primary-text-color);
    border-radius: 18px;
    padding: 6px 14px;
    min-height: 36px;
  }
  .btn:hover {
    background: var(--secondary-background-color, #f5f5f5);
  }
  .btn.primary {
    background: var(--primary-color, #03a9f4);
    border-color: var(--primary-color, #03a9f4);
    color: var(--text-primary-color, #fff);
  }
  .btn.danger {
    color: var(--error-color, #db4437);
  }
  .icon-btn {
    border: none;
    background: none;
    color: var(--secondary-text-color);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
  }
  .icon-btn:hover {
    background: var(--secondary-background-color, #f5f5f5);
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    border-radius: 12px;
    padding: 2px 8px;
    font-size: 12px;
    line-height: 18px;
    background: var(--secondary-background-color, #f0f0f0);
    color: var(--primary-text-color);
    white-space: nowrap;
  }
  .due-text {
    font-size: 13px;
    font-weight: 500;
    white-space: nowrap;
  }
  .due-text.s-overdue {
    color: var(--upkeep-overdue);
  }
  .due-text.s-due {
    color: var(--upkeep-due);
  }
  .due-text.s-upcoming {
    color: var(--upkeep-upcoming);
  }
  .due-text.s-ok,
  .due-text.s-snoozed,
  .due-text.s-done {
    color: var(--upkeep-muted);
  }
  .muted {
    color: var(--secondary-text-color);
  }
`;var Xe=new Date(2020,11,31);function k(i){let t=i?.date_format==="system"?void 0:i?.language,e;try{e=new Intl.DateTimeFormat(t,{year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(Xe)}catch{e=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(Xe)}let s=e.find(r=>r.type==="literal")?.value.trim()||"/",a=i?.date_format,n;if(a==="DMY"||a==="MDY"||a==="YMD")n=a;else{let r=e.filter(l=>l.type==="day"||l.type==="month"||l.type==="year").map(l=>l.type[0].toUpperCase()).join("");n=r==="MDY"||r==="YMD"?r:"DMY"}return{order:n,separator:s,language:t}}var $=i=>String(i).padStart(2,"0");function et(i){let[t,e,s]=i.split("-").map(Number);return[t,e,s]}function J(i,t){let[e,s,a]=et(i),n=t.separator;switch(t.order){case"DMY":return`${$(a)}${n}${$(s)}${n}${e}`;case"MDY":return`${$(s)}${n}${$(a)}${n}${e}`;case"YMD":return`${e}${n}${$(s)}${n}${$(a)}`}}function Te(i){let t=i.separator;return{DMY:`DD${t}MM${t}YYYY`,MDY:`MM${t}DD${t}YYYY`,YMD:`YYYY${t}MM${t}DD`}[i.order]}function tt(i,t){let e=i.trim().split(/[^0-9]+/).filter(Boolean).map(Number);if(e.length!==3)return null;let s,a,n;switch(t.order){case"DMY":[s,a,n]=e;break;case"MDY":[a,s,n]=e;break;case"YMD":[n,a,s]=e;break}n<100&&(n+=2e3);let r=new Date(Date.UTC(n,a-1,s));return r.getUTCFullYear()!==n||r.getUTCMonth()!==a-1||r.getUTCDate()!==s?null:`${n}-${$(a)}-${$(s)}`}function y(i,t,e=new Date){let[s,a,n]=et(i);if(t.order==="YMD")return J(i,t);let r;try{r=new Intl.DateTimeFormat(t.language,{month:"short"}).format(new Date(s,a-1,n))}catch{r=new Intl.DateTimeFormat(void 0,{month:"short"}).format(new Date(s,a-1,n))}let l=s===e.getFullYear()?"":` ${s}`;return t.order==="DMY"?`${n} ${r}${l}`:`${r} ${n}${l?`,${l}`:""}`}function st(i,t){let e=new Date(i),s=`${e.getFullYear()}-${$(e.getMonth()+1)}-${$(e.getDate())}`,a;try{a=e.toLocaleTimeString(t.language,{hour:"2-digit",minute:"2-digit"})}catch{a=e.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})}return`${J(s,t)} ${a}`}var ne=["overdue","due","upcoming","ok","snoozed","done"],Ot={overdue:"Overdue",due:"Due today",upcoming:"Coming up",ok:"Later",snoozed:"Snoozed",done:"Done"},Z="\uFFFF";function zt(i,t){let e=ne.indexOf(i.status)-ne.indexOf(t.status);if(e!==0)return e;let s=(i.next_due??"9999")<(t.next_due??"9999")?-1:(i.next_due??"9999")>(t.next_due??"9999")?1:0;return s!==0?s:i.name.localeCompare(t.name)}function ce(i,t,e){let s=new Map,a=(r,l,c)=>{let p=s.get(r);p||(p={key:r,title:l,tasks:[]},s.set(r,p)),p.tasks.push(c)};for(let r of i)switch(t){case"none":a("all","All tasks",r);break;case"status":a(r.status,Ot[r.status],r);break;case"area":{let l=r.area_id?e.areaName(r.area_id):void 0;r.area_id&&l?a(r.area_id,l,r):a(Z,"No room",r);break}case"person":{let l=r.assignees.filter(c=>e.personName(c));l.length||a(Z,"Unassigned",r);for(let c of l)a(c,e.personName(c),r);break}case"label":{let l=r.labels.map(c=>e.label(c)).filter(c=>!!c);l.length||a(Z,"No tag",r);for(let c of l)a(c.label_id,c.name,r);break}}let n=[...s.values()];for(let r of n)r.tasks.sort(zt);return t==="status"?n.sort((r,l)=>ne.indexOf(r.key)-ne.indexOf(l.key)):n.sort((r,l)=>r.key===Z?1:l.key===Z?-1:r.title.localeCompare(l.title)),n}var Lt=(i,t)=>`${i} ${t}${i===1?"":"s"}`;function oe(i){if(!i)return"";let t=i.unit.replace(/s$/,"");return i.value===1?`Every ${t}`:`Every ${i.value} ${i.unit}`}function de(i,t=k()){if(i.status==="done")return"Done";if(i.status==="snoozed"&&i.snoozed_until)return`Snoozed until ${y(i.snoozed_until,t)}`;let e=i.days_until_due;return e===null||i.next_due===null?"No due date":e<0?`${Lt(-e,"day")} overdue`:e===0?"Today":e===1?"Tomorrow":e<14?`In ${e} days`:y(i.next_due,t)}function it(i){switch(i.schedule_type){case"floating":return`${oe(i.interval)} after done`;case"fixed":return`${oe(i.interval)}, on schedule`;case"one_off":return"One-off"}}function S(i){let t=i.user?.id;if(t)return Object.values(i.states).find(e=>e.entity_id.startsWith("person.")&&e.attributes.user_id===t)?.entity_id}function b(i,t){let e=i.states[t];return e?e.attributes.friendly_name??t:void 0}function x(){let i=new Date,t=e=>String(e).padStart(2,"0");return`${i.getFullYear()}-${t(i.getMonth()+1)}-${t(i.getDate())}`}function E(i,t){let[e,s,a]=i.split("-").map(Number),n=new Date(e,s-1,a+t),r=l=>String(l).padStart(2,"0");return`${n.getFullYear()}-${r(n.getMonth()+1)}-${r(n.getDate())}`}function Nt(i){let[t,e,s]=i.split("-").map(Number);return new Date(Date.UTC(t,e-1,s))}function at(i){return i.toISOString().slice(0,10)}function le(i,t,e=1){let s=Nt(i),a=t.value*e;if(t.unit==="days"||t.unit==="weeks")return s.setUTCDate(s.getUTCDate()+a*(t.unit==="weeks"?7:1)),at(s);let n=a*(t.unit==="years"?12:1),r=s.getUTCDate(),l=new Date(Date.UTC(s.getUTCFullYear(),s.getUTCMonth()+n,1)),c=new Date(Date.UTC(l.getUTCFullYear(),l.getUTCMonth()+1,0)).getUTCDate();return l.setUTCDate(Math.min(r,c)),at(l)}function rt(i,t,e,s=400){if(!i.next_due||i.archived)return[];if(i.schedule_type==="one_off"||!i.interval)return i.next_due>=t&&i.next_due<e?[i.next_due]:[];let a=i.interval,n=[];if(i.schedule_type==="fixed"){let l=i.start_date??i.next_due,c=0,p=i.next_due;for(;p<e&&n.length<s;){p>=t&&n.push(p);let h=p;for(;p<=h&&c<1e5;)p=le(l,a,++c)}return n}let r=i.next_due;for(;r<e&&n.length<s;)r>=t&&n.push(r),r=le(r,a);return n}function nt(i,t){let e=t.slice(0,-1);return i===1?e:`${i} ${t}`}function pe(i,t=x(),e=7){let s=E(t,e),a=i.filter(p=>!p.archived&&p.status!=="done").sort(It),n=a.filter(p=>p.status==="overdue"||p.status==="due"),r=a.filter(p=>p.status!=="overdue"&&p.status!=="due"&&p.status!=="snoozed"&&p.next_due!==null&&p.next_due>t&&p.next_due<=s),l=new Set([...n,...r]),c=a.filter(p=>!l.has(p));return{attention:n,soon:r,later:c,counts:{overdue:n.filter(p=>p.status==="overdue").length,due:n.filter(p=>p.status==="due").length,soon:r.length,later:c.length}}}function It(i,t){let e=i.snoozed_until??i.next_due??"9999",s=t.snoozed_until??t.next_due??"9999";return e<s?-1:e>s?1:i.name.localeCompare(t.name)}function ot(i){let t=[];for(let e of i){let s=e.next_due??"",a=t[t.length-1];a&&a.date===s?a.tasks.push(e):t.push({date:s,tasks:[e]})}return t}function lt(i,t,e=x()){if(i===e)return"Today";if(i===E(e,1))return"Tomorrow";let[s,a,n]=i.split("-").map(Number),r;try{r=new Intl.DateTimeFormat(t.language,{weekday:"short"}).format(new Date(s,a-1,n))}catch{r=new Intl.DateTimeFormat(void 0,{weekday:"short"}).format(new Date(s,a-1,n))}return`${r} ${y(i,t)}`}var ct=["overdue","due","upcoming"],ut=[{value:"overdue",label:"Overdue"},{value:"due",label:"Due today"},{value:"upcoming",label:"Coming up"},{value:"ok",label:"Later"},{value:"snoozed",label:"Snoozed"}],Ht={title:"Title",group_by:"Group by",show:"Show tasks that are",areas:"Only these rooms",assignees:"Only these people",labels:"Only these tags",mine_only:"Only tasks assigned to the viewer",max_items:"Maximum tasks",compact:"Compact rows (hide room, people and tags)",show_counts:"Show counts (overdue, today, next 7 days)"};function dt(i){history.pushState(null,"",i),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}var N=class extends f{constructor(){super(...arguments);this._labels=new Map;this._error=""}static getStubConfig(){return{title:"Home maintenance",group_by:"none",show:ct}}static getConfigForm(){return{schema:[{name:"title",selector:{text:{}}},{name:"group_by",selector:{select:{mode:"dropdown",options:[{value:"none",label:"Nothing"},{value:"area",label:"Room"},{value:"person",label:"Person"},{value:"label",label:"Tag"},{value:"status",label:"Status"}]}}},{name:"show",selector:{select:{multiple:!0,options:ut}}},{name:"areas",selector:{area:{multiple:!0}}},{name:"assignees",selector:{entity:{multiple:!0,filter:{domain:"person"}}}},{name:"labels",selector:{label:{multiple:!0}}},{type:"grid",name:"",schema:[{name:"max_items",selector:{number:{min:1,max:100,mode:"box"}}},{name:"mine_only",selector:{boolean:{}}}]},{type:"grid",name:"",schema:[{name:"show_counts",selector:{boolean:{}}},{name:"compact",selector:{boolean:{}}}]}],computeLabel:e=>Ht[e.name]??e.name,assertConfig:e=>pt(e)}}setConfig(e){pt(e),this._config=e}getCardSize(){let e=Math.min(this._filtered().length,this._config?.max_items??8);return 1+Math.max(1,e)}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this.hass&&!this._unsub&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(e=>e()).catch(()=>{}),this._unsub=void 0}updated(e){e.has("hass")&&this.hass&&!this._unsub&&this.isConnected&&this._subscribe()}_subscribe(){this._unsub=se(this.hass,e=>{this._tasks=e,this._error=""}),this._unsub.catch(e=>{this._error=e?.message??"Upkeep is not set up.",this._unsub=void 0}),re(this.hass).then(e=>{this._labels=new Map(e.map(s=>[s.label_id,s]))})}_scoped(){let e=this._config;if(!e||!this._tasks)return[];let s=e.mine_only&&this.hass?S(this.hass):void 0;return this._tasks.filter(a=>!a.archived&&(!e.areas?.length||a.area_id!==null&&e.areas.includes(a.area_id))&&(!e.assignees?.length||a.assignees.some(n=>e.assignees.includes(n)))&&(!e.labels?.length||a.labels.some(n=>e.labels.includes(n)))&&(!e.mine_only||s!==void 0&&a.assignees.includes(s)))}_filtered(){let e=this._config?.show?.length?this._config.show:ct;return this._scoped().filter(s=>e.includes(s.status))}render(){if(!this._config||!this.hass)return d;let e=this._config.title,s=this._filtered(),a=s.filter(m=>m.status==="overdue").length,n=this._config.show_counts??!0,r=pe(this._scoped()).counts,l=ce(s,this._config.group_by??"none",{areaName:m=>this.hass.areas?.[m]?.name,personName:m=>b(this.hass,m),label:m=>this._labels.get(m)}),c=this._config.max_items??1/0,p=l.map(m=>{let g=m.tasks.slice(0,Math.max(0,c));return c-=g.length,{...m,tasks:g}}).filter(m=>m.tasks.length),h=s.length-p.reduce((m,g)=>m+g.tasks.length,0),u=(this._config.group_by??"none")!=="none";return o`<ha-card>
      ${e?o`<div class="card-header">
            <span>${e}</span>
            ${a&&!n?o`<span class="badge">${a} overdue</span>`:d}
          </div>`:d}
      ${n&&this._tasks?o`<div class="counts ${e?"":"no-title"}">
            ${[{n:r.overdue,label:"Overdue",cls:"overdue"},{n:r.due,label:"Today",cls:"due"},{n:r.soon,label:"Next 7 days",cls:"soon"}].map(m=>o`<div class="count c-${m.cls} ${m.n?"":"zero"}">
                <span class="n">${m.n}</span><span class="l">${m.label}</span>
              </div>`)}
          </div>`:d}
      <div class="body ${e?"":"no-title"}">
        ${this._error?o`<p class="empty">${this._error}</p>`:this._tasks===void 0?o`<p class="empty">Loading…</p>`:s.length?p.map(m=>o`${u?o`<div class="group">${m.title}</div>`:d}
                    ${m.tasks.map(g=>o`<upkeep-task-row .hass=${this.hass} .task=${g} .labels=${this._labels}
                        ?compact=${this._config.compact} ?emphasis=${g.status==="overdue"||g.status==="due"} .groupBy=${this._config.group_by} .groupKey=${m.key}
                        @upkeep-open-task=${()=>dt(`/upkeep?task=${g.id}`)}></upkeep-task-row>`)}`):o`<p class="empty"><ha-icon icon="mdi:check-circle-outline"></ha-icon> Nothing to do right now</p>`}
      </div>
      <div class="footer">
        ${h>0?o`<span class="muted">+${h} more</span>`:o`<span></span>`}
        <button class="btn link" @click=${()=>dt("/upkeep")}>Open Upkeep</button>
      </div>
    </ha-card>`}};N.properties={hass:{attribute:!1},_config:{state:!0},_tasks:{state:!0},_labels:{state:!0},_error:{state:!0}},N.styles=[A,_`
      ha-card {
        overflow: hidden;
        height: 100%;
        display: flex;
        flex-direction: column;
      }
      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 16px 16px 4px;
        font-size: var(--ha-card-header-font-size, 20px);
        color: var(--ha-card-header-color, var(--primary-text-color));
      }
      .badge {
        font-size: 12px;
        font-weight: 500;
        color: var(--text-primary-color, #fff);
        background: var(--upkeep-overdue);
        border-radius: 10px;
        padding: 2px 8px;
      }
      .body {
        flex: 1;
      }
      .counts {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
        padding: 8px 16px 4px;
      }
      .counts.no-title {
        padding-top: 16px;
      }
      .count {
        --tint: var(--upkeep-upcoming);
        border-radius: 12px;
        padding: 8px 12px;
        background: color-mix(in srgb, var(--tint) 10%, transparent);
      }
      .count.zero {
        --tint: var(--secondary-text-color);
        opacity: 0.7;
      }
      .c-overdue:not(.zero) {
        --tint: var(--upkeep-overdue);
      }
      .c-due:not(.zero) {
        --tint: var(--upkeep-due);
      }
      .count .n {
        display: block;
        font-size: 22px;
        font-weight: 500;
        line-height: 1.2;
        color: var(--tint);
      }
      .count .l {
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .body.no-title {
        padding-top: 8px;
      }
      .group {
        padding: 12px 16px 0;
        font-size: 12px;
        font-weight: 500;
        color: var(--secondary-text-color);
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .empty {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 16px;
        color: var(--secondary-text-color);
      }
      .footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 4px 8px 8px 16px;
        font-size: 13px;
      }
      .link {
        border: none;
        color: var(--primary-color);
        font-weight: 500;
      }
    `];function pt(i){if(!i)throw new Error("Invalid configuration");let t=["none","area","person","label","status"];if(i.group_by&&!t.includes(i.group_by))throw new Error(`group_by must be one of ${t.join(", ")}`);let e=ut.map(s=>s.value).concat("done");for(let s of i.show??[])if(!e.includes(s))throw new Error(`Unknown status in show: ${s}`);if(i.max_items!==void 0&&!(Number(i.max_items)>=1))throw new Error("max_items must be 1 or more")}var I=class extends f{constructor(){super(...arguments);this.value="";this.format=k();this.label="";this._text="";this._invalid=!1}willUpdate(e){(e.has("value")||e.has("format"))&&(this._text=this.value?J(this.value,this.format):"",this._invalid=!1)}_emit(e){this.value=e,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e}}))}_commit(){let e=this._text.trim();if(!e){this._emit("");return}let s=tt(e,this.format);s?(this._emit(s),this._text=J(s,this.format),this._invalid=!1):this._invalid=!0}_openPicker(){let e=this.renderRoot.querySelector("input[type=date]");if(e){e.value=this.value;try{e.showPicker()}catch{e.focus()}}}render(){return o`<div class="wrap ${this._invalid?"invalid":""}">
        <input
          type="text"
          inputmode="numeric"
          aria-label=${this.label}
          placeholder=${Te(this.format)}
          .value=${this._text}
          @input=${e=>this._text=e.target.value}
          @change=${this._commit}
          @blur=${this._commit}
        />
        <button type="button" aria-label="Pick a date" @click=${this._openPicker}>
          <ha-icon icon="mdi:calendar"></ha-icon>
        </button>
        <input
          type="date"
          tabindex="-1"
          aria-hidden="true"
          @change=${e=>{let s=e.target.value;s&&this._emit(s)}}
        />
      </div>
      ${this._invalid?o`<div class="error">Use the format ${Te(this.format)}</div>`:""}`}};I.properties={value:{type:String},format:{attribute:!1},label:{type:String},_text:{state:!0},_invalid:{state:!0}},I.styles=_`
    :host {
      display: block;
    }
    .wrap {
      display: flex;
      align-items: center;
      position: relative;
      background: var(--input-fill-color, var(--secondary-background-color, #f5f5f5));
      border-bottom: 1px solid var(--input-idle-line-color, var(--divider-color, #949494));
      border-radius: 4px 4px 0 0;
    }
    .wrap:focus-within {
      border-bottom: 2px solid var(--primary-color);
    }
    .wrap.invalid {
      border-bottom: 2px solid var(--error-color, #db4437);
    }
    input[type="text"] {
      flex: 1;
      min-width: 0;
      font: inherit;
      color: var(--primary-text-color);
      background: none;
      border: none;
      outline: none;
      padding: 10px 12px;
      min-height: 24px;
    }
    button {
      border: none;
      background: none;
      color: var(--secondary-text-color);
      cursor: pointer;
      padding: 6px 10px;
      display: flex;
    }
    input[type="date"] {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 1px;
      height: 1px;
      opacity: 0;
      border: none;
      padding: 0;
      pointer-events: none;
    }
    .error {
      color: var(--error-color, #db4437);
      font-size: 12px;
      margin-top: 2px;
    }
  `;function ht(i,t,e=60){let s=t.trim().toLowerCase().replace(/^mdi:/,"");if(!s)return i.slice(0,e).map(l=>l.name);let a=[],n=[],r=[];for(let l of i)if(l.name.startsWith(s)?a.push(l.name):l.name.includes(s)?n.push(l.name):l.keywords?.some(c=>c.toLowerCase().includes(s))&&r.push(l.name),a.length>=e)break;return[...a,...n,...r].slice(0,e)}var mt;function Ut(){return mt??=fetch("/static/mdi/iconList.json").then(i=>i.ok?i.json():[]).catch(()=>[]),mt}var H=class extends f{constructor(){super(...arguments);this.value="";this.placeholder="mdi:wrench";this._query="";this._open=!1;this._results=[];this._icons=[]}willUpdate(e){e.has("value")&&!this._open&&(this._query=this.value??"")}async _show(){this._open=!0,this._icons.length||(this._icons=await Ut()),this._filter()}_filter(){this._results=ht(this._icons,this._query===this.value?"":this._query)}_pick(e){this.value=e,this._query=e,this._open=!1,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e}}))}_onInput(e){this._query=e.target.value,this._filter();let s=this._query.trim(),a=s?s.includes(":")?s:`mdi:${s}`:"";this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:a}}))}_onFocusOut(e){this.renderRoot.contains(e.relatedTarget)||(this._open=!1)}render(){let e=this.value||this.placeholder;return o`<div class="field" @focusout=${this._onFocusOut}>
      <div class="input">
        <ha-icon .icon=${e}></ha-icon>
        <input
          role="combobox"
          aria-expanded=${this._open}
          aria-label="Icon"
          placeholder="Search icons, e.g. dog, filter, boiler"
          .value=${this._query}
          @focus=${this._show}
          @input=${this._onInput}
          @keydown=${s=>{s.key==="Escape"&&(this._open=!1),s.key==="Enter"&&(s.preventDefault(),this._results[0]&&this._pick(`mdi:${this._results[0]}`))}}
        />
        ${this.value?o`<button type="button" class="clear" aria-label="Clear icon"
              @click=${()=>this._pick("")}>×</button>`:d}
      </div>
      ${this._open?o`<div class="grid" role="listbox">
            ${this._results.length?this._results.map(s=>o`<button type="button" role="option" title=${s}
                    aria-selected=${this.value===`mdi:${s}`}
                    class=${this.value===`mdi:${s}`?"selected":""}
                    @click=${()=>this._pick(`mdi:${s}`)}>
                    <ha-icon .icon=${`mdi:${s}`}></ha-icon>
                    <span>${s}</span>
                  </button>`):o`<div class="none">No icons found</div>`}
          </div>`:d}
    </div>`}};H.properties={value:{type:String},placeholder:{type:String},_query:{state:!0},_open:{state:!0},_results:{state:!0}},H.styles=_`
    .field {
      position: relative;
    }
    .input {
      display: flex;
      align-items: center;
      gap: 8px;
      padding-left: 12px;
      background: var(--input-fill-color, var(--secondary-background-color, #f5f5f5));
      border-bottom: 1px solid var(--input-idle-line-color, var(--divider-color, #949494));
      border-radius: 4px 4px 0 0;
      color: var(--secondary-text-color);
    }
    .input:focus-within {
      border-bottom: 2px solid var(--primary-color);
    }
    input {
      flex: 1;
      min-width: 0;
      font: inherit;
      color: var(--primary-text-color);
      background: none;
      border: none;
      outline: none;
      padding: 10px 12px 10px 0;
      min-height: 24px;
    }
    .clear {
      border: none;
      background: none;
      font-size: 18px;
      color: var(--secondary-text-color);
      cursor: pointer;
      padding: 4px 12px;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(88px, 1fr));
      gap: 4px;
      max-height: 240px;
      overflow-y: auto;
      padding: 8px;
      margin-top: 4px;
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
    }
    .grid button {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      border: none;
      background: none;
      border-radius: 8px;
      padding: 8px 4px;
      cursor: pointer;
      color: var(--primary-text-color);
      font: inherit;
    }
    .grid button:hover,
    .grid button.selected {
      background: color-mix(in srgb, var(--primary-color) 15%, transparent);
    }
    .grid span {
      font-size: 10px;
      color: var(--secondary-text-color);
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .none {
      grid-column: 1 / -1;
      color: var(--secondary-text-color);
      padding: 8px;
    }
  `;var ue="0.5.1";var gt=[{value:"area",label:"Room"},{value:"person",label:"Person"},{value:"label",label:"Tag"},{value:"status",label:"Status"},{value:"none",label:"None"}],ft="upkeep-panel-settings",U=class extends f{constructor(){super();this.narrow=!1;this._labels=new Map;this._groupBy="area";this._mine=!1;this._show="active";this._search="";this._view="overview";this._area="";this._tag="";this._laterAll=!1;this._month=x().slice(0,7);this._creating=!1;this._stale=!1;this._error="";this._labelsLoading=!1;try{let e=JSON.parse(localStorage.getItem(ft)??"{}");gt.some(s=>s.value===e.groupBy)&&(this._groupBy=e.groupBy),this._mine=!!e.mine,["overview","list","calendar"].includes(e.view)&&(this._view=e.view)}catch{}}_saveSettings(){localStorage.setItem(ft,JSON.stringify({groupBy:this._groupBy,mine:this._mine,view:this._view}))}connectedCallback(){super.connectedCallback(),this.hass&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(e=>e()).catch(()=>{}),this._unsub=void 0}updated(e){e.has("hass")&&this.hass&&!this._unsub&&this._subscribe(),(e.has("route")||e.has("_tasks"))&&this._openFromUrl()}_openFromUrl(){let e=new URLSearchParams(location.search).get("task");!e||!this._tasks?.some(s=>s.id===e)||(this._dialogTask=e,history.replaceState(history.state,"",location.pathname))}_subscribe(){this._unsub=se(this.hass,e=>{this._tasks=e,e.some(s=>s.labels.some(a=>!this._labels.has(a)))&&this._refreshLabels()}),this._unsub.catch(e=>{this._error=e?.message??"Could not load Upkeep tasks.",this._unsub=void 0}),this._refreshLabels(),Qe(this.hass).then(e=>this._stale=e!==ue).catch(()=>{})}async _refreshLabels(){if(!this._labelsLoading){this._labelsLoading=!0;try{let e=await re(this.hass);this._labels=new Map(e.map(s=>[s.label_id,s]))}finally{this._labelsLoading=!1}}}get _visible(){let e=this._mine?S(this.hass):void 0,s=this._search.trim().toLowerCase();return(this._tasks??[]).filter(a=>!(this._show==="active"&&(a.archived||a.status==="done")||this._show==="archived"&&!a.archived||this._mine&&e&&!a.assignees.includes(e)||s&&!a.name.toLowerCase().includes(s)||this._area&&a.area_id!==this._area||this._tag&&!a.labels.includes(this._tag)))}render(){if(!this.hass)return d;let e=!!this.hass.user?.is_admin,s=S(this.hass);return o`
      <div class="header">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <div class="title">Upkeep</div>
        <div class="views" role="tablist">
          ${[["overview","Overview"],["list","All tasks"],["calendar","Calendar"]].map(([a,n])=>o`<button role="tab" aria-selected=${this._view===a}
              class=${this._view===a?"active":""}
              @click=${()=>{this._view=a,this._saveSettings()}}>${n}</button>`)}
        </div>
      </div>
      ${this._stale?o`<div class="banner">Upkeep was updated. <button class="btn" @click=${()=>location.reload()}>Reload</button></div>`:d}
      <div class="toolbar">
        <input class="search" type="search" placeholder="Search tasks" .value=${this._search}
          @input=${a=>this._search=a.target.value} />
        ${s?o`<div class="pills" role="radiogroup" aria-label="Whose tasks">
              ${[!1,!0].map(a=>o`<button role="radio" aria-checked=${this._mine===a}
                  class="pill ${this._mine===a?"on":""}"
                  @click=${()=>{this._mine=a,this._saveSettings()}}>${a?"Only mine":"Everyone"}</button>`)}
            </div>`:d}
        ${this._renderFilterSelect("Room",this._area,a=>this._area=a,[["","All rooms"],...Object.values(this.hass.areas??{}).sort((a,n)=>a.name.localeCompare(n.name)).map(a=>[a.area_id,a.name])])}
        ${this._labels.size?this._renderFilterSelect("Tag",this._tag,a=>this._tag=a,[["","All tags"],...[...this._labels.values()].sort((a,n)=>a.name.localeCompare(n.name)).map(a=>[a.label_id,a.name])]):d}
        ${this._view==="list"?o`<label>Group by
              <select @change=${a=>{this._groupBy=a.target.value,this._saveSettings()}}>
                ${gt.map(a=>o`<option value=${a.value} ?selected=${a.value===this._groupBy}>${a.label}</option>`)}
              </select>
            </label>
            <label>Show
              <select @change=${a=>this._show=a.target.value}>
                <option value="active" ?selected=${this._show==="active"}>Active</option>
                <option value="all" ?selected=${this._show==="all"}>All</option>
                <option value="archived" ?selected=${this._show==="archived"}>Archived</option>
              </select>
            </label>`:d}
      </div>
      <div class="content">
        ${this._error?o`<p class="empty error">${this._error}</p>`:this._tasks===void 0?o`<p class="empty">Loading…</p>`:this._view==="overview"?this._renderOverview(e):this._view==="list"?this._renderList(e):this._renderCalendar()}
      </div>
      ${e?o`<button class="fab" @click=${()=>this._creating=!0} aria-label="Add task">
            <ha-icon icon="mdi:plus"></ha-icon><span>Add task</span>
          </button>`:d}
      ${this._renderDialog(e)}
    `}_renderFilterSelect(e,s,a,n){return o`<label class="pill select ${s?"on":""}">
      <span class="sr">${e}</span>
      <select aria-label=${e} @change=${r=>a(r.target.value)}>
        ${n.map(([r,l])=>o`<option value=${r} ?selected=${r===s}>${l}</option>`)}
      </select>
    </label>`}_row(e,s={}){return o`<upkeep-task-row .hass=${this.hass} .task=${e} .labels=${this._labels}
      ?emphasis=${s.emphasis} ?hide-due=${s.hideDue}
      @upkeep-open-task=${a=>this._dialogTask=a.detail.taskId}></upkeep-task-row>`}_renderOverview(e){if(!this._tasks.length)return this._renderList(e);let s=x(),a=k(this.hass.locale),n=pe(this._visible,s),r=this._focus,l=[{key:"overdue",n:n.counts.overdue,label:"Overdue",icon:"mdi:alert-circle-outline"},{key:"due",n:n.counts.due,label:"Due today",icon:"mdi:clock-outline"},{key:"soon",n:n.counts.soon,label:"Next 7 days",icon:"mdi:calendar-week"},{key:"later",n:n.counts.later,label:"On track",icon:"mdi:check-circle-outline"}],c=r==="overdue"||r==="due"?n.attention.filter(u=>u.status===r):n.attention,p=u=>!r||u==="attention"&&(r==="overdue"||r==="due")||u==="soon"&&r==="soon"||u==="later"&&r==="later",h=this._laterAll||r==="later"?n.later:n.later.slice(0,5);return o`
      <div class="tiles">
        ${l.map(u=>o`<button class="tile t-${u.key} ${r===u.key?"on":""}" aria-pressed=${r===u.key}
            @click=${()=>this._focus=r===u.key?void 0:u.key}>
            <span class="tile-icon"><ha-icon .icon=${u.icon}></ha-icon></span>
            <span><span class="tile-n">${u.n}</span><span class="tile-label">${u.label}</span></span>
          </button>`)}
      </div>
      ${p("attention")?o`<section>
            <h2><span class="dot t-overdue"></span>Needs attention <span class="count">${c.length}</span></h2>
            ${c.length?o`<ha-card class="list">${c.map(u=>this._row(u,{emphasis:!0}))}</ha-card>`:o`<ha-card class="list"><p class="all-done"><ha-icon icon="mdi:party-popper"></ha-icon> Nothing needs doing right now.</p></ha-card>`}
          </section>`:d}
      <div class="columns ${r?"single":""}">
        ${p("soon")?o`<section>
              <h2><span class="dot t-soon"></span>Coming up <span class="count">${n.soon.length}</span></h2>
              <ha-card class="list">
                ${n.soon.length?ot(n.soon).map(u=>o`<div class="day-head">${lt(u.date,a,s)}</div>
                        ${u.tasks.map(m=>this._row(m,{hideDue:!0}))}`):o`<p class="all-done">Nothing in the next 7 days.</p>`}
              </ha-card>
            </section>`:d}
        ${p("later")?o`<section>
              <h2><span class="dot t-later"></span>Later <span class="count">${n.later.length}</span></h2>
              <ha-card class="list">
                ${n.later.length?h.map(u=>this._row(u)):o`<p class="all-done">Nothing else planned.</p>`}
                ${h.length<n.later.length?o`<button class="show-all" @click=${()=>this._laterAll=!0}>
                      Show all ${n.later.length}<ha-icon icon="mdi:chevron-down"></ha-icon>
                    </button>`:d}
              </ha-card>
            </section>`:d}
      </div>
    `}_renderList(e){let s=this._visible;if(!this._tasks.length)return o`<div class="empty">
        <ha-icon icon="mdi:hammer-wrench"></ha-icon>
        <p>No maintenance tasks yet.</p>
        ${e?o`<button class="btn primary" @click=${()=>this._creating=!0}>Add your first task</button>`:d}
      </div>`;if(!s.length)return o`<p class="empty">Nothing matches.</p>`;let a=ce(s,this._groupBy,{areaName:n=>this.hass.areas?.[n]?.name,personName:n=>b(this.hass,n),label:n=>this._labels.get(n)});return o`${a.map(n=>o`<ha-card class="group">
        <h2>${n.title} <span class="count">${n.tasks.length}</span></h2>
        ${n.tasks.map(r=>o`<upkeep-task-row .hass=${this.hass} .task=${r} .labels=${this._labels}
            .groupBy=${this._groupBy} .groupKey=${n.key} @upkeep-open-task=${l=>this._dialogTask=l.detail.taskId}></upkeep-task-row>`)}
      </ha-card>`)}`}_renderCalendar(){let[e,s]=this._month.split("-").map(Number),a=new Date(e,s-1,1),n=(a.getDay()+6)%7,r=E(`${this._month}-01`,-n),l=E(r,42),c=new Map;for(let g of this._visible)for(let v of rt(g,r,l))c.set(v,[...c.get(v)??[],g]);let p=x(),h=Array.from({length:42},(g,v)=>E(r,v)),u=g=>{let v=new Date(e,s-1+g,1);this._month=`${v.getFullYear()}-${String(v.getMonth()+1).padStart(2,"0")}`},m=this.hass.locale?.language;return o`<ha-card class="calendar">
      <div class="cal-head">
        <button class="icon-btn" aria-label="Previous month" @click=${()=>u(-1)}><ha-icon icon="mdi:chevron-left"></ha-icon></button>
        <h2>${a.toLocaleDateString(m,{month:"long",year:"numeric"})}</h2>
        <button class="icon-btn" aria-label="Next month" @click=${()=>u(1)}><ha-icon icon="mdi:chevron-right"></ha-icon></button>
        <button class="btn" @click=${()=>this._month=p.slice(0,7)}>Today</button>
      </div>
      <div class="grid">
        ${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(g=>o`<div class="dow">${g}</div>`)}
        ${h.map(g=>{let v=c.get(g)??[],_t=g.slice(0,7)!==this._month;return o`<div class="day ${_t?"other":""} ${g===p?"today":""}">
            <div class="num">${Number(g.slice(8))}</div>
            ${v.slice(0,4).map(Y=>o`<button class="event ${g<p?"overdue":Y.next_due===g?Y.status:"future"}"
                title=${Y.name} @click=${()=>this._dialogTask=Y.id}>${Y.name}</button>`)}
            ${v.length>4?o`<div class="more">+${v.length-4} more</div>`:d}
          </div>`})}
      </div>
      <p class="muted note">Future dates of floating tasks assume each one is done on time.</p>
    </ha-card>`}_renderDialog(e){if(this._creating)return o`<upkeep-task-dialog .hass=${this.hass} .labels=${this._labels} can-edit
        @closed=${()=>this._creating=!1}></upkeep-task-dialog>`;let s=this._dialogTask?this._tasks?.find(a=>a.id===this._dialogTask):void 0;return s?o`<upkeep-task-dialog .hass=${this.hass} .task=${s} .labels=${this._labels}
      ?can-edit=${e} @closed=${()=>this._dialogTask=void 0}></upkeep-task-dialog>`:d}};U.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},panel:{attribute:!1},_tasks:{state:!0},_labels:{state:!0},_groupBy:{state:!0},_mine:{state:!0},_show:{state:!0},_search:{state:!0},_view:{state:!0},_area:{state:!0},_tag:{state:!0},_focus:{state:!0},_laterAll:{state:!0},_month:{state:!0},_dialogTask:{state:!0},_creating:{state:!0},_stale:{state:!0},_error:{state:!0}},U.styles=[A,_`
      :host {
        display: block;
        min-height: 100vh;
        background: var(--primary-background-color);
        color: var(--primary-text-color);
      }
      .header {
        display: flex;
        align-items: center;
        gap: 8px;
        height: var(--header-height, 56px);
        padding: 0 12px 0 4px;
        background: var(--app-header-background-color, var(--primary-color));
        color: var(--app-header-text-color, var(--text-primary-color, #fff));
        border-bottom: var(--app-header-border-bottom, none);
        position: sticky;
        top: 0;
        z-index: 4;
      }
      .title {
        flex: 1;
        font-size: 20px;
        margin-left: 12px;
      }
      .views {
        display: flex;
        white-space: nowrap;
      }
      .views button {
        border: none;
        background: none;
        color: inherit;
        opacity: 0.75;
        padding: 8px 12px;
        border-bottom: 2px solid transparent;
      }
      .views button.active {
        opacity: 1;
        border-bottom-color: currentColor;
      }
      .banner {
        display: flex;
        align-items: center;
        gap: 12px;
        justify-content: center;
        padding: 8px;
        background: var(--warning-color, #ffa600);
        color: #000;
      }
      .toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px 20px;
        max-width: 1100px;
        margin: 16px auto 0;
        padding: 0 16px;
      }
      .toolbar label {
        display: flex;
        align-items: center;
        gap: 8px;
        color: var(--secondary-text-color);
      }
      .toolbar select,
      .search {
        font: inherit;
        color: var(--primary-text-color);
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 8px;
        padding: 6px 10px;
      }
      .search {
        flex: 1;
        min-width: 160px;
      }
      .check input {
        margin: 0;
      }
      .content {
        max-width: 1100px;
        margin: 0 auto;
        padding: 16px 16px 96px;
      }
      ha-card {
        display: block;
        margin-bottom: 16px;
        overflow: hidden;
      }
      .group h2 {
        margin: 0;
        padding: 16px 16px 4px;
        font-size: 16px;
        font-weight: 500;
      }
      .count {
        color: var(--secondary-text-color);
        font-weight: 400;
        margin-left: 4px;
      }
      .group upkeep-task-row + upkeep-task-row {
        border-top: 1px solid var(--divider-color, #e0e0e0);
      }
      .empty {
        text-align: center;
        color: var(--secondary-text-color);
        padding: 48px 16px;
      }
      .empty ha-icon {
        --mdc-icon-size: 64px;
        opacity: 0.5;
      }
      .error {
        color: var(--error-color);
      }
      .fab {
        position: fixed;
        right: calc(24px + env(safe-area-inset-right));
        bottom: calc(24px + env(safe-area-inset-bottom));
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 20px 0 16px;
        height: 56px;
        border: none;
        border-radius: 16px;
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        font-weight: 500;
        z-index: 5;
      }
      .tiles {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 12px;
        margin-bottom: 8px;
      }
      .tile {
        --tint: var(--upkeep-ok);
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 14px 16px;
        text-align: left;
        border-radius: var(--ha-card-border-radius, 12px);
        border: 1px solid var(--divider-color, #e0e0e0);
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color);
      }
      .tile.on {
        border: 2px solid var(--tint);
        padding: 13px 15px;
      }
      .tile-icon {
        flex: none;
        width: 40px;
        height: 40px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--tint);
        background: color-mix(in srgb, var(--tint) 14%, transparent);
      }
      .tile-n {
        display: block;
        font-size: 28px;
        line-height: 1.1;
        font-weight: 500;
      }
      .tile-label {
        display: block;
        font-size: 13px;
        color: var(--secondary-text-color);
      }
      .t-overdue {
        --tint: var(--upkeep-overdue);
      }
      .t-due {
        --tint: var(--upkeep-due);
      }
      .t-soon {
        --tint: var(--upkeep-upcoming);
      }
      .t-later {
        --tint: var(--upkeep-ok);
      }
      .tile.t-overdue .tile-n {
        color: var(--tint);
      }
      .tile.t-due .tile-n {
        color: var(--tint);
      }
      section h2 {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        font-weight: 500;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--secondary-text-color);
        margin: 20px 4px 10px;
      }
      .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--tint);
      }
      .list upkeep-task-row + upkeep-task-row,
      .list .day-head + upkeep-task-row {
        border-top: 1px solid var(--divider-color, #e0e0e0);
      }
      .day-head {
        font-size: 12px;
        font-weight: 500;
        color: var(--secondary-text-color);
        padding: 12px 16px 4px;
      }
      .columns {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0 20px;
      }
      .columns.single {
        grid-template-columns: minmax(0, 1fr);
      }
      .columns ha-card {
        margin-bottom: 0;
      }
      .all-done {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0;
        padding: 16px;
        color: var(--secondary-text-color);
      }
      .show-all {
        display: flex;
        align-items: center;
        gap: 4px;
        width: 100%;
        border: none;
        border-top: 1px solid var(--divider-color, #e0e0e0);
        background: none;
        color: var(--primary-color);
        padding: 12px 16px;
        text-align: left;
      }
      .pills {
        display: flex;
        gap: 6px;
      }
      .pill {
        display: inline-flex;
        align-items: center;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 16px;
        padding: 5px 12px;
        font-size: 14px;
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color);
      }
      .pill.on {
        border-color: color-mix(in srgb, var(--primary-color) 45%, transparent);
        background: color-mix(in srgb, var(--primary-color) 12%, transparent);
        color: var(--primary-color);
        font-weight: 500;
      }
      .toolbar .pill.select select {
        border: none;
        background: none;
        padding: 0;
        color: inherit;
        font: inherit;
        cursor: pointer;
      }
      .sr {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
      }
      .cal-head {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 16px;
      }
      .cal-head h2 {
        flex: 1;
        text-align: center;
        margin: 0;
        font-size: 18px;
        font-weight: 400;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        border-top: 1px solid var(--divider-color, #e0e0e0);
      }
      .dow {
        text-align: center;
        font-size: 12px;
        color: var(--secondary-text-color);
        padding: 6px 0;
      }
      .day {
        min-height: 96px;
        border-top: 1px solid var(--divider-color, #e0e0e0);
        border-left: 1px solid var(--divider-color, #e0e0e0);
        padding: 4px;
        overflow: hidden;
      }
      .day:nth-child(7n + 1) {
        border-left: none;
      }
      .day.other {
        background: var(--secondary-background-color, #fafafa);
        color: var(--secondary-text-color);
      }
      .day.today .num {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        border-radius: 50%;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .num {
        font-size: 12px;
        margin-bottom: 2px;
      }
      .event {
        display: block;
        width: 100%;
        text-align: left;
        border: none;
        border-radius: 4px;
        padding: 1px 4px;
        margin-top: 2px;
        font-size: 11px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        color: var(--primary-text-color);
        background: color-mix(in srgb, var(--upkeep-upcoming) 18%, transparent);
      }
      .event.overdue {
        background: color-mix(in srgb, var(--upkeep-overdue) 22%, transparent);
      }
      .event.due {
        background: color-mix(in srgb, var(--upkeep-due) 25%, transparent);
      }
      .event.future {
        background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
      }
      .more {
        font-size: 11px;
        color: var(--secondary-text-color);
      }
      .note {
        font-size: 12px;
        padding: 8px 16px;
        margin: 0;
      }
      @media (max-width: 500px) {
        .title {
          font-size: 18px;
          margin-left: 4px;
        }
        .views button {
          padding: 8px 6px;
          font-size: 14px;
        }
      }
      @media (max-width: 760px) {
        .tiles {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .columns {
          grid-template-columns: minmax(0, 1fr);
        }
      }
      @media (max-width: 600px) {
        .day {
          min-height: 64px;
        }
        .event {
          font-size: 10px;
        }
      }
    `];var Pt=["days","weeks","months","years"];function he(i){return{name:i?.name??"",description:i?.description??"",icon:i?.icon??"",schedule_type:i?.schedule_type??"floating",interval_value:i?.interval?.value??1,interval_unit:i?.interval?.unit??"months",start_date:(i?.schedule_type==="floating"?i.next_due:i?.start_date)??i?.start_date??x(),floating_from:i?.last_completed?"done":"due",last_done:i?.last_completed??x(),due_date:i?.due_date??"",warn_days:i?.warn_days??7,notify_upcoming:i?.notify_upcoming??!1,due_time:i?.due_time??"",catch_up:i?.catch_up??!1,area_id:i?.area_id??"",assignees:[...i?.assignees??[]],tags:[...i?.labels??[]]}}var P=class extends f{constructor(){super(...arguments);this.labels=new Map;this.canEdit=!1;this._mode="view";this._draft=he();this._error="";this._busy=!1;this._tagInput="";this._iconOpen=!1;this._notesOpen=!1;this._reminderOpen=!1;this._menuOpen=!1;this._lastRecurring="floating";this._onKey=e=>{e.key==="Escape"&&this._close()};this._dragY=null;this._dragDy=0;this._dragStart=e=>{this._dragY=e.touches[0].clientY,this._dragDy=0;let s=this._sheet();s&&(s.style.transition="none")};this._dragMove=e=>{if(this._dragY===null)return;this._dragDy=Math.max(0,e.touches[0].clientY-this._dragY);let s=this._sheet();s&&(s.style.transform=`translateY(${this._dragDy}px)`),e.preventDefault()};this._dragEnd=()=>{if(this._dragY===null)return;let e=this._sheet(),s=this._dragDy>80;this._dragY=null,e&&(e.style.transition="",e.style.transform=""),s&&this._close()}}connectedCallback(){super.connectedCallback(),this._mode=this.task?"view":"edit",this._draft=he(this.task),this.task&&this.task.schedule_type!=="one_off"&&(this._lastRecurring=this.task.schedule_type),this.task&&this._loadHistory(),window.addEventListener("keydown",this._onKey)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._onKey)}async _loadHistory(){try{this._history=await Ze(this.hass,this.task.id)}catch{this._history=[]}}_close(){this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}))}async _run(e,s=!1){this._busy=!0,this._error="";try{await e(),s?this._close():this.task&&this._loadHistory()}catch(a){this._error=a?.message??String(a)}finally{this._busy=!1}}_set(e,s){this._draft={...this._draft,[e]:s}}_input(e=this._draft){let s=e.schedule_type!=="one_off",a=e.schedule_type==="floating"&&e.floating_from==="done",n={name:e.name.trim(),description:e.description.trim()||null,icon:e.icon.trim()||null,schedule_type:e.schedule_type,interval:s?{value:Number(e.interval_value),unit:e.interval_unit}:null,start_date:s&&!a&&e.start_date||null,due_date:s?null:e.due_date||null,warn_days:Number(e.warn_days),notify_upcoming:e.notify_upcoming,due_time:e.due_time||null,catch_up:e.schedule_type==="fixed"&&e.catch_up,area_id:e.area_id||null,assignees:e.assignees,labels:e.tags};return e.schedule_type==="floating"&&(n.last_completed=a&&e.last_done||null,a&&delete n.start_date),n}_changes(){let e=this._input(he(this.task)),s=this._input(),a={};for(let[n,r]of Object.entries(s))JSON.stringify(r)!==JSON.stringify(e[n])&&(a[n]=r);return a}async _save(e){if(e.preventDefault(),!this._draft.name.trim()){this._error="Give the task a name.";return}if(this._tagInput.trim()&&this._addTag(),this._draft.schedule_type==="floating"&&this._draft.floating_from==="done"){if(!this._draft.last_done){this._error="Enter when it was last done.";return}if(this._draft.last_done>x()){this._error="The last done date can't be in the future.";return}}await this._run(async()=>{if(this.task){let s=this._changes();Object.keys(s).length&&(this.task=await Ke(this.hass,this.task.id,s)),this._mode="view"}else await Ge(this.hass,this._input()),this._close()})}_addTag(){let e=this._tagInput.trim();if(!e)return;let a=[...this.labels.values()].find(n=>n.name.toLowerCase()===e.toLowerCase())?.label_id??e;this._draft.tags.includes(a)||this._set("tags",[...this._draft.tags,a]),this._tagInput=""}_tagName(e){return this.labels.get(e)?.name??e}render(){return o`
      <div class="scrim" @click=${this._close}></div>
      <div class="dialog" @click=${()=>this._menuOpen=!1} role="dialog" aria-modal="true" aria-label=${this.task?.name??"New task"}>
        <div class="grab" aria-hidden="true"
          @touchstart=${this._dragStart} @touchmove=${this._dragMove} @touchend=${this._dragEnd}
          @touchcancel=${this._dragEnd}><span></span></div>
        ${this._mode==="edit"?this._renderEdit():this._renderView()}
      </div>
    `}_sheet(){return this.renderRoot.querySelector(".dialog")}get _fmt(){return k(this.hass.locale)}_renderView(){let e=this.task,s=this._fmt,a=e.area_id?this.hass.areas?.[e.area_id]?.name:void 0,n=S(this.hass),r=!e.archived&&e.status!=="done",l=e.next_due&&e.days_until_due!==null&&Math.abs(e.days_until_due)<14?y(e.next_due,s):"",c=(h,u,m)=>o`<div class="fact"><ha-icon icon=${h}></ha-icon><span class="muted">${u}</span><span>${m}</span></div>`,p=[...r&&e.snoozed_until?[{icon:"mdi:alarm-off",label:"Unsnooze",run:()=>this._run(()=>ie(this.hass,e.id,null))}]:[],...r&&e.schedule_type==="fixed"?[{icon:"mdi:skip-next",label:"Skip this one",run:()=>this._run(()=>Je(this.hass,e.id),!0)}]:[],...this.canEdit?[{icon:e.archived?"mdi:archive-arrow-up-outline":"mdi:archive-outline",label:e.archived?"Restore":"Archive",run:()=>this._run(async()=>{this.task=await Ve(this.hass,e.id,!e.archived)})},{icon:"mdi:delete-outline",label:"Delete",danger:!0,run:()=>{confirm(`Delete "${e.name}" and its history?`)&&this._run(()=>qe(this.hass,e.id),!0)}}]:[]];return o`
      <header class="view-header">
        <div class="bubble s-${e.status}"><ha-icon .icon=${e.icon??"mdi:wrench"}></ha-icon></div>
        <div class="title">
          <h2>${e.name}</h2>
          <div class="due-text s-${e.status}">
            ${de(e,s)}${l?o` <span class="muted">· ${l}</span>`:d}
          </div>
        </div>
        ${this.canEdit?o`<button class="icon-btn" aria-label="Edit" title="Edit"
              @click=${()=>{this._draft=he(this.task),this._mode="edit"}}>
              <ha-icon icon="mdi:pencil-outline"></ha-icon>
            </button>`:d}
        ${p.length?o`<div class="menu-wrap">
              <button class="icon-btn" aria-label="More" title="More" aria-haspopup="menu"
                aria-expanded=${this._menuOpen} @click=${h=>{h.stopPropagation(),this._menuOpen=!this._menuOpen}}>
                <ha-icon icon="mdi:dots-vertical"></ha-icon>
              </button>
              ${this._menuOpen?o`<div class="menu" role="menu">
                    ${p.map(h=>o`<button role="menuitem" class=${h.danger?"danger":""} ?disabled=${this._busy}
                        @click=${()=>{this._menuOpen=!1,h.run()}}>
                        <ha-icon icon=${h.icon}></ha-icon>${h.label}
                      </button>`)}
                  </div>`:d}
            </div>`:d}
        <button class="icon-btn" aria-label="Close" @click=${this._close}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </header>
      <div class="content">
        <div class="facts">
          ${c("mdi:repeat","Schedule",`${it(e)}${e.due_time?`, at ${e.due_time}`:""}`)}
          ${e.last_completed?c("mdi:check-circle-outline","Last done",y(e.last_completed,s)):d}
          ${e.snoozed_until?c("mdi:alarm-snooze","Snoozed until",y(e.snoozed_until,s)):d}
          ${a?c("mdi:sofa-outline","Room",a):d}
          ${e.assignees.length?c("mdi:account-outline","Who",e.assignees.map(h=>b(this.hass,h)??h).join(", ")):d}
          ${e.labels.length?c("mdi:tag-outline","Tags",e.labels.map(h=>this._tagName(h)).join(", ")):d}
          ${e.archived?c("mdi:archive-outline","Archived","Yes"):d}
        </div>
        ${e.description?o`<p class="description">${e.description}</p>`:d}

        <h3>History</h3>
        ${this._history===void 0?o`<p class="muted">Loading…</p>`:this._history.length===0?o`<p class="muted">Not done yet.</p>`:o`<ul class="history">
                ${this._history.map(h=>o`<li>
                    <span>${st(h.completed_at,s)}</span>
                    ${h.completed_by?o`<span class="muted">by ${b(this.hass,h.completed_by)??h.completed_by}</span>`:d}
                    ${h.due_at_completion&&h.completed_at.slice(0,10)>h.due_at_completion?o`<span class="chip">late</span>`:d}
                    ${h.note?o`<div class="muted note">${h.note}</div>`:d}
                  </li>`)}
              </ul>`}
        ${this._error?o`<p class="error">${this._error}</p>`:d}
      </div>
      ${r?o`<footer class="view-footer">
            <button class="btn" ?disabled=${this._busy}
              @click=${()=>this._run(()=>ie(this.hass,e.id,E(x(),1)),!0)}>
              Snooze 1 day
            </button>
            <button class="btn" ?disabled=${this._busy}
              @click=${()=>this._run(()=>ie(this.hass,e.id,E(x(),7)),!0)}>
              Snooze 1 week
            </button>
            <button class="btn primary done" ?disabled=${this._busy}
              @click=${()=>this._run(()=>ae(this.hass,e.id,n?{completed_by:n}:{}),!0)}>
              <ha-icon icon="mdi:check"></ha-icon>Mark done
            </button>
          </footer>`:d}
    `}_summary(){let e=this._draft,s=this._fmt,a=e.due_time?` at ${e.due_time}`:"";if(e.schedule_type==="one_off")return e.due_date?`Due ${y(e.due_date,s)}${a}`:"Once, no due date";let n=nt(Number(e.interval_value)||1,e.interval_unit);if(e.schedule_type==="fixed")return e.start_date?`Every ${n} from ${y(e.start_date,s)}${a}`:`Every ${n}`;let r=e.floating_from==="done"?e.last_done&&le(e.last_done,{value:Number(e.interval_value)||1,unit:e.interval_unit}):e.start_date;return r?`Due ${y(r,s)}${a}, then every ${n} after it's done`:`Every ${n} after it's done`}_inlineDate(e,s,a){return o`<upkeep-date-input class="inline-date" .value=${s} .format=${this._fmt} label=${e}
      @value-changed=${n=>a(n.detail.value)}></upkeep-date-input>`}_setRepeats(e){let s=this._draft;e!==(s.schedule_type!=="one_off")&&(e||(this._lastRecurring=s.schedule_type),this._set("schedule_type",e?this._lastRecurring:"one_off"))}_renderSchedule(){let e=this._draft,s=!!this.task,a=e.schedule_type!=="one_off",n=Number(e.interval_value)||1;return o`<div class="schedule">
      <div class="segmented small" role="radiogroup" aria-label="Repeats">
        ${[{on:!0,label:"Repeats"},{on:!1,label:"Once"}].map(r=>o`<label class=${a===r.on?"selected":""}>
            <input type="radio" name="repeats" .checked=${a===r.on}
              @change=${()=>this._setRepeats(r.on)} />${r.label}
          </label>`)}
      </div>
      ${a?o`<div class="sentence">
              <span>Every</span>
              <input class="num" type="number" min="1" max="1000" aria-label="Every" .value=${String(e.interval_value)}
                @input=${r=>this._set("interval_value",Number(r.target.value))} />
              <select aria-label="Unit"
                @change=${r=>this._set("interval_unit",r.target.value)}>
                ${Pt.map(r=>o`<option value=${r} ?selected=${r===e.interval_unit}>${n===1?r.slice(0,-1):r}</option>`)}
              </select>
              <select aria-label="Counted from"
                @change=${r=>this._set("schedule_type",r.target.value)}>
                <option value="floating" ?selected=${e.schedule_type==="floating"}>after it's done</option>
                <option value="fixed" ?selected=${e.schedule_type==="fixed"}>on a fixed schedule</option>
              </select>
            </div>
            ${e.schedule_type==="floating"?e.floating_from==="done"?o`<div class="sentence">
                    <span>Last done</span>
                    ${this._inlineDate("Last done",e.last_done,r=>this._set("last_done",r))}
                    <button type="button" class="link" @click=${()=>this._set("floating_from","due")}>
                      Set the ${s?"next":"first"} due date instead
                    </button>
                  </div>`:o`<div class="sentence">
                    <span>${s?"Next due":"First due"}</span>
                    ${this._inlineDate("Due",e.start_date,r=>this._set("start_date",r))}
                    <button type="button" class="link" @click=${()=>this._set("floating_from","done")}>
                      I know when it was last done
                    </button>
                  </div>`:o`<div class="sentence">
                    <span>Starting</span>
                    ${this._inlineDate("Starting",e.start_date,r=>this._set("start_date",r))}
                  </div>
                  <label class="check small" title="If several dates are missed, marking it done moves to the next missed date instead of skipping to the future.">
                    <input type="checkbox" .checked=${e.catch_up}
                      @change=${r=>this._set("catch_up",r.target.checked)} />
                    Catch up on missed dates one at a time
                  </label>`}`:o`<div class="sentence">
            <span>Due</span>
            ${this._inlineDate("Due",e.due_date,r=>this._set("due_date",r))}
            <span class="muted">optional</span>
          </div>`}
    </div>`}_renderWho(){let e=this._draft,s=Object.values(this.hass.areas??{}).sort((r,l)=>r.name.localeCompare(l.name)),a=Object.keys(this.hass.states).filter(r=>r.startsWith("person.")).sort((r,l)=>(b(this.hass,r)??r).localeCompare(b(this.hass,l)??l)),n=[...this.labels.values()].filter(r=>!e.tags.includes(r.label_id));return o`<div class="who">
      <span class="section-label">Who &amp; where</span>
      <div class="chips">
        <label class="chip pick ${e.area_id?"set":"add"}">
          <ha-icon icon="mdi:sofa-outline"></ha-icon>
          <select aria-label="Room" @change=${r=>this._set("area_id",r.target.value)}>
            <option value="" ?selected=${!e.area_id}>${e.area_id?"No room":"Room"}</option>
            ${s.map(r=>o`<option value=${r.area_id} ?selected=${r.area_id===e.area_id}>${r.name}</option>`)}
          </select>
        </label>
        ${a.map(r=>{let l=e.assignees.includes(r);return o`<button type="button" class="chip pick ${l?"set":"add"}" aria-pressed=${l}
            @click=${()=>this._set("assignees",l?e.assignees.filter(c=>c!==r):[...e.assignees,r])}>
            <ha-icon icon=${l?"mdi:account":"mdi:account-plus-outline"}></ha-icon>${b(this.hass,r)}
          </button>`})}
        ${e.tags.map(r=>o`<span class="chip pick set">
            <ha-icon icon="mdi:tag-outline"></ha-icon>${this._tagName(r)}${this.labels.has(r)?d:o`<em>&nbsp;(new)</em>`}
            <button type="button" class="chip-x" aria-label="Remove ${this._tagName(r)}"
              @click=${()=>this._set("tags",e.tags.filter(l=>l!==r))}>×</button>
          </span>`)}
        <span class="chip pick add tag-input">
          <ha-icon icon="mdi:tag-plus-outline"></ha-icon>
          <input list="upkeep-labels" placeholder="tag" aria-label="Add a tag" .value=${this._tagInput}
            @input=${r=>this._tagInput=r.target.value}
            @change=${()=>this._addTag()}
            @keydown=${r=>{r.key==="Enter"&&(r.preventDefault(),this._addTag())}} />
          <datalist id="upkeep-labels">
            ${n.map(r=>o`<option value=${r.name}></option>`)}
          </datalist>
        </span>
      </div>
    </div>`}_renderReminder(){let e=this._draft,s=[`Reminder at ${e.due_time||"12:00"}`,`coming up ${e.warn_days} day${Number(e.warn_days)===1?"":"s"} before`];return e.notify_upcoming&&s.push("notifies early"),o`<details class="reminder" ?open=${this._reminderOpen}
      @toggle=${a=>this._reminderOpen=a.target.open}>
      <summary>
        <ha-icon icon="mdi:bell-outline"></ha-icon>
        <span><b>${s[0]}</b> · ${s.slice(1).join(" \xB7 ")}</span>
        <ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
      </summary>
      <div class="reminder-body">
        <div class="sentence">
          <span>At</span>
          <input type="time" aria-label="Time" .value=${e.due_time}
            @input=${a=>this._set("due_time",a.target.value)} />
          <span>on the day</span>
          ${e.due_time?o`<button type="button" class="link" @click=${()=>this._set("due_time","")}>Use midday</button>`:o`<span class="muted">(empty = 12:00)</span>`}
        </div>
        <div class="sentence">
          <span>Coming up</span>
          <input class="num" type="number" min="0" max="365" aria-label="Days before it's due" .value=${String(e.warn_days)}
            @input=${a=>this._set("warn_days",Number(a.target.value))} />
          <span>days before</span>
        </div>
        <label class="check">
          <input type="checkbox" .checked=${e.notify_upcoming}
            @change=${a=>this._set("notify_upcoming",a.target.checked)} />
          Also send a phone notification when it's coming up
        </label>
      </div>
    </details>`}_renderEdit(){let e=this._draft,s=this._notesOpen||!!e.description;return o`
      <form @submit=${this._save}>
        <header class="edit-header">
          <button type="button" class="icon-choice" aria-label="Choose icon" title="Choose icon"
            aria-expanded=${this._iconOpen} @click=${()=>this._iconOpen=!this._iconOpen}>
            <ha-icon .icon=${e.icon||"mdi:wrench"}></ha-icon>
            <span class="pencil"><ha-icon icon="mdi:pencil"></ha-icon></span>
          </button>
          <input class="name" required aria-label="Name" .value=${e.name}
            placeholder=${this.task?"Task name":"What needs doing?"}
            @input=${a=>this._set("name",a.target.value)} />
          <button type="button" class="icon-btn" aria-label="Close" @click=${this._close}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </header>
        <div class="content form">
          ${this._iconOpen?o`<upkeep-icon-picker .value=${e.icon}
                @value-changed=${a=>this._set("icon",a.detail.value)}></upkeep-icon-picker>`:d}
          ${this._renderSchedule()}
          ${this._renderWho()}
          ${this._renderReminder()}
          ${s?o`<textarea rows="3" aria-label="Notes" placeholder="Notes" .value=${e.description}
                @input=${a=>this._set("description",a.target.value)}></textarea>`:o`<button type="button" class="link add-notes" @click=${()=>this._notesOpen=!0}>+ Add notes</button>`}
          ${this._error?o`<p class="error">${this._error}</p>`:d}
        </div>
        <footer class="edit-footer">
          <span class="summary">${this._summary()}</span>
          <span class="buttons">
            <button type="button" class="btn" @click=${()=>this.task?this._mode="view":this._close()}>Cancel</button>
            <button type="submit" class="btn primary" ?disabled=${this._busy}>${this.task?"Save":"Add task"}</button>
          </span>
        </footer>
      </form>
    `}};P.properties={hass:{attribute:!1},task:{attribute:!1},labels:{attribute:!1},canEdit:{type:Boolean,attribute:"can-edit"},_mode:{state:!0},_draft:{state:!0},_history:{state:!0},_error:{state:!0},_busy:{state:!0},_tagInput:{state:!0},_iconOpen:{state:!0},_notesOpen:{state:!0},_reminderOpen:{state:!0},_menuOpen:{state:!0}},P.styles=[A,_`
      :host {
        position: fixed;
        inset: 0;
        z-index: 8;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .scrim {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.4);
      }
      .dialog {
        position: relative;
        background: var(--card-background-color, var(--primary-background-color, #fff));
        color: var(--primary-text-color);
        border-radius: var(--ha-dialog-border-radius, 24px);
        width: min(560px, 100vw);
        max-height: min(90vh, 100%);
        display: flex;
        flex-direction: column;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
      }
      form {
        display: flex;
        flex-direction: column;
        min-height: 0;
        flex: 1;
      }
      .grab {
        display: none;
      }
      /* Phones: a bottom sheet that only grows as tall as its content and
         always leaves a strip of dimmed page above it (tap it to close), so
         the header never ends up under the status bar or notch. */
      @media (max-width: 600px) {
        :host {
          align-items: flex-end;
        }
        .dialog {
          width: 100vw;
          max-height: calc(100% - 64px - env(safe-area-inset-top, 0px));
          max-height: calc(100dvh - 64px - env(safe-area-inset-top, 0px));
          border-radius: 20px 20px 0 0;
          padding-bottom: env(safe-area-inset-bottom, 0px);
          transition: transform 0.2s ease;
          animation: sheet-up 0.22s ease-out;
        }
        .grab {
          display: flex;
          justify-content: center;
          padding: 8px 0 2px;
          touch-action: none;
          cursor: grab;
        }
        .grab span {
          width: 36px;
          height: 4px;
          border-radius: 2px;
          background: var(--divider-color, rgba(127, 127, 127, 0.4));
        }
        .edit-header {
          padding-top: 6px;
        }
        footer {
          padding-bottom: 12px;
        }
      }
      @keyframes sheet-up {
        from {
          transform: translateY(40%);
          opacity: 0.4;
        }
      }
      header {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 16px 16px 8px 24px;
      }
      header h2 {
        flex: 1;
        margin: 0;
        font-size: 22px;
        font-weight: 400;
      }
      .content {
        padding: 8px 24px 16px;
        overflow-y: auto;
        flex: 1;
      }
      footer {
        display: flex;
        gap: 8px;
        padding: 12px 24px 20px;
        border-top: 1px solid var(--divider-color, #e0e0e0);
      }
      .grow {
        flex: 1;
      }
      .facts {
        display: grid;
        gap: 10px;
        padding: 14px 16px;
        border-radius: 16px;
        background: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
      }
      .description {
        white-space: pre-wrap;
      }
      .view-header {
        align-items: flex-start;
        gap: 14px;
        padding-top: 20px;
      }
      .view-header .icon-btn {
        margin-top: 2px;
      }
      .view-header .bubble {
        --tint: var(--upkeep-ok);
        flex: none;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--tint);
        background: color-mix(in srgb, var(--tint) 16%, transparent);
        --mdc-icon-size: 24px;
      }
      .bubble.s-overdue {
        --tint: var(--upkeep-overdue);
      }
      .bubble.s-due {
        --tint: var(--upkeep-due);
      }
      .bubble.s-upcoming {
        --tint: var(--upkeep-upcoming);
      }
      .bubble.s-snoozed,
      .bubble.s-done {
        --tint: var(--upkeep-muted);
      }
      .view-header .title {
        flex: 1;
        min-width: 0;
      }
      .view-header h2 {
        font-size: 20px;
        line-height: 1.25;
        overflow-wrap: anywhere;
      }
      .view-header .due-text {
        font-size: 14px;
        margin-top: 2px;
        white-space: normal;
      }
      .view-header .due-text .muted {
        font-weight: 400;
      }
      .menu-wrap {
        position: relative;
      }
      .menu {
        position: absolute;
        right: 0;
        top: 44px;
        z-index: 2;
        min-width: 180px;
        padding: 6px 0;
        border-radius: 12px;
        background: var(--card-background-color, var(--primary-background-color, #fff));
        box-shadow: 0 6px 24px rgba(0, 0, 0, 0.3);
        border: 1px solid var(--divider-color);
      }
      .menu button {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        padding: 10px 16px;
        border: none;
        background: none;
        color: var(--primary-text-color);
        text-align: left;
        --mdc-icon-size: 20px;
      }
      .menu button ha-icon {
        color: var(--secondary-text-color);
      }
      .menu button:hover {
        background: var(--secondary-background-color);
      }
      .menu button.danger,
      .menu button.danger ha-icon {
        color: var(--error-color, #db4437);
      }
      .facts .fact {
        display: grid;
        grid-template-columns: 24px 104px 1fr;
        align-items: center;
        gap: 8px;
        --mdc-icon-size: 18px;
      }
      .fact ha-icon {
        color: var(--secondary-text-color);
      }
      .view-footer {
        flex-wrap: wrap;
        justify-content: flex-end;
      }
      .view-footer .done {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 6px 18px;
        --mdc-icon-size: 18px;
      }
      @media (max-width: 600px) {
        .view-footer .btn {
          flex: 1 1 0;
          padding: 6px 8px;
        }
        .view-footer .done {
          order: -1;
          flex-basis: 100%;
          min-height: 44px;
        }
      }
      h3 {
        font-size: 14px;
        font-weight: 500;
        margin: 24px 0 8px;
        color: var(--secondary-text-color);
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .history {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      .history li {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 6px 0;
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
      }
      .history .note {
        flex-basis: 100%;
      }
      .error {
        color: var(--error-color, #db4437);
      }
      .form {
        display: flex;
        flex-direction: column;
        gap: 18px;
      }
      input:not([type="checkbox"]):not([type="radio"]),
      select,
      textarea {
        font: inherit;
        color: var(--primary-text-color);
        background: var(--input-fill-color, var(--secondary-background-color, #f5f5f5));
        border: none;
        border-bottom: 1px solid var(--input-idle-line-color, var(--divider-color, #949494));
        border-radius: 8px 8px 0 0;
        padding: 8px 12px;
        min-height: 24px;
      }
      input:focus,
      select:focus,
      textarea:focus {
        outline: none;
        border-bottom: 2px solid var(--primary-color);
      }
      .edit-header {
        padding: 20px 16px 4px 24px;
        gap: 14px;
      }
      .icon-choice {
        position: relative;
        flex-shrink: 0;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        border: none;
        cursor: pointer;
        color: var(--primary-color);
        background: color-mix(in srgb, var(--primary-color) 14%, transparent);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .icon-choice .pencil {
        position: absolute;
        right: -2px;
        bottom: -2px;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: var(--card-background-color, #fff);
        color: var(--secondary-text-color);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        --mdc-icon-size: 12px;
      }
      .edit-header input.name {
        flex: 1;
        min-width: 0;
        font-size: 22px;
        background: none;
        border-radius: 0;
        padding: 8px 0;
        border-bottom: 2px solid var(--primary-color);
      }
      .schedule {
        display: flex;
        flex-direction: column;
        gap: 12px;
        align-items: flex-start;
      }
      .sentence {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }
      .sentence input.num {
        width: 64px;
        box-sizing: border-box;
      }
      .sentence input[type="time"] {
        width: 120px;
      }
      .inline-date {
        width: 190px;
      }
      .link {
        border: none;
        background: none;
        padding: 4px 0;
        cursor: pointer;
        font: inherit;
        font-size: 14px;
        color: var(--primary-color);
      }
      .add-notes {
        align-self: flex-start;
      }
      .section-label {
        display: block;
        font-size: 12px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--secondary-text-color);
        margin-bottom: 8px;
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .chip.pick {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        border-radius: 16px;
        padding: 4px 12px;
        font: inherit;
        font-size: 14px;
        cursor: pointer;
        color: var(--primary-text-color);
        border: 1px solid var(--divider-color, #ddd);
        background: none;
        --mdc-icon-size: 18px;
      }
      .chip.pick.set {
        background: color-mix(in srgb, var(--primary-color) 10%, transparent);
        border-color: color-mix(in srgb, var(--primary-color) 35%, transparent);
      }
      .chip.pick.add {
        border-style: dashed;
        color: var(--secondary-text-color);
      }
      .chip.pick select,
      .chip.pick input {
        background: none;
        border: none;
        padding: 2px 0;
        min-height: 0;
        font-size: 14px;
        color: inherit;
        cursor: pointer;
      }
      .tag-input input {
        width: 60px;
        cursor: text;
      }
      .tag-input:focus-within input {
        width: 140px;
      }
      .chip-x {
        border: none;
        background: none;
        color: inherit;
        padding: 0 0 0 4px;
        font-size: 15px;
        cursor: pointer;
      }
      .reminder {
        border-radius: 12px;
        background: var(--secondary-background-color, #f5f5f5);
      }
      .reminder summary {
        list-style: none;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px 14px;
        cursor: pointer;
        font-size: 14px;
        color: var(--secondary-text-color);
      }
      .reminder summary::-webkit-details-marker {
        display: none;
      }
      .reminder summary b {
        font-weight: 500;
        color: var(--primary-text-color);
      }
      .reminder summary span {
        flex: 1;
      }
      .reminder[open] .chevron {
        transform: rotate(180deg);
      }
      .reminder-body {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 0 14px 14px;
      }
      .reminder-body input:not([type="checkbox"]) {
        background: var(--card-background-color, #fff);
      }
      .segmented {
        display: inline-flex;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 20px;
        overflow: hidden;
        position: relative;
        flex-shrink: 0;
      }
      .segmented label {
        text-align: center;
        padding: 6px 18px;
        font-size: 14px;
        cursor: pointer;
      }
      .segmented label + label {
        border-left: 1px solid var(--divider-color, #e0e0e0);
      }
      .segmented label.selected {
        background: color-mix(in srgb, var(--primary-color) 18%, transparent);
        font-weight: 500;
      }
      .segmented input {
        position: absolute;
        opacity: 0;
        pointer-events: none;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 32px;
        font-size: 14px;
      }
      .check.small {
        font-size: 13px;
        color: var(--secondary-text-color);
        min-height: 24px;
      }
      textarea {
        resize: vertical;
      }
      .edit-footer {
        align-items: center;
        flex-wrap: wrap;
      }
      .summary {
        flex: 1 1 200px;
        font-size: 13px;
        color: var(--secondary-text-color);
        line-height: 1.35;
      }
      .buttons {
        display: flex;
        gap: 8px;
        margin-left: auto;
      }
    `];var R=class extends f{constructor(){super(...arguments);this.labels=new Map;this.compact=!1;this.emphasis=!1;this.hideDue=!1;this._busy=!1}_open(){this.dispatchEvent(new CustomEvent("upkeep-open-task",{detail:{taskId:this.task.id},bubbles:!0,composed:!0}))}async _done(e){e.stopPropagation(),this._busy=!0;try{let s=S(this.hass);await ae(this.hass,this.task.id,s?{completed_by:s}:{})}finally{this._busy=!1}}_details(){let e=this.task,s=(r,l)=>this.groupBy===r&&(r==="area"||this.groupKey===l),a=[];if(e.area_id&&!s("area",e.area_id)){let r=this.hass.areas?.[e.area_id]?.name;r&&a.push(r)}for(let r of e.assignees){let l=!s("person",r)&&b(this.hass,r);l&&a.push(l)}for(let r of e.labels){let l=!s("label",r)&&this.labels.get(r);l&&a.push(l.name)}let n=oe(e.interval);return n&&a.push(n.toLowerCase()),a.join(" \xB7 ")}render(){let e=this.task,s=e.status!=="done"&&!e.archived,a=this.compact?"":this._details(),n=de(e,k(this.hass.locale));return e.due_time&&(e.status==="due"||e.days_until_due===1)&&(n+=` ${e.due_time}`),o`
      <div class="row s-${e.status}" @click=${this._open} role="button" tabindex="0"
        @keydown=${r=>r.key==="Enter"&&this._open()}>
        <div class="bubble s-${e.status}">
          <ha-icon .icon=${e.icon??"mdi:wrench"}></ha-icon>
        </div>
        <div class="main">
          <div class="name">${e.name}</div>
          ${a?o`<div class="meta">${a}</div>`:d}
          ${this.hideDue?d:o`<div class="due-under s-${e.status}">${n}</div>`}
        </div>
        ${this.hideDue?d:o`<div class="due s-${e.status}">${n}</div>`}
        ${s?this.emphasis?o`<button class="done" ?disabled=${this._busy} aria-label="Mark ${e.name} done"
                @click=${this._done}><ha-icon icon="mdi:check"></ha-icon><span>Done</span></button>`:o`<button class="check" title="Mark done" aria-label="Mark ${e.name} done"
                ?disabled=${this._busy} @click=${this._done}><ha-icon icon="mdi:check"></ha-icon></button>`:d}
      </div>
    `}};R.properties={hass:{attribute:!1},task:{attribute:!1},labels:{attribute:!1},compact:{type:Boolean},emphasis:{type:Boolean},hideDue:{type:Boolean,attribute:"hide-due"},groupBy:{attribute:!1},groupKey:{attribute:!1},_busy:{state:!0}},R.styles=[A,_`
      :host {
        display: block;
        container-type: inline-size;
      }
      .due-under {
        display: none;
        font-size: 13px;
        margin-top: 2px;
        color: var(--secondary-text-color);
      }
      .due-under.s-overdue,
      .due-under.s-due {
        color: var(--tint);
        font-weight: 500;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 10px 16px;
        cursor: pointer;
        min-height: 48px;
      }
      .row:hover {
        background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      }
      .bubble {
        --tint: var(--upkeep-ok);
        flex: none;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--tint);
        background: color-mix(in srgb, var(--tint) 14%, transparent);
        --mdc-icon-size: 20px;
      }
      .s-overdue {
        --tint: var(--upkeep-overdue);
      }
      .s-due {
        --tint: var(--upkeep-due);
      }
      .s-upcoming {
        --tint: var(--upkeep-upcoming);
      }
      .s-snoozed,
      .s-done {
        --tint: var(--upkeep-muted);
      }
      .main {
        flex: 1;
        min-width: 0;
      }
      .name,
      .meta {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .meta {
        font-size: 13px;
        color: var(--secondary-text-color);
        margin-top: 2px;
      }
      .row.s-done .name {
        text-decoration: line-through;
        color: var(--secondary-text-color);
      }
      .due {
        flex: none;
        font-size: 13px;
        color: var(--secondary-text-color);
        white-space: nowrap;
      }
      .due.s-overdue,
      .due.s-due {
        --tint: var(--upkeep-overdue);
        color: var(--tint);
        font-weight: 500;
        padding: 3px 10px;
        border-radius: 12px;
        background: color-mix(in srgb, var(--tint) 12%, transparent);
      }
      .due.s-due {
        --tint: var(--upkeep-due);
      }
      .done {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        border: none;
        border-radius: 18px;
        padding: 6px 14px 6px 10px;
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        font-weight: 500;
        --mdc-icon-size: 18px;
      }
      .check {
        flex: none;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: 1px solid var(--divider-color, #ddd);
        background: none;
        color: var(--primary-color);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        --mdc-icon-size: 18px;
      }
      .check:hover {
        background: color-mix(in srgb, var(--primary-color) 10%, transparent);
      }
      /* Narrow rows (phones, small cards): due text moves under the name. */
      @container (max-width: 480px) {
        .row > .due {
          display: none;
        }
        .due-under {
          display: block;
        }
        .done span {
          display: none;
        }
        .done {
          padding: 6px 8px;
        }
      }
    `];function F(i,t){customElements.get(i)||customElements.define(i,t)}F("upkeep-date-input",I);F("upkeep-icon-picker",H);F("upkeep-task-row",R);F("upkeep-task-dialog",P);F("upkeep-panel",U);F("upkeep-card",N);var vt=window.customCards??=[];vt.some(i=>i.type==="upkeep-card")||vt.push({type:"upkeep-card",name:"Upkeep",description:"Home maintenance tasks that are due, with one-tap Done.",preview:!1,documentationURL:"https://github.com/KawOwio/ha-upkeep"});console.info(`%c UPKEEP %c ${ue} `,"background:#03a9f4;color:#fff","");
