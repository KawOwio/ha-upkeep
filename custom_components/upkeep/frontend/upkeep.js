var Q=globalThis,X=Q.ShadowRoot&&(Q.ShadyCSS===void 0||Q.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,de=Symbol(),Se=new WeakMap,Y=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==de)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(X&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=Se.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&Se.set(e,t))}return t}toString(){return this.cssText}},Ee=a=>new Y(typeof a=="string"?a:a+"",void 0,de),_=(a,...t)=>{let e=a.length===1?a[0]:t.reduce((s,i,r)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+a[r+1],a[0]);return new Y(e,a,de)},Te=(a,t)=>{if(X)a.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=Q.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,a.appendChild(s)}},ue=X?a=>a:a=>a instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return Ee(e)})(a):a;var{is:ft,defineProperty:_t,getOwnPropertyDescriptor:vt,getOwnPropertyNames:bt,getOwnPropertySymbols:yt,getPrototypeOf:xt}=Object,ee=globalThis,Ae=ee.trustedTypes,$t=Ae?Ae.emptyScript:"",kt=ee.reactiveElementPolyfillSupport,j=(a,t)=>a,he={toAttribute(a,t){switch(t){case Boolean:a=a?$t:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,t){let e=a;switch(t){case Boolean:e=a!==null;break;case Number:e=a===null?null:Number(a);break;case Object:case Array:try{e=JSON.parse(a)}catch{e=null}}return e}},De=(a,t)=>!ft(a,t),Ce={attribute:!0,type:String,converter:he,reflect:!1,useDefault:!1,hasChanged:De};Symbol.metadata??=Symbol("metadata"),ee.litPropertyMetadata??=new WeakMap;var x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Ce){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&_t(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:r}=vt(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let n=i?.call(this);r?.call(this,o),this.requestUpdate(t,n,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Ce}static _$Ei(){if(this.hasOwnProperty(j("elementProperties")))return;let t=xt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(j("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(j("properties"))){let e=this.properties,s=[...bt(e),...yt(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(ue(i))}else t!==void 0&&e.push(ue(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Te(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let r=(s.converter?.toAttribute!==void 0?s.converter:he).toAttribute(e,s.type);this._$Em=t,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let r=s.getPropertyOptions(i),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:he;this._$Em=i;let n=o.fromAttribute(e,r.type);this[i]=n??this._$Ej?.get(i)??n,this._$Em=null}}requestUpdate(t,e,s,i=!1,r){if(t!==void 0){let o=this.constructor;if(i===!1&&(r=this[t]),s??=o.getPropertyOptions(t),!((s.hasChanged??De)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:r},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),r!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,r]of s){let{wrapped:o}=r,n=this[i];o!==!0||this._$AL.has(i)||n===void 0||this.C(i,void 0,r,n)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[j("elementProperties")]=new Map,x[j("finalized")]=new Map,kt?.({ReactiveElement:x}),(ee.reactiveElementVersions??=[]).push("2.1.2");var ye=globalThis,Me=a=>a,te=ye.trustedTypes,Le=te?te.createPolicy("lit-html",{createHTML:a=>a}):void 0,Pe="$lit$",k=`lit$${Math.random().toFixed(9).slice(2)}$`,ze="?"+k,wt=`<${ze}>`,A=document,G=()=>A.createComment(""),K=a=>a===null||typeof a!="object"&&typeof a!="function",xe=Array.isArray,St=a=>xe(a)||typeof a?.[Symbol.iterator]=="function",me=`[ 	
\f\r]`,W=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ie=/-->/g,Ne=/>/g,E=RegExp(`>|${me}(?:([^\\s"'>=/]+)(${me}*=${me}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),He=/'/g,Ue=/"/g,Re=/^(?:script|style|textarea|title)$/i,$e=a=>(t,...e)=>({_$litType$:a,strings:t,values:e}),c=$e(1),Bt=$e(2),Yt=$e(3),C=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),Oe=new WeakMap,T=A.createTreeWalker(A,129);function Fe(a,t){if(!xe(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Le!==void 0?Le.createHTML(t):t}var Et=(a,t)=>{let e=a.length-1,s=[],i,r=t===2?"<svg>":t===3?"<math>":"",o=W;for(let n=0;n<e;n++){let l=a[n],d,u,h=-1,b=0;for(;b<l.length&&(o.lastIndex=b,u=o.exec(l),u!==null);)b=o.lastIndex,o===W?u[1]==="!--"?o=Ie:u[1]!==void 0?o=Ne:u[2]!==void 0?(Re.test(u[2])&&(i=RegExp("</"+u[2],"g")),o=E):u[3]!==void 0&&(o=E):o===E?u[0]===">"?(o=i??W,h=-1):u[1]===void 0?h=-2:(h=o.lastIndex-u[2].length,d=u[1],o=u[3]===void 0?E:u[3]==='"'?Ue:He):o===Ue||o===He?o=E:o===Ie||o===Ne?o=W:(o=E,i=void 0);let m=o===E&&a[n+1].startsWith("/>")?" ":"";r+=o===W?l+wt:h>=0?(s.push(d),l.slice(0,h)+Pe+l.slice(h)+k+m):l+k+(h===-2?n:m)}return[Fe(a,r+(a[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},q=class a{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let r=0,o=0,n=t.length-1,l=this.parts,[d,u]=Et(t,e);if(this.el=a.createElement(d,s),T.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=T.nextNode())!==null&&l.length<n;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(Pe)){let b=u[o++],m=i.getAttribute(h).split(k),f=/([.?@])?(.*)/.exec(b);l.push({type:1,index:r,name:f[2],strings:m,ctor:f[1]==="."?fe:f[1]==="?"?_e:f[1]==="@"?ve:I}),i.removeAttribute(h)}else h.startsWith(k)&&(l.push({type:6,index:r}),i.removeAttribute(h));if(Re.test(i.tagName)){let h=i.textContent.split(k),b=h.length-1;if(b>0){i.textContent=te?te.emptyScript:"";for(let m=0;m<b;m++)i.append(h[m],G()),T.nextNode(),l.push({type:2,index:++r});i.append(h[b],G())}}}else if(i.nodeType===8)if(i.data===ze)l.push({type:2,index:r});else{let h=-1;for(;(h=i.data.indexOf(k,h+1))!==-1;)l.push({type:7,index:r}),h+=k.length-1}r++}}static createElement(t,e){let s=A.createElement("template");return s.innerHTML=t,s}};function L(a,t,e=a,s){if(t===C)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,r=K(t)?void 0:t._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(a),i._$AT(a,e,s)),s!==void 0?(e._$Co??=[])[s]=i:e._$Cl=i),i!==void 0&&(t=L(a,i._$AS(a,t.values),i,s)),t}var ge=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??A).importNode(e,!0);T.currentNode=i;let r=T.nextNode(),o=0,n=0,l=s[0];for(;l!==void 0;){if(o===l.index){let d;l.type===2?d=new V(r,r.nextSibling,this,t):l.type===1?d=new l.ctor(r,l.name,l.strings,this,t):l.type===6&&(d=new be(r,this,t)),this._$AV.push(d),l=s[++n]}o!==l?.index&&(r=T.nextNode(),o++)}return T.currentNode=A,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},V=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=L(this,t,e),K(t)?t===p||t==null||t===""?(this._$AH!==p&&this._$AR(),this._$AH=p):t!==this._$AH&&t!==C&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):St(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==p&&K(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=q.createElement(Fe(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let r=new ge(i,this),o=r.u(this.options);r.p(e),this.T(o),this._$AH=r}}_$AC(t){let e=Oe.get(t.strings);return e===void 0&&Oe.set(t.strings,e=new q(t)),e}k(t){xe(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let r of t)i===e.length?e.push(s=new a(this.O(G()),this.O(G()),this,this.options)):s=e[i],s._$AI(r),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=Me(t).nextSibling;Me(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},I=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,r){this.type=1,this._$AH=p,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=p}_$AI(t,e=this,s,i){let r=this.strings,o=!1;if(r===void 0)t=L(this,t,e,0),o=!K(t)||t!==this._$AH&&t!==C,o&&(this._$AH=t);else{let n=t,l,d;for(t=r[0],l=0;l<r.length-1;l++)d=L(this,n[s+l],e,l),d===C&&(d=this._$AH[l]),o||=!K(d)||d!==this._$AH[l],d===p?t=p:t!==p&&(t+=(d??"")+r[l+1]),this._$AH[l]=d}o&&!i&&this.j(t)}j(t){t===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},fe=class extends I{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===p?void 0:t}},_e=class extends I{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==p)}},ve=class extends I{constructor(t,e,s,i,r){super(t,e,s,i,r),this.type=5}_$AI(t,e=this){if((t=L(this,t,e,0)??p)===C)return;let s=this._$AH,i=t===p&&s!==p||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==p&&(s===p||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},be=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){L(this,t)}};var Tt=ye.litHtmlPolyfillSupport;Tt?.(q,V),(ye.litHtmlVersions??=[]).push("3.3.3");var Be=(a,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let r=e?.renderBefore??null;s._$litPart$=i=new V(t.insertBefore(G(),r),r,void 0,e??{})}return i._$AI(a),i};var ke=globalThis,g=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Be(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return C}};g._$litElement$=!0,g.finalized=!0,ke.litElementHydrateSupport?.({LitElement:g});var At=ke.litElementPolyfillSupport;At?.({LitElement:g});(ke.litElementVersions??=[]).push("4.2.2");function se(a,t){let e=new Map;return a.connection.subscribeMessage(s=>{if(s.action==="initial"){e.clear();for(let i of s.tasks)e.set(i.id,i)}else s.action==="removed"?e.delete(s.task.id):e.set(s.task.id,s.task);t([...e.values()])},{type:"upkeep/tasks/subscribe"})}var Ye=(a,t)=>a.callWS({type:"upkeep/tasks/create",...t}),je=(a,t,e)=>a.callWS({type:"upkeep/tasks/update",task_id:t,...e}),We=(a,t)=>a.callWS({type:"upkeep/tasks/delete",task_id:t}),Ge=(a,t,e=!0)=>a.callWS({type:"upkeep/tasks/archive",task_id:t,archived:e}),ae=(a,t,e={})=>a.callWS({type:"upkeep/tasks/complete",task_id:t,...e}),ie=(a,t,e)=>a.callWS({type:"upkeep/tasks/snooze",task_id:t,until:e}),Ke=(a,t)=>a.callWS({type:"upkeep/tasks/skip",task_id:t}),qe=async(a,t)=>(await a.callWS({type:"upkeep/tasks/history",task_id:t})).history,Ve=async a=>(await a.callWS({type:"upkeep/version"})).version;async function re(a){try{return await a.callWS({type:"config/label_registry/list"})}catch{return[]}}var w=_`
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
`;var Je=new Date(2020,11,31);function S(a){let t=a?.date_format==="system"?void 0:a?.language,e;try{e=new Intl.DateTimeFormat(t,{year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(Je)}catch{e=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(Je)}let s=e.find(o=>o.type==="literal")?.value.trim()||"/",i=a?.date_format,r;if(i==="DMY"||i==="MDY"||i==="YMD")r=i;else{let o=e.filter(n=>n.type==="day"||n.type==="month"||n.type==="year").map(n=>n.type[0].toUpperCase()).join("");r=o==="MDY"||o==="YMD"?o:"DMY"}return{order:r,separator:s,language:t}}var y=a=>String(a).padStart(2,"0");function Ze(a){let[t,e,s]=a.split("-").map(Number);return[t,e,s]}function J(a,t){let[e,s,i]=Ze(a),r=t.separator;switch(t.order){case"DMY":return`${y(i)}${r}${y(s)}${r}${e}`;case"MDY":return`${y(s)}${r}${y(i)}${r}${e}`;case"YMD":return`${e}${r}${y(s)}${r}${y(i)}`}}function we(a){let t=a.separator;return{DMY:`DD${t}MM${t}YYYY`,MDY:`MM${t}DD${t}YYYY`,YMD:`YYYY${t}MM${t}DD`}[a.order]}function Qe(a,t){let e=a.trim().split(/[^0-9]+/).filter(Boolean).map(Number);if(e.length!==3)return null;let s,i,r;switch(t.order){case"DMY":[s,i,r]=e;break;case"MDY":[i,s,r]=e;break;case"YMD":[r,i,s]=e;break}r<100&&(r+=2e3);let o=new Date(Date.UTC(r,i-1,s));return o.getUTCFullYear()!==r||o.getUTCMonth()!==i-1||o.getUTCDate()!==s?null:`${r}-${y(i)}-${y(s)}`}function N(a,t,e=new Date){let[s,i,r]=Ze(a);if(t.order==="YMD")return J(a,t);let o;try{o=new Intl.DateTimeFormat(t.language,{month:"short"}).format(new Date(s,i-1,r))}catch{o=new Intl.DateTimeFormat(void 0,{month:"short"}).format(new Date(s,i-1,r))}let n=s===e.getFullYear()?"":` ${s}`;return t.order==="DMY"?`${r} ${o}${n}`:`${o} ${r}${n?`,${n}`:""}`}function Xe(a,t){let e=new Date(a),s=`${e.getFullYear()}-${y(e.getMonth()+1)}-${y(e.getDate())}`,i;try{i=e.toLocaleTimeString(t.language,{hour:"2-digit",minute:"2-digit"})}catch{i=e.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})}return`${J(s,t)} ${i}`}var ne=["overdue","due","upcoming","ok","snoozed","done"],Ct={overdue:"Overdue",due:"Due today",upcoming:"Coming up",ok:"Later",snoozed:"Snoozed",done:"Done"},Z="\uFFFF";function Dt(a,t){let e=ne.indexOf(a.status)-ne.indexOf(t.status);if(e!==0)return e;let s=(a.next_due??"9999")<(t.next_due??"9999")?-1:(a.next_due??"9999")>(t.next_due??"9999")?1:0;return s!==0?s:a.name.localeCompare(t.name)}function oe(a,t,e){let s=new Map,i=(o,n,l)=>{let d=s.get(o);d||(d={key:o,title:n,tasks:[]},s.set(o,d)),d.tasks.push(l)};for(let o of a)switch(t){case"none":i("all","All tasks",o);break;case"status":i(o.status,Ct[o.status],o);break;case"area":{let n=o.area_id?e.areaName(o.area_id):void 0;o.area_id&&n?i(o.area_id,n,o):i(Z,"No room",o);break}case"person":{let n=o.assignees.filter(l=>e.personName(l));n.length||i(Z,"Unassigned",o);for(let l of n)i(l,e.personName(l),o);break}case"label":{let n=o.labels.map(l=>e.label(l)).filter(l=>!!l);n.length||i(Z,"No tag",o);for(let l of n)i(l.label_id,l.name,o);break}}let r=[...s.values()];for(let o of r)o.tasks.sort(Dt);return t==="status"?r.sort((o,n)=>ne.indexOf(o.key)-ne.indexOf(n.key)):r.sort((o,n)=>o.key===Z?1:n.key===Z?-1:o.title.localeCompare(n.title)),r}var Mt=(a,t)=>`${a} ${t}${a===1?"":"s"}`;function et(a){if(!a)return"";let t=a.unit.replace(/s$/,"");return a.value===1?`Every ${t}`:`Every ${a.value} ${a.unit}`}function le(a,t=S()){if(a.status==="done")return"Done";if(a.status==="snoozed"&&a.snoozed_until)return`Snoozed until ${N(a.snoozed_until,t)}`;let e=a.days_until_due;return e===null||a.next_due===null?"No due date":e<0?`${Mt(-e,"day")} overdue`:e===0?"Today":e===1?"Tomorrow":e<14?`In ${e} days`:N(a.next_due,t)}function at(a){switch(a.schedule_type){case"floating":return`${et(a.interval)} after done`;case"fixed":return`${et(a.interval)}, on schedule`;case"one_off":return"One-off"}}function D(a){let t=a.user?.id;if(t)return Object.values(a.states).find(e=>e.entity_id.startsWith("person.")&&e.attributes.user_id===t)?.entity_id}function v(a,t){let e=a.states[t];return e?e.attributes.friendly_name??t:void 0}function $(){let a=new Date,t=e=>String(e).padStart(2,"0");return`${a.getFullYear()}-${t(a.getMonth()+1)}-${t(a.getDate())}`}function M(a,t){let[e,s,i]=a.split("-").map(Number),r=new Date(e,s-1,i+t),o=n=>String(n).padStart(2,"0");return`${r.getFullYear()}-${o(r.getMonth()+1)}-${o(r.getDate())}`}function Lt(a){let[t,e,s]=a.split("-").map(Number);return new Date(Date.UTC(t,e-1,s))}function tt(a){return a.toISOString().slice(0,10)}function st(a,t,e=1){let s=Lt(a),i=t.value*e;if(t.unit==="days"||t.unit==="weeks")return s.setUTCDate(s.getUTCDate()+i*(t.unit==="weeks"?7:1)),tt(s);let r=i*(t.unit==="years"?12:1),o=s.getUTCDate(),n=new Date(Date.UTC(s.getUTCFullYear(),s.getUTCMonth()+r,1)),l=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth()+1,0)).getUTCDate();return n.setUTCDate(Math.min(o,l)),tt(n)}function it(a,t,e,s=400){if(!a.next_due||a.archived)return[];if(a.schedule_type==="one_off"||!a.interval)return a.next_due>=t&&a.next_due<e?[a.next_due]:[];let i=a.interval,r=[];if(a.schedule_type==="fixed"){let n=a.start_date??a.next_due,l=0,d=a.next_due;for(;d<e&&r.length<s;){d>=t&&r.push(d);let u=d;for(;d<=u&&l<1e5;)d=st(n,i,++l)}return r}let o=a.next_due;for(;o<e&&r.length<s;)o>=t&&r.push(o),o=st(o,i);return r}var rt=["overdue","due","upcoming"],lt=[{value:"overdue",label:"Overdue"},{value:"due",label:"Due today"},{value:"upcoming",label:"Coming up"},{value:"ok",label:"Later"},{value:"snoozed",label:"Snoozed"}],It={title:"Title",group_by:"Group by",show:"Show tasks that are",areas:"Only these rooms",assignees:"Only these people",labels:"Only these tags",mine_only:"Only tasks assigned to the viewer",max_items:"Maximum tasks",compact:"Compact rows (hide room, people and tags)"};function nt(a){history.pushState(null,"",a),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}var H=class extends g{constructor(){super(...arguments);this._labels=new Map;this._error=""}static getStubConfig(){return{title:"Home maintenance",group_by:"none",show:rt}}static getConfigForm(){return{schema:[{name:"title",selector:{text:{}}},{name:"group_by",selector:{select:{mode:"dropdown",options:[{value:"none",label:"Nothing"},{value:"area",label:"Room"},{value:"person",label:"Person"},{value:"label",label:"Tag"},{value:"status",label:"Status"}]}}},{name:"show",selector:{select:{multiple:!0,options:lt}}},{name:"areas",selector:{area:{multiple:!0}}},{name:"assignees",selector:{entity:{multiple:!0,filter:{domain:"person"}}}},{name:"labels",selector:{label:{multiple:!0}}},{type:"grid",name:"",schema:[{name:"max_items",selector:{number:{min:1,max:100,mode:"box"}}},{name:"mine_only",selector:{boolean:{}}}]},{name:"compact",selector:{boolean:{}}}],computeLabel:e=>It[e.name]??e.name,assertConfig:e=>ot(e)}}setConfig(e){ot(e),this._config=e}getCardSize(){let e=Math.min(this._filtered().length,this._config?.max_items??8);return 1+Math.max(1,e)}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this.hass&&!this._unsub&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(e=>e()).catch(()=>{}),this._unsub=void 0}updated(e){e.has("hass")&&this.hass&&!this._unsub&&this.isConnected&&this._subscribe()}_subscribe(){this._unsub=se(this.hass,e=>{this._tasks=e,this._error=""}),this._unsub.catch(e=>{this._error=e?.message??"Upkeep is not set up.",this._unsub=void 0}),re(this.hass).then(e=>{this._labels=new Map(e.map(s=>[s.label_id,s]))})}_filtered(){let e=this._config;if(!e||!this._tasks)return[];let s=e.show?.length?e.show:rt,i=e.mine_only&&this.hass?D(this.hass):void 0;return this._tasks.filter(r=>!r.archived&&s.includes(r.status)&&(!e.areas?.length||r.area_id!==null&&e.areas.includes(r.area_id))&&(!e.assignees?.length||r.assignees.some(o=>e.assignees.includes(o)))&&(!e.labels?.length||r.labels.some(o=>e.labels.includes(o)))&&(!e.mine_only||i!==void 0&&r.assignees.includes(i)))}render(){if(!this._config||!this.hass)return p;let e=this._config.title,s=this._filtered(),i=s.filter(u=>u.status==="overdue").length,r=oe(s,this._config.group_by??"none",{areaName:u=>this.hass.areas?.[u]?.name,personName:u=>v(this.hass,u),label:u=>this._labels.get(u)}),o=this._config.max_items??1/0,n=r.map(u=>{let h=u.tasks.slice(0,Math.max(0,o));return o-=h.length,{...u,tasks:h}}).filter(u=>u.tasks.length),l=s.length-n.reduce((u,h)=>u+h.tasks.length,0),d=(this._config.group_by??"none")!=="none";return c`<ha-card>
      ${e?c`<div class="card-header">
            <span>${e}</span>
            ${i?c`<span class="badge">${i} overdue</span>`:p}
          </div>`:p}
      <div class="body ${e?"":"no-title"}">
        ${this._error?c`<p class="empty">${this._error}</p>`:this._tasks===void 0?c`<p class="empty">Loading…</p>`:s.length?n.map(u=>c`${d?c`<div class="group">${u.title}</div>`:p}
                    ${u.tasks.map(h=>c`<upkeep-task-row .hass=${this.hass} .task=${h} .labels=${this._labels}
                        ?compact=${this._config.compact} .groupBy=${this._config.group_by} .groupKey=${u.key}
                        @upkeep-open-task=${()=>nt(`/upkeep?task=${h.id}`)}></upkeep-task-row>`)}`):c`<p class="empty"><ha-icon icon="mdi:check-circle-outline"></ha-icon> Nothing to do right now</p>`}
      </div>
      <div class="footer">
        ${l>0?c`<span class="muted">+${l} more</span>`:c`<span></span>`}
        <button class="btn link" @click=${()=>nt("/upkeep")}>Open Upkeep</button>
      </div>
    </ha-card>`}};H.properties={hass:{attribute:!1},_config:{state:!0},_tasks:{state:!0},_labels:{state:!0},_error:{state:!0}},H.styles=[w,_`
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
    `];function ot(a){if(!a)throw new Error("Invalid configuration");let t=["none","area","person","label","status"];if(a.group_by&&!t.includes(a.group_by))throw new Error(`group_by must be one of ${t.join(", ")}`);let e=lt.map(s=>s.value).concat("done");for(let s of a.show??[])if(!e.includes(s))throw new Error(`Unknown status in show: ${s}`);if(a.max_items!==void 0&&!(Number(a.max_items)>=1))throw new Error("max_items must be 1 or more")}var U=class extends g{constructor(){super(...arguments);this.value="";this.format=S();this.label="";this._text="";this._invalid=!1}willUpdate(e){(e.has("value")||e.has("format"))&&(this._text=this.value?J(this.value,this.format):"",this._invalid=!1)}_emit(e){this.value=e,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e}}))}_commit(){let e=this._text.trim();if(!e){this._emit("");return}let s=Qe(e,this.format);s?(this._emit(s),this._text=J(s,this.format),this._invalid=!1):this._invalid=!0}_openPicker(){let e=this.renderRoot.querySelector("input[type=date]");if(e){e.value=this.value;try{e.showPicker()}catch{e.focus()}}}render(){return c`<div class="wrap ${this._invalid?"invalid":""}">
        <input
          type="text"
          inputmode="numeric"
          aria-label=${this.label}
          placeholder=${we(this.format)}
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
      ${this._invalid?c`<div class="error">Use the format ${we(this.format)}</div>`:""}`}};U.properties={value:{type:String},format:{attribute:!1},label:{type:String},_text:{state:!0},_invalid:{state:!0}},U.styles=_`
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
  `;function ct(a,t,e=60){let s=t.trim().toLowerCase().replace(/^mdi:/,"");if(!s)return a.slice(0,e).map(n=>n.name);let i=[],r=[],o=[];for(let n of a)if(n.name.startsWith(s)?i.push(n.name):n.name.includes(s)?r.push(n.name):n.keywords?.some(l=>l.toLowerCase().includes(s))&&o.push(n.name),i.length>=e)break;return[...i,...r,...o].slice(0,e)}var pt;function Nt(){return pt??=fetch("/static/mdi/iconList.json").then(a=>a.ok?a.json():[]).catch(()=>[]),pt}var O=class extends g{constructor(){super(...arguments);this.value="";this.placeholder="mdi:wrench";this._query="";this._open=!1;this._results=[];this._icons=[]}willUpdate(e){e.has("value")&&!this._open&&(this._query=this.value??"")}async _show(){this._open=!0,this._icons.length||(this._icons=await Nt()),this._filter()}_filter(){this._results=ct(this._icons,this._query===this.value?"":this._query)}_pick(e){this.value=e,this._query=e,this._open=!1,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e}}))}_onInput(e){this._query=e.target.value,this._filter();let s=this._query.trim(),i=s?s.includes(":")?s:`mdi:${s}`:"";this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:i}}))}_onFocusOut(e){this.renderRoot.contains(e.relatedTarget)||(this._open=!1)}render(){let e=this.value||this.placeholder;return c`<div class="field" @focusout=${this._onFocusOut}>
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
        ${this.value?c`<button type="button" class="clear" aria-label="Clear icon"
              @click=${()=>this._pick("")}>×</button>`:p}
      </div>
      ${this._open?c`<div class="grid" role="listbox">
            ${this._results.length?this._results.map(s=>c`<button type="button" role="option" title=${s}
                    aria-selected=${this.value===`mdi:${s}`}
                    class=${this.value===`mdi:${s}`?"selected":""}
                    @click=${()=>this._pick(`mdi:${s}`)}>
                    <ha-icon .icon=${`mdi:${s}`}></ha-icon>
                    <span>${s}</span>
                  </button>`):c`<div class="none">No icons found</div>`}
          </div>`:p}
    </div>`}};O.properties={value:{type:String},placeholder:{type:String},_query:{state:!0},_open:{state:!0},_results:{state:!0}},O.styles=_`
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
  `;var ce="0.4.0";var dt=[{value:"area",label:"Room"},{value:"person",label:"Person"},{value:"label",label:"Tag"},{value:"status",label:"Status"},{value:"none",label:"None"}],ut="upkeep-panel-settings",P=class extends g{constructor(){super();this.narrow=!1;this._labels=new Map;this._groupBy="area";this._mine=!1;this._show="active";this._search="";this._view="list";this._month=$().slice(0,7);this._creating=!1;this._stale=!1;this._error="";this._labelsLoading=!1;try{let e=JSON.parse(localStorage.getItem(ut)??"{}");dt.some(s=>s.value===e.groupBy)&&(this._groupBy=e.groupBy),this._mine=!!e.mine,e.view==="calendar"&&(this._view="calendar")}catch{}}_saveSettings(){localStorage.setItem(ut,JSON.stringify({groupBy:this._groupBy,mine:this._mine,view:this._view}))}connectedCallback(){super.connectedCallback(),this.hass&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(e=>e()).catch(()=>{}),this._unsub=void 0}updated(e){e.has("hass")&&this.hass&&!this._unsub&&this._subscribe(),(e.has("route")||e.has("_tasks"))&&this._openFromUrl()}_openFromUrl(){let e=new URLSearchParams(location.search).get("task");!e||!this._tasks?.some(s=>s.id===e)||(this._dialogTask=e,history.replaceState(history.state,"",location.pathname))}_subscribe(){this._unsub=se(this.hass,e=>{this._tasks=e,e.some(s=>s.labels.some(i=>!this._labels.has(i)))&&this._refreshLabels()}),this._unsub.catch(e=>{this._error=e?.message??"Could not load Upkeep tasks.",this._unsub=void 0}),this._refreshLabels(),Ve(this.hass).then(e=>this._stale=e!==ce).catch(()=>{})}async _refreshLabels(){if(!this._labelsLoading){this._labelsLoading=!0;try{let e=await re(this.hass);this._labels=new Map(e.map(s=>[s.label_id,s]))}finally{this._labelsLoading=!1}}}get _visible(){let e=this._mine?D(this.hass):void 0,s=this._search.trim().toLowerCase();return(this._tasks??[]).filter(i=>!(this._show==="active"&&(i.archived||i.status==="done")||this._show==="archived"&&!i.archived||this._mine&&e&&!i.assignees.includes(e)||s&&!i.name.toLowerCase().includes(s)))}render(){if(!this.hass)return p;let e=!!this.hass.user?.is_admin,s=D(this.hass);return c`
      <div class="header">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <div class="title">Upkeep</div>
        <div class="views" role="tablist">
          <button role="tab" aria-selected=${this._view==="list"} class=${this._view==="list"?"active":""}
            @click=${()=>{this._view="list",this._saveSettings()}}>List</button>
          <button role="tab" aria-selected=${this._view==="calendar"} class=${this._view==="calendar"?"active":""}
            @click=${()=>{this._view="calendar",this._saveSettings()}}>Calendar</button>
        </div>
      </div>
      ${this._stale?c`<div class="banner">Upkeep was updated. <button class="btn" @click=${()=>location.reload()}>Reload</button></div>`:p}
      <div class="toolbar">
        <input class="search" type="search" placeholder="Search tasks" .value=${this._search}
          @input=${i=>this._search=i.target.value} />
        ${this._view==="list"?c`<label>Group by
              <select @change=${i=>{this._groupBy=i.target.value,this._saveSettings()}}>
                ${dt.map(i=>c`<option value=${i.value} ?selected=${i.value===this._groupBy}>${i.label}</option>`)}
              </select>
            </label>
            <label>Show
              <select @change=${i=>this._show=i.target.value}>
                <option value="active" ?selected=${this._show==="active"}>Active</option>
                <option value="all" ?selected=${this._show==="all"}>All</option>
                <option value="archived" ?selected=${this._show==="archived"}>Archived</option>
              </select>
            </label>`:p}
        ${s?c`<label class="check"><input type="checkbox" .checked=${this._mine}
              @change=${i=>{this._mine=i.target.checked,this._saveSettings()}} />
              My tasks</label>`:p}
      </div>
      <div class="content">
        ${this._error?c`<p class="empty error">${this._error}</p>`:this._tasks===void 0?c`<p class="empty">Loading…</p>`:this._view==="list"?this._renderList(e):this._renderCalendar()}
      </div>
      ${e?c`<button class="fab" @click=${()=>this._creating=!0} aria-label="Add task">
            <ha-icon icon="mdi:plus"></ha-icon><span>Add task</span>
          </button>`:p}
      ${this._renderDialog(e)}
    `}_renderList(e){let s=this._visible;if(!this._tasks.length)return c`<div class="empty">
        <ha-icon icon="mdi:hammer-wrench"></ha-icon>
        <p>No maintenance tasks yet.</p>
        ${e?c`<button class="btn primary" @click=${()=>this._creating=!0}>Add your first task</button>`:p}
      </div>`;if(!s.length)return c`<p class="empty">Nothing matches.</p>`;let i=oe(s,this._groupBy,{areaName:r=>this.hass.areas?.[r]?.name,personName:r=>v(this.hass,r),label:r=>this._labels.get(r)});return c`${i.map(r=>c`<ha-card class="group">
        <h2>${r.title} <span class="count">${r.tasks.length}</span></h2>
        ${r.tasks.map(o=>c`<upkeep-task-row .hass=${this.hass} .task=${o} .labels=${this._labels}
            .groupBy=${this._groupBy} .groupKey=${r.key} @upkeep-open-task=${n=>this._dialogTask=n.detail.taskId}></upkeep-task-row>`)}
      </ha-card>`)}`}_renderCalendar(){let[e,s]=this._month.split("-").map(Number),i=new Date(e,s-1,1),r=(i.getDay()+6)%7,o=M(`${this._month}-01`,-r),n=M(o,42),l=new Map;for(let m of this._visible)for(let f of it(m,o,n))l.set(f,[...l.get(f)??[],m]);let d=$(),u=Array.from({length:42},(m,f)=>M(o,f)),h=m=>{let f=new Date(e,s-1+m,1);this._month=`${f.getFullYear()}-${String(f.getMonth()+1).padStart(2,"0")}`},b=this.hass.locale?.language;return c`<ha-card class="calendar">
      <div class="cal-head">
        <button class="icon-btn" aria-label="Previous month" @click=${()=>h(-1)}><ha-icon icon="mdi:chevron-left"></ha-icon></button>
        <h2>${i.toLocaleDateString(b,{month:"long",year:"numeric"})}</h2>
        <button class="icon-btn" aria-label="Next month" @click=${()=>h(1)}><ha-icon icon="mdi:chevron-right"></ha-icon></button>
        <button class="btn" @click=${()=>this._month=d.slice(0,7)}>Today</button>
      </div>
      <div class="grid">
        ${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(m=>c`<div class="dow">${m}</div>`)}
        ${u.map(m=>{let f=l.get(m)??[],gt=m.slice(0,7)!==this._month;return c`<div class="day ${gt?"other":""} ${m===d?"today":""}">
            <div class="num">${Number(m.slice(8))}</div>
            ${f.slice(0,4).map(B=>c`<button class="event ${m<d?"overdue":B.next_due===m?B.status:"future"}"
                title=${B.name} @click=${()=>this._dialogTask=B.id}>${B.name}</button>`)}
            ${f.length>4?c`<div class="more">+${f.length-4} more</div>`:p}
          </div>`})}
      </div>
      <p class="muted note">Future dates of floating tasks assume each one is done on time.</p>
    </ha-card>`}_renderDialog(e){if(this._creating)return c`<upkeep-task-dialog .hass=${this.hass} .labels=${this._labels} can-edit
        @closed=${()=>this._creating=!1}></upkeep-task-dialog>`;let s=this._dialogTask?this._tasks?.find(i=>i.id===this._dialogTask):void 0;return s?c`<upkeep-task-dialog .hass=${this.hass} .task=${s} .labels=${this._labels}
      ?can-edit=${e} @closed=${()=>this._dialogTask=void 0}></upkeep-task-dialog>`:p}};P.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},panel:{attribute:!1},_tasks:{state:!0},_labels:{state:!0},_groupBy:{state:!0},_mine:{state:!0},_show:{state:!0},_search:{state:!0},_view:{state:!0},_month:{state:!0},_dialogTask:{state:!0},_creating:{state:!0},_stale:{state:!0},_error:{state:!0}},P.styles=[w,_`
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
        max-width: 960px;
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
        max-width: 960px;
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
      @media (max-width: 600px) {
        .day {
          min-height: 64px;
        }
        .event {
          font-size: 10px;
        }
      }
    `];var ht=[{value:"floating",label:"Floating",help:"Next due counts from when it was last done."},{value:"fixed",label:"Fixed",help:"Follows the calendar, whenever it was done."},{value:"one_off",label:"One-off",help:"Done once."}],Ht=["days","weeks","months","years"];function pe(a){return{name:a?.name??"",description:a?.description??"",icon:a?.icon??"",schedule_type:a?.schedule_type??"floating",interval_value:a?.interval?.value??1,interval_unit:a?.interval?.unit??"months",start_date:(a?.schedule_type==="floating"?a.next_due:a?.start_date)??a?.start_date??$(),floating_from:a?.last_completed?"done":"due",last_done:a?.last_completed??$(),due_date:a?.due_date??"",warn_days:a?.warn_days??7,notify_upcoming:a?.notify_upcoming??!1,due_time:a?.due_time??"",catch_up:a?.catch_up??!1,area_id:a?.area_id??"",assignees:[...a?.assignees??[]],tags:[...a?.labels??[]]}}var z=class extends g{constructor(){super(...arguments);this.labels=new Map;this.canEdit=!1;this._mode="view";this._draft=pe();this._error="";this._busy=!1;this._tagInput="";this._onKey=e=>{e.key==="Escape"&&this._close()}}connectedCallback(){super.connectedCallback(),this._mode=this.task?"view":"edit",this._draft=pe(this.task),this.task&&this._loadHistory(),window.addEventListener("keydown",this._onKey)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._onKey)}async _loadHistory(){try{this._history=await qe(this.hass,this.task.id)}catch{this._history=[]}}_close(){this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}))}async _run(e,s=!1){this._busy=!0,this._error="";try{await e(),s?this._close():this.task&&this._loadHistory()}catch(i){this._error=i?.message??String(i)}finally{this._busy=!1}}_set(e,s){this._draft={...this._draft,[e]:s}}_input(e=this._draft){let s=e.schedule_type!=="one_off",i=e.schedule_type==="floating"&&e.floating_from==="done",r={name:e.name.trim(),description:e.description.trim()||null,icon:e.icon.trim()||null,schedule_type:e.schedule_type,interval:s?{value:Number(e.interval_value),unit:e.interval_unit}:null,start_date:s&&!i&&e.start_date||null,due_date:s?null:e.due_date||null,warn_days:Number(e.warn_days),notify_upcoming:e.notify_upcoming,due_time:e.due_time||null,catch_up:e.schedule_type==="fixed"&&e.catch_up,area_id:e.area_id||null,assignees:e.assignees,labels:e.tags};return e.schedule_type==="floating"&&(r.last_completed=i&&e.last_done||null,i&&delete r.start_date),r}_changes(){let e=this._input(pe(this.task)),s=this._input(),i={};for(let[r,o]of Object.entries(s))JSON.stringify(o)!==JSON.stringify(e[r])&&(i[r]=o);return i}async _save(e){if(e.preventDefault(),!this._draft.name.trim()){this._error="Give the task a name.";return}if(this._tagInput.trim()&&this._addTag(),this._draft.schedule_type==="floating"&&this._draft.floating_from==="done"){if(!this._draft.last_done){this._error="Enter when it was last done.";return}if(this._draft.last_done>$()){this._error="The last done date can't be in the future.";return}}await this._run(async()=>{if(this.task){let s=this._changes();Object.keys(s).length&&(this.task=await je(this.hass,this.task.id,s)),this._mode="view"}else await Ye(this.hass,this._input()),this._close()})}_addTag(){let e=this._tagInput.trim();if(!e)return;let i=[...this.labels.values()].find(r=>r.name.toLowerCase()===e.toLowerCase())?.label_id??e;this._draft.tags.includes(i)||this._set("tags",[...this._draft.tags,i]),this._tagInput=""}_tagName(e){return this.labels.get(e)?.name??e}render(){return c`
      <div class="scrim" @click=${this._close}></div>
      <div class="dialog" role="dialog" aria-modal="true" aria-label=${this.task?.name??"New task"}>
        ${this._mode==="edit"?this._renderEdit():this._renderView()}
      </div>
    `}get _fmt(){return S(this.hass.locale)}_dateField(e,s,i){return c`<div class="field">
      <span>${e}</span>
      <upkeep-date-input .value=${s} .format=${this._fmt} label=${e}
        @value-changed=${r=>i(r.detail.value)}></upkeep-date-input>
    </div>`}_renderView(){let e=this.task,s=this._fmt,i=e.area_id?this.hass.areas?.[e.area_id]?.name:void 0,r=D(this.hass),o=!e.archived&&e.status!=="done";return c`
      <header>
        <ha-icon .icon=${e.icon??"mdi:wrench"}></ha-icon>
        <h2>${e.name}</h2>
        <button class="icon-btn" aria-label="Close" @click=${this._close}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </header>
      <div class="content">
        <div class="facts">
          <div><span class="muted">Due</span><span class="due-text s-${e.status}">${le(e,s)}${e.next_due&&e.days_until_due!==null&&Math.abs(e.days_until_due)<14?c` <span class="muted">(${N(e.next_due,s)})</span>`:p}</span></div>
          <div><span class="muted">Schedule</span><span>${at(e)}${e.due_time?`, at ${e.due_time}`:""}</span></div>
          ${e.last_completed?c`<div><span class="muted">Last done</span><span>${N(e.last_completed,s)}</span></div>`:p}
          ${i?c`<div><span class="muted">Room</span><span>${i}</span></div>`:p}
          ${e.assignees.length?c`<div><span class="muted">Who</span><span>${e.assignees.map(n=>v(this.hass,n)??n).join(", ")}</span></div>`:p}
          ${e.labels.length?c`<div><span class="muted">Tags</span><span>${e.labels.map(n=>this._tagName(n)).join(", ")}</span></div>`:p}
          ${e.archived?c`<div><span class="muted">Archived</span><span>Yes</span></div>`:p}
        </div>
        ${e.description?c`<p class="description">${e.description}</p>`:p}

        ${o?c`<div class="actions">
              <button class="btn primary" ?disabled=${this._busy}
                @click=${()=>this._run(()=>ae(this.hass,e.id,r?{completed_by:r}:{}),!0)}>
                Mark done
              </button>
              <button class="btn" ?disabled=${this._busy}
                @click=${()=>this._run(()=>ie(this.hass,e.id,M($(),1)),!0)}>
                Snooze 1 day
              </button>
              <button class="btn" ?disabled=${this._busy}
                @click=${()=>this._run(()=>ie(this.hass,e.id,M($(),7)),!0)}>
                Snooze 1 week
              </button>
              ${e.snoozed_until?c`<button class="btn" ?disabled=${this._busy}
                    @click=${()=>this._run(()=>ie(this.hass,e.id,null))}>Unsnooze</button>`:p}
              ${e.schedule_type==="fixed"?c`<button class="btn" ?disabled=${this._busy}
                    @click=${()=>this._run(()=>Ke(this.hass,e.id),!0)}>Skip this one</button>`:p}
            </div>`:p}

        <h3>History</h3>
        ${this._history===void 0?c`<p class="muted">Loading…</p>`:this._history.length===0?c`<p class="muted">Not done yet.</p>`:c`<ul class="history">
                ${this._history.map(n=>c`<li>
                    <span>${Xe(n.completed_at,s)}</span>
                    ${n.completed_by?c`<span class="muted">by ${v(this.hass,n.completed_by)??n.completed_by}</span>`:p}
                    ${n.due_at_completion&&n.completed_at.slice(0,10)>n.due_at_completion?c`<span class="chip">late</span>`:p}
                    ${n.note?c`<div class="muted note">${n.note}</div>`:p}
                  </li>`)}
              </ul>`}
        ${this._error?c`<p class="error">${this._error}</p>`:p}
      </div>
      ${this.canEdit?c`<footer>
            <button class="btn danger" ?disabled=${this._busy}
              @click=${()=>{confirm(`Delete "${e.name}" and its history?`)&&this._run(()=>We(this.hass,e.id),!0)}}>Delete</button>
            <button class="btn" ?disabled=${this._busy}
              @click=${()=>this._run(async()=>{this.task=await Ge(this.hass,e.id,!e.archived)})}>
              ${e.archived?"Restore":"Archive"}
            </button>
            <span class="grow"></span>
            <button class="btn primary" @click=${()=>{this._draft=pe(this.task),this._mode="edit"}}>Edit</button>
          </footer>`:p}
    `}_renderFloatingAnchor(){let e=this._draft,s=!!this.task;return c`<div class="anchor">
      <div class="segmented small" role="radiogroup" aria-label="Count from">
        ${[{value:"due",label:s?"Next due on":"First due on"},{value:"done",label:"Last done on"}].map(r=>c`<label class=${e.floating_from===r.value?"selected":""}>
            <input type="radio" name="floating-from" .value=${r.value} .checked=${e.floating_from===r.value}
              @change=${()=>this._set("floating_from",r.value)} />${r.label}
          </label>`)}
      </div>
      ${e.floating_from==="done"?this._dateField("Last done on",e.last_done,r=>this._set("last_done",r)):this._dateField(s?"Next due on":"First due on",e.start_date,r=>this._set("start_date",r))}
      <p class="help">
        ${e.floating_from==="done"?"Next due is worked out from this date plus the interval.":"Due on this date, then every interval after each time it's done."}
      </p>
    </div>`}_renderEdit(){let e=this._draft,s=e.schedule_type!=="one_off",i=Object.values(this.hass.areas??{}).sort((n,l)=>n.name.localeCompare(l.name)),r=Object.keys(this.hass.states).filter(n=>n.startsWith("person.")).sort((n,l)=>(v(this.hass,n)??n).localeCompare(v(this.hass,l)??l)),o=[...this.labels.values()].filter(n=>!e.tags.includes(n.label_id));return c`
      <form @submit=${this._save}>
        <header>
          <h2>${this.task?"Edit task":"New task"}</h2>
          <button type="button" class="icon-btn" aria-label="Close" @click=${this._close}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </header>
        <div class="content form">
          <label class="field">
            <span>Name</span>
            <input required .value=${e.name} placeholder="Descale kettle"
              @input=${n=>this._set("name",n.target.value)} />
          </label>

          <div class="group">
            <span class="group-label">Repeats</span>
            <div class="segmented" role="radiogroup" aria-label="Repeats">
            ${ht.map(n=>c`<label class=${e.schedule_type===n.value?"selected":""}>
                <input type="radio" name="schedule" .value=${n.value} .checked=${e.schedule_type===n.value}
                  @change=${()=>this._set("schedule_type",n.value)} />${n.label}
              </label>`)}
            </div>
            <p class="help">${ht.find(n=>n.value===e.schedule_type)?.help}</p>
          </div>

          ${s?c`<div class="inline">
                  <label class="field">
                    <span>Every</span>
                    <input type="number" min="1" max="1000" .value=${String(e.interval_value)}
                      @input=${n=>this._set("interval_value",Number(n.target.value))} />
                  </label>
                  <label class="field">
                    <span>Unit</span>
                    <select @change=${n=>this._set("interval_unit",n.target.value)}>
                      ${Ht.map(n=>c`<option value=${n} ?selected=${n===e.interval_unit}>${n}</option>`)}
                    </select>
                  </label>
                  ${e.schedule_type==="fixed"?this._dateField("Starting on",e.start_date,n=>this._set("start_date",n)):p}
                </div>
                ${e.schedule_type==="floating"?this._renderFloatingAnchor():p}
                ${e.schedule_type==="fixed"?c`<label class="check">
                      <input type="checkbox" .checked=${e.catch_up}
                        @change=${n=>this._set("catch_up",n.target.checked)} />
                      Catch up on missed dates one at a time
                    </label>`:p}`:this._dateField("Due by (optional)",e.due_date,n=>this._set("due_date",n))}

          <label class="field">
            <span>Time (optional)</span>
            <div class="days">
              <input type="time" .value=${e.due_time}
                @input=${n=>this._set("due_time",n.target.value)} />
              ${e.due_time?c`<button type="button" class="btn" @click=${()=>this._set("due_time","")}>Clear</button>`:p}
            </div>
            <p class="help">Notifications and automations run at this time on the day. Empty means midday.</p>
          </label>

          <div class="group">
            <span class="group-label">Coming up</span>
            <div class="days">
              <input type="number" min="0" max="365" aria-label="Days before it's due" .value=${String(e.warn_days)}
                @input=${n=>this._set("warn_days",Number(n.target.value))} />
              <span>days before it's due</span>
            </div>
            <label class="check">
              <input type="checkbox" .checked=${e.notify_upcoming}
                @change=${n=>this._set("notify_upcoming",n.target.checked)} />
              Send a phone notification when it's coming up
            </label>
          </div>

          <label class="field">
            <span>Room</span>
            <select @change=${n=>this._set("area_id",n.target.value)}>
              <option value="" ?selected=${!e.area_id}>No room</option>
              ${i.map(n=>c`<option value=${n.area_id} ?selected=${n.area_id===e.area_id}>${n.name}</option>`)}
            </select>
          </label>

          ${r.length?c`<fieldset class="people">
                <legend>Who</legend>
                ${r.map(n=>c`<label class="check">
                    <input type="checkbox" .checked=${e.assignees.includes(n)}
                      @change=${l=>this._set("assignees",l.target.checked?[...e.assignees,n]:e.assignees.filter(d=>d!==n))} />
                    ${v(this.hass,n)}
                  </label>`)}
              </fieldset>`:p}

          <div class="field">
            <span>Tags</span>
            <div class="tags">
              ${e.tags.map(n=>c`<span class="chip">${this._tagName(n)}${this.labels.has(n)?p:c`<em> (new)</em>`}
                  <button type="button" class="chip-x" aria-label="Remove ${this._tagName(n)}"
                    @click=${()=>this._set("tags",e.tags.filter(l=>l!==n))}>×</button></span>`)}
              <input list="upkeep-labels" placeholder="Add a tag, e.g. Dog" .value=${this._tagInput}
                @input=${n=>this._tagInput=n.target.value}
                @change=${()=>this._addTag()}
                @keydown=${n=>{n.key==="Enter"&&(n.preventDefault(),this._addTag())}} />
              <datalist id="upkeep-labels">
                ${o.map(n=>c`<option value=${n.name}></option>`)}
              </datalist>
            </div>
            <p class="help">Pick an existing label or type a new tag; new tags are created as Home Assistant labels.</p>
          </div>

          <details>
            <summary>More options</summary>
            <div class="field">
              <span>Icon</span>
              <upkeep-icon-picker .value=${e.icon}
                @value-changed=${n=>this._set("icon",n.detail.value)}></upkeep-icon-picker>
            </div>
            <label class="field">
              <span>Notes</span>
              <textarea rows="3" .value=${e.description}
                @input=${n=>this._set("description",n.target.value)}></textarea>
            </label>
          </details>
          ${this._error?c`<p class="error">${this._error}</p>`:p}
        </div>
        <footer>
          <span class="grow"></span>
          <button type="button" class="btn" @click=${()=>this.task?this._mode="view":this._close()}>Cancel</button>
          <button type="submit" class="btn primary" ?disabled=${this._busy}>${this.task?"Save":"Add task"}</button>
        </footer>
      </form>
    `}};z.properties={hass:{attribute:!1},task:{attribute:!1},labels:{attribute:!1},canEdit:{type:Boolean,attribute:"can-edit"},_mode:{state:!0},_draft:{state:!0},_history:{state:!0},_error:{state:!0},_busy:{state:!0},_tagInput:{state:!0}},z.styles=[w,_`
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
      @media (max-width: 600px) {
        .dialog {
          width: 100vw;
          height: 100%;
          max-height: 100%;
          border-radius: 0;
          padding-top: env(safe-area-inset-top);
          padding-bottom: env(safe-area-inset-bottom);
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
        gap: 8px;
      }
      .facts > div {
        display: grid;
        grid-template-columns: 96px 1fr;
      }
      .description {
        white-space: pre-wrap;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 20px 0 8px;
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
        gap: 14px;
      }
      .field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        flex: 1;
      }
      .field > span,
      legend {
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      input:not([type="checkbox"]):not([type="radio"]),
      select,
      textarea {
        font: inherit;
        color: var(--primary-text-color);
        background: var(--input-fill-color, var(--secondary-background-color, #f5f5f5));
        border: none;
        border-bottom: 1px solid var(--input-idle-line-color, var(--divider-color, #949494));
        border-radius: 4px 4px 0 0;
        padding: 10px 12px;
        min-height: 24px;
      }
      input:focus,
      select:focus,
      textarea:focus {
        outline: none;
        border-bottom: 2px solid var(--primary-color);
      }
      .days {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .days input[type="number"] {
        width: 80px;
      }
      .days input[type="time"] {
        width: 140px;
      }
      .inline {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
      }
      .inline .field:first-child {
        flex: 0 0 80px;
      }
      .anchor {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .anchor .help {
        margin: 0;
      }
      .segmented.small label {
        padding: 6px;
        font-size: 13px;
      }
      fieldset {
        border: none;
        margin: 0;
        padding: 0;
      }
      .segmented {
        display: flex;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 20px;
        overflow: hidden;
        position: relative;
        flex-shrink: 0;
      }
      .group {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .group-label {
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .group .help {
        margin: 0;
      }
      .segmented label {
        flex: 1;
        text-align: center;
        padding: 8px;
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
      .help {
        margin: -8px 0 0;
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .field .help {
        margin: 2px 0 0;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 32px;
      }
      .people {
        display: flex;
        flex-wrap: wrap;
        column-gap: 16px;
      }
      .people legend {
        margin-bottom: 4px;
      }
      .tags {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
      }
      .tags input {
        flex: 1;
        min-width: 140px;
      }
      .chip-x {
        border: none;
        background: none;
        color: inherit;
        padding: 0 0 0 2px;
        font-size: 14px;
      }
      details summary {
        cursor: pointer;
        color: var(--primary-color);
        margin-bottom: 12px;
      }
      details .field {
        margin-bottom: 12px;
      }
    `];var Ut={overdue:"mdi:alert-circle",due:"mdi:clock-alert-outline"},R=class extends g{constructor(){super(...arguments);this.labels=new Map;this.compact=!1;this._busy=!1}_open(){this.dispatchEvent(new CustomEvent("upkeep-open-task",{detail:{taskId:this.task.id},bubbles:!0,composed:!0}))}async _done(e){e.stopPropagation(),this._busy=!0;try{await ae(this.hass,this.task.id)}finally{this._busy=!1}}render(){let e=this.task,s=(l,d)=>this.groupBy===l&&(l==="area"||this.groupKey===d),i=e.area_id&&!s("area",e.area_id)?this.hass.areas?.[e.area_id]?.name:void 0,r=e.assignees.filter(l=>!s("person",l)).map(l=>v(this.hass,l)).filter(Boolean),o=e.labels.filter(l=>!s("label",l)).map(l=>this.labels.get(l)).filter(l=>!!l),n=e.status!=="done"&&!e.archived;return c`
      <div class="row s-${e.status}" @click=${this._open} role="button" tabindex="0"
        @keydown=${l=>l.key==="Enter"&&this._open()}>
        <div class="icon s-${e.status}">
          <ha-icon .icon=${Ut[e.status]??e.icon??"mdi:wrench"}></ha-icon>
        </div>
        <div class="main">
          <div class="name">${e.name}</div>
          ${this.compact?p:c`<div class="meta">
                ${i?c`<span class="chip"><ha-icon icon="mdi:sofa-outline"></ha-icon>${i}</span>`:p}
                ${r.map(l=>c`<span class="chip"><ha-icon icon="mdi:account"></ha-icon>${l}</span>`)}
                ${o.map(l=>c`<span class="chip tag" style=${l.color?`--tag-color: ${Ot(l.color)}`:""}
                    >${l.icon?c`<ha-icon .icon=${l.icon}></ha-icon>`:p}${l.name}</span
                  >`)}
              </div>`}
        </div>
        <div class="due-text s-${e.status}">${le(e,S(this.hass.locale))}</div>
        ${n?c`<button class="icon-btn complete" title="Mark done" aria-label="Mark ${e.name} done"
              ?disabled=${this._busy} @click=${this._done}>
              <ha-icon icon="mdi:check"></ha-icon>
            </button>`:c`<span class="spacer"></span>`}
      </div>
    `}};R.properties={hass:{attribute:!1},task:{attribute:!1},labels:{attribute:!1},compact:{type:Boolean},groupBy:{attribute:!1},groupKey:{attribute:!1},_busy:{state:!0}},R.styles=[w,_`
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 8px 8px 16px;
        cursor: pointer;
        min-height: 48px;
      }
      .row:hover {
        background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      }
      .icon {
        color: var(--state-icon-color, var(--paper-item-icon-color, #44739e));
        flex: none;
      }
      .icon.s-overdue {
        color: var(--upkeep-overdue);
      }
      .icon.s-due {
        color: var(--upkeep-due);
      }
      .main {
        flex: 1;
        min-width: 0;
      }
      .name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .row.s-done .name {
        text-decoration: line-through;
        color: var(--secondary-text-color);
      }
      .meta {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        margin-top: 4px;
      }
      .meta ha-icon {
        --mdc-icon-size: 14px;
      }
      .tag {
        background: color-mix(in srgb, var(--tag-color, var(--secondary-background-color)) 25%, transparent);
      }
      .complete {
        color: var(--primary-color);
      }
      .spacer {
        width: 40px;
        flex: none;
      }
    `];function Ot(a){return a.startsWith("#")||a.startsWith("rgb")?a:`var(--${a}-color, ${a})`}function F(a,t){customElements.get(a)||customElements.define(a,t)}F("upkeep-date-input",U);F("upkeep-icon-picker",O);F("upkeep-task-row",R);F("upkeep-task-dialog",z);F("upkeep-panel",P);F("upkeep-card",H);var mt=window.customCards??=[];mt.some(a=>a.type==="upkeep-card")||mt.push({type:"upkeep-card",name:"Upkeep",description:"Home maintenance tasks that are due, with one-tap Done.",preview:!1,documentationURL:"https://github.com/KawOwio/ha-upkeep"});console.info(`%c UPKEEP %c ${ce} `,"background:#03a9f4;color:#fff","");
