var Q=globalThis,X=Q.ShadowRoot&&(Q.ShadyCSS===void 0||Q.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ue=Symbol(),Ee=new WeakMap,Y=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==ue)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(X&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=Ee.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&Ee.set(e,t))}return t}toString(){return this.cssText}},Te=i=>new Y(typeof i=="string"?i:i+"",void 0,ue),_=(i,...t)=>{let e=i.length===1?i[0]:t.reduce((s,a,n)=>s+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+i[n+1],i[0]);return new Y(e,i,ue)},Ae=(i,t)=>{if(X)i.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),a=Q.litNonce;a!==void 0&&s.setAttribute("nonce",a),s.textContent=e.cssText,i.appendChild(s)}},he=X?i=>i:i=>i instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return Te(e)})(i):i;var{is:gt,defineProperty:_t,getOwnPropertyDescriptor:vt,getOwnPropertyNames:bt,getOwnPropertySymbols:yt,getPrototypeOf:xt}=Object,ee=globalThis,Ce=ee.trustedTypes,$t=Ce?Ce.emptyScript:"",kt=ee.reactiveElementPolyfillSupport,j=(i,t)=>i,me={toAttribute(i,t){switch(t){case Boolean:i=i?$t:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,t){let e=i;switch(t){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},Me=(i,t)=>!gt(i,t),De={attribute:!0,type:String,converter:me,reflect:!1,useDefault:!1,hasChanged:Me};Symbol.metadata??=Symbol("metadata"),ee.litPropertyMetadata??=new WeakMap;var x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=De){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),a=this.getPropertyDescriptor(t,s,e);a!==void 0&&_t(this.prototype,t,a)}}static getPropertyDescriptor(t,e,s){let{get:a,set:n}=vt(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:a,set(r){let o=a?.call(this);n?.call(this,r),this.requestUpdate(t,o,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??De}static _$Ei(){if(this.hasOwnProperty(j("elementProperties")))return;let t=xt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(j("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(j("properties"))){let e=this.properties,s=[...bt(e),...yt(e)];for(let a of s)this.createProperty(a,e[a])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,a]of e)this.elementProperties.set(s,a)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let a=this._$Eu(e,s);a!==void 0&&this._$Eh.set(a,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let a of s)e.unshift(he(a))}else t!==void 0&&e.push(he(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ae(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),a=this.constructor._$Eu(t,s);if(a!==void 0&&s.reflect===!0){let n=(s.converter?.toAttribute!==void 0?s.converter:me).toAttribute(e,s.type);this._$Em=t,n==null?this.removeAttribute(a):this.setAttribute(a,n),this._$Em=null}}_$AK(t,e){let s=this.constructor,a=s._$Eh.get(t);if(a!==void 0&&this._$Em!==a){let n=s.getPropertyOptions(a),r=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:me;this._$Em=a;let o=r.fromAttribute(e,n.type);this[a]=o??this._$Ej?.get(a)??o,this._$Em=null}}requestUpdate(t,e,s,a=!1,n){if(t!==void 0){let r=this.constructor;if(a===!1&&(n=this[t]),s??=r.getPropertyOptions(t),!((s.hasChanged??Me)(n,e)||s.useDefault&&s.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:a,wrapped:n},r){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),n!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),a===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[a,n]of this._$Ep)this[a]=n;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[a,n]of s){let{wrapped:r}=n,o=this[a];r!==!0||this._$AL.has(a)||o===void 0||this.C(a,void 0,n,o)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[j("elementProperties")]=new Map,x[j("finalized")]=new Map,kt?.({ReactiveElement:x}),(ee.reactiveElementVersions??=[]).push("2.1.2");var xe=globalThis,Le=i=>i,te=xe.trustedTypes,Ie=te?te.createPolicy("lit-html",{createHTML:i=>i}):void 0,ze="$lit$",w=`lit$${Math.random().toFixed(9).slice(2)}$`,Re="?"+w,wt=`<${Re}>`,C=document,G=()=>C.createComment(""),K=i=>i===null||typeof i!="object"&&typeof i!="function",$e=Array.isArray,St=i=>$e(i)||typeof i?.[Symbol.iterator]=="function",fe=`[ 	
\f\r]`,W=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ne=/-->/g,Oe=/>/g,T=RegExp(`>|${fe}(?:([^\\s"'>=/]+)(${fe}*=${fe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),He=/'/g,Ue=/"/g,Be=/^(?:script|style|textarea|title)$/i,ke=i=>(t,...e)=>({_$litType$:i,strings:t,values:e}),l=ke(1),Ft=ke(2),Yt=ke(3),D=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Pe=new WeakMap,A=C.createTreeWalker(C,129);function Fe(i,t){if(!$e(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ie!==void 0?Ie.createHTML(t):t}var Et=(i,t)=>{let e=i.length-1,s=[],a,n=t===2?"<svg>":t===3?"<math>":"",r=W;for(let o=0;o<e;o++){let c=i[o],u,p,h=-1,b=0;for(;b<c.length&&(r.lastIndex=b,p=r.exec(c),p!==null);)b=r.lastIndex,r===W?p[1]==="!--"?r=Ne:p[1]!==void 0?r=Oe:p[2]!==void 0?(Be.test(p[2])&&(a=RegExp("</"+p[2],"g")),r=T):p[3]!==void 0&&(r=T):r===T?p[0]===">"?(r=a??W,h=-1):p[1]===void 0?h=-2:(h=r.lastIndex-p[2].length,u=p[1],r=p[3]===void 0?T:p[3]==='"'?Ue:He):r===Ue||r===He?r=T:r===Ne||r===Oe?r=W:(r=T,a=void 0);let m=r===T&&i[o+1].startsWith("/>")?" ":"";n+=r===W?c+wt:h>=0?(s.push(u),c.slice(0,h)+ze+c.slice(h)+w+m):c+w+(h===-2?o:m)}return[Fe(i,n+(i[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},q=class i{constructor({strings:t,_$litType$:e},s){let a;this.parts=[];let n=0,r=0,o=t.length-1,c=this.parts,[u,p]=Et(t,e);if(this.el=i.createElement(u,s),A.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(a=A.nextNode())!==null&&c.length<o;){if(a.nodeType===1){if(a.hasAttributes())for(let h of a.getAttributeNames())if(h.endsWith(ze)){let b=p[r++],m=a.getAttribute(h).split(w),g=/([.?@])?(.*)/.exec(b);c.push({type:1,index:n,name:g[2],strings:m,ctor:g[1]==="."?_e:g[1]==="?"?ve:g[1]==="@"?be:N}),a.removeAttribute(h)}else h.startsWith(w)&&(c.push({type:6,index:n}),a.removeAttribute(h));if(Be.test(a.tagName)){let h=a.textContent.split(w),b=h.length-1;if(b>0){a.textContent=te?te.emptyScript:"";for(let m=0;m<b;m++)a.append(h[m],G()),A.nextNode(),c.push({type:2,index:++n});a.append(h[b],G())}}}else if(a.nodeType===8)if(a.data===Re)c.push({type:2,index:n});else{let h=-1;for(;(h=a.data.indexOf(w,h+1))!==-1;)c.push({type:7,index:n}),h+=w.length-1}n++}}static createElement(t,e){let s=C.createElement("template");return s.innerHTML=t,s}};function I(i,t,e=i,s){if(t===D)return t;let a=s!==void 0?e._$Co?.[s]:e._$Cl,n=K(t)?void 0:t._$litDirective$;return a?.constructor!==n&&(a?._$AO?.(!1),n===void 0?a=void 0:(a=new n(i),a._$AT(i,e,s)),s!==void 0?(e._$Co??=[])[s]=a:e._$Cl=a),a!==void 0&&(t=I(i,a._$AS(i,t.values),a,s)),t}var ge=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,a=(t?.creationScope??C).importNode(e,!0);A.currentNode=a;let n=A.nextNode(),r=0,o=0,c=s[0];for(;c!==void 0;){if(r===c.index){let u;c.type===2?u=new V(n,n.nextSibling,this,t):c.type===1?u=new c.ctor(n,c.name,c.strings,this,t):c.type===6&&(u=new ye(n,this,t)),this._$AV.push(u),c=s[++o]}r!==c?.index&&(n=A.nextNode(),r++)}return A.currentNode=C,a}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},V=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,a){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=I(this,t,e),K(t)?t===d||t==null||t===""?(this._$AH!==d&&this._$AR(),this._$AH=d):t!==this._$AH&&t!==D&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):St(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==d&&K(this._$AH)?this._$AA.nextSibling.data=t:this.T(C.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,a=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=q.createElement(Fe(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===a)this._$AH.p(e);else{let n=new ge(a,this),r=n.u(this.options);n.p(e),this.T(r),this._$AH=n}}_$AC(t){let e=Pe.get(t.strings);return e===void 0&&Pe.set(t.strings,e=new q(t)),e}k(t){$e(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,a=0;for(let n of t)a===e.length?e.push(s=new i(this.O(G()),this.O(G()),this,this.options)):s=e[a],s._$AI(n),a++;a<e.length&&(this._$AR(s&&s._$AB.nextSibling,a),e.length=a)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=Le(t).nextSibling;Le(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},N=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,a,n){this.type=1,this._$AH=d,this._$AN=void 0,this.element=t,this.name=e,this._$AM=a,this.options=n,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=d}_$AI(t,e=this,s,a){let n=this.strings,r=!1;if(n===void 0)t=I(this,t,e,0),r=!K(t)||t!==this._$AH&&t!==D,r&&(this._$AH=t);else{let o=t,c,u;for(t=n[0],c=0;c<n.length-1;c++)u=I(this,o[s+c],e,c),u===D&&(u=this._$AH[c]),r||=!K(u)||u!==this._$AH[c],u===d?t=d:t!==d&&(t+=(u??"")+n[c+1]),this._$AH[c]=u}r&&!a&&this.j(t)}j(t){t===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},_e=class extends N{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===d?void 0:t}},ve=class extends N{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==d)}},be=class extends N{constructor(t,e,s,a,n){super(t,e,s,a,n),this.type=5}_$AI(t,e=this){if((t=I(this,t,e,0)??d)===D)return;let s=this._$AH,a=t===d&&s!==d||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,n=t!==d&&(s===d||a);a&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},ye=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){I(this,t)}};var Tt=xe.litHtmlPolyfillSupport;Tt?.(q,V),(xe.litHtmlVersions??=[]).push("3.3.3");var Ye=(i,t,e)=>{let s=e?.renderBefore??t,a=s._$litPart$;if(a===void 0){let n=e?.renderBefore??null;s._$litPart$=a=new V(t.insertBefore(G(),n),n,void 0,e??{})}return a._$AI(i),a};var we=globalThis,f=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Ye(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return D}};f._$litElement$=!0,f.finalized=!0,we.litElementHydrateSupport?.({LitElement:f});var At=we.litElementPolyfillSupport;At?.({LitElement:f});(we.litElementVersions??=[]).push("4.2.2");function se(i,t){let e=new Map;return i.connection.subscribeMessage(s=>{if(s.action==="initial"){e.clear();for(let a of s.tasks)e.set(a.id,a)}else s.action==="removed"?e.delete(s.task.id):e.set(s.task.id,s.task);t([...e.values()])},{type:"upkeep/tasks/subscribe"})}var je=(i,t)=>i.callWS({type:"upkeep/tasks/create",...t}),We=(i,t,e)=>i.callWS({type:"upkeep/tasks/update",task_id:t,...e}),Ge=(i,t)=>i.callWS({type:"upkeep/tasks/delete",task_id:t}),Ke=(i,t,e=!0)=>i.callWS({type:"upkeep/tasks/archive",task_id:t,archived:e}),ie=(i,t,e={})=>i.callWS({type:"upkeep/tasks/complete",task_id:t,...e}),ae=(i,t,e)=>i.callWS({type:"upkeep/tasks/snooze",task_id:t,until:e}),qe=(i,t)=>i.callWS({type:"upkeep/tasks/skip",task_id:t}),Ve=async(i,t)=>(await i.callWS({type:"upkeep/tasks/history",task_id:t})).history,Je=async i=>(await i.callWS({type:"upkeep/version"})).version;async function re(i){try{return await i.callWS({type:"config/label_registry/list"})}catch{return[]}}var S=_`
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
`;var Ze=new Date(2020,11,31);function E(i){let t=i?.date_format==="system"?void 0:i?.language,e;try{e=new Intl.DateTimeFormat(t,{year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(Ze)}catch{e=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(Ze)}let s=e.find(r=>r.type==="literal")?.value.trim()||"/",a=i?.date_format,n;if(a==="DMY"||a==="MDY"||a==="YMD")n=a;else{let r=e.filter(o=>o.type==="day"||o.type==="month"||o.type==="year").map(o=>o.type[0].toUpperCase()).join("");n=r==="MDY"||r==="YMD"?r:"DMY"}return{order:n,separator:s,language:t}}var y=i=>String(i).padStart(2,"0");function Qe(i){let[t,e,s]=i.split("-").map(Number);return[t,e,s]}function J(i,t){let[e,s,a]=Qe(i),n=t.separator;switch(t.order){case"DMY":return`${y(a)}${n}${y(s)}${n}${e}`;case"MDY":return`${y(s)}${n}${y(a)}${n}${e}`;case"YMD":return`${e}${n}${y(s)}${n}${y(a)}`}}function Se(i){let t=i.separator;return{DMY:`DD${t}MM${t}YYYY`,MDY:`MM${t}DD${t}YYYY`,YMD:`YYYY${t}MM${t}DD`}[i.order]}function Xe(i,t){let e=i.trim().split(/[^0-9]+/).filter(Boolean).map(Number);if(e.length!==3)return null;let s,a,n;switch(t.order){case"DMY":[s,a,n]=e;break;case"MDY":[a,s,n]=e;break;case"YMD":[n,a,s]=e;break}n<100&&(n+=2e3);let r=new Date(Date.UTC(n,a-1,s));return r.getUTCFullYear()!==n||r.getUTCMonth()!==a-1||r.getUTCDate()!==s?null:`${n}-${y(a)}-${y(s)}`}function $(i,t,e=new Date){let[s,a,n]=Qe(i);if(t.order==="YMD")return J(i,t);let r;try{r=new Intl.DateTimeFormat(t.language,{month:"short"}).format(new Date(s,a-1,n))}catch{r=new Intl.DateTimeFormat(void 0,{month:"short"}).format(new Date(s,a-1,n))}let o=s===e.getFullYear()?"":` ${s}`;return t.order==="DMY"?`${n} ${r}${o}`:`${r} ${n}${o?`,${o}`:""}`}function et(i,t){let e=new Date(i),s=`${e.getFullYear()}-${y(e.getMonth()+1)}-${y(e.getDate())}`,a;try{a=e.toLocaleTimeString(t.language,{hour:"2-digit",minute:"2-digit"})}catch{a=e.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})}return`${J(s,t)} ${a}`}var ne=["overdue","due","upcoming","ok","snoozed","done"],Ct={overdue:"Overdue",due:"Due today",upcoming:"Coming up",ok:"Later",snoozed:"Snoozed",done:"Done"},Z="\uFFFF";function Dt(i,t){let e=ne.indexOf(i.status)-ne.indexOf(t.status);if(e!==0)return e;let s=(i.next_due??"9999")<(t.next_due??"9999")?-1:(i.next_due??"9999")>(t.next_due??"9999")?1:0;return s!==0?s:i.name.localeCompare(t.name)}function le(i,t,e){let s=new Map,a=(r,o,c)=>{let u=s.get(r);u||(u={key:r,title:o,tasks:[]},s.set(r,u)),u.tasks.push(c)};for(let r of i)switch(t){case"none":a("all","All tasks",r);break;case"status":a(r.status,Ct[r.status],r);break;case"area":{let o=r.area_id?e.areaName(r.area_id):void 0;r.area_id&&o?a(r.area_id,o,r):a(Z,"No room",r);break}case"person":{let o=r.assignees.filter(c=>e.personName(c));o.length||a(Z,"Unassigned",r);for(let c of o)a(c,e.personName(c),r);break}case"label":{let o=r.labels.map(c=>e.label(c)).filter(c=>!!c);o.length||a(Z,"No tag",r);for(let c of o)a(c.label_id,c.name,r);break}}let n=[...s.values()];for(let r of n)r.tasks.sort(Dt);return t==="status"?n.sort((r,o)=>ne.indexOf(r.key)-ne.indexOf(o.key)):n.sort((r,o)=>r.key===Z?1:o.key===Z?-1:r.title.localeCompare(o.title)),n}var Mt=(i,t)=>`${i} ${t}${i===1?"":"s"}`;function tt(i){if(!i)return"";let t=i.unit.replace(/s$/,"");return i.value===1?`Every ${t}`:`Every ${i.value} ${i.unit}`}function ce(i,t=E()){if(i.status==="done")return"Done";if(i.status==="snoozed"&&i.snoozed_until)return`Snoozed until ${$(i.snoozed_until,t)}`;let e=i.days_until_due;return e===null||i.next_due===null?"No due date":e<0?`${Mt(-e,"day")} overdue`:e===0?"Today":e===1?"Tomorrow":e<14?`In ${e} days`:$(i.next_due,t)}function it(i){switch(i.schedule_type){case"floating":return`${tt(i.interval)} after done`;case"fixed":return`${tt(i.interval)}, on schedule`;case"one_off":return"One-off"}}function M(i){let t=i.user?.id;if(t)return Object.values(i.states).find(e=>e.entity_id.startsWith("person.")&&e.attributes.user_id===t)?.entity_id}function v(i,t){let e=i.states[t];return e?e.attributes.friendly_name??t:void 0}function k(){let i=new Date,t=e=>String(e).padStart(2,"0");return`${i.getFullYear()}-${t(i.getMonth()+1)}-${t(i.getDate())}`}function L(i,t){let[e,s,a]=i.split("-").map(Number),n=new Date(e,s-1,a+t),r=o=>String(o).padStart(2,"0");return`${n.getFullYear()}-${r(n.getMonth()+1)}-${r(n.getDate())}`}function Lt(i){let[t,e,s]=i.split("-").map(Number);return new Date(Date.UTC(t,e-1,s))}function st(i){return i.toISOString().slice(0,10)}function oe(i,t,e=1){let s=Lt(i),a=t.value*e;if(t.unit==="days"||t.unit==="weeks")return s.setUTCDate(s.getUTCDate()+a*(t.unit==="weeks"?7:1)),st(s);let n=a*(t.unit==="years"?12:1),r=s.getUTCDate(),o=new Date(Date.UTC(s.getUTCFullYear(),s.getUTCMonth()+n,1)),c=new Date(Date.UTC(o.getUTCFullYear(),o.getUTCMonth()+1,0)).getUTCDate();return o.setUTCDate(Math.min(r,c)),st(o)}function at(i,t,e,s=400){if(!i.next_due||i.archived)return[];if(i.schedule_type==="one_off"||!i.interval)return i.next_due>=t&&i.next_due<e?[i.next_due]:[];let a=i.interval,n=[];if(i.schedule_type==="fixed"){let o=i.start_date??i.next_due,c=0,u=i.next_due;for(;u<e&&n.length<s;){u>=t&&n.push(u);let p=u;for(;u<=p&&c<1e5;)u=oe(o,a,++c)}return n}let r=i.next_due;for(;r<e&&n.length<s;)r>=t&&n.push(r),r=oe(r,a);return n}function rt(i,t){let e=t.slice(0,-1);return i===1?e:`${i} ${t}`}var nt=["overdue","due","upcoming"],ct=[{value:"overdue",label:"Overdue"},{value:"due",label:"Due today"},{value:"upcoming",label:"Coming up"},{value:"ok",label:"Later"},{value:"snoozed",label:"Snoozed"}],It={title:"Title",group_by:"Group by",show:"Show tasks that are",areas:"Only these rooms",assignees:"Only these people",labels:"Only these tags",mine_only:"Only tasks assigned to the viewer",max_items:"Maximum tasks",compact:"Compact rows (hide room, people and tags)"};function ot(i){history.pushState(null,"",i),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}var O=class extends f{constructor(){super(...arguments);this._labels=new Map;this._error=""}static getStubConfig(){return{title:"Home maintenance",group_by:"none",show:nt}}static getConfigForm(){return{schema:[{name:"title",selector:{text:{}}},{name:"group_by",selector:{select:{mode:"dropdown",options:[{value:"none",label:"Nothing"},{value:"area",label:"Room"},{value:"person",label:"Person"},{value:"label",label:"Tag"},{value:"status",label:"Status"}]}}},{name:"show",selector:{select:{multiple:!0,options:ct}}},{name:"areas",selector:{area:{multiple:!0}}},{name:"assignees",selector:{entity:{multiple:!0,filter:{domain:"person"}}}},{name:"labels",selector:{label:{multiple:!0}}},{type:"grid",name:"",schema:[{name:"max_items",selector:{number:{min:1,max:100,mode:"box"}}},{name:"mine_only",selector:{boolean:{}}}]},{name:"compact",selector:{boolean:{}}}],computeLabel:e=>It[e.name]??e.name,assertConfig:e=>lt(e)}}setConfig(e){lt(e),this._config=e}getCardSize(){let e=Math.min(this._filtered().length,this._config?.max_items??8);return 1+Math.max(1,e)}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this.hass&&!this._unsub&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(e=>e()).catch(()=>{}),this._unsub=void 0}updated(e){e.has("hass")&&this.hass&&!this._unsub&&this.isConnected&&this._subscribe()}_subscribe(){this._unsub=se(this.hass,e=>{this._tasks=e,this._error=""}),this._unsub.catch(e=>{this._error=e?.message??"Upkeep is not set up.",this._unsub=void 0}),re(this.hass).then(e=>{this._labels=new Map(e.map(s=>[s.label_id,s]))})}_filtered(){let e=this._config;if(!e||!this._tasks)return[];let s=e.show?.length?e.show:nt,a=e.mine_only&&this.hass?M(this.hass):void 0;return this._tasks.filter(n=>!n.archived&&s.includes(n.status)&&(!e.areas?.length||n.area_id!==null&&e.areas.includes(n.area_id))&&(!e.assignees?.length||n.assignees.some(r=>e.assignees.includes(r)))&&(!e.labels?.length||n.labels.some(r=>e.labels.includes(r)))&&(!e.mine_only||a!==void 0&&n.assignees.includes(a)))}render(){if(!this._config||!this.hass)return d;let e=this._config.title,s=this._filtered(),a=s.filter(p=>p.status==="overdue").length,n=le(s,this._config.group_by??"none",{areaName:p=>this.hass.areas?.[p]?.name,personName:p=>v(this.hass,p),label:p=>this._labels.get(p)}),r=this._config.max_items??1/0,o=n.map(p=>{let h=p.tasks.slice(0,Math.max(0,r));return r-=h.length,{...p,tasks:h}}).filter(p=>p.tasks.length),c=s.length-o.reduce((p,h)=>p+h.tasks.length,0),u=(this._config.group_by??"none")!=="none";return l`<ha-card>
      ${e?l`<div class="card-header">
            <span>${e}</span>
            ${a?l`<span class="badge">${a} overdue</span>`:d}
          </div>`:d}
      <div class="body ${e?"":"no-title"}">
        ${this._error?l`<p class="empty">${this._error}</p>`:this._tasks===void 0?l`<p class="empty">Loading…</p>`:s.length?o.map(p=>l`${u?l`<div class="group">${p.title}</div>`:d}
                    ${p.tasks.map(h=>l`<upkeep-task-row .hass=${this.hass} .task=${h} .labels=${this._labels}
                        ?compact=${this._config.compact} .groupBy=${this._config.group_by} .groupKey=${p.key}
                        @upkeep-open-task=${()=>ot(`/upkeep?task=${h.id}`)}></upkeep-task-row>`)}`):l`<p class="empty"><ha-icon icon="mdi:check-circle-outline"></ha-icon> Nothing to do right now</p>`}
      </div>
      <div class="footer">
        ${c>0?l`<span class="muted">+${c} more</span>`:l`<span></span>`}
        <button class="btn link" @click=${()=>ot("/upkeep")}>Open Upkeep</button>
      </div>
    </ha-card>`}};O.properties={hass:{attribute:!1},_config:{state:!0},_tasks:{state:!0},_labels:{state:!0},_error:{state:!0}},O.styles=[S,_`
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
    `];function lt(i){if(!i)throw new Error("Invalid configuration");let t=["none","area","person","label","status"];if(i.group_by&&!t.includes(i.group_by))throw new Error(`group_by must be one of ${t.join(", ")}`);let e=ct.map(s=>s.value).concat("done");for(let s of i.show??[])if(!e.includes(s))throw new Error(`Unknown status in show: ${s}`);if(i.max_items!==void 0&&!(Number(i.max_items)>=1))throw new Error("max_items must be 1 or more")}var H=class extends f{constructor(){super(...arguments);this.value="";this.format=E();this.label="";this._text="";this._invalid=!1}willUpdate(e){(e.has("value")||e.has("format"))&&(this._text=this.value?J(this.value,this.format):"",this._invalid=!1)}_emit(e){this.value=e,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e}}))}_commit(){let e=this._text.trim();if(!e){this._emit("");return}let s=Xe(e,this.format);s?(this._emit(s),this._text=J(s,this.format),this._invalid=!1):this._invalid=!0}_openPicker(){let e=this.renderRoot.querySelector("input[type=date]");if(e){e.value=this.value;try{e.showPicker()}catch{e.focus()}}}render(){return l`<div class="wrap ${this._invalid?"invalid":""}">
        <input
          type="text"
          inputmode="numeric"
          aria-label=${this.label}
          placeholder=${Se(this.format)}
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
      ${this._invalid?l`<div class="error">Use the format ${Se(this.format)}</div>`:""}`}};H.properties={value:{type:String},format:{attribute:!1},label:{type:String},_text:{state:!0},_invalid:{state:!0}},H.styles=_`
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
  `;function dt(i,t,e=60){let s=t.trim().toLowerCase().replace(/^mdi:/,"");if(!s)return i.slice(0,e).map(o=>o.name);let a=[],n=[],r=[];for(let o of i)if(o.name.startsWith(s)?a.push(o.name):o.name.includes(s)?n.push(o.name):o.keywords?.some(c=>c.toLowerCase().includes(s))&&r.push(o.name),a.length>=e)break;return[...a,...n,...r].slice(0,e)}var pt;function Nt(){return pt??=fetch("/static/mdi/iconList.json").then(i=>i.ok?i.json():[]).catch(()=>[]),pt}var U=class extends f{constructor(){super(...arguments);this.value="";this.placeholder="mdi:wrench";this._query="";this._open=!1;this._results=[];this._icons=[]}willUpdate(e){e.has("value")&&!this._open&&(this._query=this.value??"")}async _show(){this._open=!0,this._icons.length||(this._icons=await Nt()),this._filter()}_filter(){this._results=dt(this._icons,this._query===this.value?"":this._query)}_pick(e){this.value=e,this._query=e,this._open=!1,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e}}))}_onInput(e){this._query=e.target.value,this._filter();let s=this._query.trim(),a=s?s.includes(":")?s:`mdi:${s}`:"";this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:a}}))}_onFocusOut(e){this.renderRoot.contains(e.relatedTarget)||(this._open=!1)}render(){let e=this.value||this.placeholder;return l`<div class="field" @focusout=${this._onFocusOut}>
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
        ${this.value?l`<button type="button" class="clear" aria-label="Clear icon"
              @click=${()=>this._pick("")}>×</button>`:d}
      </div>
      ${this._open?l`<div class="grid" role="listbox">
            ${this._results.length?this._results.map(s=>l`<button type="button" role="option" title=${s}
                    aria-selected=${this.value===`mdi:${s}`}
                    class=${this.value===`mdi:${s}`?"selected":""}
                    @click=${()=>this._pick(`mdi:${s}`)}>
                    <ha-icon .icon=${`mdi:${s}`}></ha-icon>
                    <span>${s}</span>
                  </button>`):l`<div class="none">No icons found</div>`}
          </div>`:d}
    </div>`}};U.properties={value:{type:String},placeholder:{type:String},_query:{state:!0},_open:{state:!0},_results:{state:!0}},U.styles=_`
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
  `;var de="0.5.0";var ut=[{value:"area",label:"Room"},{value:"person",label:"Person"},{value:"label",label:"Tag"},{value:"status",label:"Status"},{value:"none",label:"None"}],ht="upkeep-panel-settings",P=class extends f{constructor(){super();this.narrow=!1;this._labels=new Map;this._groupBy="area";this._mine=!1;this._show="active";this._search="";this._view="list";this._month=k().slice(0,7);this._creating=!1;this._stale=!1;this._error="";this._labelsLoading=!1;try{let e=JSON.parse(localStorage.getItem(ht)??"{}");ut.some(s=>s.value===e.groupBy)&&(this._groupBy=e.groupBy),this._mine=!!e.mine,e.view==="calendar"&&(this._view="calendar")}catch{}}_saveSettings(){localStorage.setItem(ht,JSON.stringify({groupBy:this._groupBy,mine:this._mine,view:this._view}))}connectedCallback(){super.connectedCallback(),this.hass&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(e=>e()).catch(()=>{}),this._unsub=void 0}updated(e){e.has("hass")&&this.hass&&!this._unsub&&this._subscribe(),(e.has("route")||e.has("_tasks"))&&this._openFromUrl()}_openFromUrl(){let e=new URLSearchParams(location.search).get("task");!e||!this._tasks?.some(s=>s.id===e)||(this._dialogTask=e,history.replaceState(history.state,"",location.pathname))}_subscribe(){this._unsub=se(this.hass,e=>{this._tasks=e,e.some(s=>s.labels.some(a=>!this._labels.has(a)))&&this._refreshLabels()}),this._unsub.catch(e=>{this._error=e?.message??"Could not load Upkeep tasks.",this._unsub=void 0}),this._refreshLabels(),Je(this.hass).then(e=>this._stale=e!==de).catch(()=>{})}async _refreshLabels(){if(!this._labelsLoading){this._labelsLoading=!0;try{let e=await re(this.hass);this._labels=new Map(e.map(s=>[s.label_id,s]))}finally{this._labelsLoading=!1}}}get _visible(){let e=this._mine?M(this.hass):void 0,s=this._search.trim().toLowerCase();return(this._tasks??[]).filter(a=>!(this._show==="active"&&(a.archived||a.status==="done")||this._show==="archived"&&!a.archived||this._mine&&e&&!a.assignees.includes(e)||s&&!a.name.toLowerCase().includes(s)))}render(){if(!this.hass)return d;let e=!!this.hass.user?.is_admin,s=M(this.hass);return l`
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
      ${this._stale?l`<div class="banner">Upkeep was updated. <button class="btn" @click=${()=>location.reload()}>Reload</button></div>`:d}
      <div class="toolbar">
        <input class="search" type="search" placeholder="Search tasks" .value=${this._search}
          @input=${a=>this._search=a.target.value} />
        ${this._view==="list"?l`<label>Group by
              <select @change=${a=>{this._groupBy=a.target.value,this._saveSettings()}}>
                ${ut.map(a=>l`<option value=${a.value} ?selected=${a.value===this._groupBy}>${a.label}</option>`)}
              </select>
            </label>
            <label>Show
              <select @change=${a=>this._show=a.target.value}>
                <option value="active" ?selected=${this._show==="active"}>Active</option>
                <option value="all" ?selected=${this._show==="all"}>All</option>
                <option value="archived" ?selected=${this._show==="archived"}>Archived</option>
              </select>
            </label>`:d}
        ${s?l`<label class="check"><input type="checkbox" .checked=${this._mine}
              @change=${a=>{this._mine=a.target.checked,this._saveSettings()}} />
              My tasks</label>`:d}
      </div>
      <div class="content">
        ${this._error?l`<p class="empty error">${this._error}</p>`:this._tasks===void 0?l`<p class="empty">Loading…</p>`:this._view==="list"?this._renderList(e):this._renderCalendar()}
      </div>
      ${e?l`<button class="fab" @click=${()=>this._creating=!0} aria-label="Add task">
            <ha-icon icon="mdi:plus"></ha-icon><span>Add task</span>
          </button>`:d}
      ${this._renderDialog(e)}
    `}_renderList(e){let s=this._visible;if(!this._tasks.length)return l`<div class="empty">
        <ha-icon icon="mdi:hammer-wrench"></ha-icon>
        <p>No maintenance tasks yet.</p>
        ${e?l`<button class="btn primary" @click=${()=>this._creating=!0}>Add your first task</button>`:d}
      </div>`;if(!s.length)return l`<p class="empty">Nothing matches.</p>`;let a=le(s,this._groupBy,{areaName:n=>this.hass.areas?.[n]?.name,personName:n=>v(this.hass,n),label:n=>this._labels.get(n)});return l`${a.map(n=>l`<ha-card class="group">
        <h2>${n.title} <span class="count">${n.tasks.length}</span></h2>
        ${n.tasks.map(r=>l`<upkeep-task-row .hass=${this.hass} .task=${r} .labels=${this._labels}
            .groupBy=${this._groupBy} .groupKey=${n.key} @upkeep-open-task=${o=>this._dialogTask=o.detail.taskId}></upkeep-task-row>`)}
      </ha-card>`)}`}_renderCalendar(){let[e,s]=this._month.split("-").map(Number),a=new Date(e,s-1,1),n=(a.getDay()+6)%7,r=L(`${this._month}-01`,-n),o=L(r,42),c=new Map;for(let m of this._visible)for(let g of at(m,r,o))c.set(g,[...c.get(g)??[],m]);let u=k(),p=Array.from({length:42},(m,g)=>L(r,g)),h=m=>{let g=new Date(e,s-1+m,1);this._month=`${g.getFullYear()}-${String(g.getMonth()+1).padStart(2,"0")}`},b=this.hass.locale?.language;return l`<ha-card class="calendar">
      <div class="cal-head">
        <button class="icon-btn" aria-label="Previous month" @click=${()=>h(-1)}><ha-icon icon="mdi:chevron-left"></ha-icon></button>
        <h2>${a.toLocaleDateString(b,{month:"long",year:"numeric"})}</h2>
        <button class="icon-btn" aria-label="Next month" @click=${()=>h(1)}><ha-icon icon="mdi:chevron-right"></ha-icon></button>
        <button class="btn" @click=${()=>this._month=u.slice(0,7)}>Today</button>
      </div>
      <div class="grid">
        ${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(m=>l`<div class="dow">${m}</div>`)}
        ${p.map(m=>{let g=c.get(m)??[],ft=m.slice(0,7)!==this._month;return l`<div class="day ${ft?"other":""} ${m===u?"today":""}">
            <div class="num">${Number(m.slice(8))}</div>
            ${g.slice(0,4).map(F=>l`<button class="event ${m<u?"overdue":F.next_due===m?F.status:"future"}"
                title=${F.name} @click=${()=>this._dialogTask=F.id}>${F.name}</button>`)}
            ${g.length>4?l`<div class="more">+${g.length-4} more</div>`:d}
          </div>`})}
      </div>
      <p class="muted note">Future dates of floating tasks assume each one is done on time.</p>
    </ha-card>`}_renderDialog(e){if(this._creating)return l`<upkeep-task-dialog .hass=${this.hass} .labels=${this._labels} can-edit
        @closed=${()=>this._creating=!1}></upkeep-task-dialog>`;let s=this._dialogTask?this._tasks?.find(a=>a.id===this._dialogTask):void 0;return s?l`<upkeep-task-dialog .hass=${this.hass} .task=${s} .labels=${this._labels}
      ?can-edit=${e} @closed=${()=>this._dialogTask=void 0}></upkeep-task-dialog>`:d}};P.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},panel:{attribute:!1},_tasks:{state:!0},_labels:{state:!0},_groupBy:{state:!0},_mine:{state:!0},_show:{state:!0},_search:{state:!0},_view:{state:!0},_month:{state:!0},_dialogTask:{state:!0},_creating:{state:!0},_stale:{state:!0},_error:{state:!0}},P.styles=[S,_`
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
    `];var Ot=["days","weeks","months","years"];function pe(i){return{name:i?.name??"",description:i?.description??"",icon:i?.icon??"",schedule_type:i?.schedule_type??"floating",interval_value:i?.interval?.value??1,interval_unit:i?.interval?.unit??"months",start_date:(i?.schedule_type==="floating"?i.next_due:i?.start_date)??i?.start_date??k(),floating_from:i?.last_completed?"done":"due",last_done:i?.last_completed??k(),due_date:i?.due_date??"",warn_days:i?.warn_days??7,notify_upcoming:i?.notify_upcoming??!1,due_time:i?.due_time??"",catch_up:i?.catch_up??!1,area_id:i?.area_id??"",assignees:[...i?.assignees??[]],tags:[...i?.labels??[]]}}var z=class extends f{constructor(){super(...arguments);this.labels=new Map;this.canEdit=!1;this._mode="view";this._draft=pe();this._error="";this._busy=!1;this._tagInput="";this._iconOpen=!1;this._notesOpen=!1;this._reminderOpen=!1;this._lastRecurring="floating";this._onKey=e=>{e.key==="Escape"&&this._close()}}connectedCallback(){super.connectedCallback(),this._mode=this.task?"view":"edit",this._draft=pe(this.task),this.task&&this.task.schedule_type!=="one_off"&&(this._lastRecurring=this.task.schedule_type),this.task&&this._loadHistory(),window.addEventListener("keydown",this._onKey)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._onKey)}async _loadHistory(){try{this._history=await Ve(this.hass,this.task.id)}catch{this._history=[]}}_close(){this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}))}async _run(e,s=!1){this._busy=!0,this._error="";try{await e(),s?this._close():this.task&&this._loadHistory()}catch(a){this._error=a?.message??String(a)}finally{this._busy=!1}}_set(e,s){this._draft={...this._draft,[e]:s}}_input(e=this._draft){let s=e.schedule_type!=="one_off",a=e.schedule_type==="floating"&&e.floating_from==="done",n={name:e.name.trim(),description:e.description.trim()||null,icon:e.icon.trim()||null,schedule_type:e.schedule_type,interval:s?{value:Number(e.interval_value),unit:e.interval_unit}:null,start_date:s&&!a&&e.start_date||null,due_date:s?null:e.due_date||null,warn_days:Number(e.warn_days),notify_upcoming:e.notify_upcoming,due_time:e.due_time||null,catch_up:e.schedule_type==="fixed"&&e.catch_up,area_id:e.area_id||null,assignees:e.assignees,labels:e.tags};return e.schedule_type==="floating"&&(n.last_completed=a&&e.last_done||null,a&&delete n.start_date),n}_changes(){let e=this._input(pe(this.task)),s=this._input(),a={};for(let[n,r]of Object.entries(s))JSON.stringify(r)!==JSON.stringify(e[n])&&(a[n]=r);return a}async _save(e){if(e.preventDefault(),!this._draft.name.trim()){this._error="Give the task a name.";return}if(this._tagInput.trim()&&this._addTag(),this._draft.schedule_type==="floating"&&this._draft.floating_from==="done"){if(!this._draft.last_done){this._error="Enter when it was last done.";return}if(this._draft.last_done>k()){this._error="The last done date can't be in the future.";return}}await this._run(async()=>{if(this.task){let s=this._changes();Object.keys(s).length&&(this.task=await We(this.hass,this.task.id,s)),this._mode="view"}else await je(this.hass,this._input()),this._close()})}_addTag(){let e=this._tagInput.trim();if(!e)return;let a=[...this.labels.values()].find(n=>n.name.toLowerCase()===e.toLowerCase())?.label_id??e;this._draft.tags.includes(a)||this._set("tags",[...this._draft.tags,a]),this._tagInput=""}_tagName(e){return this.labels.get(e)?.name??e}render(){return l`
      <div class="scrim" @click=${this._close}></div>
      <div class="dialog" role="dialog" aria-modal="true" aria-label=${this.task?.name??"New task"}>
        ${this._mode==="edit"?this._renderEdit():this._renderView()}
      </div>
    `}get _fmt(){return E(this.hass.locale)}_renderView(){let e=this.task,s=this._fmt,a=e.area_id?this.hass.areas?.[e.area_id]?.name:void 0,n=M(this.hass),r=!e.archived&&e.status!=="done";return l`
      <header>
        <ha-icon .icon=${e.icon??"mdi:wrench"}></ha-icon>
        <h2>${e.name}</h2>
        <button class="icon-btn" aria-label="Close" @click=${this._close}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </header>
      <div class="content">
        <div class="facts">
          <div><span class="muted">Due</span><span class="due-text s-${e.status}">${ce(e,s)}${e.next_due&&e.days_until_due!==null&&Math.abs(e.days_until_due)<14?l` <span class="muted">(${$(e.next_due,s)})</span>`:d}</span></div>
          <div><span class="muted">Schedule</span><span>${it(e)}${e.due_time?`, at ${e.due_time}`:""}</span></div>
          ${e.last_completed?l`<div><span class="muted">Last done</span><span>${$(e.last_completed,s)}</span></div>`:d}
          ${a?l`<div><span class="muted">Room</span><span>${a}</span></div>`:d}
          ${e.assignees.length?l`<div><span class="muted">Who</span><span>${e.assignees.map(o=>v(this.hass,o)??o).join(", ")}</span></div>`:d}
          ${e.labels.length?l`<div><span class="muted">Tags</span><span>${e.labels.map(o=>this._tagName(o)).join(", ")}</span></div>`:d}
          ${e.archived?l`<div><span class="muted">Archived</span><span>Yes</span></div>`:d}
        </div>
        ${e.description?l`<p class="description">${e.description}</p>`:d}

        ${r?l`<div class="actions">
              <button class="btn primary" ?disabled=${this._busy}
                @click=${()=>this._run(()=>ie(this.hass,e.id,n?{completed_by:n}:{}),!0)}>
                Mark done
              </button>
              <button class="btn" ?disabled=${this._busy}
                @click=${()=>this._run(()=>ae(this.hass,e.id,L(k(),1)),!0)}>
                Snooze 1 day
              </button>
              <button class="btn" ?disabled=${this._busy}
                @click=${()=>this._run(()=>ae(this.hass,e.id,L(k(),7)),!0)}>
                Snooze 1 week
              </button>
              ${e.snoozed_until?l`<button class="btn" ?disabled=${this._busy}
                    @click=${()=>this._run(()=>ae(this.hass,e.id,null))}>Unsnooze</button>`:d}
              ${e.schedule_type==="fixed"?l`<button class="btn" ?disabled=${this._busy}
                    @click=${()=>this._run(()=>qe(this.hass,e.id),!0)}>Skip this one</button>`:d}
            </div>`:d}

        <h3>History</h3>
        ${this._history===void 0?l`<p class="muted">Loading…</p>`:this._history.length===0?l`<p class="muted">Not done yet.</p>`:l`<ul class="history">
                ${this._history.map(o=>l`<li>
                    <span>${et(o.completed_at,s)}</span>
                    ${o.completed_by?l`<span class="muted">by ${v(this.hass,o.completed_by)??o.completed_by}</span>`:d}
                    ${o.due_at_completion&&o.completed_at.slice(0,10)>o.due_at_completion?l`<span class="chip">late</span>`:d}
                    ${o.note?l`<div class="muted note">${o.note}</div>`:d}
                  </li>`)}
              </ul>`}
        ${this._error?l`<p class="error">${this._error}</p>`:d}
      </div>
      ${this.canEdit?l`<footer>
            <button class="btn danger" ?disabled=${this._busy}
              @click=${()=>{confirm(`Delete "${e.name}" and its history?`)&&this._run(()=>Ge(this.hass,e.id),!0)}}>Delete</button>
            <button class="btn" ?disabled=${this._busy}
              @click=${()=>this._run(async()=>{this.task=await Ke(this.hass,e.id,!e.archived)})}>
              ${e.archived?"Restore":"Archive"}
            </button>
            <span class="grow"></span>
            <button class="btn primary" @click=${()=>{this._draft=pe(this.task),this._mode="edit"}}>Edit</button>
          </footer>`:d}
    `}_summary(){let e=this._draft,s=this._fmt,a=e.due_time?` at ${e.due_time}`:"";if(e.schedule_type==="one_off")return e.due_date?`Due ${$(e.due_date,s)}${a}`:"Once, no due date";let n=rt(Number(e.interval_value)||1,e.interval_unit);if(e.schedule_type==="fixed")return e.start_date?`Every ${n} from ${$(e.start_date,s)}${a}`:`Every ${n}`;let r=e.floating_from==="done"?e.last_done&&oe(e.last_done,{value:Number(e.interval_value)||1,unit:e.interval_unit}):e.start_date;return r?`Due ${$(r,s)}${a}, then every ${n} after it's done`:`Every ${n} after it's done`}_inlineDate(e,s,a){return l`<upkeep-date-input class="inline-date" .value=${s} .format=${this._fmt} label=${e}
      @value-changed=${n=>a(n.detail.value)}></upkeep-date-input>`}_setRepeats(e){let s=this._draft;e!==(s.schedule_type!=="one_off")&&(e||(this._lastRecurring=s.schedule_type),this._set("schedule_type",e?this._lastRecurring:"one_off"))}_renderSchedule(){let e=this._draft,s=!!this.task,a=e.schedule_type!=="one_off",n=Number(e.interval_value)||1;return l`<div class="schedule">
      <div class="segmented small" role="radiogroup" aria-label="Repeats">
        ${[{on:!0,label:"Repeats"},{on:!1,label:"Once"}].map(r=>l`<label class=${a===r.on?"selected":""}>
            <input type="radio" name="repeats" .checked=${a===r.on}
              @change=${()=>this._setRepeats(r.on)} />${r.label}
          </label>`)}
      </div>
      ${a?l`<div class="sentence">
              <span>Every</span>
              <input class="num" type="number" min="1" max="1000" aria-label="Every" .value=${String(e.interval_value)}
                @input=${r=>this._set("interval_value",Number(r.target.value))} />
              <select aria-label="Unit"
                @change=${r=>this._set("interval_unit",r.target.value)}>
                ${Ot.map(r=>l`<option value=${r} ?selected=${r===e.interval_unit}>${n===1?r.slice(0,-1):r}</option>`)}
              </select>
              <select aria-label="Counted from"
                @change=${r=>this._set("schedule_type",r.target.value)}>
                <option value="floating" ?selected=${e.schedule_type==="floating"}>after it's done</option>
                <option value="fixed" ?selected=${e.schedule_type==="fixed"}>on a fixed schedule</option>
              </select>
            </div>
            ${e.schedule_type==="floating"?e.floating_from==="done"?l`<div class="sentence">
                    <span>Last done</span>
                    ${this._inlineDate("Last done",e.last_done,r=>this._set("last_done",r))}
                    <button type="button" class="link" @click=${()=>this._set("floating_from","due")}>
                      Set the ${s?"next":"first"} due date instead
                    </button>
                  </div>`:l`<div class="sentence">
                    <span>${s?"Next due":"First due"}</span>
                    ${this._inlineDate("Due",e.start_date,r=>this._set("start_date",r))}
                    <button type="button" class="link" @click=${()=>this._set("floating_from","done")}>
                      I know when it was last done
                    </button>
                  </div>`:l`<div class="sentence">
                    <span>Starting</span>
                    ${this._inlineDate("Starting",e.start_date,r=>this._set("start_date",r))}
                  </div>
                  <label class="check small" title="If several dates are missed, marking it done moves to the next missed date instead of skipping to the future.">
                    <input type="checkbox" .checked=${e.catch_up}
                      @change=${r=>this._set("catch_up",r.target.checked)} />
                    Catch up on missed dates one at a time
                  </label>`}`:l`<div class="sentence">
            <span>Due</span>
            ${this._inlineDate("Due",e.due_date,r=>this._set("due_date",r))}
            <span class="muted">optional</span>
          </div>`}
    </div>`}_renderWho(){let e=this._draft,s=Object.values(this.hass.areas??{}).sort((r,o)=>r.name.localeCompare(o.name)),a=Object.keys(this.hass.states).filter(r=>r.startsWith("person.")).sort((r,o)=>(v(this.hass,r)??r).localeCompare(v(this.hass,o)??o)),n=[...this.labels.values()].filter(r=>!e.tags.includes(r.label_id));return l`<div class="who">
      <span class="section-label">Who &amp; where</span>
      <div class="chips">
        <label class="chip pick ${e.area_id?"set":"add"}">
          <ha-icon icon="mdi:sofa-outline"></ha-icon>
          <select aria-label="Room" @change=${r=>this._set("area_id",r.target.value)}>
            <option value="" ?selected=${!e.area_id}>${e.area_id?"No room":"Room"}</option>
            ${s.map(r=>l`<option value=${r.area_id} ?selected=${r.area_id===e.area_id}>${r.name}</option>`)}
          </select>
        </label>
        ${a.map(r=>{let o=e.assignees.includes(r);return l`<button type="button" class="chip pick ${o?"set":"add"}" aria-pressed=${o}
            @click=${()=>this._set("assignees",o?e.assignees.filter(c=>c!==r):[...e.assignees,r])}>
            <ha-icon icon=${o?"mdi:account":"mdi:account-plus-outline"}></ha-icon>${v(this.hass,r)}
          </button>`})}
        ${e.tags.map(r=>l`<span class="chip pick set">
            <ha-icon icon="mdi:tag-outline"></ha-icon>${this._tagName(r)}${this.labels.has(r)?d:l`<em>&nbsp;(new)</em>`}
            <button type="button" class="chip-x" aria-label="Remove ${this._tagName(r)}"
              @click=${()=>this._set("tags",e.tags.filter(o=>o!==r))}>×</button>
          </span>`)}
        <span class="chip pick add tag-input">
          <ha-icon icon="mdi:tag-plus-outline"></ha-icon>
          <input list="upkeep-labels" placeholder="tag" aria-label="Add a tag" .value=${this._tagInput}
            @input=${r=>this._tagInput=r.target.value}
            @change=${()=>this._addTag()}
            @keydown=${r=>{r.key==="Enter"&&(r.preventDefault(),this._addTag())}} />
          <datalist id="upkeep-labels">
            ${n.map(r=>l`<option value=${r.name}></option>`)}
          </datalist>
        </span>
      </div>
    </div>`}_renderReminder(){let e=this._draft,s=[`Reminder at ${e.due_time||"12:00"}`,`coming up ${e.warn_days} day${Number(e.warn_days)===1?"":"s"} before`];return e.notify_upcoming&&s.push("notifies early"),l`<details class="reminder" ?open=${this._reminderOpen}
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
          ${e.due_time?l`<button type="button" class="link" @click=${()=>this._set("due_time","")}>Use midday</button>`:l`<span class="muted">(empty = 12:00)</span>`}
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
    </details>`}_renderEdit(){let e=this._draft,s=this._notesOpen||!!e.description;return l`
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
          ${this._iconOpen?l`<upkeep-icon-picker .value=${e.icon}
                @value-changed=${a=>this._set("icon",a.detail.value)}></upkeep-icon-picker>`:d}
          ${this._renderSchedule()}
          ${this._renderWho()}
          ${this._renderReminder()}
          ${s?l`<textarea rows="3" aria-label="Notes" placeholder="Notes" .value=${e.description}
                @input=${a=>this._set("description",a.target.value)}></textarea>`:l`<button type="button" class="link add-notes" @click=${()=>this._notesOpen=!0}>+ Add notes</button>`}
          ${this._error?l`<p class="error">${this._error}</p>`:d}
        </div>
        <footer class="edit-footer">
          <span class="summary">${this._summary()}</span>
          <span class="buttons">
            <button type="button" class="btn" @click=${()=>this.task?this._mode="view":this._close()}>Cancel</button>
            <button type="submit" class="btn primary" ?disabled=${this._busy}>${this.task?"Save":"Add task"}</button>
          </span>
        </footer>
      </form>
    `}};z.properties={hass:{attribute:!1},task:{attribute:!1},labels:{attribute:!1},canEdit:{type:Boolean,attribute:"can-edit"},_mode:{state:!0},_draft:{state:!0},_history:{state:!0},_error:{state:!0},_busy:{state:!0},_tagInput:{state:!0},_iconOpen:{state:!0},_notesOpen:{state:!0},_reminderOpen:{state:!0}},z.styles=[S,_`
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
    `];var Ht={overdue:"mdi:alert-circle",due:"mdi:clock-alert-outline"},R=class extends f{constructor(){super(...arguments);this.labels=new Map;this.compact=!1;this._busy=!1}_open(){this.dispatchEvent(new CustomEvent("upkeep-open-task",{detail:{taskId:this.task.id},bubbles:!0,composed:!0}))}async _done(e){e.stopPropagation(),this._busy=!0;try{await ie(this.hass,this.task.id)}finally{this._busy=!1}}render(){let e=this.task,s=(c,u)=>this.groupBy===c&&(c==="area"||this.groupKey===u),a=e.area_id&&!s("area",e.area_id)?this.hass.areas?.[e.area_id]?.name:void 0,n=e.assignees.filter(c=>!s("person",c)).map(c=>v(this.hass,c)).filter(Boolean),r=e.labels.filter(c=>!s("label",c)).map(c=>this.labels.get(c)).filter(c=>!!c),o=e.status!=="done"&&!e.archived;return l`
      <div class="row s-${e.status}" @click=${this._open} role="button" tabindex="0"
        @keydown=${c=>c.key==="Enter"&&this._open()}>
        <div class="icon s-${e.status}">
          <ha-icon .icon=${Ht[e.status]??e.icon??"mdi:wrench"}></ha-icon>
        </div>
        <div class="main">
          <div class="name">${e.name}</div>
          ${this.compact?d:l`<div class="meta">
                ${a?l`<span class="chip"><ha-icon icon="mdi:sofa-outline"></ha-icon>${a}</span>`:d}
                ${n.map(c=>l`<span class="chip"><ha-icon icon="mdi:account"></ha-icon>${c}</span>`)}
                ${r.map(c=>l`<span class="chip tag" style=${c.color?`--tag-color: ${Ut(c.color)}`:""}
                    >${c.icon?l`<ha-icon .icon=${c.icon}></ha-icon>`:d}${c.name}</span
                  >`)}
              </div>`}
        </div>
        <div class="due-text s-${e.status}">${ce(e,E(this.hass.locale))}</div>
        ${o?l`<button class="icon-btn complete" title="Mark done" aria-label="Mark ${e.name} done"
              ?disabled=${this._busy} @click=${this._done}>
              <ha-icon icon="mdi:check"></ha-icon>
            </button>`:l`<span class="spacer"></span>`}
      </div>
    `}};R.properties={hass:{attribute:!1},task:{attribute:!1},labels:{attribute:!1},compact:{type:Boolean},groupBy:{attribute:!1},groupKey:{attribute:!1},_busy:{state:!0}},R.styles=[S,_`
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
    `];function Ut(i){return i.startsWith("#")||i.startsWith("rgb")?i:`var(--${i}-color, ${i})`}function B(i,t){customElements.get(i)||customElements.define(i,t)}B("upkeep-date-input",H);B("upkeep-icon-picker",U);B("upkeep-task-row",R);B("upkeep-task-dialog",z);B("upkeep-panel",P);B("upkeep-card",O);var mt=window.customCards??=[];mt.some(i=>i.type==="upkeep-card")||mt.push({type:"upkeep-card",name:"Upkeep",description:"Home maintenance tasks that are due, with one-tap Done.",preview:!1,documentationURL:"https://github.com/KawOwio/ha-upkeep"});console.info(`%c UPKEEP %c ${de} `,"background:#03a9f4;color:#fff","");
