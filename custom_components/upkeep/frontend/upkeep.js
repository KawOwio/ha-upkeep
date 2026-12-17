var V=globalThis,K=V.ShadowRoot&&(V.ShadyCSS===void 0||V.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ne=Symbol(),ve=new WeakMap,O=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==ne)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(K&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=ve.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&ve.set(e,t))}return t}toString(){return this.cssText}},ye=a=>new O(typeof a=="string"?a:a+"",void 0,ne),v=(a,...t)=>{let e=a.length===1?a[0]:t.reduce((s,i,o)=>s+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+a[o+1],a[0]);return new O(e,a,ne)},xe=(a,t)=>{if(K)a.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=V.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,a.appendChild(s)}},re=K?a=>a:a=>a instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return ye(e)})(a):a;var{is:it,defineProperty:nt,getOwnPropertyDescriptor:rt,getOwnPropertyNames:ot,getOwnPropertySymbols:lt,getPrototypeOf:ct}=Object,Y=globalThis,$e=Y.trustedTypes,pt=$e?$e.emptyScript:"",dt=Y.reactiveElementPolyfillSupport,P=(a,t)=>a,oe={toAttribute(a,t){switch(t){case Boolean:a=a?pt:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,t){let e=a;switch(t){case Boolean:e=a!==null;break;case Number:e=a===null?null:Number(a);break;case Object:case Array:try{e=JSON.parse(a)}catch{e=null}}return e}},we=(a,t)=>!it(a,t),ke={attribute:!0,type:String,converter:oe,reflect:!1,useDefault:!1,hasChanged:we};Symbol.metadata??=Symbol("metadata"),Y.litPropertyMetadata??=new WeakMap;var y=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=ke){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&nt(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:o}=rt(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:i,set(r){let n=i?.call(this);o?.call(this,r),this.requestUpdate(t,n,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ke}static _$Ei(){if(this.hasOwnProperty(P("elementProperties")))return;let t=ct(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(P("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(P("properties"))){let e=this.properties,s=[...ot(e),...lt(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(re(i))}else t!==void 0&&e.push(re(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return xe(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let o=(s.converter?.toAttribute!==void 0?s.converter:oe).toAttribute(e,s.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let o=s.getPropertyOptions(i),r=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:oe;this._$Em=i;let n=r.fromAttribute(e,o.type);this[i]=n??this._$Ej?.get(i)??n,this._$Em=null}}requestUpdate(t,e,s,i=!1,o){if(t!==void 0){let r=this.constructor;if(i===!1&&(o=this[t]),s??=r.getPropertyOptions(t),!((s.hasChanged??we)(o,e)||s.useDefault&&s.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:o},r){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),o!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,o]of s){let{wrapped:r}=o,n=this[i];r!==!0||this._$AL.has(i)||n===void 0||this.C(i,void 0,o,n)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[P("elementProperties")]=new Map,y[P("finalized")]=new Map,dt?.({ReactiveElement:y}),(Y.reactiveElementVersions??=[]).push("2.1.2");var me=globalThis,Se=a=>a,q=me.trustedTypes,Ae=q?q.createPolicy("lit-html",{createHTML:a=>a}):void 0,He="$lit$",x=`lit$${Math.random().toFixed(9).slice(2)}$`,Me="?"+x,ht=`<${Me}>`,S=document,R=()=>S.createComment(""),B=a=>a===null||typeof a!="object"&&typeof a!="function",ge=Array.isArray,ut=a=>ge(a)||typeof a?.[Symbol.iterator]=="function",le=`[ 	
\f\r]`,z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ee=/-->/g,Te=/>/g,k=RegExp(`>|${le}(?:([^\\s"'>=/]+)(${le}*=${le}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ce=/'/g,Le=/"/g,Ie=/^(?:script|style|textarea|title)$/i,fe=a=>(t,...e)=>({_$litType$:a,strings:t,values:e}),l=fe(1),Ct=fe(2),Lt=fe(3),A=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),Ne=new WeakMap,w=S.createTreeWalker(S,129);function Ue(a,t){if(!ge(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ae!==void 0?Ae.createHTML(t):t}var mt=(a,t)=>{let e=a.length-1,s=[],i,o=t===2?"<svg>":t===3?"<math>":"",r=z;for(let n=0;n<e;n++){let c=a[n],d,h,u=-1,b=0;for(;b<c.length&&(r.lastIndex=b,h=r.exec(c),h!==null);)b=r.lastIndex,r===z?h[1]==="!--"?r=Ee:h[1]!==void 0?r=Te:h[2]!==void 0?(Ie.test(h[2])&&(i=RegExp("</"+h[2],"g")),r=k):h[3]!==void 0&&(r=k):r===k?h[0]===">"?(r=i??z,u=-1):h[1]===void 0?u=-2:(u=r.lastIndex-h[2].length,d=h[1],r=h[3]===void 0?k:h[3]==='"'?Le:Ce):r===Le||r===Ce?r=k:r===Ee||r===Te?r=z:(r=k,i=void 0);let m=r===k&&a[n+1].startsWith("/>")?" ":"";o+=r===z?c+ht:u>=0?(s.push(d),c.slice(0,u)+He+c.slice(u)+x+m):c+x+(u===-2?n:m)}return[Ue(a,o+(a[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},j=class a{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let o=0,r=0,n=t.length-1,c=this.parts,[d,h]=mt(t,e);if(this.el=a.createElement(d,s),w.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=w.nextNode())!==null&&c.length<n;){if(i.nodeType===1){if(i.hasAttributes())for(let u of i.getAttributeNames())if(u.endsWith(He)){let b=h[r++],m=i.getAttribute(u).split(x),g=/([.?@])?(.*)/.exec(b);c.push({type:1,index:o,name:g[2],strings:m,ctor:g[1]==="."?pe:g[1]==="?"?de:g[1]==="@"?he:N}),i.removeAttribute(u)}else u.startsWith(x)&&(c.push({type:6,index:o}),i.removeAttribute(u));if(Ie.test(i.tagName)){let u=i.textContent.split(x),b=u.length-1;if(b>0){i.textContent=q?q.emptyScript:"";for(let m=0;m<b;m++)i.append(u[m],R()),w.nextNode(),c.push({type:2,index:++o});i.append(u[b],R())}}}else if(i.nodeType===8)if(i.data===Me)c.push({type:2,index:o});else{let u=-1;for(;(u=i.data.indexOf(x,u+1))!==-1;)c.push({type:7,index:o}),u+=x.length-1}o++}}static createElement(t,e){let s=S.createElement("template");return s.innerHTML=t,s}};function L(a,t,e=a,s){if(t===A)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,o=B(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(a),i._$AT(a,e,s)),s!==void 0?(e._$Co??=[])[s]=i:e._$Cl=i),i!==void 0&&(t=L(a,i._$AS(a,t.values),i,s)),t}var ce=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??S).importNode(e,!0);w.currentNode=i;let o=w.nextNode(),r=0,n=0,c=s[0];for(;c!==void 0;){if(r===c.index){let d;c.type===2?d=new W(o,o.nextSibling,this,t):c.type===1?d=new c.ctor(o,c.name,c.strings,this,t):c.type===6&&(d=new ue(o,this,t)),this._$AV.push(d),c=s[++n]}r!==c?.index&&(o=w.nextNode(),r++)}return w.currentNode=S,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},W=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=L(this,t,e),B(t)?t===p||t==null||t===""?(this._$AH!==p&&this._$AR(),this._$AH=p):t!==this._$AH&&t!==A&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):ut(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==p&&B(this._$AH)?this._$AA.nextSibling.data=t:this.T(S.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=j.createElement(Ue(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new ce(i,this),r=o.u(this.options);o.p(e),this.T(r),this._$AH=o}}_$AC(t){let e=Ne.get(t.strings);return e===void 0&&Ne.set(t.strings,e=new j(t)),e}k(t){ge(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let o of t)i===e.length?e.push(s=new a(this.O(R()),this.O(R()),this,this.options)):s=e[i],s._$AI(o),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=Se(t).nextSibling;Se(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},N=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,o){this.type=1,this._$AH=p,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=p}_$AI(t,e=this,s,i){let o=this.strings,r=!1;if(o===void 0)t=L(this,t,e,0),r=!B(t)||t!==this._$AH&&t!==A,r&&(this._$AH=t);else{let n=t,c,d;for(t=o[0],c=0;c<o.length-1;c++)d=L(this,n[s+c],e,c),d===A&&(d=this._$AH[c]),r||=!B(d)||d!==this._$AH[c],d===p?t=p:t!==p&&(t+=(d??"")+o[c+1]),this._$AH[c]=d}r&&!i&&this.j(t)}j(t){t===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},pe=class extends N{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===p?void 0:t}},de=class extends N{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==p)}},he=class extends N{constructor(t,e,s,i,o){super(t,e,s,i,o),this.type=5}_$AI(t,e=this){if((t=L(this,t,e,0)??p)===A)return;let s=this._$AH,i=t===p&&s!==p||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,o=t!==p&&(s===p||i);i&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},ue=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){L(this,t)}};var gt=me.litHtmlPolyfillSupport;gt?.(j,W),(me.litHtmlVersions??=[]).push("3.3.3");var De=(a,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let o=e?.renderBefore??null;s._$litPart$=i=new W(t.insertBefore(R(),o),o,void 0,e??{})}return i._$AI(a),i};var _e=globalThis,f=class extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=De(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return A}};f._$litElement$=!0,f.finalized=!0,_e.litElementHydrateSupport?.({LitElement:f});var ft=_e.litElementPolyfillSupport;ft?.({LitElement:f});(_e.litElementVersions??=[]).push("4.2.2");function J(a,t){let e=new Map;return a.connection.subscribeMessage(s=>{if(s.action==="initial"){e.clear();for(let i of s.tasks)e.set(i.id,i)}else s.action==="removed"?e.delete(s.task.id):e.set(s.task.id,s.task);t([...e.values()])},{type:"upkeep/tasks/subscribe"})}var Oe=(a,t)=>a.callWS({type:"upkeep/tasks/create",...t}),Pe=(a,t,e)=>a.callWS({type:"upkeep/tasks/update",task_id:t,...e}),ze=(a,t)=>a.callWS({type:"upkeep/tasks/delete",task_id:t}),Re=(a,t,e=!0)=>a.callWS({type:"upkeep/tasks/archive",task_id:t,archived:e}),Z=(a,t,e={})=>a.callWS({type:"upkeep/tasks/complete",task_id:t,...e}),Q=(a,t,e)=>a.callWS({type:"upkeep/tasks/snooze",task_id:t,until:e}),Be=(a,t)=>a.callWS({type:"upkeep/tasks/skip",task_id:t}),je=async(a,t)=>(await a.callWS({type:"upkeep/tasks/history",task_id:t})).history,We=async a=>(await a.callWS({type:"upkeep/version"})).version;async function X(a){try{return await a.callWS({type:"config/label_registry/list"})}catch{return[]}}var $=v`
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
`;var ee=["overdue","due","upcoming","ok","snoozed","done"],_t={overdue:"Overdue",due:"Due today",upcoming:"Coming up",ok:"Later",snoozed:"Snoozed",done:"Done"},G="\uFFFF";function bt(a,t){let e=ee.indexOf(a.status)-ee.indexOf(t.status);if(e!==0)return e;let s=(a.next_due??"9999")<(t.next_due??"9999")?-1:(a.next_due??"9999")>(t.next_due??"9999")?1:0;return s!==0?s:a.name.localeCompare(t.name)}function te(a,t,e){let s=new Map,i=(r,n,c)=>{let d=s.get(r);d||(d={key:r,title:n,tasks:[]},s.set(r,d)),d.tasks.push(c)};for(let r of a)switch(t){case"none":i("all","All tasks",r);break;case"status":i(r.status,_t[r.status],r);break;case"area":{let n=r.area_id?e.areaName(r.area_id):void 0;r.area_id&&n?i(r.area_id,n,r):i(G,"No room",r);break}case"person":{let n=r.assignees.filter(c=>e.personName(c));n.length||i(G,"Unassigned",r);for(let c of n)i(c,e.personName(c),r);break}case"label":{let n=r.labels.map(c=>e.label(c)).filter(c=>!!c);n.length||i(G,"No tag",r);for(let c of n)i(c.label_id,c.name,r);break}}let o=[...s.values()];for(let r of o)r.tasks.sort(bt);return t==="status"?o.sort((r,n)=>ee.indexOf(r.key)-ee.indexOf(n.key)):o.sort((r,n)=>r.key===G?1:n.key===G?-1:r.title.localeCompare(n.title)),o}var vt=(a,t)=>`${a} ${t}${a===1?"":"s"}`;function Ge(a){if(!a)return"";let t=a.unit.replace(/s$/,"");return a.value===1?`Every ${t}`:`Every ${a.value} ${a.unit}`}function F(a,t){let[e,s,i]=a.split("-").map(Number),o=new Date(e,s-1,i),r=o.getFullYear()===new Date().getFullYear();return o.toLocaleDateString(t,{day:"numeric",month:"short",...r?{}:{year:"numeric"}})}function se(a,t){if(a.status==="done")return"Done";if(a.status==="snoozed"&&a.snoozed_until)return`Snoozed until ${F(a.snoozed_until,t)}`;let e=a.days_until_due;return e===null||a.next_due===null?"No due date":e<0?`${vt(-e,"day")} overdue`:e===0?"Today":e===1?"Tomorrow":e<14?`In ${e} days`:F(a.next_due,t)}function Ke(a){switch(a.schedule_type){case"floating":return`${Ge(a.interval)} after done`;case"fixed":return`${Ge(a.interval)}, on schedule`;case"one_off":return"One-off"}}function E(a){let t=a.user?.id;if(t)return Object.values(a.states).find(e=>e.entity_id.startsWith("person.")&&e.attributes.user_id===t)?.entity_id}function _(a,t){let e=a.states[t];return e?e.attributes.friendly_name??t:void 0}function T(){let a=new Date,t=e=>String(e).padStart(2,"0");return`${a.getFullYear()}-${t(a.getMonth()+1)}-${t(a.getDate())}`}function C(a,t){let[e,s,i]=a.split("-").map(Number),o=new Date(e,s-1,i+t),r=n=>String(n).padStart(2,"0");return`${o.getFullYear()}-${r(o.getMonth()+1)}-${r(o.getDate())}`}function yt(a){let[t,e,s]=a.split("-").map(Number);return new Date(Date.UTC(t,e-1,s))}function Fe(a){return a.toISOString().slice(0,10)}function Ve(a,t,e=1){let s=yt(a),i=t.value*e;if(t.unit==="days"||t.unit==="weeks")return s.setUTCDate(s.getUTCDate()+i*(t.unit==="weeks"?7:1)),Fe(s);let o=i*(t.unit==="years"?12:1),r=s.getUTCDate(),n=new Date(Date.UTC(s.getUTCFullYear(),s.getUTCMonth()+o,1)),c=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth()+1,0)).getUTCDate();return n.setUTCDate(Math.min(r,c)),Fe(n)}function Ye(a,t,e,s=400){if(!a.next_due||a.archived)return[];if(a.schedule_type==="one_off"||!a.interval)return a.next_due>=t&&a.next_due<e?[a.next_due]:[];let i=a.interval,o=[];if(a.schedule_type==="fixed"){let n=a.start_date??a.next_due,c=0,d=a.next_due;for(;d<e&&o.length<s;){d>=t&&o.push(d);let h=d;for(;d<=h&&c<1e5;)d=Ve(n,i,++c)}return o}let r=a.next_due;for(;r<e&&o.length<s;)r>=t&&o.push(r),r=Ve(r,i);return o}var qe=["overdue","due","upcoming"],Qe=[{value:"overdue",label:"Overdue"},{value:"due",label:"Due today"},{value:"upcoming",label:"Coming up"},{value:"ok",label:"Later"},{value:"snoozed",label:"Snoozed"}],xt={title:"Title",group_by:"Group by",show:"Show tasks that are",areas:"Only these rooms",assignees:"Only these people",labels:"Only these tags",mine_only:"Only tasks assigned to the viewer",max_items:"Maximum tasks",compact:"Compact rows (hide room, people and tags)"};function Je(a){history.pushState(null,"",a),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}var H=class extends f{constructor(){super(...arguments);this._labels=new Map;this._error=""}static getStubConfig(){return{title:"Home maintenance",group_by:"none",show:qe}}static getConfigForm(){return{schema:[{name:"title",selector:{text:{}}},{name:"group_by",selector:{select:{mode:"dropdown",options:[{value:"none",label:"Nothing"},{value:"area",label:"Room"},{value:"person",label:"Person"},{value:"label",label:"Tag"},{value:"status",label:"Status"}]}}},{name:"show",selector:{select:{multiple:!0,options:Qe}}},{name:"areas",selector:{area:{multiple:!0}}},{name:"assignees",selector:{entity:{multiple:!0,filter:{domain:"person"}}}},{name:"labels",selector:{label:{multiple:!0}}},{type:"grid",name:"",schema:[{name:"max_items",selector:{number:{min:1,max:100,mode:"box"}}},{name:"mine_only",selector:{boolean:{}}}]},{name:"compact",selector:{boolean:{}}}],computeLabel:e=>xt[e.name]??e.name,assertConfig:e=>Ze(e)}}setConfig(e){Ze(e),this._config=e}getCardSize(){let e=Math.min(this._filtered().length,this._config?.max_items??8);return 1+Math.max(1,e)}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this.hass&&!this._unsub&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(e=>e()).catch(()=>{}),this._unsub=void 0}updated(e){e.has("hass")&&this.hass&&!this._unsub&&this.isConnected&&this._subscribe()}_subscribe(){this._unsub=J(this.hass,e=>{this._tasks=e,this._error=""}),this._unsub.catch(e=>{this._error=e?.message??"Upkeep is not set up.",this._unsub=void 0}),X(this.hass).then(e=>{this._labels=new Map(e.map(s=>[s.label_id,s]))})}_filtered(){let e=this._config;if(!e||!this._tasks)return[];let s=e.show?.length?e.show:qe,i=e.mine_only&&this.hass?E(this.hass):void 0;return this._tasks.filter(o=>!o.archived&&s.includes(o.status)&&(!e.areas?.length||o.area_id!==null&&e.areas.includes(o.area_id))&&(!e.assignees?.length||o.assignees.some(r=>e.assignees.includes(r)))&&(!e.labels?.length||o.labels.some(r=>e.labels.includes(r)))&&(!e.mine_only||i!==void 0&&o.assignees.includes(i)))}render(){if(!this._config||!this.hass)return p;let e=this._config.title,s=this._filtered(),i=s.filter(h=>h.status==="overdue").length,o=te(s,this._config.group_by??"none",{areaName:h=>this.hass.areas?.[h]?.name,personName:h=>_(this.hass,h),label:h=>this._labels.get(h)}),r=this._config.max_items??1/0,n=o.map(h=>{let u=h.tasks.slice(0,Math.max(0,r));return r-=u.length,{...h,tasks:u}}).filter(h=>h.tasks.length),c=s.length-n.reduce((h,u)=>h+u.tasks.length,0),d=(this._config.group_by??"none")!=="none";return l`<ha-card>
      ${e?l`<div class="card-header">
            <span>${e}</span>
            ${i?l`<span class="badge">${i} overdue</span>`:p}
          </div>`:p}
      <div class="body ${e?"":"no-title"}">
        ${this._error?l`<p class="empty">${this._error}</p>`:this._tasks===void 0?l`<p class="empty">Loading…</p>`:s.length?n.map(h=>l`${d?l`<div class="group">${h.title}</div>`:p}
                    ${h.tasks.map(u=>l`<upkeep-task-row .hass=${this.hass} .task=${u} .labels=${this._labels}
                        ?compact=${this._config.compact} ?hide-area=${this._config.group_by==="area"}
                        @upkeep-open-task=${()=>Je(`/upkeep?task=${u.id}`)}></upkeep-task-row>`)}`):l`<p class="empty"><ha-icon icon="mdi:check-circle-outline"></ha-icon> Nothing to do right now</p>`}
      </div>
      <div class="footer">
        ${c>0?l`<span class="muted">+${c} more</span>`:l`<span></span>`}
        <button class="btn link" @click=${()=>Je("/upkeep")}>Open Upkeep</button>
      </div>
    </ha-card>`}};H.properties={hass:{attribute:!1},_config:{state:!0},_tasks:{state:!0},_labels:{state:!0},_error:{state:!0}},H.styles=[$,v`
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
    `];function Ze(a){if(!a)throw new Error("Invalid configuration");let t=["none","area","person","label","status"];if(a.group_by&&!t.includes(a.group_by))throw new Error(`group_by must be one of ${t.join(", ")}`);let e=Qe.map(s=>s.value).concat("done");for(let s of a.show??[])if(!e.includes(s))throw new Error(`Unknown status in show: ${s}`);if(a.max_items!==void 0&&!(Number(a.max_items)>=1))throw new Error("max_items must be 1 or more")}var ae="0.1.0";var Xe=[{value:"area",label:"Room"},{value:"person",label:"Person"},{value:"label",label:"Tag"},{value:"status",label:"Status"},{value:"none",label:"None"}],et="upkeep-panel-settings",M=class extends f{constructor(){super();this.narrow=!1;this._labels=new Map;this._groupBy="area";this._mine=!1;this._show="active";this._search="";this._view="list";this._month=T().slice(0,7);this._creating=!1;this._stale=!1;this._error="";this._labelsLoading=!1;try{let e=JSON.parse(localStorage.getItem(et)??"{}");Xe.some(s=>s.value===e.groupBy)&&(this._groupBy=e.groupBy),this._mine=!!e.mine,e.view==="calendar"&&(this._view="calendar")}catch{}}_saveSettings(){localStorage.setItem(et,JSON.stringify({groupBy:this._groupBy,mine:this._mine,view:this._view}))}connectedCallback(){super.connectedCallback(),this.hass&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(e=>e()).catch(()=>{}),this._unsub=void 0}updated(e){e.has("hass")&&this.hass&&!this._unsub&&this._subscribe(),(e.has("route")||e.has("_tasks"))&&this._openFromUrl()}_openFromUrl(){let e=new URLSearchParams(location.search).get("task");!e||!this._tasks?.some(s=>s.id===e)||(this._dialogTask=e,history.replaceState(history.state,"",location.pathname))}_subscribe(){this._unsub=J(this.hass,e=>{this._tasks=e,e.some(s=>s.labels.some(i=>!this._labels.has(i)))&&this._refreshLabels()}),this._unsub.catch(e=>{this._error=e?.message??"Could not load Upkeep tasks.",this._unsub=void 0}),this._refreshLabels(),We(this.hass).then(e=>this._stale=e!==ae).catch(()=>{})}async _refreshLabels(){if(!this._labelsLoading){this._labelsLoading=!0;try{let e=await X(this.hass);this._labels=new Map(e.map(s=>[s.label_id,s]))}finally{this._labelsLoading=!1}}}get _visible(){let e=this._mine?E(this.hass):void 0,s=this._search.trim().toLowerCase();return(this._tasks??[]).filter(i=>!(this._show==="active"&&(i.archived||i.status==="done")||this._show==="archived"&&!i.archived||this._mine&&e&&!i.assignees.includes(e)||s&&!i.name.toLowerCase().includes(s)))}render(){if(!this.hass)return p;let e=!!this.hass.user?.is_admin,s=E(this.hass);return l`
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
      ${this._stale?l`<div class="banner">Upkeep was updated. <button class="btn" @click=${()=>location.reload()}>Reload</button></div>`:p}
      <div class="toolbar">
        <input class="search" type="search" placeholder="Search tasks" .value=${this._search}
          @input=${i=>this._search=i.target.value} />
        ${this._view==="list"?l`<label>Group by
              <select @change=${i=>{this._groupBy=i.target.value,this._saveSettings()}}>
                ${Xe.map(i=>l`<option value=${i.value} ?selected=${i.value===this._groupBy}>${i.label}</option>`)}
              </select>
            </label>
            <label>Show
              <select @change=${i=>this._show=i.target.value}>
                <option value="active" ?selected=${this._show==="active"}>Active</option>
                <option value="all" ?selected=${this._show==="all"}>All</option>
                <option value="archived" ?selected=${this._show==="archived"}>Archived</option>
              </select>
            </label>`:p}
        ${s?l`<label class="check"><input type="checkbox" .checked=${this._mine}
              @change=${i=>{this._mine=i.target.checked,this._saveSettings()}} />
              My tasks</label>`:p}
      </div>
      <div class="content">
        ${this._error?l`<p class="empty error">${this._error}</p>`:this._tasks===void 0?l`<p class="empty">Loading…</p>`:this._view==="list"?this._renderList(e):this._renderCalendar()}
      </div>
      ${e?l`<button class="fab" @click=${()=>this._creating=!0} aria-label="Add task">
            <ha-icon icon="mdi:plus"></ha-icon><span>Add task</span>
          </button>`:p}
      ${this._renderDialog(e)}
    `}_renderList(e){let s=this._visible;if(!this._tasks.length)return l`<div class="empty">
        <ha-icon icon="mdi:hammer-wrench"></ha-icon>
        <p>No maintenance tasks yet.</p>
        ${e?l`<button class="btn primary" @click=${()=>this._creating=!0}>Add your first task</button>`:p}
      </div>`;if(!s.length)return l`<p class="empty">Nothing matches.</p>`;let i=te(s,this._groupBy,{areaName:o=>this.hass.areas?.[o]?.name,personName:o=>_(this.hass,o),label:o=>this._labels.get(o)});return l`${i.map(o=>l`<ha-card class="group">
        <h2>${o.title} <span class="count">${o.tasks.length}</span></h2>
        ${o.tasks.map(r=>l`<upkeep-task-row .hass=${this.hass} .task=${r} .labels=${this._labels}
            ?hide-area=${this._groupBy==="area"} @upkeep-open-task=${n=>this._dialogTask=n.detail.taskId}></upkeep-task-row>`)}
      </ha-card>`)}`}_renderCalendar(){let[e,s]=this._month.split("-").map(Number),i=new Date(e,s-1,1),o=(i.getDay()+6)%7,r=C(`${this._month}-01`,-o),n=C(r,42),c=new Map;for(let m of this._visible)for(let g of Ye(m,r,n))c.set(g,[...c.get(g)??[],m]);let d=T(),h=Array.from({length:42},(m,g)=>C(r,g)),u=m=>{let g=new Date(e,s-1+m,1);this._month=`${g.getFullYear()}-${String(g.getMonth()+1).padStart(2,"0")}`},b=this.hass.locale?.language;return l`<ha-card class="calendar">
      <div class="cal-head">
        <button class="icon-btn" aria-label="Previous month" @click=${()=>u(-1)}><ha-icon icon="mdi:chevron-left"></ha-icon></button>
        <h2>${i.toLocaleDateString(b,{month:"long",year:"numeric"})}</h2>
        <button class="icon-btn" aria-label="Next month" @click=${()=>u(1)}><ha-icon icon="mdi:chevron-right"></ha-icon></button>
        <button class="btn" @click=${()=>this._month=d.slice(0,7)}>Today</button>
      </div>
      <div class="grid">
        ${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(m=>l`<div class="dow">${m}</div>`)}
        ${h.map(m=>{let g=c.get(m)??[],at=m.slice(0,7)!==this._month;return l`<div class="day ${at?"other":""} ${m===d?"today":""}">
            <div class="num">${Number(m.slice(8))}</div>
            ${g.slice(0,4).map(D=>l`<button class="event ${m<d?"overdue":D.next_due===m?D.status:"future"}"
                title=${D.name} @click=${()=>this._dialogTask=D.id}>${D.name}</button>`)}
            ${g.length>4?l`<div class="more">+${g.length-4} more</div>`:p}
          </div>`})}
      </div>
      <p class="muted note">Future dates of floating tasks assume each one is done on time.</p>
    </ha-card>`}_renderDialog(e){if(this._creating)return l`<upkeep-task-dialog .hass=${this.hass} .labels=${this._labels} can-edit
        @closed=${()=>this._creating=!1}></upkeep-task-dialog>`;let s=this._dialogTask?this._tasks?.find(i=>i.id===this._dialogTask):void 0;return s?l`<upkeep-task-dialog .hass=${this.hass} .task=${s} .labels=${this._labels}
      ?can-edit=${e} @closed=${()=>this._dialogTask=void 0}></upkeep-task-dialog>`:p}};M.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},panel:{attribute:!1},_tasks:{state:!0},_labels:{state:!0},_groupBy:{state:!0},_mine:{state:!0},_show:{state:!0},_search:{state:!0},_view:{state:!0},_month:{state:!0},_dialogTask:{state:!0},_creating:{state:!0},_stale:{state:!0},_error:{state:!0}},M.styles=[$,v`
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
    `];var tt=[{value:"floating",label:"Floating",help:"Next due counts from when it was last done."},{value:"fixed",label:"Fixed",help:"Follows the calendar, whenever it was done."},{value:"one_off",label:"One-off",help:"Done once."}],$t=["days","weeks","months","years"];function be(a){return{name:a?.name??"",description:a?.description??"",icon:a?.icon??"",schedule_type:a?.schedule_type??"floating",interval_value:a?.interval?.value??1,interval_unit:a?.interval?.unit??"months",start_date:a?.start_date??T(),due_date:a?.due_date??"",warn_days:a?.warn_days??7,catch_up:a?.catch_up??!1,area_id:a?.area_id??"",assignees:[...a?.assignees??[]],tags:[...a?.labels??[]]}}var I=class extends f{constructor(){super(...arguments);this.labels=new Map;this.canEdit=!1;this._mode="view";this._draft=be();this._error="";this._busy=!1;this._tagInput="";this._onKey=e=>{e.key==="Escape"&&this._close()}}connectedCallback(){super.connectedCallback(),this._mode=this.task?"view":"edit",this._draft=be(this.task),this.task&&this._loadHistory(),window.addEventListener("keydown",this._onKey)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._onKey)}async _loadHistory(){try{this._history=await je(this.hass,this.task.id)}catch{this._history=[]}}_close(){this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}))}async _run(e,s=!1){this._busy=!0,this._error="";try{await e(),s?this._close():this.task&&this._loadHistory()}catch(i){this._error=i?.message??String(i)}finally{this._busy=!1}}_set(e,s){this._draft={...this._draft,[e]:s}}_input(){let e=this._draft,s=e.schedule_type!=="one_off";return{name:e.name.trim(),description:e.description.trim()||null,icon:e.icon.trim()||null,schedule_type:e.schedule_type,interval:s?{value:Number(e.interval_value),unit:e.interval_unit}:null,start_date:s&&e.start_date||null,due_date:s?null:e.due_date||null,warn_days:Number(e.warn_days),catch_up:e.schedule_type==="fixed"&&e.catch_up,area_id:e.area_id||null,assignees:e.assignees,labels:e.tags}}async _save(e){if(e.preventDefault(),!this._draft.name.trim()){this._error="Give the task a name.";return}this._tagInput.trim()&&this._addTag();let s=this._input();await this._run(async()=>{this.task?(this.task=await Pe(this.hass,this.task.id,s),this._mode="view"):(await Oe(this.hass,s),this._close())})}_addTag(){let e=this._tagInput.trim();if(!e)return;let i=[...this.labels.values()].find(o=>o.name.toLowerCase()===e.toLowerCase())?.label_id??e;this._draft.tags.includes(i)||this._set("tags",[...this._draft.tags,i]),this._tagInput=""}_tagName(e){return this.labels.get(e)?.name??e}render(){return l`
      <div class="scrim" @click=${this._close}></div>
      <div class="dialog" role="dialog" aria-modal="true" aria-label=${this.task?.name??"New task"}>
        ${this._mode==="edit"?this._renderEdit():this._renderView()}
      </div>
    `}_renderView(){let e=this.task,s=e.area_id?this.hass.areas?.[e.area_id]?.name:void 0,i=E(this.hass),o=!e.archived&&e.status!=="done";return l`
      <header>
        <ha-icon .icon=${e.icon??"mdi:wrench"}></ha-icon>
        <h2>${e.name}</h2>
        <button class="icon-btn" aria-label="Close" @click=${this._close}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </header>
      <div class="content">
        <div class="facts">
          <div><span class="muted">Due</span><span class="due-text s-${e.status}">${se(e,this.hass.locale?.language)}${e.next_due&&e.days_until_due!==null&&Math.abs(e.days_until_due)<14?l` <span class="muted">(${F(e.next_due)})</span>`:p}</span></div>
          <div><span class="muted">Schedule</span><span>${Ke(e)}</span></div>
          ${e.last_completed?l`<div><span class="muted">Last done</span><span>${F(e.last_completed)}</span></div>`:p}
          ${s?l`<div><span class="muted">Room</span><span>${s}</span></div>`:p}
          ${e.assignees.length?l`<div><span class="muted">Who</span><span>${e.assignees.map(r=>_(this.hass,r)??r).join(", ")}</span></div>`:p}
          ${e.labels.length?l`<div><span class="muted">Tags</span><span>${e.labels.map(r=>this._tagName(r)).join(", ")}</span></div>`:p}
          ${e.archived?l`<div><span class="muted">Archived</span><span>Yes</span></div>`:p}
        </div>
        ${e.description?l`<p class="description">${e.description}</p>`:p}

        ${o?l`<div class="actions">
              <button class="btn primary" ?disabled=${this._busy}
                @click=${()=>this._run(()=>Z(this.hass,e.id,i?{completed_by:i}:{}),!0)}>
                Mark done
              </button>
              <button class="btn" ?disabled=${this._busy}
                @click=${()=>this._run(()=>Q(this.hass,e.id,C(T(),1)),!0)}>
                Snooze 1 day
              </button>
              <button class="btn" ?disabled=${this._busy}
                @click=${()=>this._run(()=>Q(this.hass,e.id,C(T(),7)),!0)}>
                Snooze 1 week
              </button>
              ${e.snoozed_until?l`<button class="btn" ?disabled=${this._busy}
                    @click=${()=>this._run(()=>Q(this.hass,e.id,null))}>Unsnooze</button>`:p}
              ${e.schedule_type==="fixed"?l`<button class="btn" ?disabled=${this._busy}
                    @click=${()=>this._run(()=>Be(this.hass,e.id),!0)}>Skip this one</button>`:p}
            </div>`:p}

        <h3>History</h3>
        ${this._history===void 0?l`<p class="muted">Loading…</p>`:this._history.length===0?l`<p class="muted">Not done yet.</p>`:l`<ul class="history">
                ${this._history.map(r=>l`<li>
                    <span>${new Date(r.completed_at).toLocaleString(this.hass.locale?.language,{dateStyle:"medium",timeStyle:"short"})}</span>
                    ${r.completed_by?l`<span class="muted">by ${_(this.hass,r.completed_by)??r.completed_by}</span>`:p}
                    ${r.due_at_completion&&r.completed_at.slice(0,10)>r.due_at_completion?l`<span class="chip">late</span>`:p}
                    ${r.note?l`<div class="muted note">${r.note}</div>`:p}
                  </li>`)}
              </ul>`}
        ${this._error?l`<p class="error">${this._error}</p>`:p}
      </div>
      ${this.canEdit?l`<footer>
            <button class="btn danger" ?disabled=${this._busy}
              @click=${()=>{confirm(`Delete "${e.name}" and its history?`)&&this._run(()=>ze(this.hass,e.id),!0)}}>Delete</button>
            <button class="btn" ?disabled=${this._busy}
              @click=${()=>this._run(async()=>{this.task=await Re(this.hass,e.id,!e.archived)})}>
              ${e.archived?"Restore":"Archive"}
            </button>
            <span class="grow"></span>
            <button class="btn primary" @click=${()=>{this._draft=be(this.task),this._mode="edit"}}>Edit</button>
          </footer>`:p}
    `}_renderEdit(){let e=this._draft,s=e.schedule_type!=="one_off",i=Object.values(this.hass.areas??{}).sort((n,c)=>n.name.localeCompare(c.name)),o=Object.keys(this.hass.states).filter(n=>n.startsWith("person.")).sort((n,c)=>(_(this.hass,n)??n).localeCompare(_(this.hass,c)??c)),r=[...this.labels.values()].filter(n=>!e.tags.includes(n.label_id));return l`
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

          <fieldset class="segmented">
            <legend>Repeats</legend>
            ${tt.map(n=>l`<label class=${e.schedule_type===n.value?"selected":""}>
                <input type="radio" name="schedule" .value=${n.value} .checked=${e.schedule_type===n.value}
                  @change=${()=>this._set("schedule_type",n.value)} />${n.label}
              </label>`)}
          </fieldset>
          <p class="help">${tt.find(n=>n.value===e.schedule_type)?.help}</p>

          ${s?l`<div class="inline">
                  <label class="field">
                    <span>Every</span>
                    <input type="number" min="1" max="1000" .value=${String(e.interval_value)}
                      @input=${n=>this._set("interval_value",Number(n.target.value))} />
                  </label>
                  <label class="field">
                    <span>Unit</span>
                    <select @change=${n=>this._set("interval_unit",n.target.value)}>
                      ${$t.map(n=>l`<option value=${n} ?selected=${n===e.interval_unit}>${n}</option>`)}
                    </select>
                  </label>
                  <label class="field">
                    <span>${e.schedule_type==="fixed"?"Starting on":"First due"}</span>
                    <input type="date" .value=${e.start_date}
                      @input=${n=>this._set("start_date",n.target.value)} />
                  </label>
                </div>
                ${e.schedule_type==="fixed"?l`<label class="check">
                      <input type="checkbox" .checked=${e.catch_up}
                        @change=${n=>this._set("catch_up",n.target.checked)} />
                      Catch up on missed dates one at a time
                    </label>`:p}`:l`<label class="field">
                <span>Due by (optional)</span>
                <input type="date" .value=${e.due_date}
                  @input=${n=>this._set("due_date",n.target.value)} />
              </label>`}

          <label class="field">
            <span>Room</span>
            <select @change=${n=>this._set("area_id",n.target.value)}>
              <option value="" ?selected=${!e.area_id}>No room</option>
              ${i.map(n=>l`<option value=${n.area_id} ?selected=${n.area_id===e.area_id}>${n.name}</option>`)}
            </select>
          </label>

          ${o.length?l`<fieldset class="people">
                <legend>Who</legend>
                ${o.map(n=>l`<label class="check">
                    <input type="checkbox" .checked=${e.assignees.includes(n)}
                      @change=${c=>this._set("assignees",c.target.checked?[...e.assignees,n]:e.assignees.filter(d=>d!==n))} />
                    ${_(this.hass,n)}
                  </label>`)}
              </fieldset>`:p}

          <div class="field">
            <span>Tags</span>
            <div class="tags">
              ${e.tags.map(n=>l`<span class="chip">${this._tagName(n)}${this.labels.has(n)?p:l`<em> (new)</em>`}
                  <button type="button" class="chip-x" aria-label="Remove ${this._tagName(n)}"
                    @click=${()=>this._set("tags",e.tags.filter(c=>c!==n))}>×</button></span>`)}
              <input list="upkeep-labels" placeholder="Add a tag, e.g. Dog" .value=${this._tagInput}
                @input=${n=>this._tagInput=n.target.value}
                @change=${()=>this._addTag()}
                @keydown=${n=>{n.key==="Enter"&&(n.preventDefault(),this._addTag())}} />
              <datalist id="upkeep-labels">
                ${r.map(n=>l`<option value=${n.name}></option>`)}
              </datalist>
            </div>
            <p class="help">Pick an existing label or type a new tag; new tags are created as Home Assistant labels.</p>
          </div>

          <details>
            <summary>More options</summary>
            <label class="field">
              <span>Show as "coming up" this many days ahead</span>
              <input type="number" min="0" max="365" .value=${String(e.warn_days)}
                @input=${n=>this._set("warn_days",Number(n.target.value))} />
            </label>
            <label class="field">
              <span>Icon</span>
              <input .value=${e.icon} placeholder="mdi:wrench"
                @input=${n=>this._set("icon",n.target.value)} />
            </label>
            <label class="field">
              <span>Notes</span>
              <textarea rows="3" .value=${e.description}
                @input=${n=>this._set("description",n.target.value)}></textarea>
            </label>
          </details>
          ${this._error?l`<p class="error">${this._error}</p>`:p}
        </div>
        <footer>
          <span class="grow"></span>
          <button type="button" class="btn" @click=${()=>this.task?this._mode="view":this._close()}>Cancel</button>
          <button type="submit" class="btn primary" ?disabled=${this._busy}>${this.task?"Save":"Add task"}</button>
        </footer>
      </form>
    `}};I.properties={hass:{attribute:!1},task:{attribute:!1},labels:{attribute:!1},canEdit:{type:Boolean,attribute:"can-edit"},_mode:{state:!0},_draft:{state:!0},_history:{state:!0},_error:{state:!0},_busy:{state:!0},_tagInput:{state:!0}},I.styles=[$,v`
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
      .inline {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
      }
      .inline .field:first-child {
        flex: 0 0 80px;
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
        margin-top: 18px;
        position: relative;
      }
      .segmented legend {
        position: absolute;
        top: -18px;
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
    `];var kt={overdue:"mdi:alert-circle",due:"mdi:clock-alert-outline"},U=class extends f{constructor(){super(...arguments);this.labels=new Map;this.compact=!1;this.hideArea=!1;this._busy=!1}_open(){this.dispatchEvent(new CustomEvent("upkeep-open-task",{detail:{taskId:this.task.id},bubbles:!0,composed:!0}))}async _done(e){e.stopPropagation(),this._busy=!0;try{await Z(this.hass,this.task.id)}finally{this._busy=!1}}render(){let e=this.task,s=!this.hideArea&&e.area_id?this.hass.areas?.[e.area_id]?.name:void 0,i=e.assignees.map(n=>_(this.hass,n)).filter(Boolean),o=e.labels.map(n=>this.labels.get(n)).filter(n=>!!n),r=e.status!=="done"&&!e.archived;return l`
      <div class="row s-${e.status}" @click=${this._open} role="button" tabindex="0"
        @keydown=${n=>n.key==="Enter"&&this._open()}>
        <div class="icon s-${e.status}">
          <ha-icon .icon=${kt[e.status]??e.icon??"mdi:wrench"}></ha-icon>
        </div>
        <div class="main">
          <div class="name">${e.name}</div>
          ${this.compact?p:l`<div class="meta">
                ${s?l`<span class="chip"><ha-icon icon="mdi:sofa-outline"></ha-icon>${s}</span>`:p}
                ${i.map(n=>l`<span class="chip"><ha-icon icon="mdi:account"></ha-icon>${n}</span>`)}
                ${o.map(n=>l`<span class="chip tag" style=${n.color?`--tag-color: ${wt(n.color)}`:""}
                    >${n.icon?l`<ha-icon .icon=${n.icon}></ha-icon>`:p}${n.name}</span
                  >`)}
              </div>`}
        </div>
        <div class="due-text s-${e.status}">${se(e,this.hass.locale?.language)}</div>
        ${r?l`<button class="icon-btn complete" title="Mark done" aria-label="Mark ${e.name} done"
              ?disabled=${this._busy} @click=${this._done}>
              <ha-icon icon="mdi:check"></ha-icon>
            </button>`:l`<span class="spacer"></span>`}
      </div>
    `}};U.properties={hass:{attribute:!1},task:{attribute:!1},labels:{attribute:!1},compact:{type:Boolean},hideArea:{type:Boolean,attribute:"hide-area"},_busy:{state:!0}},U.styles=[$,v`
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
    `];function wt(a){return a.startsWith("#")||a.startsWith("rgb")?a:`var(--${a}-color, ${a})`}function ie(a,t){customElements.get(a)||customElements.define(a,t)}ie("upkeep-task-row",U);ie("upkeep-task-dialog",I);ie("upkeep-panel",M);ie("upkeep-card",H);var st=window.customCards??=[];st.some(a=>a.type==="upkeep-card")||st.push({type:"upkeep-card",name:"Upkeep",description:"Home maintenance tasks that are due, with one-tap Done.",preview:!1,documentationURL:"https://github.com/KawOwio/ha-upkeep"});console.info(`%c UPKEEP %c ${ae} `,"background:#03a9f4;color:#fff","");
