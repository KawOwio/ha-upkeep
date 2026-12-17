var F=globalThis,G=F.ShadowRoot&&(F.ShadyCSS===void 0||F.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ee=Symbol(),ge=new WeakMap,D=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==ee)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(G&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=ge.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&ge.set(e,t))}return t}toString(){return this.cssText}},fe=a=>new D(typeof a=="string"?a:a+"",void 0,ee),b=(a,...t)=>{let e=a.length===1?a[0]:t.reduce((s,i,o)=>s+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+a[o+1],a[0]);return new D(e,a,ee)},_e=(a,t)=>{if(G)a.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=F.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,a.appendChild(s)}},te=G?a=>a:a=>a instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return fe(e)})(a):a;var{is:Qe,defineProperty:Xe,getOwnPropertyDescriptor:et,getOwnPropertyNames:tt,getOwnPropertySymbols:st,getPrototypeOf:at}=Object,K=globalThis,ve=K.trustedTypes,it=ve?ve.emptyScript:"",rt=K.reactiveElementPolyfillSupport,P=(a,t)=>a,se={toAttribute(a,t){switch(t){case Boolean:a=a?it:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,t){let e=a;switch(t){case Boolean:e=a!==null;break;case Number:e=a===null?null:Number(a);break;case Object:case Array:try{e=JSON.parse(a)}catch{e=null}}return e}},ye=(a,t)=>!Qe(a,t),be={attribute:!0,type:String,converter:se,reflect:!1,useDefault:!1,hasChanged:ye};Symbol.metadata??=Symbol("metadata"),K.litPropertyMetadata??=new WeakMap;var y=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=be){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&Xe(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:o}=et(this.prototype,t)??{get(){return this[e]},set(n){this[e]=n}};return{get:i,set(n){let r=i?.call(this);o?.call(this,n),this.requestUpdate(t,r,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??be}static _$Ei(){if(this.hasOwnProperty(P("elementProperties")))return;let t=at(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(P("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(P("properties"))){let e=this.properties,s=[...tt(e),...st(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(te(i))}else t!==void 0&&e.push(te(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _e(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let o=(s.converter?.toAttribute!==void 0?s.converter:se).toAttribute(e,s.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let o=s.getPropertyOptions(i),n=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:se;this._$Em=i;let r=n.fromAttribute(e,o.type);this[i]=r??this._$Ej?.get(i)??r,this._$Em=null}}requestUpdate(t,e,s,i=!1,o){if(t!==void 0){let n=this.constructor;if(i===!1&&(o=this[t]),s??=n.getPropertyOptions(t),!((s.hasChanged??ye)(o,e)||s.useDefault&&s.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:o},n){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),o!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,o]of s){let{wrapped:n}=o,r=this[i];n!==!0||this._$AL.has(i)||r===void 0||this.C(i,void 0,o,r)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[P("elementProperties")]=new Map,y[P("finalized")]=new Map,rt?.({ReactiveElement:y}),(K.reactiveElementVersions??=[]).push("2.1.2");var ce=globalThis,$e=a=>a,Y=ce.trustedTypes,xe=Y?Y.createPolicy("lit-html",{createHTML:a=>a}):void 0,Te="$lit$",$=`lit$${Math.random().toFixed(9).slice(2)}$`,Ce="?"+$,nt=`<${Ce}>`,w=document,O=()=>w.createComment(""),z=a=>a===null||typeof a!="object"&&typeof a!="function",de=Array.isArray,ot=a=>de(a)||typeof a?.[Symbol.iterator]=="function",ae=`[ 	
\f\r]`,U=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ke=/-->/g,we=/>/g,x=RegExp(`>|${ae}(?:([^\\s"'>=/]+)(${ae}*=${ae}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ae=/'/g,Se=/"/g,Ne=/^(?:script|style|textarea|title)$/i,pe=a=>(t,...e)=>({_$litType$:a,strings:t,values:e}),c=pe(1),xt=pe(2),kt=pe(3),A=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Ee=new WeakMap,k=w.createTreeWalker(w,129);function He(a,t){if(!de(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return xe!==void 0?xe.createHTML(t):t}var lt=(a,t)=>{let e=a.length-1,s=[],i,o=t===2?"<svg>":t===3?"<math>":"",n=U;for(let r=0;r<e;r++){let l=a[r],p,m,h=-1,_=0;for(;_<l.length&&(n.lastIndex=_,m=n.exec(l),m!==null);)_=n.lastIndex,n===U?m[1]==="!--"?n=ke:m[1]!==void 0?n=we:m[2]!==void 0?(Ne.test(m[2])&&(i=RegExp("</"+m[2],"g")),n=x):m[3]!==void 0&&(n=x):n===x?m[0]===">"?(n=i??U,h=-1):m[1]===void 0?h=-2:(h=n.lastIndex-m[2].length,p=m[1],n=m[3]===void 0?x:m[3]==='"'?Se:Ae):n===Se||n===Ae?n=x:n===ke||n===we?n=U:(n=x,i=void 0);let u=n===x&&a[r+1].startsWith("/>")?" ":"";o+=n===U?l+nt:h>=0?(s.push(p),l.slice(0,h)+Te+l.slice(h)+$+u):l+$+(h===-2?r:u)}return[He(a,o+(a[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},R=class a{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let o=0,n=0,r=t.length-1,l=this.parts,[p,m]=lt(t,e);if(this.el=a.createElement(p,s),k.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=k.nextNode())!==null&&l.length<r;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(Te)){let _=m[n++],u=i.getAttribute(h).split($),g=/([.?@])?(.*)/.exec(_);l.push({type:1,index:o,name:g[2],strings:u,ctor:g[1]==="."?re:g[1]==="?"?ne:g[1]==="@"?oe:C}),i.removeAttribute(h)}else h.startsWith($)&&(l.push({type:6,index:o}),i.removeAttribute(h));if(Ne.test(i.tagName)){let h=i.textContent.split($),_=h.length-1;if(_>0){i.textContent=Y?Y.emptyScript:"";for(let u=0;u<_;u++)i.append(h[u],O()),k.nextNode(),l.push({type:2,index:++o});i.append(h[_],O())}}}else if(i.nodeType===8)if(i.data===Ce)l.push({type:2,index:o});else{let h=-1;for(;(h=i.data.indexOf($,h+1))!==-1;)l.push({type:7,index:o}),h+=$.length-1}o++}}static createElement(t,e){let s=w.createElement("template");return s.innerHTML=t,s}};function T(a,t,e=a,s){if(t===A)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,o=z(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(a),i._$AT(a,e,s)),s!==void 0?(e._$Co??=[])[s]=i:e._$Cl=i),i!==void 0&&(t=T(a,i._$AS(a,t.values),i,s)),t}var ie=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??w).importNode(e,!0);k.currentNode=i;let o=k.nextNode(),n=0,r=0,l=s[0];for(;l!==void 0;){if(n===l.index){let p;l.type===2?p=new B(o,o.nextSibling,this,t):l.type===1?p=new l.ctor(o,l.name,l.strings,this,t):l.type===6&&(p=new le(o,this,t)),this._$AV.push(p),l=s[++r]}n!==l?.index&&(o=k.nextNode(),n++)}return k.currentNode=w,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},B=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=T(this,t,e),z(t)?t===d||t==null||t===""?(this._$AH!==d&&this._$AR(),this._$AH=d):t!==this._$AH&&t!==A&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):ot(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==d&&z(this._$AH)?this._$AA.nextSibling.data=t:this.T(w.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=R.createElement(He(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new ie(i,this),n=o.u(this.options);o.p(e),this.T(n),this._$AH=o}}_$AC(t){let e=Ee.get(t.strings);return e===void 0&&Ee.set(t.strings,e=new R(t)),e}k(t){de(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let o of t)i===e.length?e.push(s=new a(this.O(O()),this.O(O()),this,this.options)):s=e[i],s._$AI(o),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=$e(t).nextSibling;$e(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},C=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,o){this.type=1,this._$AH=d,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=d}_$AI(t,e=this,s,i){let o=this.strings,n=!1;if(o===void 0)t=T(this,t,e,0),n=!z(t)||t!==this._$AH&&t!==A,n&&(this._$AH=t);else{let r=t,l,p;for(t=o[0],l=0;l<o.length-1;l++)p=T(this,r[s+l],e,l),p===A&&(p=this._$AH[l]),n||=!z(p)||p!==this._$AH[l],p===d?t=d:t!==d&&(t+=(p??"")+o[l+1]),this._$AH[l]=p}n&&!i&&this.j(t)}j(t){t===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},re=class extends C{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===d?void 0:t}},ne=class extends C{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==d)}},oe=class extends C{constructor(t,e,s,i,o){super(t,e,s,i,o),this.type=5}_$AI(t,e=this){if((t=T(this,t,e,0)??d)===A)return;let s=this._$AH,i=t===d&&s!==d||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,o=t!==d&&(s===d||i);i&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},le=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){T(this,t)}};var ct=ce.litHtmlPolyfillSupport;ct?.(R,B),(ce.litHtmlVersions??=[]).push("3.3.3");var Le=(a,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let o=e?.renderBefore??null;s._$litPart$=i=new B(t.insertBefore(O(),o),o,void 0,e??{})}return i._$AI(a),i};var he=globalThis,f=class extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Le(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return A}};f._$litElement$=!0,f.finalized=!0,he.litElementHydrateSupport?.({LitElement:f});var dt=he.litElementPolyfillSupport;dt?.({LitElement:f});(he.litElementVersions??=[]).push("4.2.2");function Ie(a,t){let e=new Map;return a.connection.subscribeMessage(s=>{if(s.action==="initial"){e.clear();for(let i of s.tasks)e.set(i.id,i)}else s.action==="removed"?e.delete(s.task.id):e.set(s.task.id,s.task);t([...e.values()])},{type:"upkeep/tasks/subscribe"})}var Me=(a,t)=>a.callWS({type:"upkeep/tasks/create",...t}),De=(a,t,e)=>a.callWS({type:"upkeep/tasks/update",task_id:t,...e}),Pe=(a,t)=>a.callWS({type:"upkeep/tasks/delete",task_id:t}),Ue=(a,t,e=!0)=>a.callWS({type:"upkeep/tasks/archive",task_id:t,archived:e}),q=(a,t,e={})=>a.callWS({type:"upkeep/tasks/complete",task_id:t,...e}),J=(a,t,e)=>a.callWS({type:"upkeep/tasks/snooze",task_id:t,until:e}),Oe=(a,t)=>a.callWS({type:"upkeep/tasks/skip",task_id:t}),ze=async(a,t)=>(await a.callWS({type:"upkeep/tasks/history",task_id:t})).history,Re=async a=>(await a.callWS({type:"upkeep/version"})).version;async function Be(a){try{return await a.callWS({type:"config/label_registry/list"})}catch{return[]}}var N=b`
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
`;var Z=["overdue","due","upcoming","ok","snoozed","done"],pt={overdue:"Overdue",due:"Due today",upcoming:"Coming up",ok:"Later",snoozed:"Snoozed",done:"Done"},j="\uFFFF";function ht(a,t){let e=Z.indexOf(a.status)-Z.indexOf(t.status);if(e!==0)return e;let s=(a.next_due??"9999")<(t.next_due??"9999")?-1:(a.next_due??"9999")>(t.next_due??"9999")?1:0;return s!==0?s:a.name.localeCompare(t.name)}function Fe(a,t,e){let s=new Map,i=(n,r,l)=>{let p=s.get(n);p||(p={key:n,title:r,tasks:[]},s.set(n,p)),p.tasks.push(l)};for(let n of a)switch(t){case"none":i("all","All tasks",n);break;case"status":i(n.status,pt[n.status],n);break;case"area":{let r=n.area_id?e.areaName(n.area_id):void 0;n.area_id&&r?i(n.area_id,r,n):i(j,"No room",n);break}case"person":{let r=n.assignees.filter(l=>e.personName(l));r.length||i(j,"Unassigned",n);for(let l of r)i(l,e.personName(l),n);break}case"label":{let r=n.labels.map(l=>e.label(l)).filter(l=>!!l);r.length||i(j,"No tag",n);for(let l of r)i(l.label_id,l.name,n);break}}let o=[...s.values()];for(let n of o)n.tasks.sort(ht);return t==="status"?o.sort((n,r)=>Z.indexOf(n.key)-Z.indexOf(r.key)):o.sort((n,r)=>n.key===j?1:r.key===j?-1:n.title.localeCompare(r.title)),o}var ut=(a,t)=>`${a} ${t}${a===1?"":"s"}`;function je(a){if(!a)return"";let t=a.unit.replace(/s$/,"");return a.value===1?`Every ${t}`:`Every ${a.value} ${a.unit}`}function W(a,t){let[e,s,i]=a.split("-").map(Number),o=new Date(e,s-1,i),n=o.getFullYear()===new Date().getFullYear();return o.toLocaleDateString(t,{day:"numeric",month:"short",...n?{}:{year:"numeric"}})}function Q(a,t){if(a.status==="done")return"Done";if(a.status==="snoozed"&&a.snoozed_until)return`Snoozed until ${W(a.snoozed_until,t)}`;let e=a.days_until_due;return e===null||a.next_due===null?"No due date":e<0?`${ut(-e,"day")} overdue`:e===0?"Today":e===1?"Tomorrow":e<14?`In ${e} days`:W(a.next_due,t)}function Ge(a){switch(a.schedule_type){case"floating":return`${je(a.interval)} after done`;case"fixed":return`${je(a.interval)}, on schedule`;case"one_off":return"One-off"}}function V(a){let t=a.user?.id;if(t)return Object.values(a.states).find(e=>e.entity_id.startsWith("person.")&&e.attributes.user_id===t)?.entity_id}function v(a,t){let e=a.states[t];return e?e.attributes.friendly_name??t:void 0}function S(){let a=new Date,t=e=>String(e).padStart(2,"0");return`${a.getFullYear()}-${t(a.getMonth()+1)}-${t(a.getDate())}`}function E(a,t){let[e,s,i]=a.split("-").map(Number),o=new Date(e,s-1,i+t),n=r=>String(r).padStart(2,"0");return`${o.getFullYear()}-${n(o.getMonth()+1)}-${n(o.getDate())}`}function mt(a){let[t,e,s]=a.split("-").map(Number);return new Date(Date.UTC(t,e-1,s))}function We(a){return a.toISOString().slice(0,10)}function Ve(a,t,e=1){let s=mt(a),i=t.value*e;if(t.unit==="days"||t.unit==="weeks")return s.setUTCDate(s.getUTCDate()+i*(t.unit==="weeks"?7:1)),We(s);let o=i*(t.unit==="years"?12:1),n=s.getUTCDate(),r=new Date(Date.UTC(s.getUTCFullYear(),s.getUTCMonth()+o,1)),l=new Date(Date.UTC(r.getUTCFullYear(),r.getUTCMonth()+1,0)).getUTCDate();return r.setUTCDate(Math.min(n,l)),We(r)}function Ke(a,t,e,s=400){if(!a.next_due||a.archived)return[];if(a.schedule_type==="one_off"||!a.interval)return a.next_due>=t&&a.next_due<e?[a.next_due]:[];let i=a.interval,o=[];if(a.schedule_type==="fixed"){let r=a.start_date??a.next_due,l=0,p=a.next_due;for(;p<e&&o.length<s;){p>=t&&o.push(p);let m=p;for(;p<=m&&l<1e5;)p=Ve(r,i,++l)}return o}let n=a.next_due;for(;n<e&&o.length<s;)n>=t&&o.push(n),n=Ve(n,i);return o}var X="0.1.0";var Ye=[{value:"area",label:"Room"},{value:"person",label:"Person"},{value:"label",label:"Tag"},{value:"status",label:"Status"},{value:"none",label:"None"}],qe="upkeep-panel-settings",H=class extends f{constructor(){super();this.narrow=!1;this._labels=new Map;this._groupBy="area";this._mine=!1;this._show="active";this._search="";this._view="list";this._month=S().slice(0,7);this._creating=!1;this._stale=!1;this._error="";this._labelsLoading=!1;try{let e=JSON.parse(localStorage.getItem(qe)??"{}");Ye.some(s=>s.value===e.groupBy)&&(this._groupBy=e.groupBy),this._mine=!!e.mine,e.view==="calendar"&&(this._view="calendar")}catch{}}_saveSettings(){localStorage.setItem(qe,JSON.stringify({groupBy:this._groupBy,mine:this._mine,view:this._view}))}connectedCallback(){super.connectedCallback(),this.hass&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(e=>e()).catch(()=>{}),this._unsub=void 0}updated(e){e.has("hass")&&this.hass&&!this._unsub&&this._subscribe()}_subscribe(){this._unsub=Ie(this.hass,e=>{this._tasks=e,e.some(s=>s.labels.some(i=>!this._labels.has(i)))&&this._refreshLabels()}),this._unsub.catch(e=>{this._error=e?.message??"Could not load Upkeep tasks.",this._unsub=void 0}),this._refreshLabels(),Re(this.hass).then(e=>this._stale=e!==X).catch(()=>{})}async _refreshLabels(){if(!this._labelsLoading){this._labelsLoading=!0;try{let e=await Be(this.hass);this._labels=new Map(e.map(s=>[s.label_id,s]))}finally{this._labelsLoading=!1}}}get _visible(){let e=this._mine?V(this.hass):void 0,s=this._search.trim().toLowerCase();return(this._tasks??[]).filter(i=>!(this._show==="active"&&(i.archived||i.status==="done")||this._show==="archived"&&!i.archived||this._mine&&e&&!i.assignees.includes(e)||s&&!i.name.toLowerCase().includes(s)))}render(){if(!this.hass)return d;let e=!!this.hass.user?.is_admin,s=V(this.hass);return c`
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
      ${this._stale?c`<div class="banner">Upkeep was updated. <button class="btn" @click=${()=>location.reload()}>Reload</button></div>`:d}
      <div class="toolbar">
        <input class="search" type="search" placeholder="Search tasks" .value=${this._search}
          @input=${i=>this._search=i.target.value} />
        ${this._view==="list"?c`<label>Group by
              <select @change=${i=>{this._groupBy=i.target.value,this._saveSettings()}}>
                ${Ye.map(i=>c`<option value=${i.value} ?selected=${i.value===this._groupBy}>${i.label}</option>`)}
              </select>
            </label>
            <label>Show
              <select @change=${i=>this._show=i.target.value}>
                <option value="active" ?selected=${this._show==="active"}>Active</option>
                <option value="all" ?selected=${this._show==="all"}>All</option>
                <option value="archived" ?selected=${this._show==="archived"}>Archived</option>
              </select>
            </label>`:d}
        ${s?c`<label class="check"><input type="checkbox" .checked=${this._mine}
              @change=${i=>{this._mine=i.target.checked,this._saveSettings()}} />
              My tasks</label>`:d}
      </div>
      <div class="content">
        ${this._error?c`<p class="empty error">${this._error}</p>`:this._tasks===void 0?c`<p class="empty">Loading…</p>`:this._view==="list"?this._renderList(e):this._renderCalendar()}
      </div>
      ${e?c`<button class="fab" @click=${()=>this._creating=!0} aria-label="Add task">
            <ha-icon icon="mdi:plus"></ha-icon><span>Add task</span>
          </button>`:d}
      ${this._renderDialog(e)}
    `}_renderList(e){let s=this._visible;if(!this._tasks.length)return c`<div class="empty">
        <ha-icon icon="mdi:hammer-wrench"></ha-icon>
        <p>No maintenance tasks yet.</p>
        ${e?c`<button class="btn primary" @click=${()=>this._creating=!0}>Add your first task</button>`:d}
      </div>`;if(!s.length)return c`<p class="empty">Nothing matches.</p>`;let i=Fe(s,this._groupBy,{areaName:o=>this.hass.areas?.[o]?.name,personName:o=>v(this.hass,o),label:o=>this._labels.get(o)});return c`${i.map(o=>c`<ha-card class="group">
        <h2>${o.title} <span class="count">${o.tasks.length}</span></h2>
        ${o.tasks.map(n=>c`<upkeep-task-row .hass=${this.hass} .task=${n} .labels=${this._labels}
            ?hide-area=${this._groupBy==="area"} @upkeep-open-task=${r=>this._dialogTask=r.detail.taskId}></upkeep-task-row>`)}
      </ha-card>`)}`}_renderCalendar(){let[e,s]=this._month.split("-").map(Number),i=new Date(e,s-1,1),o=(i.getDay()+6)%7,n=E(`${this._month}-01`,-o),r=E(n,42),l=new Map;for(let u of this._visible)for(let g of Ke(u,n,r))l.set(g,[...l.get(g)??[],u]);let p=S(),m=Array.from({length:42},(u,g)=>E(n,g)),h=u=>{let g=new Date(e,s-1+u,1);this._month=`${g.getFullYear()}-${String(g.getMonth()+1).padStart(2,"0")}`},_=this.hass.locale?.language;return c`<ha-card class="calendar">
      <div class="cal-head">
        <button class="icon-btn" aria-label="Previous month" @click=${()=>h(-1)}><ha-icon icon="mdi:chevron-left"></ha-icon></button>
        <h2>${i.toLocaleDateString(_,{month:"long",year:"numeric"})}</h2>
        <button class="icon-btn" aria-label="Next month" @click=${()=>h(1)}><ha-icon icon="mdi:chevron-right"></ha-icon></button>
        <button class="btn" @click=${()=>this._month=p.slice(0,7)}>Today</button>
      </div>
      <div class="grid">
        ${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(u=>c`<div class="dow">${u}</div>`)}
        ${m.map(u=>{let g=l.get(u)??[],Ze=u.slice(0,7)!==this._month;return c`<div class="day ${Ze?"other":""} ${u===p?"today":""}">
            <div class="num">${Number(u.slice(8))}</div>
            ${g.slice(0,4).map(M=>c`<button class="event ${u<p?"overdue":M.next_due===u?M.status:"future"}"
                title=${M.name} @click=${()=>this._dialogTask=M.id}>${M.name}</button>`)}
            ${g.length>4?c`<div class="more">+${g.length-4} more</div>`:d}
          </div>`})}
      </div>
      <p class="muted note">Future dates of floating tasks assume each one is done on time.</p>
    </ha-card>`}_renderDialog(e){if(this._creating)return c`<upkeep-task-dialog .hass=${this.hass} .labels=${this._labels} can-edit
        @closed=${()=>this._creating=!1}></upkeep-task-dialog>`;let s=this._dialogTask?this._tasks?.find(i=>i.id===this._dialogTask):void 0;return s?c`<upkeep-task-dialog .hass=${this.hass} .task=${s} .labels=${this._labels}
      ?can-edit=${e} @closed=${()=>this._dialogTask=void 0}></upkeep-task-dialog>`:d}};H.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},panel:{attribute:!1},_tasks:{state:!0},_labels:{state:!0},_groupBy:{state:!0},_mine:{state:!0},_show:{state:!0},_search:{state:!0},_view:{state:!0},_month:{state:!0},_dialogTask:{state:!0},_creating:{state:!0},_stale:{state:!0},_error:{state:!0}},H.styles=[N,b`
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
    `];var Je=[{value:"floating",label:"Floating",help:"Next due counts from when it was last done."},{value:"fixed",label:"Fixed",help:"Follows the calendar, whenever it was done."},{value:"one_off",label:"One-off",help:"Done once."}],gt=["days","weeks","months","years"];function ue(a){return{name:a?.name??"",description:a?.description??"",icon:a?.icon??"",schedule_type:a?.schedule_type??"floating",interval_value:a?.interval?.value??1,interval_unit:a?.interval?.unit??"months",start_date:a?.start_date??S(),due_date:a?.due_date??"",warn_days:a?.warn_days??7,catch_up:a?.catch_up??!1,area_id:a?.area_id??"",assignees:[...a?.assignees??[]],tags:[...a?.labels??[]]}}var L=class extends f{constructor(){super(...arguments);this.labels=new Map;this.canEdit=!1;this._mode="view";this._draft=ue();this._error="";this._busy=!1;this._tagInput="";this._onKey=e=>{e.key==="Escape"&&this._close()}}connectedCallback(){super.connectedCallback(),this._mode=this.task?"view":"edit",this._draft=ue(this.task),this.task&&this._loadHistory(),window.addEventListener("keydown",this._onKey)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._onKey)}async _loadHistory(){try{this._history=await ze(this.hass,this.task.id)}catch{this._history=[]}}_close(){this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}))}async _run(e,s=!1){this._busy=!0,this._error="";try{await e(),s?this._close():this.task&&this._loadHistory()}catch(i){this._error=i?.message??String(i)}finally{this._busy=!1}}_set(e,s){this._draft={...this._draft,[e]:s}}_input(){let e=this._draft,s=e.schedule_type!=="one_off";return{name:e.name.trim(),description:e.description.trim()||null,icon:e.icon.trim()||null,schedule_type:e.schedule_type,interval:s?{value:Number(e.interval_value),unit:e.interval_unit}:null,start_date:s&&e.start_date||null,due_date:s?null:e.due_date||null,warn_days:Number(e.warn_days),catch_up:e.schedule_type==="fixed"&&e.catch_up,area_id:e.area_id||null,assignees:e.assignees,labels:e.tags}}async _save(e){if(e.preventDefault(),!this._draft.name.trim()){this._error="Give the task a name.";return}this._tagInput.trim()&&this._addTag();let s=this._input();await this._run(async()=>{this.task?(this.task=await De(this.hass,this.task.id,s),this._mode="view"):(await Me(this.hass,s),this._close())})}_addTag(){let e=this._tagInput.trim();if(!e)return;let i=[...this.labels.values()].find(o=>o.name.toLowerCase()===e.toLowerCase())?.label_id??e;this._draft.tags.includes(i)||this._set("tags",[...this._draft.tags,i]),this._tagInput=""}_tagName(e){return this.labels.get(e)?.name??e}render(){return c`
      <div class="scrim" @click=${this._close}></div>
      <div class="dialog" role="dialog" aria-modal="true" aria-label=${this.task?.name??"New task"}>
        ${this._mode==="edit"?this._renderEdit():this._renderView()}
      </div>
    `}_renderView(){let e=this.task,s=e.area_id?this.hass.areas?.[e.area_id]?.name:void 0,i=V(this.hass),o=!e.archived&&e.status!=="done";return c`
      <header>
        <ha-icon .icon=${e.icon??"mdi:wrench"}></ha-icon>
        <h2>${e.name}</h2>
        <button class="icon-btn" aria-label="Close" @click=${this._close}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </header>
      <div class="content">
        <div class="facts">
          <div><span class="muted">Due</span><span class="due-text s-${e.status}">${Q(e,this.hass.locale?.language)}${e.next_due&&e.days_until_due!==null&&Math.abs(e.days_until_due)<14?c` <span class="muted">(${W(e.next_due)})</span>`:d}</span></div>
          <div><span class="muted">Schedule</span><span>${Ge(e)}</span></div>
          ${e.last_completed?c`<div><span class="muted">Last done</span><span>${W(e.last_completed)}</span></div>`:d}
          ${s?c`<div><span class="muted">Room</span><span>${s}</span></div>`:d}
          ${e.assignees.length?c`<div><span class="muted">Who</span><span>${e.assignees.map(n=>v(this.hass,n)??n).join(", ")}</span></div>`:d}
          ${e.labels.length?c`<div><span class="muted">Tags</span><span>${e.labels.map(n=>this._tagName(n)).join(", ")}</span></div>`:d}
          ${e.archived?c`<div><span class="muted">Archived</span><span>Yes</span></div>`:d}
        </div>
        ${e.description?c`<p class="description">${e.description}</p>`:d}

        ${o?c`<div class="actions">
              <button class="btn primary" ?disabled=${this._busy}
                @click=${()=>this._run(()=>q(this.hass,e.id,i?{completed_by:i}:{}),!0)}>
                Mark done
              </button>
              <button class="btn" ?disabled=${this._busy}
                @click=${()=>this._run(()=>J(this.hass,e.id,E(S(),1)),!0)}>
                Snooze 1 day
              </button>
              <button class="btn" ?disabled=${this._busy}
                @click=${()=>this._run(()=>J(this.hass,e.id,E(S(),7)),!0)}>
                Snooze 1 week
              </button>
              ${e.snoozed_until?c`<button class="btn" ?disabled=${this._busy}
                    @click=${()=>this._run(()=>J(this.hass,e.id,null))}>Unsnooze</button>`:d}
              ${e.schedule_type==="fixed"?c`<button class="btn" ?disabled=${this._busy}
                    @click=${()=>this._run(()=>Oe(this.hass,e.id),!0)}>Skip this one</button>`:d}
            </div>`:d}

        <h3>History</h3>
        ${this._history===void 0?c`<p class="muted">Loading…</p>`:this._history.length===0?c`<p class="muted">Not done yet.</p>`:c`<ul class="history">
                ${this._history.map(n=>c`<li>
                    <span>${new Date(n.completed_at).toLocaleString(this.hass.locale?.language,{dateStyle:"medium",timeStyle:"short"})}</span>
                    ${n.completed_by?c`<span class="muted">by ${v(this.hass,n.completed_by)??n.completed_by}</span>`:d}
                    ${n.due_at_completion&&n.completed_at.slice(0,10)>n.due_at_completion?c`<span class="chip">late</span>`:d}
                    ${n.note?c`<div class="muted note">${n.note}</div>`:d}
                  </li>`)}
              </ul>`}
        ${this._error?c`<p class="error">${this._error}</p>`:d}
      </div>
      ${this.canEdit?c`<footer>
            <button class="btn danger" ?disabled=${this._busy}
              @click=${()=>{confirm(`Delete "${e.name}" and its history?`)&&this._run(()=>Pe(this.hass,e.id),!0)}}>Delete</button>
            <button class="btn" ?disabled=${this._busy}
              @click=${()=>this._run(async()=>{this.task=await Ue(this.hass,e.id,!e.archived)})}>
              ${e.archived?"Restore":"Archive"}
            </button>
            <span class="grow"></span>
            <button class="btn primary" @click=${()=>{this._draft=ue(this.task),this._mode="edit"}}>Edit</button>
          </footer>`:d}
    `}_renderEdit(){let e=this._draft,s=e.schedule_type!=="one_off",i=Object.values(this.hass.areas??{}).sort((r,l)=>r.name.localeCompare(l.name)),o=Object.keys(this.hass.states).filter(r=>r.startsWith("person.")).sort((r,l)=>(v(this.hass,r)??r).localeCompare(v(this.hass,l)??l)),n=[...this.labels.values()].filter(r=>!e.tags.includes(r.label_id));return c`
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
              @input=${r=>this._set("name",r.target.value)} />
          </label>

          <fieldset class="segmented">
            <legend>Repeats</legend>
            ${Je.map(r=>c`<label class=${e.schedule_type===r.value?"selected":""}>
                <input type="radio" name="schedule" .value=${r.value} .checked=${e.schedule_type===r.value}
                  @change=${()=>this._set("schedule_type",r.value)} />${r.label}
              </label>`)}
          </fieldset>
          <p class="help">${Je.find(r=>r.value===e.schedule_type)?.help}</p>

          ${s?c`<div class="inline">
                  <label class="field">
                    <span>Every</span>
                    <input type="number" min="1" max="1000" .value=${String(e.interval_value)}
                      @input=${r=>this._set("interval_value",Number(r.target.value))} />
                  </label>
                  <label class="field">
                    <span>Unit</span>
                    <select @change=${r=>this._set("interval_unit",r.target.value)}>
                      ${gt.map(r=>c`<option value=${r} ?selected=${r===e.interval_unit}>${r}</option>`)}
                    </select>
                  </label>
                  <label class="field">
                    <span>${e.schedule_type==="fixed"?"Starting on":"First due"}</span>
                    <input type="date" .value=${e.start_date}
                      @input=${r=>this._set("start_date",r.target.value)} />
                  </label>
                </div>
                ${e.schedule_type==="fixed"?c`<label class="check">
                      <input type="checkbox" .checked=${e.catch_up}
                        @change=${r=>this._set("catch_up",r.target.checked)} />
                      Catch up on missed dates one at a time
                    </label>`:d}`:c`<label class="field">
                <span>Due by (optional)</span>
                <input type="date" .value=${e.due_date}
                  @input=${r=>this._set("due_date",r.target.value)} />
              </label>`}

          <label class="field">
            <span>Room</span>
            <select @change=${r=>this._set("area_id",r.target.value)}>
              <option value="" ?selected=${!e.area_id}>No room</option>
              ${i.map(r=>c`<option value=${r.area_id} ?selected=${r.area_id===e.area_id}>${r.name}</option>`)}
            </select>
          </label>

          ${o.length?c`<fieldset class="people">
                <legend>Who</legend>
                ${o.map(r=>c`<label class="check">
                    <input type="checkbox" .checked=${e.assignees.includes(r)}
                      @change=${l=>this._set("assignees",l.target.checked?[...e.assignees,r]:e.assignees.filter(p=>p!==r))} />
                    ${v(this.hass,r)}
                  </label>`)}
              </fieldset>`:d}

          <div class="field">
            <span>Tags</span>
            <div class="tags">
              ${e.tags.map(r=>c`<span class="chip">${this._tagName(r)}${this.labels.has(r)?d:c`<em> (new)</em>`}
                  <button type="button" class="chip-x" aria-label="Remove ${this._tagName(r)}"
                    @click=${()=>this._set("tags",e.tags.filter(l=>l!==r))}>×</button></span>`)}
              <input list="upkeep-labels" placeholder="Add a tag, e.g. Dog" .value=${this._tagInput}
                @input=${r=>this._tagInput=r.target.value}
                @change=${()=>this._addTag()}
                @keydown=${r=>{r.key==="Enter"&&(r.preventDefault(),this._addTag())}} />
              <datalist id="upkeep-labels">
                ${n.map(r=>c`<option value=${r.name}></option>`)}
              </datalist>
            </div>
            <p class="help">Pick an existing label or type a new tag; new tags are created as Home Assistant labels.</p>
          </div>

          <details>
            <summary>More options</summary>
            <label class="field">
              <span>Show as "coming up" this many days ahead</span>
              <input type="number" min="0" max="365" .value=${String(e.warn_days)}
                @input=${r=>this._set("warn_days",Number(r.target.value))} />
            </label>
            <label class="field">
              <span>Icon</span>
              <input .value=${e.icon} placeholder="mdi:wrench"
                @input=${r=>this._set("icon",r.target.value)} />
            </label>
            <label class="field">
              <span>Notes</span>
              <textarea rows="3" .value=${e.description}
                @input=${r=>this._set("description",r.target.value)}></textarea>
            </label>
          </details>
          ${this._error?c`<p class="error">${this._error}</p>`:d}
        </div>
        <footer>
          <span class="grow"></span>
          <button type="button" class="btn" @click=${()=>this.task?this._mode="view":this._close()}>Cancel</button>
          <button type="submit" class="btn primary" ?disabled=${this._busy}>${this.task?"Save":"Add task"}</button>
        </footer>
      </form>
    `}};L.properties={hass:{attribute:!1},task:{attribute:!1},labels:{attribute:!1},canEdit:{type:Boolean,attribute:"can-edit"},_mode:{state:!0},_draft:{state:!0},_history:{state:!0},_error:{state:!0},_busy:{state:!0},_tagInput:{state:!0}},L.styles=[N,b`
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
    `];var ft={overdue:"mdi:alert-circle",due:"mdi:clock-alert-outline"},I=class extends f{constructor(){super(...arguments);this.labels=new Map;this.compact=!1;this.hideArea=!1;this._busy=!1}_open(){this.dispatchEvent(new CustomEvent("upkeep-open-task",{detail:{taskId:this.task.id},bubbles:!0,composed:!0}))}async _done(e){e.stopPropagation(),this._busy=!0;try{await q(this.hass,this.task.id)}finally{this._busy=!1}}render(){let e=this.task,s=!this.hideArea&&e.area_id?this.hass.areas?.[e.area_id]?.name:void 0,i=e.assignees.map(r=>v(this.hass,r)).filter(Boolean),o=e.labels.map(r=>this.labels.get(r)).filter(r=>!!r),n=e.status!=="done"&&!e.archived;return c`
      <div class="row s-${e.status}" @click=${this._open} role="button" tabindex="0"
        @keydown=${r=>r.key==="Enter"&&this._open()}>
        <div class="icon s-${e.status}">
          <ha-icon .icon=${ft[e.status]??e.icon??"mdi:wrench"}></ha-icon>
        </div>
        <div class="main">
          <div class="name">${e.name}</div>
          ${this.compact?d:c`<div class="meta">
                ${s?c`<span class="chip"><ha-icon icon="mdi:sofa-outline"></ha-icon>${s}</span>`:d}
                ${i.map(r=>c`<span class="chip"><ha-icon icon="mdi:account"></ha-icon>${r}</span>`)}
                ${o.map(r=>c`<span class="chip tag" style=${r.color?`--tag-color: ${_t(r.color)}`:""}
                    >${r.icon?c`<ha-icon .icon=${r.icon}></ha-icon>`:d}${r.name}</span
                  >`)}
              </div>`}
        </div>
        <div class="due-text s-${e.status}">${Q(e,this.hass.locale?.language)}</div>
        ${n?c`<button class="icon-btn complete" title="Mark done" aria-label="Mark ${e.name} done"
              ?disabled=${this._busy} @click=${this._done}>
              <ha-icon icon="mdi:check"></ha-icon>
            </button>`:c`<span class="spacer"></span>`}
      </div>
    `}};I.properties={hass:{attribute:!1},task:{attribute:!1},labels:{attribute:!1},compact:{type:Boolean},hideArea:{type:Boolean,attribute:"hide-area"},_busy:{state:!0}},I.styles=[N,b`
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
    `];function _t(a){return a.startsWith("#")||a.startsWith("rgb")?a:`var(--${a}-color, ${a})`}function me(a,t){customElements.get(a)||customElements.define(a,t)}me("upkeep-task-row",I);me("upkeep-task-dialog",L);me("upkeep-panel",H);console.info(`%c UPKEEP %c ${X} `,"background:#03a9f4;color:#fff","");
