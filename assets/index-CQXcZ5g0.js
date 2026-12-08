function Sd(e,n){for(var t=0;t<n.length;t++){const r=n[t];if(typeof r!="string"&&!Array.isArray(r)){for(const i in r)if(i!=="default"&&!(i in e)){const o=Object.getOwnPropertyDescriptor(r,i);o&&Object.defineProperty(e,i,o.get?o:{enumerable:!0,get:()=>r[i]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(i){if(i.ep)return;i.ep=!0;const o=t(i);fetch(i.href,o)}})();function xd(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Zl={exports:{}},xi={},Gl={exports:{}},L={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cr=Symbol.for("react.element"),Ad=Symbol.for("react.portal"),Md=Symbol.for("react.fragment"),Cd=Symbol.for("react.strict_mode"),Td=Symbol.for("react.profiler"),Ed=Symbol.for("react.provider"),Nd=Symbol.for("react.context"),jd=Symbol.for("react.forward_ref"),Vd=Symbol.for("react.suspense"),Ld=Symbol.for("react.memo"),Od=Symbol.for("react.lazy"),vs=Symbol.iterator;function Rd(e){return e===null||typeof e!="object"?null:(e=vs&&e[vs]||e["@@iterator"],typeof e=="function"?e:null)}var $l={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ql=Object.assign,Jl={};function kt(e,n,t){this.props=e,this.context=n,this.refs=Jl,this.updater=t||$l}kt.prototype.isReactComponent={};kt.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};kt.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Ql(){}Ql.prototype=kt.prototype;function wa(e,n,t){this.props=e,this.context=n,this.refs=Jl,this.updater=t||$l}var ka=wa.prototype=new Ql;ka.constructor=wa;ql(ka,kt.prototype);ka.isPureReactComponent=!0;var ws=Array.isArray,Kl=Object.prototype.hasOwnProperty,ba={current:null},Xl={key:!0,ref:!0,__self:!0,__source:!0};function eu(e,n,t){var r,i={},o=null,a=null;if(n!=null)for(r in n.ref!==void 0&&(a=n.ref),n.key!==void 0&&(o=""+n.key),n)Kl.call(n,r)&&!Xl.hasOwnProperty(r)&&(i[r]=n[r]);var s=arguments.length-2;if(s===1)i.children=t;else if(1<s){for(var l=Array(s),u=0;u<s;u++)l[u]=arguments[u+2];i.children=l}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)i[r]===void 0&&(i[r]=s[r]);return{$$typeof:cr,type:e,key:o,ref:a,props:i,_owner:ba.current}}function Id(e,n){return{$$typeof:cr,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function Pa(e){return typeof e=="object"&&e!==null&&e.$$typeof===cr}function Ud(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var ks=/\/+/g;function Yi(e,n){return typeof e=="object"&&e!==null&&e.key!=null?Ud(""+e.key):n.toString(36)}function zr(e,n,t,r,i){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var a=!1;if(e===null)a=!0;else switch(o){case"string":case"number":a=!0;break;case"object":switch(e.$$typeof){case cr:case Ad:a=!0}}if(a)return a=e,i=i(a),e=r===""?"."+Yi(a,0):r,ws(i)?(t="",e!=null&&(t=e.replace(ks,"$&/")+"/"),zr(i,n,t,"",function(u){return u})):i!=null&&(Pa(i)&&(i=Id(i,t+(!i.key||a&&a.key===i.key?"":(""+i.key).replace(ks,"$&/")+"/")+e)),n.push(i)),1;if(a=0,r=r===""?".":r+":",ws(e))for(var s=0;s<e.length;s++){o=e[s];var l=r+Yi(o,s);a+=zr(o,n,t,l,i)}else if(l=Rd(e),typeof l=="function")for(e=l.call(e),s=0;!(o=e.next()).done;)o=o.value,l=r+Yi(o,s++),a+=zr(o,n,t,l,i);else if(o==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return a}function wr(e,n,t){if(e==null)return e;var r=[],i=0;return zr(e,r,"","",function(o){return n.call(t,o,i++)}),r}function Dd(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var he={current:null},_r={transition:null},zd={ReactCurrentDispatcher:he,ReactCurrentBatchConfig:_r,ReactCurrentOwner:ba};function nu(){throw Error("act(...) is not supported in production builds of React.")}L.Children={map:wr,forEach:function(e,n,t){wr(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return wr(e,function(){n++}),n},toArray:function(e){return wr(e,function(n){return n})||[]},only:function(e){if(!Pa(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};L.Component=kt;L.Fragment=Md;L.Profiler=Td;L.PureComponent=wa;L.StrictMode=Cd;L.Suspense=Vd;L.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=zd;L.act=nu;L.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=ql({},e.props),i=e.key,o=e.ref,a=e._owner;if(n!=null){if(n.ref!==void 0&&(o=n.ref,a=ba.current),n.key!==void 0&&(i=""+n.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(l in n)Kl.call(n,l)&&!Xl.hasOwnProperty(l)&&(r[l]=n[l]===void 0&&s!==void 0?s[l]:n[l])}var l=arguments.length-2;if(l===1)r.children=t;else if(1<l){s=Array(l);for(var u=0;u<l;u++)s[u]=arguments[u+2];r.children=s}return{$$typeof:cr,type:e.type,key:i,ref:o,props:r,_owner:a}};L.createContext=function(e){return e={$$typeof:Nd,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Ed,_context:e},e.Consumer=e};L.createElement=eu;L.createFactory=function(e){var n=eu.bind(null,e);return n.type=e,n};L.createRef=function(){return{current:null}};L.forwardRef=function(e){return{$$typeof:jd,render:e}};L.isValidElement=Pa;L.lazy=function(e){return{$$typeof:Od,_payload:{_status:-1,_result:e},_init:Dd}};L.memo=function(e,n){return{$$typeof:Ld,type:e,compare:n===void 0?null:n}};L.startTransition=function(e){var n=_r.transition;_r.transition={};try{e()}finally{_r.transition=n}};L.unstable_act=nu;L.useCallback=function(e,n){return he.current.useCallback(e,n)};L.useContext=function(e){return he.current.useContext(e)};L.useDebugValue=function(){};L.useDeferredValue=function(e){return he.current.useDeferredValue(e)};L.useEffect=function(e,n){return he.current.useEffect(e,n)};L.useId=function(){return he.current.useId()};L.useImperativeHandle=function(e,n,t){return he.current.useImperativeHandle(e,n,t)};L.useInsertionEffect=function(e,n){return he.current.useInsertionEffect(e,n)};L.useLayoutEffect=function(e,n){return he.current.useLayoutEffect(e,n)};L.useMemo=function(e,n){return he.current.useMemo(e,n)};L.useReducer=function(e,n,t){return he.current.useReducer(e,n,t)};L.useRef=function(e){return he.current.useRef(e)};L.useState=function(e){return he.current.useState(e)};L.useSyncExternalStore=function(e,n,t){return he.current.useSyncExternalStore(e,n,t)};L.useTransition=function(){return he.current.useTransition()};L.version="18.3.1";Gl.exports=L;var b=Gl.exports;const Sa=xd(b),_d=Sd({__proto__:null,default:Sa},[b]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wd=b,Hd=Symbol.for("react.element"),Fd=Symbol.for("react.fragment"),Bd=Object.prototype.hasOwnProperty,Yd=Wd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Zd={key:!0,ref:!0,__self:!0,__source:!0};function tu(e,n,t){var r,i={},o=null,a=null;t!==void 0&&(o=""+t),n.key!==void 0&&(o=""+n.key),n.ref!==void 0&&(a=n.ref);for(r in n)Bd.call(n,r)&&!Zd.hasOwnProperty(r)&&(i[r]=n[r]);if(e&&e.defaultProps)for(r in n=e.defaultProps,n)i[r]===void 0&&(i[r]=n[r]);return{$$typeof:Hd,type:e,key:o,ref:a,props:i,_owner:Yd.current}}xi.Fragment=Fd;xi.jsx=tu;xi.jsxs=tu;Zl.exports=xi;var p=Zl.exports,Po={},ru={exports:{}},Ae={},iu={exports:{}},ou={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(M,N){var j=M.length;M.push(N);e:for(;0<j;){var W=j-1>>>1,ee=M[W];if(0<i(ee,N))M[W]=N,M[j]=ee,j=W;else break e}}function t(M){return M.length===0?null:M[0]}function r(M){if(M.length===0)return null;var N=M[0],j=M.pop();if(j!==N){M[0]=j;e:for(var W=0,ee=M.length,yr=ee>>>1;W<yr;){var En=2*(W+1)-1,Bi=M[En],Nn=En+1,vr=M[Nn];if(0>i(Bi,j))Nn<ee&&0>i(vr,Bi)?(M[W]=vr,M[Nn]=j,W=Nn):(M[W]=Bi,M[En]=j,W=En);else if(Nn<ee&&0>i(vr,j))M[W]=vr,M[Nn]=j,W=Nn;else break e}}return N}function i(M,N){var j=M.sortIndex-N.sortIndex;return j!==0?j:M.id-N.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;e.unstable_now=function(){return o.now()}}else{var a=Date,s=a.now();e.unstable_now=function(){return a.now()-s}}var l=[],u=[],f=1,d=null,g=3,y=!1,v=!1,k=!1,A=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,c=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function m(M){for(var N=t(u);N!==null;){if(N.callback===null)r(u);else if(N.startTime<=M)r(u),N.sortIndex=N.expirationTime,n(l,N);else break;N=t(u)}}function w(M){if(k=!1,m(M),!v)if(t(l)!==null)v=!0,Gn(x);else{var N=t(u);N!==null&&Oe(w,N.startTime-M)}}function x(M,N){v=!1,k&&(k=!1,h(E),E=-1),y=!0;var j=g;try{for(m(N),d=t(l);d!==null&&(!(d.expirationTime>N)||M&&!q());){var W=d.callback;if(typeof W=="function"){d.callback=null,g=d.priorityLevel;var ee=W(d.expirationTime<=N);N=e.unstable_now(),typeof ee=="function"?d.callback=ee:d===t(l)&&r(l),m(N)}else r(l);d=t(l)}if(d!==null)var yr=!0;else{var En=t(u);En!==null&&Oe(w,En.startTime-N),yr=!1}return yr}finally{d=null,g=j,y=!1}}var S=!1,T=null,E=-1,I=5,V=-1;function q(){return!(e.unstable_now()-V<I)}function J(){if(T!==null){var M=e.unstable_now();V=M;var N=!0;try{N=T(!0,M)}finally{N?Le():(S=!1,T=null)}}else S=!1}var Le;if(typeof c=="function")Le=function(){c(J)};else if(typeof MessageChannel<"u"){var X=new MessageChannel,Ge=X.port2;X.port1.onmessage=J,Le=function(){Ge.postMessage(null)}}else Le=function(){A(J,0)};function Gn(M){T=M,S||(S=!0,Le())}function Oe(M,N){E=A(function(){M(e.unstable_now())},N)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(M){M.callback=null},e.unstable_continueExecution=function(){v||y||(v=!0,Gn(x))},e.unstable_forceFrameRate=function(M){0>M||125<M?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<M?Math.floor(1e3/M):5},e.unstable_getCurrentPriorityLevel=function(){return g},e.unstable_getFirstCallbackNode=function(){return t(l)},e.unstable_next=function(M){switch(g){case 1:case 2:case 3:var N=3;break;default:N=g}var j=g;g=N;try{return M()}finally{g=j}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(M,N){switch(M){case 1:case 2:case 3:case 4:case 5:break;default:M=3}var j=g;g=M;try{return N()}finally{g=j}},e.unstable_scheduleCallback=function(M,N,j){var W=e.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?W+j:W):j=W,M){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=j+ee,M={id:f++,callback:N,priorityLevel:M,startTime:j,expirationTime:ee,sortIndex:-1},j>W?(M.sortIndex=j,n(u,M),t(l)===null&&M===t(u)&&(k?(h(E),E=-1):k=!0,Oe(w,j-W))):(M.sortIndex=ee,n(l,M),v||y||(v=!0,Gn(x))),M},e.unstable_shouldYield=q,e.unstable_wrapCallback=function(M){var N=g;return function(){var j=g;g=N;try{return M.apply(this,arguments)}finally{g=j}}}})(ou);iu.exports=ou;var Gd=iu.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $d=b,xe=Gd;function P(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var au=new Set,Yt={};function Fn(e,n){ht(e,n),ht(e+"Capture",n)}function ht(e,n){for(Yt[e]=n,e=0;e<n.length;e++)au.add(n[e])}var Xe=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),So=Object.prototype.hasOwnProperty,qd=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,bs={},Ps={};function Jd(e){return So.call(Ps,e)?!0:So.call(bs,e)?!1:qd.test(e)?Ps[e]=!0:(bs[e]=!0,!1)}function Qd(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Kd(e,n,t,r){if(n===null||typeof n>"u"||Qd(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function fe(e,n,t,r,i,o,a){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=o,this.removeEmptyString=a}var oe={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){oe[e]=new fe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];oe[n]=new fe(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){oe[e]=new fe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){oe[e]=new fe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){oe[e]=new fe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){oe[e]=new fe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){oe[e]=new fe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){oe[e]=new fe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){oe[e]=new fe(e,5,!1,e.toLowerCase(),null,!1,!1)});var xa=/[\-:]([a-z])/g;function Aa(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(xa,Aa);oe[n]=new fe(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(xa,Aa);oe[n]=new fe(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(xa,Aa);oe[n]=new fe(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){oe[e]=new fe(e,1,!1,e.toLowerCase(),null,!1,!1)});oe.xlinkHref=new fe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){oe[e]=new fe(e,1,!1,e.toLowerCase(),null,!0,!0)});function Ma(e,n,t,r){var i=oe.hasOwnProperty(n)?oe[n]:null;(i!==null?i.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(Kd(n,t,i,r)&&(t=null),r||i===null?Jd(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):i.mustUseProperty?e[i.propertyName]=t===null?i.type===3?!1:"":t:(n=i.attributeName,r=i.attributeNamespace,t===null?e.removeAttribute(n):(i=i.type,t=i===3||i===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var rn=$d.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,kr=Symbol.for("react.element"),qn=Symbol.for("react.portal"),Jn=Symbol.for("react.fragment"),Ca=Symbol.for("react.strict_mode"),xo=Symbol.for("react.profiler"),su=Symbol.for("react.provider"),lu=Symbol.for("react.context"),Ta=Symbol.for("react.forward_ref"),Ao=Symbol.for("react.suspense"),Mo=Symbol.for("react.suspense_list"),Ea=Symbol.for("react.memo"),an=Symbol.for("react.lazy"),uu=Symbol.for("react.offscreen"),Ss=Symbol.iterator;function xt(e){return e===null||typeof e!="object"?null:(e=Ss&&e[Ss]||e["@@iterator"],typeof e=="function"?e:null)}var B=Object.assign,Zi;function Vt(e){if(Zi===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);Zi=n&&n[1]||""}return`
`+Zi+e}var Gi=!1;function $i(e,n){if(!e||Gi)return"";Gi=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(u){var r=u}Reflect.construct(e,[],n)}else{try{n.call()}catch(u){r=u}e.call(n.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var i=u.stack.split(`
`),o=r.stack.split(`
`),a=i.length-1,s=o.length-1;1<=a&&0<=s&&i[a]!==o[s];)s--;for(;1<=a&&0<=s;a--,s--)if(i[a]!==o[s]){if(a!==1||s!==1)do if(a--,s--,0>s||i[a]!==o[s]){var l=`
`+i[a].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=a&&0<=s);break}}}finally{Gi=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?Vt(e):""}function Xd(e){switch(e.tag){case 5:return Vt(e.type);case 16:return Vt("Lazy");case 13:return Vt("Suspense");case 19:return Vt("SuspenseList");case 0:case 2:case 15:return e=$i(e.type,!1),e;case 11:return e=$i(e.type.render,!1),e;case 1:return e=$i(e.type,!0),e;default:return""}}function Co(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Jn:return"Fragment";case qn:return"Portal";case xo:return"Profiler";case Ca:return"StrictMode";case Ao:return"Suspense";case Mo:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case lu:return(e.displayName||"Context")+".Consumer";case su:return(e._context.displayName||"Context")+".Provider";case Ta:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ea:return n=e.displayName||null,n!==null?n:Co(e.type)||"Memo";case an:n=e._payload,e=e._init;try{return Co(e(n))}catch{}}return null}function ep(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Co(n);case 8:return n===Ca?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Pn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function cu(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function np(e){var n=cu(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var i=t.get,o=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return i.call(this)},set:function(a){r=""+a,o.call(this,a)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(a){r=""+a},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function br(e){e._valueTracker||(e._valueTracker=np(e))}function du(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=cu(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function Kr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function To(e,n){var t=n.checked;return B({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function xs(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=Pn(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function pu(e,n){n=n.checked,n!=null&&Ma(e,"checked",n,!1)}function Eo(e,n){pu(e,n);var t=Pn(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?No(e,n.type,t):n.hasOwnProperty("defaultValue")&&No(e,n.type,Pn(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function As(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function No(e,n,t){(n!=="number"||Kr(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var Lt=Array.isArray;function st(e,n,t,r){if(e=e.options,n){n={};for(var i=0;i<t.length;i++)n["$"+t[i]]=!0;for(t=0;t<e.length;t++)i=n.hasOwnProperty("$"+e[t].value),e[t].selected!==i&&(e[t].selected=i),i&&r&&(e[t].defaultSelected=!0)}else{for(t=""+Pn(t),n=null,i=0;i<e.length;i++){if(e[i].value===t){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}n!==null||e[i].disabled||(n=e[i])}n!==null&&(n.selected=!0)}}function jo(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(P(91));return B({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ms(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(P(92));if(Lt(t)){if(1<t.length)throw Error(P(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:Pn(t)}}function hu(e,n){var t=Pn(n.value),r=Pn(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Cs(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function fu(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Vo(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?fu(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Pr,mu=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,i){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,i)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(Pr=Pr||document.createElement("div"),Pr.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Pr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function Zt(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var It={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},tp=["Webkit","ms","Moz","O"];Object.keys(It).forEach(function(e){tp.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),It[n]=It[e]})});function gu(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||It.hasOwnProperty(e)&&It[e]?(""+n).trim():n+"px"}function yu(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,i=gu(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,i):e[t]=i}}var rp=B({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Lo(e,n){if(n){if(rp[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(P(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(P(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(P(61))}if(n.style!=null&&typeof n.style!="object")throw Error(P(62))}}function Oo(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ro=null;function Na(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Io=null,lt=null,ut=null;function Ts(e){if(e=hr(e)){if(typeof Io!="function")throw Error(P(280));var n=e.stateNode;n&&(n=Ei(n),Io(e.stateNode,e.type,n))}}function vu(e){lt?ut?ut.push(e):ut=[e]:lt=e}function wu(){if(lt){var e=lt,n=ut;if(ut=lt=null,Ts(e),n)for(e=0;e<n.length;e++)Ts(n[e])}}function ku(e,n){return e(n)}function bu(){}var qi=!1;function Pu(e,n,t){if(qi)return e(n,t);qi=!0;try{return ku(e,n,t)}finally{qi=!1,(lt!==null||ut!==null)&&(bu(),wu())}}function Gt(e,n){var t=e.stateNode;if(t===null)return null;var r=Ei(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(P(231,n,typeof t));return t}var Uo=!1;if(Xe)try{var At={};Object.defineProperty(At,"passive",{get:function(){Uo=!0}}),window.addEventListener("test",At,At),window.removeEventListener("test",At,At)}catch{Uo=!1}function ip(e,n,t,r,i,o,a,s,l){var u=Array.prototype.slice.call(arguments,3);try{n.apply(t,u)}catch(f){this.onError(f)}}var Ut=!1,Xr=null,ei=!1,Do=null,op={onError:function(e){Ut=!0,Xr=e}};function ap(e,n,t,r,i,o,a,s,l){Ut=!1,Xr=null,ip.apply(op,arguments)}function sp(e,n,t,r,i,o,a,s,l){if(ap.apply(this,arguments),Ut){if(Ut){var u=Xr;Ut=!1,Xr=null}else throw Error(P(198));ei||(ei=!0,Do=u)}}function Bn(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function Su(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Es(e){if(Bn(e)!==e)throw Error(P(188))}function lp(e){var n=e.alternate;if(!n){if(n=Bn(e),n===null)throw Error(P(188));return n!==e?null:e}for(var t=e,r=n;;){var i=t.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){t=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===t)return Es(i),e;if(o===r)return Es(i),n;o=o.sibling}throw Error(P(188))}if(t.return!==r.return)t=i,r=o;else{for(var a=!1,s=i.child;s;){if(s===t){a=!0,t=i,r=o;break}if(s===r){a=!0,r=i,t=o;break}s=s.sibling}if(!a){for(s=o.child;s;){if(s===t){a=!0,t=o,r=i;break}if(s===r){a=!0,r=o,t=i;break}s=s.sibling}if(!a)throw Error(P(189))}}if(t.alternate!==r)throw Error(P(190))}if(t.tag!==3)throw Error(P(188));return t.stateNode.current===t?e:n}function xu(e){return e=lp(e),e!==null?Au(e):null}function Au(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Au(e);if(n!==null)return n;e=e.sibling}return null}var Mu=xe.unstable_scheduleCallback,Ns=xe.unstable_cancelCallback,up=xe.unstable_shouldYield,cp=xe.unstable_requestPaint,Z=xe.unstable_now,dp=xe.unstable_getCurrentPriorityLevel,ja=xe.unstable_ImmediatePriority,Cu=xe.unstable_UserBlockingPriority,ni=xe.unstable_NormalPriority,pp=xe.unstable_LowPriority,Tu=xe.unstable_IdlePriority,Ai=null,Ye=null;function hp(e){if(Ye&&typeof Ye.onCommitFiberRoot=="function")try{Ye.onCommitFiberRoot(Ai,e,void 0,(e.current.flags&128)===128)}catch{}}var ze=Math.clz32?Math.clz32:gp,fp=Math.log,mp=Math.LN2;function gp(e){return e>>>=0,e===0?32:31-(fp(e)/mp|0)|0}var Sr=64,xr=4194304;function Ot(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function ti(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes,a=t&268435455;if(a!==0){var s=a&~i;s!==0?r=Ot(s):(o&=a,o!==0&&(r=Ot(o)))}else a=t&~i,a!==0?r=Ot(a):o!==0&&(r=Ot(o));if(r===0)return 0;if(n!==0&&n!==r&&!(n&i)&&(i=r&-r,o=n&-n,i>=o||i===16&&(o&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-ze(n),i=1<<t,r|=e[t],n&=~i;return r}function yp(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function vp(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes;0<o;){var a=31-ze(o),s=1<<a,l=i[a];l===-1?(!(s&t)||s&r)&&(i[a]=yp(s,n)):l<=n&&(e.expiredLanes|=s),o&=~s}}function zo(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Eu(){var e=Sr;return Sr<<=1,!(Sr&4194240)&&(Sr=64),e}function Ji(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function dr(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-ze(n),e[n]=t}function wp(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var i=31-ze(t),o=1<<i;n[i]=0,r[i]=-1,e[i]=-1,t&=~o}}function Va(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-ze(t),i=1<<r;i&n|e[r]&n&&(e[r]|=n),t&=~i}}var R=0;function Nu(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var ju,La,Vu,Lu,Ou,_o=!1,Ar=[],hn=null,fn=null,mn=null,$t=new Map,qt=new Map,ln=[],kp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function js(e,n){switch(e){case"focusin":case"focusout":hn=null;break;case"dragenter":case"dragleave":fn=null;break;case"mouseover":case"mouseout":mn=null;break;case"pointerover":case"pointerout":$t.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":qt.delete(n.pointerId)}}function Mt(e,n,t,r,i,o){return e===null||e.nativeEvent!==o?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:o,targetContainers:[i]},n!==null&&(n=hr(n),n!==null&&La(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,i!==null&&n.indexOf(i)===-1&&n.push(i),e)}function bp(e,n,t,r,i){switch(n){case"focusin":return hn=Mt(hn,e,n,t,r,i),!0;case"dragenter":return fn=Mt(fn,e,n,t,r,i),!0;case"mouseover":return mn=Mt(mn,e,n,t,r,i),!0;case"pointerover":var o=i.pointerId;return $t.set(o,Mt($t.get(o)||null,e,n,t,r,i)),!0;case"gotpointercapture":return o=i.pointerId,qt.set(o,Mt(qt.get(o)||null,e,n,t,r,i)),!0}return!1}function Ru(e){var n=Ln(e.target);if(n!==null){var t=Bn(n);if(t!==null){if(n=t.tag,n===13){if(n=Su(t),n!==null){e.blockedOn=n,Ou(e.priority,function(){Vu(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Wr(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Wo(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);Ro=r,t.target.dispatchEvent(r),Ro=null}else return n=hr(t),n!==null&&La(n),e.blockedOn=t,!1;n.shift()}return!0}function Vs(e,n,t){Wr(e)&&t.delete(n)}function Pp(){_o=!1,hn!==null&&Wr(hn)&&(hn=null),fn!==null&&Wr(fn)&&(fn=null),mn!==null&&Wr(mn)&&(mn=null),$t.forEach(Vs),qt.forEach(Vs)}function Ct(e,n){e.blockedOn===n&&(e.blockedOn=null,_o||(_o=!0,xe.unstable_scheduleCallback(xe.unstable_NormalPriority,Pp)))}function Jt(e){function n(i){return Ct(i,e)}if(0<Ar.length){Ct(Ar[0],e);for(var t=1;t<Ar.length;t++){var r=Ar[t];r.blockedOn===e&&(r.blockedOn=null)}}for(hn!==null&&Ct(hn,e),fn!==null&&Ct(fn,e),mn!==null&&Ct(mn,e),$t.forEach(n),qt.forEach(n),t=0;t<ln.length;t++)r=ln[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<ln.length&&(t=ln[0],t.blockedOn===null);)Ru(t),t.blockedOn===null&&ln.shift()}var ct=rn.ReactCurrentBatchConfig,ri=!0;function Sp(e,n,t,r){var i=R,o=ct.transition;ct.transition=null;try{R=1,Oa(e,n,t,r)}finally{R=i,ct.transition=o}}function xp(e,n,t,r){var i=R,o=ct.transition;ct.transition=null;try{R=4,Oa(e,n,t,r)}finally{R=i,ct.transition=o}}function Oa(e,n,t,r){if(ri){var i=Wo(e,n,t,r);if(i===null)ao(e,n,r,ii,t),js(e,r);else if(bp(i,e,n,t,r))r.stopPropagation();else if(js(e,r),n&4&&-1<kp.indexOf(e)){for(;i!==null;){var o=hr(i);if(o!==null&&ju(o),o=Wo(e,n,t,r),o===null&&ao(e,n,r,ii,t),o===i)break;i=o}i!==null&&r.stopPropagation()}else ao(e,n,r,null,t)}}var ii=null;function Wo(e,n,t,r){if(ii=null,e=Na(r),e=Ln(e),e!==null)if(n=Bn(e),n===null)e=null;else if(t=n.tag,t===13){if(e=Su(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return ii=e,null}function Iu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(dp()){case ja:return 1;case Cu:return 4;case ni:case pp:return 16;case Tu:return 536870912;default:return 16}default:return 16}}var cn=null,Ra=null,Hr=null;function Uu(){if(Hr)return Hr;var e,n=Ra,t=n.length,r,i="value"in cn?cn.value:cn.textContent,o=i.length;for(e=0;e<t&&n[e]===i[e];e++);var a=t-e;for(r=1;r<=a&&n[t-r]===i[o-r];r++);return Hr=i.slice(e,1<r?1-r:void 0)}function Fr(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Mr(){return!0}function Ls(){return!1}function Me(e){function n(t,r,i,o,a){this._reactName=t,this._targetInst=i,this.type=r,this.nativeEvent=o,this.target=a,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(t=e[s],this[s]=t?t(o):o[s]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Mr:Ls,this.isPropagationStopped=Ls,this}return B(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Mr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Mr)},persist:function(){},isPersistent:Mr}),n}var bt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ia=Me(bt),pr=B({},bt,{view:0,detail:0}),Ap=Me(pr),Qi,Ki,Tt,Mi=B({},pr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ua,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Tt&&(Tt&&e.type==="mousemove"?(Qi=e.screenX-Tt.screenX,Ki=e.screenY-Tt.screenY):Ki=Qi=0,Tt=e),Qi)},movementY:function(e){return"movementY"in e?e.movementY:Ki}}),Os=Me(Mi),Mp=B({},Mi,{dataTransfer:0}),Cp=Me(Mp),Tp=B({},pr,{relatedTarget:0}),Xi=Me(Tp),Ep=B({},bt,{animationName:0,elapsedTime:0,pseudoElement:0}),Np=Me(Ep),jp=B({},bt,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Vp=Me(jp),Lp=B({},bt,{data:0}),Rs=Me(Lp),Op={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Rp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ip={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Up(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Ip[e])?!!n[e]:!1}function Ua(){return Up}var Dp=B({},pr,{key:function(e){if(e.key){var n=Op[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Fr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Rp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ua,charCode:function(e){return e.type==="keypress"?Fr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Fr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),zp=Me(Dp),_p=B({},Mi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Is=Me(_p),Wp=B({},pr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ua}),Hp=Me(Wp),Fp=B({},bt,{propertyName:0,elapsedTime:0,pseudoElement:0}),Bp=Me(Fp),Yp=B({},Mi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Zp=Me(Yp),Gp=[9,13,27,32],Da=Xe&&"CompositionEvent"in window,Dt=null;Xe&&"documentMode"in document&&(Dt=document.documentMode);var $p=Xe&&"TextEvent"in window&&!Dt,Du=Xe&&(!Da||Dt&&8<Dt&&11>=Dt),Us=" ",Ds=!1;function zu(e,n){switch(e){case"keyup":return Gp.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _u(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Qn=!1;function qp(e,n){switch(e){case"compositionend":return _u(n);case"keypress":return n.which!==32?null:(Ds=!0,Us);case"textInput":return e=n.data,e===Us&&Ds?null:e;default:return null}}function Jp(e,n){if(Qn)return e==="compositionend"||!Da&&zu(e,n)?(e=Uu(),Hr=Ra=cn=null,Qn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Du&&n.locale!=="ko"?null:n.data;default:return null}}var Qp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zs(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Qp[e.type]:n==="textarea"}function Wu(e,n,t,r){vu(r),n=oi(n,"onChange"),0<n.length&&(t=new Ia("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var zt=null,Qt=null;function Kp(e){Ku(e,0)}function Ci(e){var n=et(e);if(du(n))return e}function Xp(e,n){if(e==="change")return n}var Hu=!1;if(Xe){var eo;if(Xe){var no="oninput"in document;if(!no){var _s=document.createElement("div");_s.setAttribute("oninput","return;"),no=typeof _s.oninput=="function"}eo=no}else eo=!1;Hu=eo&&(!document.documentMode||9<document.documentMode)}function Ws(){zt&&(zt.detachEvent("onpropertychange",Fu),Qt=zt=null)}function Fu(e){if(e.propertyName==="value"&&Ci(Qt)){var n=[];Wu(n,Qt,e,Na(e)),Pu(Kp,n)}}function eh(e,n,t){e==="focusin"?(Ws(),zt=n,Qt=t,zt.attachEvent("onpropertychange",Fu)):e==="focusout"&&Ws()}function nh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ci(Qt)}function th(e,n){if(e==="click")return Ci(n)}function rh(e,n){if(e==="input"||e==="change")return Ci(n)}function ih(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var We=typeof Object.is=="function"?Object.is:ih;function Kt(e,n){if(We(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var i=t[r];if(!So.call(n,i)||!We(e[i],n[i]))return!1}return!0}function Hs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Fs(e,n){var t=Hs(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Hs(t)}}function Bu(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Bu(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Yu(){for(var e=window,n=Kr();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Kr(e.document)}return n}function za(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function oh(e){var n=Yu(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&Bu(t.ownerDocument.documentElement,t)){if(r!==null&&za(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var i=t.textContent.length,o=Math.min(r.start,i);r=r.end===void 0?o:Math.min(r.end,i),!e.extend&&o>r&&(i=r,r=o,o=i),i=Fs(t,o);var a=Fs(t,r);i&&a&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==a.node||e.focusOffset!==a.offset)&&(n=n.createRange(),n.setStart(i.node,i.offset),e.removeAllRanges(),o>r?(e.addRange(n),e.extend(a.node,a.offset)):(n.setEnd(a.node,a.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var ah=Xe&&"documentMode"in document&&11>=document.documentMode,Kn=null,Ho=null,_t=null,Fo=!1;function Bs(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Fo||Kn==null||Kn!==Kr(r)||(r=Kn,"selectionStart"in r&&za(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),_t&&Kt(_t,r)||(_t=r,r=oi(Ho,"onSelect"),0<r.length&&(n=new Ia("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Kn)))}function Cr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Xn={animationend:Cr("Animation","AnimationEnd"),animationiteration:Cr("Animation","AnimationIteration"),animationstart:Cr("Animation","AnimationStart"),transitionend:Cr("Transition","TransitionEnd")},to={},Zu={};Xe&&(Zu=document.createElement("div").style,"AnimationEvent"in window||(delete Xn.animationend.animation,delete Xn.animationiteration.animation,delete Xn.animationstart.animation),"TransitionEvent"in window||delete Xn.transitionend.transition);function Ti(e){if(to[e])return to[e];if(!Xn[e])return e;var n=Xn[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Zu)return to[e]=n[t];return e}var Gu=Ti("animationend"),$u=Ti("animationiteration"),qu=Ti("animationstart"),Ju=Ti("transitionend"),Qu=new Map,Ys="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function xn(e,n){Qu.set(e,n),Fn(n,[e])}for(var ro=0;ro<Ys.length;ro++){var io=Ys[ro],sh=io.toLowerCase(),lh=io[0].toUpperCase()+io.slice(1);xn(sh,"on"+lh)}xn(Gu,"onAnimationEnd");xn($u,"onAnimationIteration");xn(qu,"onAnimationStart");xn("dblclick","onDoubleClick");xn("focusin","onFocus");xn("focusout","onBlur");xn(Ju,"onTransitionEnd");ht("onMouseEnter",["mouseout","mouseover"]);ht("onMouseLeave",["mouseout","mouseover"]);ht("onPointerEnter",["pointerout","pointerover"]);ht("onPointerLeave",["pointerout","pointerover"]);Fn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Fn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Fn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Fn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Fn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Fn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Rt="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),uh=new Set("cancel close invalid load scroll toggle".split(" ").concat(Rt));function Zs(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,sp(r,n,void 0,e),e.currentTarget=null}function Ku(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],i=r.event;r=r.listeners;e:{var o=void 0;if(n)for(var a=r.length-1;0<=a;a--){var s=r[a],l=s.instance,u=s.currentTarget;if(s=s.listener,l!==o&&i.isPropagationStopped())break e;Zs(i,s,u),o=l}else for(a=0;a<r.length;a++){if(s=r[a],l=s.instance,u=s.currentTarget,s=s.listener,l!==o&&i.isPropagationStopped())break e;Zs(i,s,u),o=l}}}if(ei)throw e=Do,ei=!1,Do=null,e}function D(e,n){var t=n[$o];t===void 0&&(t=n[$o]=new Set);var r=e+"__bubble";t.has(r)||(Xu(n,e,2,!1),t.add(r))}function oo(e,n,t){var r=0;n&&(r|=4),Xu(t,e,r,n)}var Tr="_reactListening"+Math.random().toString(36).slice(2);function Xt(e){if(!e[Tr]){e[Tr]=!0,au.forEach(function(t){t!=="selectionchange"&&(uh.has(t)||oo(t,!1,e),oo(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Tr]||(n[Tr]=!0,oo("selectionchange",!1,n))}}function Xu(e,n,t,r){switch(Iu(n)){case 1:var i=Sp;break;case 4:i=xp;break;default:i=Oa}t=i.bind(null,n,t,e),i=void 0,!Uo||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(n,t,{capture:!0,passive:i}):e.addEventListener(n,t,!0):i!==void 0?e.addEventListener(n,t,{passive:i}):e.addEventListener(n,t,!1)}function ao(e,n,t,r,i){var o=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var a=r.tag;if(a===3||a===4){var s=r.stateNode.containerInfo;if(s===i||s.nodeType===8&&s.parentNode===i)break;if(a===4)for(a=r.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===i||l.nodeType===8&&l.parentNode===i))return;a=a.return}for(;s!==null;){if(a=Ln(s),a===null)return;if(l=a.tag,l===5||l===6){r=o=a;continue e}s=s.parentNode}}r=r.return}Pu(function(){var u=o,f=Na(t),d=[];e:{var g=Qu.get(e);if(g!==void 0){var y=Ia,v=e;switch(e){case"keypress":if(Fr(t)===0)break e;case"keydown":case"keyup":y=zp;break;case"focusin":v="focus",y=Xi;break;case"focusout":v="blur",y=Xi;break;case"beforeblur":case"afterblur":y=Xi;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Os;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=Cp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=Hp;break;case Gu:case $u:case qu:y=Np;break;case Ju:y=Bp;break;case"scroll":y=Ap;break;case"wheel":y=Zp;break;case"copy":case"cut":case"paste":y=Vp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Is}var k=(n&4)!==0,A=!k&&e==="scroll",h=k?g!==null?g+"Capture":null:g;k=[];for(var c=u,m;c!==null;){m=c;var w=m.stateNode;if(m.tag===5&&w!==null&&(m=w,h!==null&&(w=Gt(c,h),w!=null&&k.push(er(c,w,m)))),A)break;c=c.return}0<k.length&&(g=new y(g,v,null,t,f),d.push({event:g,listeners:k}))}}if(!(n&7)){e:{if(g=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",g&&t!==Ro&&(v=t.relatedTarget||t.fromElement)&&(Ln(v)||v[en]))break e;if((y||g)&&(g=f.window===f?f:(g=f.ownerDocument)?g.defaultView||g.parentWindow:window,y?(v=t.relatedTarget||t.toElement,y=u,v=v?Ln(v):null,v!==null&&(A=Bn(v),v!==A||v.tag!==5&&v.tag!==6)&&(v=null)):(y=null,v=u),y!==v)){if(k=Os,w="onMouseLeave",h="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(k=Is,w="onPointerLeave",h="onPointerEnter",c="pointer"),A=y==null?g:et(y),m=v==null?g:et(v),g=new k(w,c+"leave",y,t,f),g.target=A,g.relatedTarget=m,w=null,Ln(f)===u&&(k=new k(h,c+"enter",v,t,f),k.target=m,k.relatedTarget=A,w=k),A=w,y&&v)n:{for(k=y,h=v,c=0,m=k;m;m=$n(m))c++;for(m=0,w=h;w;w=$n(w))m++;for(;0<c-m;)k=$n(k),c--;for(;0<m-c;)h=$n(h),m--;for(;c--;){if(k===h||h!==null&&k===h.alternate)break n;k=$n(k),h=$n(h)}k=null}else k=null;y!==null&&Gs(d,g,y,k,!1),v!==null&&A!==null&&Gs(d,A,v,k,!0)}}e:{if(g=u?et(u):window,y=g.nodeName&&g.nodeName.toLowerCase(),y==="select"||y==="input"&&g.type==="file")var x=Xp;else if(zs(g))if(Hu)x=rh;else{x=nh;var S=eh}else(y=g.nodeName)&&y.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(x=th);if(x&&(x=x(e,u))){Wu(d,x,t,f);break e}S&&S(e,g,u),e==="focusout"&&(S=g._wrapperState)&&S.controlled&&g.type==="number"&&No(g,"number",g.value)}switch(S=u?et(u):window,e){case"focusin":(zs(S)||S.contentEditable==="true")&&(Kn=S,Ho=u,_t=null);break;case"focusout":_t=Ho=Kn=null;break;case"mousedown":Fo=!0;break;case"contextmenu":case"mouseup":case"dragend":Fo=!1,Bs(d,t,f);break;case"selectionchange":if(ah)break;case"keydown":case"keyup":Bs(d,t,f)}var T;if(Da)e:{switch(e){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else Qn?zu(e,t)&&(E="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(E="onCompositionStart");E&&(Du&&t.locale!=="ko"&&(Qn||E!=="onCompositionStart"?E==="onCompositionEnd"&&Qn&&(T=Uu()):(cn=f,Ra="value"in cn?cn.value:cn.textContent,Qn=!0)),S=oi(u,E),0<S.length&&(E=new Rs(E,e,null,t,f),d.push({event:E,listeners:S}),T?E.data=T:(T=_u(t),T!==null&&(E.data=T)))),(T=$p?qp(e,t):Jp(e,t))&&(u=oi(u,"onBeforeInput"),0<u.length&&(f=new Rs("onBeforeInput","beforeinput",null,t,f),d.push({event:f,listeners:u}),f.data=T))}Ku(d,n)})}function er(e,n,t){return{instance:e,listener:n,currentTarget:t}}function oi(e,n){for(var t=n+"Capture",r=[];e!==null;){var i=e,o=i.stateNode;i.tag===5&&o!==null&&(i=o,o=Gt(e,t),o!=null&&r.unshift(er(e,o,i)),o=Gt(e,n),o!=null&&r.push(er(e,o,i))),e=e.return}return r}function $n(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Gs(e,n,t,r,i){for(var o=n._reactName,a=[];t!==null&&t!==r;){var s=t,l=s.alternate,u=s.stateNode;if(l!==null&&l===r)break;s.tag===5&&u!==null&&(s=u,i?(l=Gt(t,o),l!=null&&a.unshift(er(t,l,s))):i||(l=Gt(t,o),l!=null&&a.push(er(t,l,s)))),t=t.return}a.length!==0&&e.push({event:n,listeners:a})}var ch=/\r\n?/g,dh=/\u0000|\uFFFD/g;function $s(e){return(typeof e=="string"?e:""+e).replace(ch,`
`).replace(dh,"")}function Er(e,n,t){if(n=$s(n),$s(e)!==n&&t)throw Error(P(425))}function ai(){}var Bo=null,Yo=null;function Zo(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Go=typeof setTimeout=="function"?setTimeout:void 0,ph=typeof clearTimeout=="function"?clearTimeout:void 0,qs=typeof Promise=="function"?Promise:void 0,hh=typeof queueMicrotask=="function"?queueMicrotask:typeof qs<"u"?function(e){return qs.resolve(null).then(e).catch(fh)}:Go;function fh(e){setTimeout(function(){throw e})}function so(e,n){var t=n,r=0;do{var i=t.nextSibling;if(e.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"){if(r===0){e.removeChild(i),Jt(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=i}while(t);Jt(n)}function gn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function Js(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var Pt=Math.random().toString(36).slice(2),Be="__reactFiber$"+Pt,nr="__reactProps$"+Pt,en="__reactContainer$"+Pt,$o="__reactEvents$"+Pt,mh="__reactListeners$"+Pt,gh="__reactHandles$"+Pt;function Ln(e){var n=e[Be];if(n)return n;for(var t=e.parentNode;t;){if(n=t[en]||t[Be]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Js(e);e!==null;){if(t=e[Be])return t;e=Js(e)}return n}e=t,t=e.parentNode}return null}function hr(e){return e=e[Be]||e[en],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function et(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(P(33))}function Ei(e){return e[nr]||null}var qo=[],nt=-1;function An(e){return{current:e}}function z(e){0>nt||(e.current=qo[nt],qo[nt]=null,nt--)}function U(e,n){nt++,qo[nt]=e.current,e.current=n}var Sn={},ue=An(Sn),ve=An(!1),Dn=Sn;function ft(e,n){var t=e.type.contextTypes;if(!t)return Sn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var i={},o;for(o in t)i[o]=n[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=i),i}function we(e){return e=e.childContextTypes,e!=null}function si(){z(ve),z(ue)}function Qs(e,n,t){if(ue.current!==Sn)throw Error(P(168));U(ue,n),U(ve,t)}function ec(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var i in r)if(!(i in n))throw Error(P(108,ep(e)||"Unknown",i));return B({},t,r)}function li(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Sn,Dn=ue.current,U(ue,e),U(ve,ve.current),!0}function Ks(e,n,t){var r=e.stateNode;if(!r)throw Error(P(169));t?(e=ec(e,n,Dn),r.__reactInternalMemoizedMergedChildContext=e,z(ve),z(ue),U(ue,e)):z(ve),U(ve,t)}var qe=null,Ni=!1,lo=!1;function nc(e){qe===null?qe=[e]:qe.push(e)}function yh(e){Ni=!0,nc(e)}function Mn(){if(!lo&&qe!==null){lo=!0;var e=0,n=R;try{var t=qe;for(R=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}qe=null,Ni=!1}catch(i){throw qe!==null&&(qe=qe.slice(e+1)),Mu(ja,Mn),i}finally{R=n,lo=!1}}return null}var tt=[],rt=0,ui=null,ci=0,Ce=[],Te=0,zn=null,Je=1,Qe="";function jn(e,n){tt[rt++]=ci,tt[rt++]=ui,ui=e,ci=n}function tc(e,n,t){Ce[Te++]=Je,Ce[Te++]=Qe,Ce[Te++]=zn,zn=e;var r=Je;e=Qe;var i=32-ze(r)-1;r&=~(1<<i),t+=1;var o=32-ze(n)+i;if(30<o){var a=i-i%5;o=(r&(1<<a)-1).toString(32),r>>=a,i-=a,Je=1<<32-ze(n)+i|t<<i|r,Qe=o+e}else Je=1<<o|t<<i|r,Qe=e}function _a(e){e.return!==null&&(jn(e,1),tc(e,1,0))}function Wa(e){for(;e===ui;)ui=tt[--rt],tt[rt]=null,ci=tt[--rt],tt[rt]=null;for(;e===zn;)zn=Ce[--Te],Ce[Te]=null,Qe=Ce[--Te],Ce[Te]=null,Je=Ce[--Te],Ce[Te]=null}var Se=null,Pe=null,_=!1,De=null;function rc(e,n){var t=Ee(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function Xs(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,Se=e,Pe=gn(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,Se=e,Pe=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=zn!==null?{id:Je,overflow:Qe}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=Ee(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,Se=e,Pe=null,!0):!1;default:return!1}}function Jo(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Qo(e){if(_){var n=Pe;if(n){var t=n;if(!Xs(e,n)){if(Jo(e))throw Error(P(418));n=gn(t.nextSibling);var r=Se;n&&Xs(e,n)?rc(r,t):(e.flags=e.flags&-4097|2,_=!1,Se=e)}}else{if(Jo(e))throw Error(P(418));e.flags=e.flags&-4097|2,_=!1,Se=e}}}function el(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Se=e}function Nr(e){if(e!==Se)return!1;if(!_)return el(e),_=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!Zo(e.type,e.memoizedProps)),n&&(n=Pe)){if(Jo(e))throw ic(),Error(P(418));for(;n;)rc(e,n),n=gn(n.nextSibling)}if(el(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(P(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){Pe=gn(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}Pe=null}}else Pe=Se?gn(e.stateNode.nextSibling):null;return!0}function ic(){for(var e=Pe;e;)e=gn(e.nextSibling)}function mt(){Pe=Se=null,_=!1}function Ha(e){De===null?De=[e]:De.push(e)}var vh=rn.ReactCurrentBatchConfig;function Et(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(P(309));var r=t.stateNode}if(!r)throw Error(P(147,e));var i=r,o=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===o?n.ref:(n=function(a){var s=i.refs;a===null?delete s[o]:s[o]=a},n._stringRef=o,n)}if(typeof e!="string")throw Error(P(284));if(!t._owner)throw Error(P(290,e))}return e}function jr(e,n){throw e=Object.prototype.toString.call(n),Error(P(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function nl(e){var n=e._init;return n(e._payload)}function oc(e){function n(h,c){if(e){var m=h.deletions;m===null?(h.deletions=[c],h.flags|=16):m.push(c)}}function t(h,c){if(!e)return null;for(;c!==null;)n(h,c),c=c.sibling;return null}function r(h,c){for(h=new Map;c!==null;)c.key!==null?h.set(c.key,c):h.set(c.index,c),c=c.sibling;return h}function i(h,c){return h=kn(h,c),h.index=0,h.sibling=null,h}function o(h,c,m){return h.index=m,e?(m=h.alternate,m!==null?(m=m.index,m<c?(h.flags|=2,c):m):(h.flags|=2,c)):(h.flags|=1048576,c)}function a(h){return e&&h.alternate===null&&(h.flags|=2),h}function s(h,c,m,w){return c===null||c.tag!==6?(c=go(m,h.mode,w),c.return=h,c):(c=i(c,m),c.return=h,c)}function l(h,c,m,w){var x=m.type;return x===Jn?f(h,c,m.props.children,w,m.key):c!==null&&(c.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===an&&nl(x)===c.type)?(w=i(c,m.props),w.ref=Et(h,c,m),w.return=h,w):(w=Jr(m.type,m.key,m.props,null,h.mode,w),w.ref=Et(h,c,m),w.return=h,w)}function u(h,c,m,w){return c===null||c.tag!==4||c.stateNode.containerInfo!==m.containerInfo||c.stateNode.implementation!==m.implementation?(c=yo(m,h.mode,w),c.return=h,c):(c=i(c,m.children||[]),c.return=h,c)}function f(h,c,m,w,x){return c===null||c.tag!==7?(c=Un(m,h.mode,w,x),c.return=h,c):(c=i(c,m),c.return=h,c)}function d(h,c,m){if(typeof c=="string"&&c!==""||typeof c=="number")return c=go(""+c,h.mode,m),c.return=h,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case kr:return m=Jr(c.type,c.key,c.props,null,h.mode,m),m.ref=Et(h,null,c),m.return=h,m;case qn:return c=yo(c,h.mode,m),c.return=h,c;case an:var w=c._init;return d(h,w(c._payload),m)}if(Lt(c)||xt(c))return c=Un(c,h.mode,m,null),c.return=h,c;jr(h,c)}return null}function g(h,c,m,w){var x=c!==null?c.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return x!==null?null:s(h,c,""+m,w);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case kr:return m.key===x?l(h,c,m,w):null;case qn:return m.key===x?u(h,c,m,w):null;case an:return x=m._init,g(h,c,x(m._payload),w)}if(Lt(m)||xt(m))return x!==null?null:f(h,c,m,w,null);jr(h,m)}return null}function y(h,c,m,w,x){if(typeof w=="string"&&w!==""||typeof w=="number")return h=h.get(m)||null,s(c,h,""+w,x);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case kr:return h=h.get(w.key===null?m:w.key)||null,l(c,h,w,x);case qn:return h=h.get(w.key===null?m:w.key)||null,u(c,h,w,x);case an:var S=w._init;return y(h,c,m,S(w._payload),x)}if(Lt(w)||xt(w))return h=h.get(m)||null,f(c,h,w,x,null);jr(c,w)}return null}function v(h,c,m,w){for(var x=null,S=null,T=c,E=c=0,I=null;T!==null&&E<m.length;E++){T.index>E?(I=T,T=null):I=T.sibling;var V=g(h,T,m[E],w);if(V===null){T===null&&(T=I);break}e&&T&&V.alternate===null&&n(h,T),c=o(V,c,E),S===null?x=V:S.sibling=V,S=V,T=I}if(E===m.length)return t(h,T),_&&jn(h,E),x;if(T===null){for(;E<m.length;E++)T=d(h,m[E],w),T!==null&&(c=o(T,c,E),S===null?x=T:S.sibling=T,S=T);return _&&jn(h,E),x}for(T=r(h,T);E<m.length;E++)I=y(T,h,E,m[E],w),I!==null&&(e&&I.alternate!==null&&T.delete(I.key===null?E:I.key),c=o(I,c,E),S===null?x=I:S.sibling=I,S=I);return e&&T.forEach(function(q){return n(h,q)}),_&&jn(h,E),x}function k(h,c,m,w){var x=xt(m);if(typeof x!="function")throw Error(P(150));if(m=x.call(m),m==null)throw Error(P(151));for(var S=x=null,T=c,E=c=0,I=null,V=m.next();T!==null&&!V.done;E++,V=m.next()){T.index>E?(I=T,T=null):I=T.sibling;var q=g(h,T,V.value,w);if(q===null){T===null&&(T=I);break}e&&T&&q.alternate===null&&n(h,T),c=o(q,c,E),S===null?x=q:S.sibling=q,S=q,T=I}if(V.done)return t(h,T),_&&jn(h,E),x;if(T===null){for(;!V.done;E++,V=m.next())V=d(h,V.value,w),V!==null&&(c=o(V,c,E),S===null?x=V:S.sibling=V,S=V);return _&&jn(h,E),x}for(T=r(h,T);!V.done;E++,V=m.next())V=y(T,h,E,V.value,w),V!==null&&(e&&V.alternate!==null&&T.delete(V.key===null?E:V.key),c=o(V,c,E),S===null?x=V:S.sibling=V,S=V);return e&&T.forEach(function(J){return n(h,J)}),_&&jn(h,E),x}function A(h,c,m,w){if(typeof m=="object"&&m!==null&&m.type===Jn&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case kr:e:{for(var x=m.key,S=c;S!==null;){if(S.key===x){if(x=m.type,x===Jn){if(S.tag===7){t(h,S.sibling),c=i(S,m.props.children),c.return=h,h=c;break e}}else if(S.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===an&&nl(x)===S.type){t(h,S.sibling),c=i(S,m.props),c.ref=Et(h,S,m),c.return=h,h=c;break e}t(h,S);break}else n(h,S);S=S.sibling}m.type===Jn?(c=Un(m.props.children,h.mode,w,m.key),c.return=h,h=c):(w=Jr(m.type,m.key,m.props,null,h.mode,w),w.ref=Et(h,c,m),w.return=h,h=w)}return a(h);case qn:e:{for(S=m.key;c!==null;){if(c.key===S)if(c.tag===4&&c.stateNode.containerInfo===m.containerInfo&&c.stateNode.implementation===m.implementation){t(h,c.sibling),c=i(c,m.children||[]),c.return=h,h=c;break e}else{t(h,c);break}else n(h,c);c=c.sibling}c=yo(m,h.mode,w),c.return=h,h=c}return a(h);case an:return S=m._init,A(h,c,S(m._payload),w)}if(Lt(m))return v(h,c,m,w);if(xt(m))return k(h,c,m,w);jr(h,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,c!==null&&c.tag===6?(t(h,c.sibling),c=i(c,m),c.return=h,h=c):(t(h,c),c=go(m,h.mode,w),c.return=h,h=c),a(h)):t(h,c)}return A}var gt=oc(!0),ac=oc(!1),di=An(null),pi=null,it=null,Fa=null;function Ba(){Fa=it=pi=null}function Ya(e){var n=di.current;z(di),e._currentValue=n}function Ko(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function dt(e,n){pi=e,Fa=it=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(ge=!0),e.firstContext=null)}function je(e){var n=e._currentValue;if(Fa!==e)if(e={context:e,memoizedValue:n,next:null},it===null){if(pi===null)throw Error(P(308));it=e,pi.dependencies={lanes:0,firstContext:e}}else it=it.next=e;return n}var On=null;function Za(e){On===null?On=[e]:On.push(e)}function sc(e,n,t,r){var i=n.interleaved;return i===null?(t.next=t,Za(n)):(t.next=i.next,i.next=t),n.interleaved=t,nn(e,r)}function nn(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var sn=!1;function Ga(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function lc(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ke(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function yn(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,O&2){var i=r.pending;return i===null?n.next=n:(n.next=i.next,i.next=n),r.pending=n,nn(e,t)}return i=r.interleaved,i===null?(n.next=n,Za(r)):(n.next=i.next,i.next=n),r.interleaved=n,nn(e,t)}function Br(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Va(e,t)}}function tl(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var i=null,o=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};o===null?i=o=a:o=o.next=a,t=t.next}while(t!==null);o===null?i=o=n:o=o.next=n}else i=o=n;t={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function hi(e,n,t,r){var i=e.updateQueue;sn=!1;var o=i.firstBaseUpdate,a=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var l=s,u=l.next;l.next=null,a===null?o=u:a.next=u,a=l;var f=e.alternate;f!==null&&(f=f.updateQueue,s=f.lastBaseUpdate,s!==a&&(s===null?f.firstBaseUpdate=u:s.next=u,f.lastBaseUpdate=l))}if(o!==null){var d=i.baseState;a=0,f=u=l=null,s=o;do{var g=s.lane,y=s.eventTime;if((r&g)===g){f!==null&&(f=f.next={eventTime:y,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var v=e,k=s;switch(g=n,y=t,k.tag){case 1:if(v=k.payload,typeof v=="function"){d=v.call(y,d,g);break e}d=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=k.payload,g=typeof v=="function"?v.call(y,d,g):v,g==null)break e;d=B({},d,g);break e;case 2:sn=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,g=i.effects,g===null?i.effects=[s]:g.push(s))}else y={eventTime:y,lane:g,tag:s.tag,payload:s.payload,callback:s.callback,next:null},f===null?(u=f=y,l=d):f=f.next=y,a|=g;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;g=s,s=g.next,g.next=null,i.lastBaseUpdate=g,i.shared.pending=null}}while(!0);if(f===null&&(l=d),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=f,n=i.shared.interleaved,n!==null){i=n;do a|=i.lane,i=i.next;while(i!==n)}else o===null&&(i.shared.lanes=0);Wn|=a,e.lanes=a,e.memoizedState=d}}function rl(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],i=r.callback;if(i!==null){if(r.callback=null,r=t,typeof i!="function")throw Error(P(191,i));i.call(r)}}}var fr={},Ze=An(fr),tr=An(fr),rr=An(fr);function Rn(e){if(e===fr)throw Error(P(174));return e}function $a(e,n){switch(U(rr,n),U(tr,e),U(Ze,fr),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Vo(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Vo(n,e)}z(Ze),U(Ze,n)}function yt(){z(Ze),z(tr),z(rr)}function uc(e){Rn(rr.current);var n=Rn(Ze.current),t=Vo(n,e.type);n!==t&&(U(tr,e),U(Ze,t))}function qa(e){tr.current===e&&(z(Ze),z(tr))}var H=An(0);function fi(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var uo=[];function Ja(){for(var e=0;e<uo.length;e++)uo[e]._workInProgressVersionPrimary=null;uo.length=0}var Yr=rn.ReactCurrentDispatcher,co=rn.ReactCurrentBatchConfig,_n=0,F=null,Q=null,ne=null,mi=!1,Wt=!1,ir=0,wh=0;function ae(){throw Error(P(321))}function Qa(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!We(e[t],n[t]))return!1;return!0}function Ka(e,n,t,r,i,o){if(_n=o,F=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Yr.current=e===null||e.memoizedState===null?Sh:xh,e=t(r,i),Wt){o=0;do{if(Wt=!1,ir=0,25<=o)throw Error(P(301));o+=1,ne=Q=null,n.updateQueue=null,Yr.current=Ah,e=t(r,i)}while(Wt)}if(Yr.current=gi,n=Q!==null&&Q.next!==null,_n=0,ne=Q=F=null,mi=!1,n)throw Error(P(300));return e}function Xa(){var e=ir!==0;return ir=0,e}function Fe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ne===null?F.memoizedState=ne=e:ne=ne.next=e,ne}function Ve(){if(Q===null){var e=F.alternate;e=e!==null?e.memoizedState:null}else e=Q.next;var n=ne===null?F.memoizedState:ne.next;if(n!==null)ne=n,Q=e;else{if(e===null)throw Error(P(310));Q=e,e={memoizedState:Q.memoizedState,baseState:Q.baseState,baseQueue:Q.baseQueue,queue:Q.queue,next:null},ne===null?F.memoizedState=ne=e:ne=ne.next=e}return ne}function or(e,n){return typeof n=="function"?n(e):n}function po(e){var n=Ve(),t=n.queue;if(t===null)throw Error(P(311));t.lastRenderedReducer=e;var r=Q,i=r.baseQueue,o=t.pending;if(o!==null){if(i!==null){var a=i.next;i.next=o.next,o.next=a}r.baseQueue=i=o,t.pending=null}if(i!==null){o=i.next,r=r.baseState;var s=a=null,l=null,u=o;do{var f=u.lane;if((_n&f)===f)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var d={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(s=l=d,a=r):l=l.next=d,F.lanes|=f,Wn|=f}u=u.next}while(u!==null&&u!==o);l===null?a=r:l.next=s,We(r,n.memoizedState)||(ge=!0),n.memoizedState=r,n.baseState=a,n.baseQueue=l,t.lastRenderedState=r}if(e=t.interleaved,e!==null){i=e;do o=i.lane,F.lanes|=o,Wn|=o,i=i.next;while(i!==e)}else i===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function ho(e){var n=Ve(),t=n.queue;if(t===null)throw Error(P(311));t.lastRenderedReducer=e;var r=t.dispatch,i=t.pending,o=n.memoizedState;if(i!==null){t.pending=null;var a=i=i.next;do o=e(o,a.action),a=a.next;while(a!==i);We(o,n.memoizedState)||(ge=!0),n.memoizedState=o,n.baseQueue===null&&(n.baseState=o),t.lastRenderedState=o}return[o,r]}function cc(){}function dc(e,n){var t=F,r=Ve(),i=n(),o=!We(r.memoizedState,i);if(o&&(r.memoizedState=i,ge=!0),r=r.queue,es(fc.bind(null,t,r,e),[e]),r.getSnapshot!==n||o||ne!==null&&ne.memoizedState.tag&1){if(t.flags|=2048,ar(9,hc.bind(null,t,r,i,n),void 0,null),te===null)throw Error(P(349));_n&30||pc(t,n,i)}return i}function pc(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=F.updateQueue,n===null?(n={lastEffect:null,stores:null},F.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function hc(e,n,t,r){n.value=t,n.getSnapshot=r,mc(n)&&gc(e)}function fc(e,n,t){return t(function(){mc(n)&&gc(e)})}function mc(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!We(e,t)}catch{return!0}}function gc(e){var n=nn(e,1);n!==null&&_e(n,e,1,-1)}function il(e){var n=Fe();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:or,lastRenderedState:e},n.queue=e,e=e.dispatch=Ph.bind(null,F,e),[n.memoizedState,e]}function ar(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=F.updateQueue,n===null?(n={lastEffect:null,stores:null},F.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function yc(){return Ve().memoizedState}function Zr(e,n,t,r){var i=Fe();F.flags|=e,i.memoizedState=ar(1|n,t,void 0,r===void 0?null:r)}function ji(e,n,t,r){var i=Ve();r=r===void 0?null:r;var o=void 0;if(Q!==null){var a=Q.memoizedState;if(o=a.destroy,r!==null&&Qa(r,a.deps)){i.memoizedState=ar(n,t,o,r);return}}F.flags|=e,i.memoizedState=ar(1|n,t,o,r)}function ol(e,n){return Zr(8390656,8,e,n)}function es(e,n){return ji(2048,8,e,n)}function vc(e,n){return ji(4,2,e,n)}function wc(e,n){return ji(4,4,e,n)}function kc(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function bc(e,n,t){return t=t!=null?t.concat([e]):null,ji(4,4,kc.bind(null,n,e),t)}function ns(){}function Pc(e,n){var t=Ve();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Qa(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function Sc(e,n){var t=Ve();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Qa(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function xc(e,n,t){return _n&21?(We(t,n)||(t=Eu(),F.lanes|=t,Wn|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,ge=!0),e.memoizedState=t)}function kh(e,n){var t=R;R=t!==0&&4>t?t:4,e(!0);var r=co.transition;co.transition={};try{e(!1),n()}finally{R=t,co.transition=r}}function Ac(){return Ve().memoizedState}function bh(e,n,t){var r=wn(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},Mc(e))Cc(n,t);else if(t=sc(e,n,t,r),t!==null){var i=pe();_e(t,e,r,i),Tc(t,n,r)}}function Ph(e,n,t){var r=wn(e),i={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(Mc(e))Cc(n,i);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=n.lastRenderedReducer,o!==null))try{var a=n.lastRenderedState,s=o(a,t);if(i.hasEagerState=!0,i.eagerState=s,We(s,a)){var l=n.interleaved;l===null?(i.next=i,Za(n)):(i.next=l.next,l.next=i),n.interleaved=i;return}}catch{}finally{}t=sc(e,n,i,r),t!==null&&(i=pe(),_e(t,e,r,i),Tc(t,n,r))}}function Mc(e){var n=e.alternate;return e===F||n!==null&&n===F}function Cc(e,n){Wt=mi=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Tc(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Va(e,t)}}var gi={readContext:je,useCallback:ae,useContext:ae,useEffect:ae,useImperativeHandle:ae,useInsertionEffect:ae,useLayoutEffect:ae,useMemo:ae,useReducer:ae,useRef:ae,useState:ae,useDebugValue:ae,useDeferredValue:ae,useTransition:ae,useMutableSource:ae,useSyncExternalStore:ae,useId:ae,unstable_isNewReconciler:!1},Sh={readContext:je,useCallback:function(e,n){return Fe().memoizedState=[e,n===void 0?null:n],e},useContext:je,useEffect:ol,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,Zr(4194308,4,kc.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Zr(4194308,4,e,n)},useInsertionEffect:function(e,n){return Zr(4,2,e,n)},useMemo:function(e,n){var t=Fe();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=Fe();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=bh.bind(null,F,e),[r.memoizedState,e]},useRef:function(e){var n=Fe();return e={current:e},n.memoizedState=e},useState:il,useDebugValue:ns,useDeferredValue:function(e){return Fe().memoizedState=e},useTransition:function(){var e=il(!1),n=e[0];return e=kh.bind(null,e[1]),Fe().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=F,i=Fe();if(_){if(t===void 0)throw Error(P(407));t=t()}else{if(t=n(),te===null)throw Error(P(349));_n&30||pc(r,n,t)}i.memoizedState=t;var o={value:t,getSnapshot:n};return i.queue=o,ol(fc.bind(null,r,o,e),[e]),r.flags|=2048,ar(9,hc.bind(null,r,o,t,n),void 0,null),t},useId:function(){var e=Fe(),n=te.identifierPrefix;if(_){var t=Qe,r=Je;t=(r&~(1<<32-ze(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=ir++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=wh++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},xh={readContext:je,useCallback:Pc,useContext:je,useEffect:es,useImperativeHandle:bc,useInsertionEffect:vc,useLayoutEffect:wc,useMemo:Sc,useReducer:po,useRef:yc,useState:function(){return po(or)},useDebugValue:ns,useDeferredValue:function(e){var n=Ve();return xc(n,Q.memoizedState,e)},useTransition:function(){var e=po(or)[0],n=Ve().memoizedState;return[e,n]},useMutableSource:cc,useSyncExternalStore:dc,useId:Ac,unstable_isNewReconciler:!1},Ah={readContext:je,useCallback:Pc,useContext:je,useEffect:es,useImperativeHandle:bc,useInsertionEffect:vc,useLayoutEffect:wc,useMemo:Sc,useReducer:ho,useRef:yc,useState:function(){return ho(or)},useDebugValue:ns,useDeferredValue:function(e){var n=Ve();return Q===null?n.memoizedState=e:xc(n,Q.memoizedState,e)},useTransition:function(){var e=ho(or)[0],n=Ve().memoizedState;return[e,n]},useMutableSource:cc,useSyncExternalStore:dc,useId:Ac,unstable_isNewReconciler:!1};function Ie(e,n){if(e&&e.defaultProps){n=B({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function Xo(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:B({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Vi={isMounted:function(e){return(e=e._reactInternals)?Bn(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=pe(),i=wn(e),o=Ke(r,i);o.payload=n,t!=null&&(o.callback=t),n=yn(e,o,i),n!==null&&(_e(n,e,i,r),Br(n,e,i))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=pe(),i=wn(e),o=Ke(r,i);o.tag=1,o.payload=n,t!=null&&(o.callback=t),n=yn(e,o,i),n!==null&&(_e(n,e,i,r),Br(n,e,i))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=pe(),r=wn(e),i=Ke(t,r);i.tag=2,n!=null&&(i.callback=n),n=yn(e,i,r),n!==null&&(_e(n,e,r,t),Br(n,e,r))}};function al(e,n,t,r,i,o,a){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,a):n.prototype&&n.prototype.isPureReactComponent?!Kt(t,r)||!Kt(i,o):!0}function Ec(e,n,t){var r=!1,i=Sn,o=n.contextType;return typeof o=="object"&&o!==null?o=je(o):(i=we(n)?Dn:ue.current,r=n.contextTypes,o=(r=r!=null)?ft(e,i):Sn),n=new n(t,o),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Vi,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=o),n}function sl(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&Vi.enqueueReplaceState(n,n.state,null)}function ea(e,n,t,r){var i=e.stateNode;i.props=t,i.state=e.memoizedState,i.refs={},Ga(e);var o=n.contextType;typeof o=="object"&&o!==null?i.context=je(o):(o=we(n)?Dn:ue.current,i.context=ft(e,o)),i.state=e.memoizedState,o=n.getDerivedStateFromProps,typeof o=="function"&&(Xo(e,n,o,t),i.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(n=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),n!==i.state&&Vi.enqueueReplaceState(i,i.state,null),hi(e,t,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function vt(e,n){try{var t="",r=n;do t+=Xd(r),r=r.return;while(r);var i=t}catch(o){i=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:n,stack:i,digest:null}}function fo(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function na(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var Mh=typeof WeakMap=="function"?WeakMap:Map;function Nc(e,n,t){t=Ke(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){vi||(vi=!0,da=r),na(e,n)},t}function jc(e,n,t){t=Ke(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=n.value;t.payload=function(){return r(i)},t.callback=function(){na(e,n)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(t.callback=function(){na(e,n),typeof r!="function"&&(vn===null?vn=new Set([this]):vn.add(this));var a=n.stack;this.componentDidCatch(n.value,{componentStack:a!==null?a:""})}),t}function ll(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new Mh;var i=new Set;r.set(n,i)}else i=r.get(n),i===void 0&&(i=new Set,r.set(n,i));i.has(t)||(i.add(t),e=_h.bind(null,e,n,t),n.then(e,e))}function ul(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function cl(e,n,t,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=Ke(-1,1),n.tag=2,yn(t,n,1))),t.lanes|=1),e)}var Ch=rn.ReactCurrentOwner,ge=!1;function de(e,n,t,r){n.child=e===null?ac(n,null,t,r):gt(n,e.child,t,r)}function dl(e,n,t,r,i){t=t.render;var o=n.ref;return dt(n,i),r=Ka(e,n,t,r,o,i),t=Xa(),e!==null&&!ge?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,tn(e,n,i)):(_&&t&&_a(n),n.flags|=1,de(e,n,r,i),n.child)}function pl(e,n,t,r,i){if(e===null){var o=t.type;return typeof o=="function"&&!us(o)&&o.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=o,Vc(e,n,o,r,i)):(e=Jr(t.type,null,r,n,n.mode,i),e.ref=n.ref,e.return=n,n.child=e)}if(o=e.child,!(e.lanes&i)){var a=o.memoizedProps;if(t=t.compare,t=t!==null?t:Kt,t(a,r)&&e.ref===n.ref)return tn(e,n,i)}return n.flags|=1,e=kn(o,r),e.ref=n.ref,e.return=n,n.child=e}function Vc(e,n,t,r,i){if(e!==null){var o=e.memoizedProps;if(Kt(o,r)&&e.ref===n.ref)if(ge=!1,n.pendingProps=r=o,(e.lanes&i)!==0)e.flags&131072&&(ge=!0);else return n.lanes=e.lanes,tn(e,n,i)}return ta(e,n,t,r,i)}function Lc(e,n,t){var r=n.pendingProps,i=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},U(at,be),be|=t;else{if(!(t&1073741824))return e=o!==null?o.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,U(at,be),be|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:t,U(at,be),be|=r}else o!==null?(r=o.baseLanes|t,n.memoizedState=null):r=t,U(at,be),be|=r;return de(e,n,i,t),n.child}function Oc(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function ta(e,n,t,r,i){var o=we(t)?Dn:ue.current;return o=ft(n,o),dt(n,i),t=Ka(e,n,t,r,o,i),r=Xa(),e!==null&&!ge?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,tn(e,n,i)):(_&&r&&_a(n),n.flags|=1,de(e,n,t,i),n.child)}function hl(e,n,t,r,i){if(we(t)){var o=!0;li(n)}else o=!1;if(dt(n,i),n.stateNode===null)Gr(e,n),Ec(n,t,r),ea(n,t,r,i),r=!0;else if(e===null){var a=n.stateNode,s=n.memoizedProps;a.props=s;var l=a.context,u=t.contextType;typeof u=="object"&&u!==null?u=je(u):(u=we(t)?Dn:ue.current,u=ft(n,u));var f=t.getDerivedStateFromProps,d=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function";d||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(s!==r||l!==u)&&sl(n,a,r,u),sn=!1;var g=n.memoizedState;a.state=g,hi(n,r,a,i),l=n.memoizedState,s!==r||g!==l||ve.current||sn?(typeof f=="function"&&(Xo(n,t,f,r),l=n.memoizedState),(s=sn||al(n,t,s,r,g,l,u))?(d||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(n.flags|=4194308)):(typeof a.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=l),a.props=r,a.state=l,a.context=u,r=s):(typeof a.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{a=n.stateNode,lc(e,n),s=n.memoizedProps,u=n.type===n.elementType?s:Ie(n.type,s),a.props=u,d=n.pendingProps,g=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=je(l):(l=we(t)?Dn:ue.current,l=ft(n,l));var y=t.getDerivedStateFromProps;(f=typeof y=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(s!==d||g!==l)&&sl(n,a,r,l),sn=!1,g=n.memoizedState,a.state=g,hi(n,r,a,i);var v=n.memoizedState;s!==d||g!==v||ve.current||sn?(typeof y=="function"&&(Xo(n,t,y,r),v=n.memoizedState),(u=sn||al(n,t,u,r,g,v,l)||!1)?(f||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(r,v,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(r,v,l)),typeof a.componentDidUpdate=="function"&&(n.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof a.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=v),a.props=r,a.state=v,a.context=l,r=u):(typeof a.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),r=!1)}return ra(e,n,t,r,o,i)}function ra(e,n,t,r,i,o){Oc(e,n);var a=(n.flags&128)!==0;if(!r&&!a)return i&&Ks(n,t,!1),tn(e,n,o);r=n.stateNode,Ch.current=n;var s=a&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&a?(n.child=gt(n,e.child,null,o),n.child=gt(n,null,s,o)):de(e,n,s,o),n.memoizedState=r.state,i&&Ks(n,t,!0),n.child}function Rc(e){var n=e.stateNode;n.pendingContext?Qs(e,n.pendingContext,n.pendingContext!==n.context):n.context&&Qs(e,n.context,!1),$a(e,n.containerInfo)}function fl(e,n,t,r,i){return mt(),Ha(i),n.flags|=256,de(e,n,t,r),n.child}var ia={dehydrated:null,treeContext:null,retryLane:0};function oa(e){return{baseLanes:e,cachePool:null,transitions:null}}function Ic(e,n,t){var r=n.pendingProps,i=H.current,o=!1,a=(n.flags&128)!==0,s;if((s=a)||(s=e!==null&&e.memoizedState===null?!1:(i&2)!==0),s?(o=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),U(H,i&1),e===null)return Qo(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(a=r.children,e=r.fallback,o?(r=n.mode,o=n.child,a={mode:"hidden",children:a},!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=a):o=Ri(a,r,0,null),e=Un(e,r,t,null),o.return=n,e.return=n,o.sibling=e,n.child=o,n.child.memoizedState=oa(t),n.memoizedState=ia,e):ts(n,a));if(i=e.memoizedState,i!==null&&(s=i.dehydrated,s!==null))return Th(e,n,a,r,s,i,t);if(o){o=r.fallback,a=n.mode,i=e.child,s=i.sibling;var l={mode:"hidden",children:r.children};return!(a&1)&&n.child!==i?(r=n.child,r.childLanes=0,r.pendingProps=l,n.deletions=null):(r=kn(i,l),r.subtreeFlags=i.subtreeFlags&14680064),s!==null?o=kn(s,o):(o=Un(o,a,t,null),o.flags|=2),o.return=n,r.return=n,r.sibling=o,n.child=r,r=o,o=n.child,a=e.child.memoizedState,a=a===null?oa(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},o.memoizedState=a,o.childLanes=e.childLanes&~t,n.memoizedState=ia,r}return o=e.child,e=o.sibling,r=kn(o,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function ts(e,n){return n=Ri({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Vr(e,n,t,r){return r!==null&&Ha(r),gt(n,e.child,null,t),e=ts(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Th(e,n,t,r,i,o,a){if(t)return n.flags&256?(n.flags&=-257,r=fo(Error(P(422))),Vr(e,n,a,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(o=r.fallback,i=n.mode,r=Ri({mode:"visible",children:r.children},i,0,null),o=Un(o,i,a,null),o.flags|=2,r.return=n,o.return=n,r.sibling=o,n.child=r,n.mode&1&&gt(n,e.child,null,a),n.child.memoizedState=oa(a),n.memoizedState=ia,o);if(!(n.mode&1))return Vr(e,n,a,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var s=r.dgst;return r=s,o=Error(P(419)),r=fo(o,r,void 0),Vr(e,n,a,r)}if(s=(a&e.childLanes)!==0,ge||s){if(r=te,r!==null){switch(a&-a){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|a)?0:i,i!==0&&i!==o.retryLane&&(o.retryLane=i,nn(e,i),_e(r,e,i,-1))}return ls(),r=fo(Error(P(421))),Vr(e,n,a,r)}return i.data==="$?"?(n.flags|=128,n.child=e.child,n=Wh.bind(null,e),i._reactRetry=n,null):(e=o.treeContext,Pe=gn(i.nextSibling),Se=n,_=!0,De=null,e!==null&&(Ce[Te++]=Je,Ce[Te++]=Qe,Ce[Te++]=zn,Je=e.id,Qe=e.overflow,zn=n),n=ts(n,r.children),n.flags|=4096,n)}function ml(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Ko(e.return,n,t)}function mo(e,n,t,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:i}:(o.isBackwards=n,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=t,o.tailMode=i)}function Uc(e,n,t){var r=n.pendingProps,i=r.revealOrder,o=r.tail;if(de(e,n,r.children,t),r=H.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ml(e,t,n);else if(e.tag===19)ml(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(U(H,r),!(n.mode&1))n.memoizedState=null;else switch(i){case"forwards":for(t=n.child,i=null;t!==null;)e=t.alternate,e!==null&&fi(e)===null&&(i=t),t=t.sibling;t=i,t===null?(i=n.child,n.child=null):(i=t.sibling,t.sibling=null),mo(n,!1,i,t,o);break;case"backwards":for(t=null,i=n.child,n.child=null;i!==null;){if(e=i.alternate,e!==null&&fi(e)===null){n.child=i;break}e=i.sibling,i.sibling=t,t=i,i=e}mo(n,!0,t,null,o);break;case"together":mo(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Gr(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function tn(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Wn|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(P(153));if(n.child!==null){for(e=n.child,t=kn(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=kn(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Eh(e,n,t){switch(n.tag){case 3:Rc(n),mt();break;case 5:uc(n);break;case 1:we(n.type)&&li(n);break;case 4:$a(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,i=n.memoizedProps.value;U(di,r._currentValue),r._currentValue=i;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(U(H,H.current&1),n.flags|=128,null):t&n.child.childLanes?Ic(e,n,t):(U(H,H.current&1),e=tn(e,n,t),e!==null?e.sibling:null);U(H,H.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return Uc(e,n,t);n.flags|=128}if(i=n.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),U(H,H.current),r)break;return null;case 22:case 23:return n.lanes=0,Lc(e,n,t)}return tn(e,n,t)}var Dc,aa,zc,_c;Dc=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};aa=function(){};zc=function(e,n,t,r){var i=e.memoizedProps;if(i!==r){e=n.stateNode,Rn(Ze.current);var o=null;switch(t){case"input":i=To(e,i),r=To(e,r),o=[];break;case"select":i=B({},i,{value:void 0}),r=B({},r,{value:void 0}),o=[];break;case"textarea":i=jo(e,i),r=jo(e,r),o=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ai)}Lo(t,r);var a;t=null;for(u in i)if(!r.hasOwnProperty(u)&&i.hasOwnProperty(u)&&i[u]!=null)if(u==="style"){var s=i[u];for(a in s)s.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Yt.hasOwnProperty(u)?o||(o=[]):(o=o||[]).push(u,null));for(u in r){var l=r[u];if(s=i!=null?i[u]:void 0,r.hasOwnProperty(u)&&l!==s&&(l!=null||s!=null))if(u==="style")if(s){for(a in s)!s.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&s[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(o||(o=[]),o.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,s=s?s.__html:void 0,l!=null&&s!==l&&(o=o||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(o=o||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Yt.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&D("scroll",e),o||s===l||(o=[])):(o=o||[]).push(u,l))}t&&(o=o||[]).push("style",t);var u=o;(n.updateQueue=u)&&(n.flags|=4)}};_c=function(e,n,t,r){t!==r&&(n.flags|=4)};function Nt(e,n){if(!_)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function se(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function Nh(e,n,t){var r=n.pendingProps;switch(Wa(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return se(n),null;case 1:return we(n.type)&&si(),se(n),null;case 3:return r=n.stateNode,yt(),z(ve),z(ue),Ja(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Nr(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,De!==null&&(fa(De),De=null))),aa(e,n),se(n),null;case 5:qa(n);var i=Rn(rr.current);if(t=n.type,e!==null&&n.stateNode!=null)zc(e,n,t,r,i),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(P(166));return se(n),null}if(e=Rn(Ze.current),Nr(n)){r=n.stateNode,t=n.type;var o=n.memoizedProps;switch(r[Be]=n,r[nr]=o,e=(n.mode&1)!==0,t){case"dialog":D("cancel",r),D("close",r);break;case"iframe":case"object":case"embed":D("load",r);break;case"video":case"audio":for(i=0;i<Rt.length;i++)D(Rt[i],r);break;case"source":D("error",r);break;case"img":case"image":case"link":D("error",r),D("load",r);break;case"details":D("toggle",r);break;case"input":xs(r,o),D("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},D("invalid",r);break;case"textarea":Ms(r,o),D("invalid",r)}Lo(t,o),i=null;for(var a in o)if(o.hasOwnProperty(a)){var s=o[a];a==="children"?typeof s=="string"?r.textContent!==s&&(o.suppressHydrationWarning!==!0&&Er(r.textContent,s,e),i=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(o.suppressHydrationWarning!==!0&&Er(r.textContent,s,e),i=["children",""+s]):Yt.hasOwnProperty(a)&&s!=null&&a==="onScroll"&&D("scroll",r)}switch(t){case"input":br(r),As(r,o,!0);break;case"textarea":br(r),Cs(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=ai)}r=i,n.updateQueue=r,r!==null&&(n.flags|=4)}else{a=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=fu(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=a.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=a.createElement(t,{is:r.is}):(e=a.createElement(t),t==="select"&&(a=e,r.multiple?a.multiple=!0:r.size&&(a.size=r.size))):e=a.createElementNS(e,t),e[Be]=n,e[nr]=r,Dc(e,n,!1,!1),n.stateNode=e;e:{switch(a=Oo(t,r),t){case"dialog":D("cancel",e),D("close",e),i=r;break;case"iframe":case"object":case"embed":D("load",e),i=r;break;case"video":case"audio":for(i=0;i<Rt.length;i++)D(Rt[i],e);i=r;break;case"source":D("error",e),i=r;break;case"img":case"image":case"link":D("error",e),D("load",e),i=r;break;case"details":D("toggle",e),i=r;break;case"input":xs(e,r),i=To(e,r),D("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=B({},r,{value:void 0}),D("invalid",e);break;case"textarea":Ms(e,r),i=jo(e,r),D("invalid",e);break;default:i=r}Lo(t,i),s=i;for(o in s)if(s.hasOwnProperty(o)){var l=s[o];o==="style"?yu(e,l):o==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&mu(e,l)):o==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Zt(e,l):typeof l=="number"&&Zt(e,""+l):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Yt.hasOwnProperty(o)?l!=null&&o==="onScroll"&&D("scroll",e):l!=null&&Ma(e,o,l,a))}switch(t){case"input":br(e),As(e,r,!1);break;case"textarea":br(e),Cs(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Pn(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?st(e,!!r.multiple,o,!1):r.defaultValue!=null&&st(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=ai)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return se(n),null;case 6:if(e&&n.stateNode!=null)_c(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(P(166));if(t=Rn(rr.current),Rn(Ze.current),Nr(n)){if(r=n.stateNode,t=n.memoizedProps,r[Be]=n,(o=r.nodeValue!==t)&&(e=Se,e!==null))switch(e.tag){case 3:Er(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Er(r.nodeValue,t,(e.mode&1)!==0)}o&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[Be]=n,n.stateNode=r}return se(n),null;case 13:if(z(H),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(_&&Pe!==null&&n.mode&1&&!(n.flags&128))ic(),mt(),n.flags|=98560,o=!1;else if(o=Nr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(P(318));if(o=n.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(P(317));o[Be]=n}else mt(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;se(n),o=!1}else De!==null&&(fa(De),De=null),o=!0;if(!o)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||H.current&1?K===0&&(K=3):ls())),n.updateQueue!==null&&(n.flags|=4),se(n),null);case 4:return yt(),aa(e,n),e===null&&Xt(n.stateNode.containerInfo),se(n),null;case 10:return Ya(n.type._context),se(n),null;case 17:return we(n.type)&&si(),se(n),null;case 19:if(z(H),o=n.memoizedState,o===null)return se(n),null;if(r=(n.flags&128)!==0,a=o.rendering,a===null)if(r)Nt(o,!1);else{if(K!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(a=fi(e),a!==null){for(n.flags|=128,Nt(o,!1),r=a.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)o=t,e=r,o.flags&=14680066,a=o.alternate,a===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=a.childLanes,o.lanes=a.lanes,o.child=a.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=a.memoizedProps,o.memoizedState=a.memoizedState,o.updateQueue=a.updateQueue,o.type=a.type,e=a.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return U(H,H.current&1|2),n.child}e=e.sibling}o.tail!==null&&Z()>wt&&(n.flags|=128,r=!0,Nt(o,!1),n.lanes=4194304)}else{if(!r)if(e=fi(a),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),Nt(o,!0),o.tail===null&&o.tailMode==="hidden"&&!a.alternate&&!_)return se(n),null}else 2*Z()-o.renderingStartTime>wt&&t!==1073741824&&(n.flags|=128,r=!0,Nt(o,!1),n.lanes=4194304);o.isBackwards?(a.sibling=n.child,n.child=a):(t=o.last,t!==null?t.sibling=a:n.child=a,o.last=a)}return o.tail!==null?(n=o.tail,o.rendering=n,o.tail=n.sibling,o.renderingStartTime=Z(),n.sibling=null,t=H.current,U(H,r?t&1|2:t&1),n):(se(n),null);case 22:case 23:return ss(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?be&1073741824&&(se(n),n.subtreeFlags&6&&(n.flags|=8192)):se(n),null;case 24:return null;case 25:return null}throw Error(P(156,n.tag))}function jh(e,n){switch(Wa(n),n.tag){case 1:return we(n.type)&&si(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return yt(),z(ve),z(ue),Ja(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return qa(n),null;case 13:if(z(H),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(P(340));mt()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return z(H),null;case 4:return yt(),null;case 10:return Ya(n.type._context),null;case 22:case 23:return ss(),null;case 24:return null;default:return null}}var Lr=!1,le=!1,Vh=typeof WeakSet=="function"?WeakSet:Set,C=null;function ot(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){Y(e,n,r)}else t.current=null}function sa(e,n,t){try{t()}catch(r){Y(e,n,r)}}var gl=!1;function Lh(e,n){if(Bo=ri,e=Yu(),za(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{t.nodeType,o.nodeType}catch{t=null;break e}var a=0,s=-1,l=-1,u=0,f=0,d=e,g=null;n:for(;;){for(var y;d!==t||i!==0&&d.nodeType!==3||(s=a+i),d!==o||r!==0&&d.nodeType!==3||(l=a+r),d.nodeType===3&&(a+=d.nodeValue.length),(y=d.firstChild)!==null;)g=d,d=y;for(;;){if(d===e)break n;if(g===t&&++u===i&&(s=a),g===o&&++f===r&&(l=a),(y=d.nextSibling)!==null)break;d=g,g=d.parentNode}d=y}t=s===-1||l===-1?null:{start:s,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Yo={focusedElem:e,selectionRange:t},ri=!1,C=n;C!==null;)if(n=C,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,C=e;else for(;C!==null;){n=C;try{var v=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var k=v.memoizedProps,A=v.memoizedState,h=n.stateNode,c=h.getSnapshotBeforeUpdate(n.elementType===n.type?k:Ie(n.type,k),A);h.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var m=n.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(P(163))}}catch(w){Y(n,n.return,w)}if(e=n.sibling,e!==null){e.return=n.return,C=e;break}C=n.return}return v=gl,gl=!1,v}function Ht(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var o=i.destroy;i.destroy=void 0,o!==void 0&&sa(n,t,o)}i=i.next}while(i!==r)}}function Li(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function la(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Wc(e){var n=e.alternate;n!==null&&(e.alternate=null,Wc(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[Be],delete n[nr],delete n[$o],delete n[mh],delete n[gh])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Hc(e){return e.tag===5||e.tag===3||e.tag===4}function yl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Hc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ua(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=ai));else if(r!==4&&(e=e.child,e!==null))for(ua(e,n,t),e=e.sibling;e!==null;)ua(e,n,t),e=e.sibling}function ca(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(ca(e,n,t),e=e.sibling;e!==null;)ca(e,n,t),e=e.sibling}var re=null,Ue=!1;function on(e,n,t){for(t=t.child;t!==null;)Fc(e,n,t),t=t.sibling}function Fc(e,n,t){if(Ye&&typeof Ye.onCommitFiberUnmount=="function")try{Ye.onCommitFiberUnmount(Ai,t)}catch{}switch(t.tag){case 5:le||ot(t,n);case 6:var r=re,i=Ue;re=null,on(e,n,t),re=r,Ue=i,re!==null&&(Ue?(e=re,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):re.removeChild(t.stateNode));break;case 18:re!==null&&(Ue?(e=re,t=t.stateNode,e.nodeType===8?so(e.parentNode,t):e.nodeType===1&&so(e,t),Jt(e)):so(re,t.stateNode));break;case 4:r=re,i=Ue,re=t.stateNode.containerInfo,Ue=!0,on(e,n,t),re=r,Ue=i;break;case 0:case 11:case 14:case 15:if(!le&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var o=i,a=o.destroy;o=o.tag,a!==void 0&&(o&2||o&4)&&sa(t,n,a),i=i.next}while(i!==r)}on(e,n,t);break;case 1:if(!le&&(ot(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(s){Y(t,n,s)}on(e,n,t);break;case 21:on(e,n,t);break;case 22:t.mode&1?(le=(r=le)||t.memoizedState!==null,on(e,n,t),le=r):on(e,n,t);break;default:on(e,n,t)}}function vl(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new Vh),n.forEach(function(r){var i=Hh.bind(null,e,r);t.has(r)||(t.add(r),r.then(i,i))})}}function Re(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var i=t[r];try{var o=e,a=n,s=a;e:for(;s!==null;){switch(s.tag){case 5:re=s.stateNode,Ue=!1;break e;case 3:re=s.stateNode.containerInfo,Ue=!0;break e;case 4:re=s.stateNode.containerInfo,Ue=!0;break e}s=s.return}if(re===null)throw Error(P(160));Fc(o,a,i),re=null,Ue=!1;var l=i.alternate;l!==null&&(l.return=null),i.return=null}catch(u){Y(i,n,u)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Bc(n,e),n=n.sibling}function Bc(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Re(n,e),He(e),r&4){try{Ht(3,e,e.return),Li(3,e)}catch(k){Y(e,e.return,k)}try{Ht(5,e,e.return)}catch(k){Y(e,e.return,k)}}break;case 1:Re(n,e),He(e),r&512&&t!==null&&ot(t,t.return);break;case 5:if(Re(n,e),He(e),r&512&&t!==null&&ot(t,t.return),e.flags&32){var i=e.stateNode;try{Zt(i,"")}catch(k){Y(e,e.return,k)}}if(r&4&&(i=e.stateNode,i!=null)){var o=e.memoizedProps,a=t!==null?t.memoizedProps:o,s=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{s==="input"&&o.type==="radio"&&o.name!=null&&pu(i,o),Oo(s,a);var u=Oo(s,o);for(a=0;a<l.length;a+=2){var f=l[a],d=l[a+1];f==="style"?yu(i,d):f==="dangerouslySetInnerHTML"?mu(i,d):f==="children"?Zt(i,d):Ma(i,f,d,u)}switch(s){case"input":Eo(i,o);break;case"textarea":hu(i,o);break;case"select":var g=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!o.multiple;var y=o.value;y!=null?st(i,!!o.multiple,y,!1):g!==!!o.multiple&&(o.defaultValue!=null?st(i,!!o.multiple,o.defaultValue,!0):st(i,!!o.multiple,o.multiple?[]:"",!1))}i[nr]=o}catch(k){Y(e,e.return,k)}}break;case 6:if(Re(n,e),He(e),r&4){if(e.stateNode===null)throw Error(P(162));i=e.stateNode,o=e.memoizedProps;try{i.nodeValue=o}catch(k){Y(e,e.return,k)}}break;case 3:if(Re(n,e),He(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{Jt(n.containerInfo)}catch(k){Y(e,e.return,k)}break;case 4:Re(n,e),He(e);break;case 13:Re(n,e),He(e),i=e.child,i.flags&8192&&(o=i.memoizedState!==null,i.stateNode.isHidden=o,!o||i.alternate!==null&&i.alternate.memoizedState!==null||(os=Z())),r&4&&vl(e);break;case 22:if(f=t!==null&&t.memoizedState!==null,e.mode&1?(le=(u=le)||f,Re(n,e),le=u):Re(n,e),He(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!f&&e.mode&1)for(C=e,f=e.child;f!==null;){for(d=C=f;C!==null;){switch(g=C,y=g.child,g.tag){case 0:case 11:case 14:case 15:Ht(4,g,g.return);break;case 1:ot(g,g.return);var v=g.stateNode;if(typeof v.componentWillUnmount=="function"){r=g,t=g.return;try{n=r,v.props=n.memoizedProps,v.state=n.memoizedState,v.componentWillUnmount()}catch(k){Y(r,t,k)}}break;case 5:ot(g,g.return);break;case 22:if(g.memoizedState!==null){kl(d);continue}}y!==null?(y.return=g,C=y):kl(d)}f=f.sibling}e:for(f=null,d=e;;){if(d.tag===5){if(f===null){f=d;try{i=d.stateNode,u?(o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(s=d.stateNode,l=d.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,s.style.display=gu("display",a))}catch(k){Y(e,e.return,k)}}}else if(d.tag===6){if(f===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(k){Y(e,e.return,k)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===e)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===e)break e;for(;d.sibling===null;){if(d.return===null||d.return===e)break e;f===d&&(f=null),d=d.return}f===d&&(f=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:Re(n,e),He(e),r&4&&vl(e);break;case 21:break;default:Re(n,e),He(e)}}function He(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Hc(t)){var r=t;break e}t=t.return}throw Error(P(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(Zt(i,""),r.flags&=-33);var o=yl(e);ca(e,o,i);break;case 3:case 4:var a=r.stateNode.containerInfo,s=yl(e);ua(e,s,a);break;default:throw Error(P(161))}}catch(l){Y(e,e.return,l)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Oh(e,n,t){C=e,Yc(e)}function Yc(e,n,t){for(var r=(e.mode&1)!==0;C!==null;){var i=C,o=i.child;if(i.tag===22&&r){var a=i.memoizedState!==null||Lr;if(!a){var s=i.alternate,l=s!==null&&s.memoizedState!==null||le;s=Lr;var u=le;if(Lr=a,(le=l)&&!u)for(C=i;C!==null;)a=C,l=a.child,a.tag===22&&a.memoizedState!==null?bl(i):l!==null?(l.return=a,C=l):bl(i);for(;o!==null;)C=o,Yc(o),o=o.sibling;C=i,Lr=s,le=u}wl(e)}else i.subtreeFlags&8772&&o!==null?(o.return=i,C=o):wl(e)}}function wl(e){for(;C!==null;){var n=C;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:le||Li(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!le)if(t===null)r.componentDidMount();else{var i=n.elementType===n.type?t.memoizedProps:Ie(n.type,t.memoizedProps);r.componentDidUpdate(i,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=n.updateQueue;o!==null&&rl(n,o,r);break;case 3:var a=n.updateQueue;if(a!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}rl(n,a,t)}break;case 5:var s=n.stateNode;if(t===null&&n.flags&4){t=s;var l=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var u=n.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var d=f.dehydrated;d!==null&&Jt(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(P(163))}le||n.flags&512&&la(n)}catch(g){Y(n,n.return,g)}}if(n===e){C=null;break}if(t=n.sibling,t!==null){t.return=n.return,C=t;break}C=n.return}}function kl(e){for(;C!==null;){var n=C;if(n===e){C=null;break}var t=n.sibling;if(t!==null){t.return=n.return,C=t;break}C=n.return}}function bl(e){for(;C!==null;){var n=C;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{Li(4,n)}catch(l){Y(n,t,l)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var i=n.return;try{r.componentDidMount()}catch(l){Y(n,i,l)}}var o=n.return;try{la(n)}catch(l){Y(n,o,l)}break;case 5:var a=n.return;try{la(n)}catch(l){Y(n,a,l)}}}catch(l){Y(n,n.return,l)}if(n===e){C=null;break}var s=n.sibling;if(s!==null){s.return=n.return,C=s;break}C=n.return}}var Rh=Math.ceil,yi=rn.ReactCurrentDispatcher,rs=rn.ReactCurrentOwner,Ne=rn.ReactCurrentBatchConfig,O=0,te=null,G=null,ie=0,be=0,at=An(0),K=0,sr=null,Wn=0,Oi=0,is=0,Ft=null,me=null,os=0,wt=1/0,$e=null,vi=!1,da=null,vn=null,Or=!1,dn=null,wi=0,Bt=0,pa=null,$r=-1,qr=0;function pe(){return O&6?Z():$r!==-1?$r:$r=Z()}function wn(e){return e.mode&1?O&2&&ie!==0?ie&-ie:vh.transition!==null?(qr===0&&(qr=Eu()),qr):(e=R,e!==0||(e=window.event,e=e===void 0?16:Iu(e.type)),e):1}function _e(e,n,t,r){if(50<Bt)throw Bt=0,pa=null,Error(P(185));dr(e,t,r),(!(O&2)||e!==te)&&(e===te&&(!(O&2)&&(Oi|=t),K===4&&un(e,ie)),ke(e,r),t===1&&O===0&&!(n.mode&1)&&(wt=Z()+500,Ni&&Mn()))}function ke(e,n){var t=e.callbackNode;vp(e,n);var r=ti(e,e===te?ie:0);if(r===0)t!==null&&Ns(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&Ns(t),n===1)e.tag===0?yh(Pl.bind(null,e)):nc(Pl.bind(null,e)),hh(function(){!(O&6)&&Mn()}),t=null;else{switch(Nu(r)){case 1:t=ja;break;case 4:t=Cu;break;case 16:t=ni;break;case 536870912:t=Tu;break;default:t=ni}t=Xc(t,Zc.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Zc(e,n){if($r=-1,qr=0,O&6)throw Error(P(327));var t=e.callbackNode;if(pt()&&e.callbackNode!==t)return null;var r=ti(e,e===te?ie:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=ki(e,r);else{n=r;var i=O;O|=2;var o=$c();(te!==e||ie!==n)&&($e=null,wt=Z()+500,In(e,n));do try{Dh();break}catch(s){Gc(e,s)}while(!0);Ba(),yi.current=o,O=i,G!==null?n=0:(te=null,ie=0,n=K)}if(n!==0){if(n===2&&(i=zo(e),i!==0&&(r=i,n=ha(e,i))),n===1)throw t=sr,In(e,0),un(e,r),ke(e,Z()),t;if(n===6)un(e,r);else{if(i=e.current.alternate,!(r&30)&&!Ih(i)&&(n=ki(e,r),n===2&&(o=zo(e),o!==0&&(r=o,n=ha(e,o))),n===1))throw t=sr,In(e,0),un(e,r),ke(e,Z()),t;switch(e.finishedWork=i,e.finishedLanes=r,n){case 0:case 1:throw Error(P(345));case 2:Vn(e,me,$e);break;case 3:if(un(e,r),(r&130023424)===r&&(n=os+500-Z(),10<n)){if(ti(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){pe(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Go(Vn.bind(null,e,me,$e),n);break}Vn(e,me,$e);break;case 4:if(un(e,r),(r&4194240)===r)break;for(n=e.eventTimes,i=-1;0<r;){var a=31-ze(r);o=1<<a,a=n[a],a>i&&(i=a),r&=~o}if(r=i,r=Z()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Rh(r/1960))-r,10<r){e.timeoutHandle=Go(Vn.bind(null,e,me,$e),r);break}Vn(e,me,$e);break;case 5:Vn(e,me,$e);break;default:throw Error(P(329))}}}return ke(e,Z()),e.callbackNode===t?Zc.bind(null,e):null}function ha(e,n){var t=Ft;return e.current.memoizedState.isDehydrated&&(In(e,n).flags|=256),e=ki(e,n),e!==2&&(n=me,me=t,n!==null&&fa(n)),e}function fa(e){me===null?me=e:me.push.apply(me,e)}function Ih(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var i=t[r],o=i.getSnapshot;i=i.value;try{if(!We(o(),i))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function un(e,n){for(n&=~is,n&=~Oi,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-ze(n),r=1<<t;e[t]=-1,n&=~r}}function Pl(e){if(O&6)throw Error(P(327));pt();var n=ti(e,0);if(!(n&1))return ke(e,Z()),null;var t=ki(e,n);if(e.tag!==0&&t===2){var r=zo(e);r!==0&&(n=r,t=ha(e,r))}if(t===1)throw t=sr,In(e,0),un(e,n),ke(e,Z()),t;if(t===6)throw Error(P(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Vn(e,me,$e),ke(e,Z()),null}function as(e,n){var t=O;O|=1;try{return e(n)}finally{O=t,O===0&&(wt=Z()+500,Ni&&Mn())}}function Hn(e){dn!==null&&dn.tag===0&&!(O&6)&&pt();var n=O;O|=1;var t=Ne.transition,r=R;try{if(Ne.transition=null,R=1,e)return e()}finally{R=r,Ne.transition=t,O=n,!(O&6)&&Mn()}}function ss(){be=at.current,z(at)}function In(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,ph(t)),G!==null)for(t=G.return;t!==null;){var r=t;switch(Wa(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&si();break;case 3:yt(),z(ve),z(ue),Ja();break;case 5:qa(r);break;case 4:yt();break;case 13:z(H);break;case 19:z(H);break;case 10:Ya(r.type._context);break;case 22:case 23:ss()}t=t.return}if(te=e,G=e=kn(e.current,null),ie=be=n,K=0,sr=null,is=Oi=Wn=0,me=Ft=null,On!==null){for(n=0;n<On.length;n++)if(t=On[n],r=t.interleaved,r!==null){t.interleaved=null;var i=r.next,o=t.pending;if(o!==null){var a=o.next;o.next=i,r.next=a}t.pending=r}On=null}return e}function Gc(e,n){do{var t=G;try{if(Ba(),Yr.current=gi,mi){for(var r=F.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}mi=!1}if(_n=0,ne=Q=F=null,Wt=!1,ir=0,rs.current=null,t===null||t.return===null){K=1,sr=n,G=null;break}e:{var o=e,a=t.return,s=t,l=n;if(n=ie,s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,f=s,d=f.tag;if(!(f.mode&1)&&(d===0||d===11||d===15)){var g=f.alternate;g?(f.updateQueue=g.updateQueue,f.memoizedState=g.memoizedState,f.lanes=g.lanes):(f.updateQueue=null,f.memoizedState=null)}var y=ul(a);if(y!==null){y.flags&=-257,cl(y,a,s,o,n),y.mode&1&&ll(o,u,n),n=y,l=u;var v=n.updateQueue;if(v===null){var k=new Set;k.add(l),n.updateQueue=k}else v.add(l);break e}else{if(!(n&1)){ll(o,u,n),ls();break e}l=Error(P(426))}}else if(_&&s.mode&1){var A=ul(a);if(A!==null){!(A.flags&65536)&&(A.flags|=256),cl(A,a,s,o,n),Ha(vt(l,s));break e}}o=l=vt(l,s),K!==4&&(K=2),Ft===null?Ft=[o]:Ft.push(o),o=a;do{switch(o.tag){case 3:o.flags|=65536,n&=-n,o.lanes|=n;var h=Nc(o,l,n);tl(o,h);break e;case 1:s=l;var c=o.type,m=o.stateNode;if(!(o.flags&128)&&(typeof c.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(vn===null||!vn.has(m)))){o.flags|=65536,n&=-n,o.lanes|=n;var w=jc(o,s,n);tl(o,w);break e}}o=o.return}while(o!==null)}Jc(t)}catch(x){n=x,G===t&&t!==null&&(G=t=t.return);continue}break}while(!0)}function $c(){var e=yi.current;return yi.current=gi,e===null?gi:e}function ls(){(K===0||K===3||K===2)&&(K=4),te===null||!(Wn&268435455)&&!(Oi&268435455)||un(te,ie)}function ki(e,n){var t=O;O|=2;var r=$c();(te!==e||ie!==n)&&($e=null,In(e,n));do try{Uh();break}catch(i){Gc(e,i)}while(!0);if(Ba(),O=t,yi.current=r,G!==null)throw Error(P(261));return te=null,ie=0,K}function Uh(){for(;G!==null;)qc(G)}function Dh(){for(;G!==null&&!up();)qc(G)}function qc(e){var n=Kc(e.alternate,e,be);e.memoizedProps=e.pendingProps,n===null?Jc(e):G=n,rs.current=null}function Jc(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=jh(t,n),t!==null){t.flags&=32767,G=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{K=6,G=null;return}}else if(t=Nh(t,n,be),t!==null){G=t;return}if(n=n.sibling,n!==null){G=n;return}G=n=e}while(n!==null);K===0&&(K=5)}function Vn(e,n,t){var r=R,i=Ne.transition;try{Ne.transition=null,R=1,zh(e,n,t,r)}finally{Ne.transition=i,R=r}return null}function zh(e,n,t,r){do pt();while(dn!==null);if(O&6)throw Error(P(327));t=e.finishedWork;var i=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(P(177));e.callbackNode=null,e.callbackPriority=0;var o=t.lanes|t.childLanes;if(wp(e,o),e===te&&(G=te=null,ie=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Or||(Or=!0,Xc(ni,function(){return pt(),null})),o=(t.flags&15990)!==0,t.subtreeFlags&15990||o){o=Ne.transition,Ne.transition=null;var a=R;R=1;var s=O;O|=4,rs.current=null,Lh(e,t),Bc(t,e),oh(Yo),ri=!!Bo,Yo=Bo=null,e.current=t,Oh(t),cp(),O=s,R=a,Ne.transition=o}else e.current=t;if(Or&&(Or=!1,dn=e,wi=i),o=e.pendingLanes,o===0&&(vn=null),hp(t.stateNode),ke(e,Z()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)i=n[t],r(i.value,{componentStack:i.stack,digest:i.digest});if(vi)throw vi=!1,e=da,da=null,e;return wi&1&&e.tag!==0&&pt(),o=e.pendingLanes,o&1?e===pa?Bt++:(Bt=0,pa=e):Bt=0,Mn(),null}function pt(){if(dn!==null){var e=Nu(wi),n=Ne.transition,t=R;try{if(Ne.transition=null,R=16>e?16:e,dn===null)var r=!1;else{if(e=dn,dn=null,wi=0,O&6)throw Error(P(331));var i=O;for(O|=4,C=e.current;C!==null;){var o=C,a=o.child;if(C.flags&16){var s=o.deletions;if(s!==null){for(var l=0;l<s.length;l++){var u=s[l];for(C=u;C!==null;){var f=C;switch(f.tag){case 0:case 11:case 15:Ht(8,f,o)}var d=f.child;if(d!==null)d.return=f,C=d;else for(;C!==null;){f=C;var g=f.sibling,y=f.return;if(Wc(f),f===u){C=null;break}if(g!==null){g.return=y,C=g;break}C=y}}}var v=o.alternate;if(v!==null){var k=v.child;if(k!==null){v.child=null;do{var A=k.sibling;k.sibling=null,k=A}while(k!==null)}}C=o}}if(o.subtreeFlags&2064&&a!==null)a.return=o,C=a;else e:for(;C!==null;){if(o=C,o.flags&2048)switch(o.tag){case 0:case 11:case 15:Ht(9,o,o.return)}var h=o.sibling;if(h!==null){h.return=o.return,C=h;break e}C=o.return}}var c=e.current;for(C=c;C!==null;){a=C;var m=a.child;if(a.subtreeFlags&2064&&m!==null)m.return=a,C=m;else e:for(a=c;C!==null;){if(s=C,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:Li(9,s)}}catch(x){Y(s,s.return,x)}if(s===a){C=null;break e}var w=s.sibling;if(w!==null){w.return=s.return,C=w;break e}C=s.return}}if(O=i,Mn(),Ye&&typeof Ye.onPostCommitFiberRoot=="function")try{Ye.onPostCommitFiberRoot(Ai,e)}catch{}r=!0}return r}finally{R=t,Ne.transition=n}}return!1}function Sl(e,n,t){n=vt(t,n),n=Nc(e,n,1),e=yn(e,n,1),n=pe(),e!==null&&(dr(e,1,n),ke(e,n))}function Y(e,n,t){if(e.tag===3)Sl(e,e,t);else for(;n!==null;){if(n.tag===3){Sl(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(vn===null||!vn.has(r))){e=vt(t,e),e=jc(n,e,1),n=yn(n,e,1),e=pe(),n!==null&&(dr(n,1,e),ke(n,e));break}}n=n.return}}function _h(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=pe(),e.pingedLanes|=e.suspendedLanes&t,te===e&&(ie&t)===t&&(K===4||K===3&&(ie&130023424)===ie&&500>Z()-os?In(e,0):is|=t),ke(e,n)}function Qc(e,n){n===0&&(e.mode&1?(n=xr,xr<<=1,!(xr&130023424)&&(xr=4194304)):n=1);var t=pe();e=nn(e,n),e!==null&&(dr(e,n,t),ke(e,t))}function Wh(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Qc(e,t)}function Hh(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(t=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(P(314))}r!==null&&r.delete(n),Qc(e,t)}var Kc;Kc=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||ve.current)ge=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return ge=!1,Eh(e,n,t);ge=!!(e.flags&131072)}else ge=!1,_&&n.flags&1048576&&tc(n,ci,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;Gr(e,n),e=n.pendingProps;var i=ft(n,ue.current);dt(n,t),i=Ka(null,n,r,e,i,t);var o=Xa();return n.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,we(r)?(o=!0,li(n)):o=!1,n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Ga(n),i.updater=Vi,n.stateNode=i,i._reactInternals=n,ea(n,r,e,t),n=ra(null,n,r,!0,o,t)):(n.tag=0,_&&o&&_a(n),de(null,n,i,t),n=n.child),n;case 16:r=n.elementType;e:{switch(Gr(e,n),e=n.pendingProps,i=r._init,r=i(r._payload),n.type=r,i=n.tag=Bh(r),e=Ie(r,e),i){case 0:n=ta(null,n,r,e,t);break e;case 1:n=hl(null,n,r,e,t);break e;case 11:n=dl(null,n,r,e,t);break e;case 14:n=pl(null,n,r,Ie(r.type,e),t);break e}throw Error(P(306,r,""))}return n;case 0:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:Ie(r,i),ta(e,n,r,i,t);case 1:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:Ie(r,i),hl(e,n,r,i,t);case 3:e:{if(Rc(n),e===null)throw Error(P(387));r=n.pendingProps,o=n.memoizedState,i=o.element,lc(e,n),hi(n,r,null,t);var a=n.memoizedState;if(r=a.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},n.updateQueue.baseState=o,n.memoizedState=o,n.flags&256){i=vt(Error(P(423)),n),n=fl(e,n,r,t,i);break e}else if(r!==i){i=vt(Error(P(424)),n),n=fl(e,n,r,t,i);break e}else for(Pe=gn(n.stateNode.containerInfo.firstChild),Se=n,_=!0,De=null,t=ac(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(mt(),r===i){n=tn(e,n,t);break e}de(e,n,r,t)}n=n.child}return n;case 5:return uc(n),e===null&&Qo(n),r=n.type,i=n.pendingProps,o=e!==null?e.memoizedProps:null,a=i.children,Zo(r,i)?a=null:o!==null&&Zo(r,o)&&(n.flags|=32),Oc(e,n),de(e,n,a,t),n.child;case 6:return e===null&&Qo(n),null;case 13:return Ic(e,n,t);case 4:return $a(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=gt(n,null,r,t):de(e,n,r,t),n.child;case 11:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:Ie(r,i),dl(e,n,r,i,t);case 7:return de(e,n,n.pendingProps,t),n.child;case 8:return de(e,n,n.pendingProps.children,t),n.child;case 12:return de(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,i=n.pendingProps,o=n.memoizedProps,a=i.value,U(di,r._currentValue),r._currentValue=a,o!==null)if(We(o.value,a)){if(o.children===i.children&&!ve.current){n=tn(e,n,t);break e}}else for(o=n.child,o!==null&&(o.return=n);o!==null;){var s=o.dependencies;if(s!==null){a=o.child;for(var l=s.firstContext;l!==null;){if(l.context===r){if(o.tag===1){l=Ke(-1,t&-t),l.tag=2;var u=o.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?l.next=l:(l.next=f.next,f.next=l),u.pending=l}}o.lanes|=t,l=o.alternate,l!==null&&(l.lanes|=t),Ko(o.return,t,n),s.lanes|=t;break}l=l.next}}else if(o.tag===10)a=o.type===n.type?null:o.child;else if(o.tag===18){if(a=o.return,a===null)throw Error(P(341));a.lanes|=t,s=a.alternate,s!==null&&(s.lanes|=t),Ko(a,t,n),a=o.sibling}else a=o.child;if(a!==null)a.return=o;else for(a=o;a!==null;){if(a===n){a=null;break}if(o=a.sibling,o!==null){o.return=a.return,a=o;break}a=a.return}o=a}de(e,n,i.children,t),n=n.child}return n;case 9:return i=n.type,r=n.pendingProps.children,dt(n,t),i=je(i),r=r(i),n.flags|=1,de(e,n,r,t),n.child;case 14:return r=n.type,i=Ie(r,n.pendingProps),i=Ie(r.type,i),pl(e,n,r,i,t);case 15:return Vc(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:Ie(r,i),Gr(e,n),n.tag=1,we(r)?(e=!0,li(n)):e=!1,dt(n,t),Ec(n,r,i),ea(n,r,i,t),ra(null,n,r,!0,e,t);case 19:return Uc(e,n,t);case 22:return Lc(e,n,t)}throw Error(P(156,n.tag))};function Xc(e,n){return Mu(e,n)}function Fh(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ee(e,n,t,r){return new Fh(e,n,t,r)}function us(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Bh(e){if(typeof e=="function")return us(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ta)return 11;if(e===Ea)return 14}return 2}function kn(e,n){var t=e.alternate;return t===null?(t=Ee(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function Jr(e,n,t,r,i,o){var a=2;if(r=e,typeof e=="function")us(e)&&(a=1);else if(typeof e=="string")a=5;else e:switch(e){case Jn:return Un(t.children,i,o,n);case Ca:a=8,i|=8;break;case xo:return e=Ee(12,t,n,i|2),e.elementType=xo,e.lanes=o,e;case Ao:return e=Ee(13,t,n,i),e.elementType=Ao,e.lanes=o,e;case Mo:return e=Ee(19,t,n,i),e.elementType=Mo,e.lanes=o,e;case uu:return Ri(t,i,o,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case su:a=10;break e;case lu:a=9;break e;case Ta:a=11;break e;case Ea:a=14;break e;case an:a=16,r=null;break e}throw Error(P(130,e==null?e:typeof e,""))}return n=Ee(a,t,n,i),n.elementType=e,n.type=r,n.lanes=o,n}function Un(e,n,t,r){return e=Ee(7,e,r,n),e.lanes=t,e}function Ri(e,n,t,r){return e=Ee(22,e,r,n),e.elementType=uu,e.lanes=t,e.stateNode={isHidden:!1},e}function go(e,n,t){return e=Ee(6,e,null,n),e.lanes=t,e}function yo(e,n,t){return n=Ee(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function Yh(e,n,t,r,i){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ji(0),this.expirationTimes=Ji(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ji(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function cs(e,n,t,r,i,o,a,s,l){return e=new Yh(e,n,t,s,l),n===1?(n=1,o===!0&&(n|=8)):n=0,o=Ee(3,null,null,n),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ga(o),e}function Zh(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:qn,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function ed(e){if(!e)return Sn;e=e._reactInternals;e:{if(Bn(e)!==e||e.tag!==1)throw Error(P(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(we(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(P(171))}if(e.tag===1){var t=e.type;if(we(t))return ec(e,t,n)}return n}function nd(e,n,t,r,i,o,a,s,l){return e=cs(t,r,!0,e,i,o,a,s,l),e.context=ed(null),t=e.current,r=pe(),i=wn(t),o=Ke(r,i),o.callback=n??null,yn(t,o,i),e.current.lanes=i,dr(e,i,r),ke(e,r),e}function Ii(e,n,t,r){var i=n.current,o=pe(),a=wn(i);return t=ed(t),n.context===null?n.context=t:n.pendingContext=t,n=Ke(o,a),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=yn(i,n,a),e!==null&&(_e(e,i,a,o),Br(e,i,a)),a}function bi(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function xl(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function ds(e,n){xl(e,n),(e=e.alternate)&&xl(e,n)}function Gh(){return null}var td=typeof reportError=="function"?reportError:function(e){console.error(e)};function ps(e){this._internalRoot=e}Ui.prototype.render=ps.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(P(409));Ii(e,n,null,null)};Ui.prototype.unmount=ps.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Hn(function(){Ii(null,e,null,null)}),n[en]=null}};function Ui(e){this._internalRoot=e}Ui.prototype.unstable_scheduleHydration=function(e){if(e){var n=Lu();e={blockedOn:null,target:e,priority:n};for(var t=0;t<ln.length&&n!==0&&n<ln[t].priority;t++);ln.splice(t,0,e),t===0&&Ru(e)}};function hs(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Di(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Al(){}function $h(e,n,t,r,i){if(i){if(typeof r=="function"){var o=r;r=function(){var u=bi(a);o.call(u)}}var a=nd(n,r,e,0,null,!1,!1,"",Al);return e._reactRootContainer=a,e[en]=a.current,Xt(e.nodeType===8?e.parentNode:e),Hn(),a}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var s=r;r=function(){var u=bi(l);s.call(u)}}var l=cs(e,0,!1,null,null,!1,!1,"",Al);return e._reactRootContainer=l,e[en]=l.current,Xt(e.nodeType===8?e.parentNode:e),Hn(function(){Ii(n,l,t,r)}),l}function zi(e,n,t,r,i){var o=t._reactRootContainer;if(o){var a=o;if(typeof i=="function"){var s=i;i=function(){var l=bi(a);s.call(l)}}Ii(n,a,e,i)}else a=$h(t,n,e,i,r);return bi(a)}ju=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Ot(n.pendingLanes);t!==0&&(Va(n,t|1),ke(n,Z()),!(O&6)&&(wt=Z()+500,Mn()))}break;case 13:Hn(function(){var r=nn(e,1);if(r!==null){var i=pe();_e(r,e,1,i)}}),ds(e,1)}};La=function(e){if(e.tag===13){var n=nn(e,134217728);if(n!==null){var t=pe();_e(n,e,134217728,t)}ds(e,134217728)}};Vu=function(e){if(e.tag===13){var n=wn(e),t=nn(e,n);if(t!==null){var r=pe();_e(t,e,n,r)}ds(e,n)}};Lu=function(){return R};Ou=function(e,n){var t=R;try{return R=e,n()}finally{R=t}};Io=function(e,n,t){switch(n){case"input":if(Eo(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var i=Ei(r);if(!i)throw Error(P(90));du(r),Eo(r,i)}}}break;case"textarea":hu(e,t);break;case"select":n=t.value,n!=null&&st(e,!!t.multiple,n,!1)}};ku=as;bu=Hn;var qh={usingClientEntryPoint:!1,Events:[hr,et,Ei,vu,wu,as]},jt={findFiberByHostInstance:Ln,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Jh={bundleType:jt.bundleType,version:jt.version,rendererPackageName:jt.rendererPackageName,rendererConfig:jt.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:rn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=xu(e),e===null?null:e.stateNode},findFiberByHostInstance:jt.findFiberByHostInstance||Gh,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Rr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Rr.isDisabled&&Rr.supportsFiber)try{Ai=Rr.inject(Jh),Ye=Rr}catch{}}Ae.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qh;Ae.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!hs(n))throw Error(P(200));return Zh(e,n,null,t)};Ae.createRoot=function(e,n){if(!hs(e))throw Error(P(299));var t=!1,r="",i=td;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),n=cs(e,1,!1,null,null,t,!1,r,i),e[en]=n.current,Xt(e.nodeType===8?e.parentNode:e),new ps(n)};Ae.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(P(188)):(e=Object.keys(e).join(","),Error(P(268,e)));return e=xu(n),e=e===null?null:e.stateNode,e};Ae.flushSync=function(e){return Hn(e)};Ae.hydrate=function(e,n,t){if(!Di(n))throw Error(P(200));return zi(null,e,n,!0,t)};Ae.hydrateRoot=function(e,n,t){if(!hs(e))throw Error(P(405));var r=t!=null&&t.hydratedSources||null,i=!1,o="",a=td;if(t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),n=nd(n,null,e,1,t??null,i,!1,o,a),e[en]=n.current,Xt(e),r)for(e=0;e<r.length;e++)t=r[e],i=t._getVersion,i=i(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,i]:n.mutableSourceEagerHydrationData.push(t,i);return new Ui(n)};Ae.render=function(e,n,t){if(!Di(n))throw Error(P(200));return zi(null,e,n,!1,t)};Ae.unmountComponentAtNode=function(e){if(!Di(e))throw Error(P(40));return e._reactRootContainer?(Hn(function(){zi(null,null,e,!1,function(){e._reactRootContainer=null,e[en]=null})}),!0):!1};Ae.unstable_batchedUpdates=as;Ae.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!Di(t))throw Error(P(200));if(e==null||e._reactInternals===void 0)throw Error(P(38));return zi(e,n,t,!1,r)};Ae.version="18.3.1-next-f1338f8080-20240426";function rd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(rd)}catch(e){console.error(e)}}rd(),ru.exports=Ae;var Qh=ru.exports,Ml=Qh;Po.createRoot=Ml.createRoot,Po.hydrateRoot=Ml.hydrateRoot;/**
 * @remix-run/router v1.23.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function lr(){return lr=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},lr.apply(null,arguments)}var pn;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(pn||(pn={}));const Cl="popstate";function Kh(e){e===void 0&&(e={});function n(r,i){let{pathname:o,search:a,hash:s}=r.location;return ma("",{pathname:o,search:a,hash:s},i.state&&i.state.usr||null,i.state&&i.state.key||"default")}function t(r,i){return typeof i=="string"?i:Pi(i)}return ef(n,t,null,e)}function $(e,n){if(e===!1||e===null||typeof e>"u")throw new Error(n)}function fs(e,n){if(!e){typeof console<"u"&&console.warn(n);try{throw new Error(n)}catch{}}}function Xh(){return Math.random().toString(36).substr(2,8)}function Tl(e,n){return{usr:e.state,key:e.key,idx:n}}function ma(e,n,t,r){return t===void 0&&(t=null),lr({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof n=="string"?St(n):n,{state:t,key:n&&n.key||r||Xh()})}function Pi(e){let{pathname:n="/",search:t="",hash:r=""}=e;return t&&t!=="?"&&(n+=t.charAt(0)==="?"?t:"?"+t),r&&r!=="#"&&(n+=r.charAt(0)==="#"?r:"#"+r),n}function St(e){let n={};if(e){let t=e.indexOf("#");t>=0&&(n.hash=e.substr(t),e=e.substr(0,t));let r=e.indexOf("?");r>=0&&(n.search=e.substr(r),e=e.substr(0,r)),e&&(n.pathname=e)}return n}function ef(e,n,t,r){r===void 0&&(r={});let{window:i=document.defaultView,v5Compat:o=!1}=r,a=i.history,s=pn.Pop,l=null,u=f();u==null&&(u=0,a.replaceState(lr({},a.state,{idx:u}),""));function f(){return(a.state||{idx:null}).idx}function d(){s=pn.Pop;let A=f(),h=A==null?null:A-u;u=A,l&&l({action:s,location:k.location,delta:h})}function g(A,h){s=pn.Push;let c=ma(k.location,A,h);u=f()+1;let m=Tl(c,u),w=k.createHref(c);try{a.pushState(m,"",w)}catch(x){if(x instanceof DOMException&&x.name==="DataCloneError")throw x;i.location.assign(w)}o&&l&&l({action:s,location:k.location,delta:1})}function y(A,h){s=pn.Replace;let c=ma(k.location,A,h);u=f();let m=Tl(c,u),w=k.createHref(c);a.replaceState(m,"",w),o&&l&&l({action:s,location:k.location,delta:0})}function v(A){let h=i.location.origin!=="null"?i.location.origin:i.location.href,c=typeof A=="string"?A:Pi(A);return c=c.replace(/ $/,"%20"),$(h,"No window.location.(origin|href) available to create URL for href: "+c),new URL(c,h)}let k={get action(){return s},get location(){return e(i,a)},listen(A){if(l)throw new Error("A history only accepts one active listener");return i.addEventListener(Cl,d),l=A,()=>{i.removeEventListener(Cl,d),l=null}},createHref(A){return n(i,A)},createURL:v,encodeLocation(A){let h=v(A);return{pathname:h.pathname,search:h.search,hash:h.hash}},push:g,replace:y,go(A){return a.go(A)}};return k}var El;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(El||(El={}));function nf(e,n,t){return t===void 0&&(t="/"),tf(e,n,t)}function tf(e,n,t,r){let i=typeof n=="string"?St(n):n,o=ms(i.pathname||"/",t);if(o==null)return null;let a=id(e);rf(a);let s=null,l=gf(o);for(let u=0;s==null&&u<a.length;++u)s=hf(a[u],l);return s}function id(e,n,t,r){n===void 0&&(n=[]),t===void 0&&(t=[]),r===void 0&&(r="");let i=(o,a,s)=>{let l={relativePath:s===void 0?o.path||"":s,caseSensitive:o.caseSensitive===!0,childrenIndex:a,route:o};l.relativePath.startsWith("/")&&($(l.relativePath.startsWith(r),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(r.length));let u=bn([r,l.relativePath]),f=t.concat(l);o.children&&o.children.length>0&&($(o.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),id(o.children,n,f,u)),!(o.path==null&&!o.index)&&n.push({path:u,score:df(u,o.index),routesMeta:f})};return e.forEach((o,a)=>{var s;if(o.path===""||!((s=o.path)!=null&&s.includes("?")))i(o,a);else for(let l of od(o.path))i(o,a,l)}),n}function od(e){let n=e.split("/");if(n.length===0)return[];let[t,...r]=n,i=t.endsWith("?"),o=t.replace(/\?$/,"");if(r.length===0)return i?[o,""]:[o];let a=od(r.join("/")),s=[];return s.push(...a.map(l=>l===""?o:[o,l].join("/"))),i&&s.push(...a),s.map(l=>e.startsWith("/")&&l===""?"/":l)}function rf(e){e.sort((n,t)=>n.score!==t.score?t.score-n.score:pf(n.routesMeta.map(r=>r.childrenIndex),t.routesMeta.map(r=>r.childrenIndex)))}const of=/^:[\w-]+$/,af=3,sf=2,lf=1,uf=10,cf=-2,Nl=e=>e==="*";function df(e,n){let t=e.split("/"),r=t.length;return t.some(Nl)&&(r+=cf),n&&(r+=sf),t.filter(i=>!Nl(i)).reduce((i,o)=>i+(of.test(o)?af:o===""?lf:uf),r)}function pf(e,n){return e.length===n.length&&e.slice(0,-1).every((r,i)=>r===n[i])?e[e.length-1]-n[n.length-1]:0}function hf(e,n,t){let{routesMeta:r}=e,i={},o="/",a=[];for(let s=0;s<r.length;++s){let l=r[s],u=s===r.length-1,f=o==="/"?n:n.slice(o.length)||"/",d=ff({path:l.relativePath,caseSensitive:l.caseSensitive,end:u},f),g=l.route;if(!d)return null;Object.assign(i,d.params),a.push({params:i,pathname:bn([o,d.pathname]),pathnameBase:bf(bn([o,d.pathnameBase])),route:g}),d.pathnameBase!=="/"&&(o=bn([o,d.pathnameBase]))}return a}function ff(e,n){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[t,r]=mf(e.path,e.caseSensitive,e.end),i=n.match(t);if(!i)return null;let o=i[0],a=o.replace(/(.)\/+$/,"$1"),s=i.slice(1);return{params:r.reduce((u,f,d)=>{let{paramName:g,isOptional:y}=f;if(g==="*"){let k=s[d]||"";a=o.slice(0,o.length-k.length).replace(/(.)\/+$/,"$1")}const v=s[d];return y&&!v?u[g]=void 0:u[g]=(v||"").replace(/%2F/g,"/"),u},{}),pathname:o,pathnameBase:a,pattern:e}}function mf(e,n,t){n===void 0&&(n=!1),t===void 0&&(t=!0),fs(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],i="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(a,s,l)=>(r.push({paramName:s,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),i+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?i+="\\/*$":e!==""&&e!=="/"&&(i+="(?:(?=\\/|$))"),[new RegExp(i,n?void 0:"i"),r]}function gf(e){try{return e.split("/").map(n=>decodeURIComponent(n).replace(/\//g,"%2F")).join("/")}catch(n){return fs(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+n+").")),e}}function ms(e,n){if(n==="/")return e;if(!e.toLowerCase().startsWith(n.toLowerCase()))return null;let t=n.endsWith("/")?n.length-1:n.length,r=e.charAt(t);return r&&r!=="/"?null:e.slice(t)||"/"}const yf=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,vf=e=>yf.test(e);function wf(e,n){n===void 0&&(n="/");let{pathname:t,search:r="",hash:i=""}=typeof e=="string"?St(e):e,o;if(t)if(vf(t))o=t;else{if(t.includes("//")){let a=t;t=ld(t),fs(!1,"Pathnames cannot have embedded double slashes - normalizing "+(a+" -> "+t))}t.startsWith("/")?o=jl(t.substring(1),"/"):o=jl(t,n)}else o=n;return{pathname:o,search:Pf(r),hash:Sf(i)}}function jl(e,n){let t=n.replace(/\/+$/,"").split("/");return e.split("/").forEach(i=>{i===".."?t.length>1&&t.pop():i!=="."&&t.push(i)}),t.length>1?t.join("/"):"/"}function vo(e,n,t,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+n+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function kf(e){return e.filter((n,t)=>t===0||n.route.path&&n.route.path.length>0)}function ad(e,n){let t=kf(e);return n?t.map((r,i)=>i===t.length-1?r.pathname:r.pathnameBase):t.map(r=>r.pathnameBase)}function sd(e,n,t,r){r===void 0&&(r=!1);let i;typeof e=="string"?i=St(e):(i=lr({},e),$(!i.pathname||!i.pathname.includes("?"),vo("?","pathname","search",i)),$(!i.pathname||!i.pathname.includes("#"),vo("#","pathname","hash",i)),$(!i.search||!i.search.includes("#"),vo("#","search","hash",i)));let o=e===""||i.pathname==="",a=o?"/":i.pathname,s;if(a==null)s=t;else{let d=n.length-1;if(!r&&a.startsWith("..")){let g=a.split("/");for(;g[0]==="..";)g.shift(),d-=1;i.pathname=g.join("/")}s=d>=0?n[d]:"/"}let l=wf(i,s),u=a&&a!=="/"&&a.endsWith("/"),f=(o||a===".")&&t.endsWith("/");return!l.pathname.endsWith("/")&&(u||f)&&(l.pathname+="/"),l}const ld=e=>e.replace(/\/\/+/g,"/"),bn=e=>ld(e.join("/")),bf=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),Pf=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,Sf=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function xf(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const ud=["post","put","patch","delete"];new Set(ud);const Af=["get",...ud];new Set(Af);/**
 * React Router v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ur(){return ur=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},ur.apply(null,arguments)}const gs=b.createContext(null),Mf=b.createContext(null),Yn=b.createContext(null),_i=b.createContext(null),Zn=b.createContext({outlet:null,matches:[],isDataRoute:!1}),cd=b.createContext(null);function Cf(e,n){let{relative:t}=n===void 0?{}:n;mr()||$(!1);let{basename:r,navigator:i}=b.useContext(Yn),{hash:o,pathname:a,search:s}=pd(e,{relative:t}),l=a;return r!=="/"&&(l=a==="/"?r:bn([r,a])),i.createHref({pathname:l,search:s,hash:o})}function mr(){return b.useContext(_i)!=null}function Wi(){return mr()||$(!1),b.useContext(_i).location}function dd(e){b.useContext(Yn).static||b.useLayoutEffect(e)}function Hi(){let{isDataRoute:e}=b.useContext(Zn);return e?_f():Tf()}function Tf(){mr()||$(!1);let e=b.useContext(gs),{basename:n,future:t,navigator:r}=b.useContext(Yn),{matches:i}=b.useContext(Zn),{pathname:o}=Wi(),a=JSON.stringify(ad(i,t.v7_relativeSplatPath)),s=b.useRef(!1);return dd(()=>{s.current=!0}),b.useCallback(function(u,f){if(f===void 0&&(f={}),!s.current)return;if(typeof u=="number"){r.go(u);return}let d=sd(u,JSON.parse(a),o,f.relative==="path");e==null&&n!=="/"&&(d.pathname=d.pathname==="/"?n:bn([n,d.pathname])),(f.replace?r.replace:r.push)(d,f.state,f)},[n,r,a,o,e])}function pd(e,n){let{relative:t}=n===void 0?{}:n,{future:r}=b.useContext(Yn),{matches:i}=b.useContext(Zn),{pathname:o}=Wi(),a=JSON.stringify(ad(i,r.v7_relativeSplatPath));return b.useMemo(()=>sd(e,JSON.parse(a),o,t==="path"),[e,a,o,t])}function Ef(e,n){return Nf(e,n)}function Nf(e,n,t,r){mr()||$(!1);let{navigator:i}=b.useContext(Yn),{matches:o}=b.useContext(Zn),a=o[o.length-1],s=a?a.params:{};a&&a.pathname;let l=a?a.pathnameBase:"/";a&&a.route;let u=Wi(),f;if(n){var d;let A=typeof n=="string"?St(n):n;l==="/"||(d=A.pathname)!=null&&d.startsWith(l)||$(!1),f=A}else f=u;let g=f.pathname||"/",y=g;if(l!=="/"){let A=l.replace(/^\//,"").split("/");y="/"+g.replace(/^\//,"").split("/").slice(A.length).join("/")}let v=nf(e,{pathname:y}),k=Rf(v&&v.map(A=>Object.assign({},A,{params:Object.assign({},s,A.params),pathname:bn([l,i.encodeLocation?i.encodeLocation(A.pathname).pathname:A.pathname]),pathnameBase:A.pathnameBase==="/"?l:bn([l,i.encodeLocation?i.encodeLocation(A.pathnameBase).pathname:A.pathnameBase])})),o,t,r);return n&&k?b.createElement(_i.Provider,{value:{location:ur({pathname:"/",search:"",hash:"",state:null,key:"default"},f),navigationType:pn.Pop}},k):k}function jf(){let e=zf(),n=xf(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),t=e instanceof Error?e.stack:null,i={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return b.createElement(b.Fragment,null,b.createElement("h2",null,"Unexpected Application Error!"),b.createElement("h3",{style:{fontStyle:"italic"}},n),t?b.createElement("pre",{style:i},t):null,null)}const Vf=b.createElement(jf,null);class Lf extends b.Component{constructor(n){super(n),this.state={location:n.location,revalidation:n.revalidation,error:n.error}}static getDerivedStateFromError(n){return{error:n}}static getDerivedStateFromProps(n,t){return t.location!==n.location||t.revalidation!=="idle"&&n.revalidation==="idle"?{error:n.error,location:n.location,revalidation:n.revalidation}:{error:n.error!==void 0?n.error:t.error,location:t.location,revalidation:n.revalidation||t.revalidation}}componentDidCatch(n,t){console.error("React Router caught the following error during render",n,t)}render(){return this.state.error!==void 0?b.createElement(Zn.Provider,{value:this.props.routeContext},b.createElement(cd.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function Of(e){let{routeContext:n,match:t,children:r}=e,i=b.useContext(gs);return i&&i.static&&i.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(i.staticContext._deepestRenderedBoundaryId=t.route.id),b.createElement(Zn.Provider,{value:n},r)}function Rf(e,n,t,r){var i;if(n===void 0&&(n=[]),t===void 0&&(t=null),r===void 0&&(r=null),e==null){var o;if(!t)return null;if(t.errors)e=t.matches;else if((o=r)!=null&&o.v7_partialHydration&&n.length===0&&!t.initialized&&t.matches.length>0)e=t.matches;else return null}let a=e,s=(i=t)==null?void 0:i.errors;if(s!=null){let f=a.findIndex(d=>d.route.id&&(s==null?void 0:s[d.route.id])!==void 0);f>=0||$(!1),a=a.slice(0,Math.min(a.length,f+1))}let l=!1,u=-1;if(t&&r&&r.v7_partialHydration)for(let f=0;f<a.length;f++){let d=a[f];if((d.route.HydrateFallback||d.route.hydrateFallbackElement)&&(u=f),d.route.id){let{loaderData:g,errors:y}=t,v=d.route.loader&&g[d.route.id]===void 0&&(!y||y[d.route.id]===void 0);if(d.route.lazy||v){l=!0,u>=0?a=a.slice(0,u+1):a=[a[0]];break}}}return a.reduceRight((f,d,g)=>{let y,v=!1,k=null,A=null;t&&(y=s&&d.route.id?s[d.route.id]:void 0,k=d.route.errorElement||Vf,l&&(u<0&&g===0?(Wf("route-fallback"),v=!0,A=null):u===g&&(v=!0,A=d.route.hydrateFallbackElement||null)));let h=n.concat(a.slice(0,g+1)),c=()=>{let m;return y?m=k:v?m=A:d.route.Component?m=b.createElement(d.route.Component,null):d.route.element?m=d.route.element:m=f,b.createElement(Of,{match:d,routeContext:{outlet:f,matches:h,isDataRoute:t!=null},children:m})};return t&&(d.route.ErrorBoundary||d.route.errorElement||g===0)?b.createElement(Lf,{location:t.location,revalidation:t.revalidation,component:k,error:y,children:c(),routeContext:{outlet:null,matches:h,isDataRoute:!0}}):c()},null)}var hd=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(hd||{}),fd=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(fd||{});function If(e){let n=b.useContext(gs);return n||$(!1),n}function Uf(e){let n=b.useContext(Mf);return n||$(!1),n}function Df(e){let n=b.useContext(Zn);return n||$(!1),n}function md(e){let n=Df(),t=n.matches[n.matches.length-1];return t.route.id||$(!1),t.route.id}function zf(){var e;let n=b.useContext(cd),t=Uf(),r=md();return n!==void 0?n:(e=t.errors)==null?void 0:e[r]}function _f(){let{router:e}=If(hd.UseNavigateStable),n=md(fd.UseNavigateStable),t=b.useRef(!1);return dd(()=>{t.current=!0}),b.useCallback(function(i,o){o===void 0&&(o={}),t.current&&(typeof i=="number"?e.navigate(i):e.navigate(i,ur({fromRouteId:n},o)))},[e,n])}const Vl={};function Wf(e,n,t){Vl[e]||(Vl[e]=!0)}function Hf(e,n){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function ce(e){$(!1)}function Ff(e){let{basename:n="/",children:t=null,location:r,navigationType:i=pn.Pop,navigator:o,static:a=!1,future:s}=e;mr()&&$(!1);let l=n.replace(/^\/*/,"/"),u=b.useMemo(()=>({basename:l,navigator:o,static:a,future:ur({v7_relativeSplatPath:!1},s)}),[l,s,o,a]);typeof r=="string"&&(r=St(r));let{pathname:f="/",search:d="",hash:g="",state:y=null,key:v="default"}=r,k=b.useMemo(()=>{let A=ms(f,l);return A==null?null:{location:{pathname:A,search:d,hash:g,state:y,key:v},navigationType:i}},[l,f,d,g,y,v,i]);return k==null?null:b.createElement(Yn.Provider,{value:u},b.createElement(_i.Provider,{children:t,value:k}))}function Bf(e){let{children:n,location:t}=e;return Ef(ga(n),t)}new Promise(()=>{});function ga(e,n){n===void 0&&(n=[]);let t=[];return b.Children.forEach(e,(r,i)=>{if(!b.isValidElement(r))return;let o=[...n,i];if(r.type===b.Fragment){t.push.apply(t,ga(r.props.children,o));return}r.type!==ce&&$(!1),!r.props.index||!r.props.children||$(!1);let a={id:r.props.id||o.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(a.children=ga(r.props.children,o)),t.push(a)}),t}/**
 * React Router DOM v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ya(){return ya=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},ya.apply(null,arguments)}function Yf(e,n){if(e==null)return{};var t={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(n.indexOf(r)!==-1)continue;t[r]=e[r]}return t}function Zf(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Gf(e,n){return e.button===0&&(!n||n==="_self")&&!Zf(e)}const $f=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],qf="6";try{window.__reactRouterVersion=qf}catch{}const Jf="startTransition",Ll=_d[Jf];function Qf(e){let{basename:n,children:t,future:r,window:i}=e,o=b.useRef();o.current==null&&(o.current=Kh({window:i,v5Compat:!0}));let a=o.current,[s,l]=b.useState({action:a.action,location:a.location}),{v7_startTransition:u}=r||{},f=b.useCallback(d=>{u&&Ll?Ll(()=>l(d)):l(d)},[l,u]);return b.useLayoutEffect(()=>a.listen(f),[a,f]),b.useEffect(()=>Hf(r),[r]),b.createElement(Ff,{basename:n,children:t,location:s.location,navigationType:s.action,navigator:a,future:r})}const Kf=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Xf=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Qr=b.forwardRef(function(n,t){let{onClick:r,relative:i,reloadDocument:o,replace:a,state:s,target:l,to:u,preventScrollReset:f,viewTransition:d}=n,g=Yf(n,$f),{basename:y}=b.useContext(Yn),v,k=!1;if(typeof u=="string"&&Xf.test(u)&&(v=u,Kf))try{let m=new URL(window.location.href),w=u.startsWith("//")?new URL(m.protocol+u):new URL(u),x=ms(w.pathname,y);w.origin===m.origin&&x!=null?u=x+w.search+w.hash:k=!0}catch{}let A=Cf(u,{relative:i}),h=em(u,{replace:a,state:s,target:l,preventScrollReset:f,relative:i,viewTransition:d});function c(m){r&&r(m),m.defaultPrevented||h(m)}return b.createElement("a",ya({},g,{href:v||A,onClick:k||o?r:c,ref:t,target:l}))});var Ol;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(Ol||(Ol={}));var Rl;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(Rl||(Rl={}));function em(e,n){let{target:t,replace:r,state:i,preventScrollReset:o,relative:a,viewTransition:s}=n===void 0?{}:n,l=Hi(),u=Wi(),f=pd(e,{relative:a});return b.useCallback(d=>{if(Gf(d,t)){d.preventDefault();let g=r!==void 0?r:Pi(u)===Pi(f);l(e,{replace:g,state:i,preventScrollReset:o,relative:a,viewTransition:s})}},[u,l,f,r,i,t,e,o,a,s])}function nm(){const e=Hi();return p.jsx("div",{className:"welcome-page",children:p.jsxs("div",{className:"welcome-content",children:[p.jsx("div",{className:"welcome-icon-box",children:p.jsx("img",{src:"/welcomepageimage.png",alt:"VolunteerHigh",className:"welcome-image"})}),p.jsx("h1",{className:"welcome-title",children:"Welcome to VolunteerHigh"}),p.jsx("button",{className:"welcome-next-btn",onClick:()=>e("/home"),children:"Get Started"})]})})}const tm="/assets/VolunteerHighLogo-BnGChIAc.png";function wo(e,n,t=1500,r=!1){const[i,o]=b.useState(r?e:0),a=b.useRef(!1),s=b.useRef(null);return b.useEffect(()=>{if(r){o(e);return}if(!n||a.current)return;a.current=!0;const l=performance.now(),u=f=>{const d=f-l,g=Math.min(d/t,1);o(Math.floor(g*e)),g<1&&(s.current=requestAnimationFrame(u))};return s.current=requestAnimationFrame(u),()=>{s.current&&cancelAnimationFrame(s.current)}},[n,r]),i}function Il(e=.5){const n=b.useRef(null),[t,r]=b.useState(!1);return b.useEffect(()=>{const i=n.current;if(!i)return;const o=new IntersectionObserver(([a])=>{a.isIntersecting&&a.intersectionRatio>=e&&r(!0)},{threshold:e});return o.observe(i),()=>o.disconnect()},[e]),[n,t]}function Ul(e=.35){const n=b.useRef(null),[t,r]=b.useState(!1);return b.useEffect(()=>{const i=n.current;if(!i)return;const o=new IntersectionObserver(([a])=>{r(a.isIntersecting&&a.intersectionRatio>=e)},{threshold:e});return o.observe(i),()=>o.disconnect()},[e]),[n,t]}const ys="volunteerhigh_home_animations_played";function rm(){return sessionStorage.getItem(ys)!=="true"}function im(){sessionStorage.setItem(ys,"true")}function om(){sessionStorage.removeItem(ys)}const am=[{label:"HandsOn Greater Phoenix",to:"/org/hands-on-greater-phoenix"},{label:"Arizona State Parks and Trails",to:"/org/arizona-state-parks"},{label:"City of Flagstaff",to:"/org/city-of-flagstaff"},{label:"Junior Achievement of Arizona",to:"/org/junior-achievement"},{label:"Feed My Starving Children",to:"/org/feed-my-starving-children"},{label:"Arizona Sustainability Alliance",to:"/org/az-sustainability-alliance"},{label:"Bureau of Land Management Arizona",to:"/org/bureau-of-land-management"},{label:"Lost Our Home Pet Rescue",to:"/org/lost-our-homes-pet-rescue"}];function gr({current:e}){const[n,t]=b.useState(!1),r=b.useRef(null),i=[{key:"quest",label:"Quest AI",to:"/quest"},{key:"maps",label:"Maps",to:"/maps"},{key:"about",label:"About",to:"/about"},{key:"faq",label:"FAQ's",to:"/faq"}];function o(){r.current&&clearTimeout(r.current),t(!0)}function a(){r.current=setTimeout(()=>t(!1),150)}return p.jsxs("div",{className:"navbar",children:[p.jsx(Qr,{to:"/home",className:"navbar-logo-link",onClick:om,children:p.jsx("img",{src:tm,alt:"VolunteerHigh",className:"navbar-logo"})}),p.jsx("div",{className:"navbar-spacer"}),i.map(s=>e===s.key?p.jsx("span",{className:"navbar-current",children:s.label},s.key):p.jsx(Qr,{to:s.to,className:"navbar-link",children:s.label},s.key)),p.jsxs("div",{className:"navbar-org-dropdown",onMouseEnter:o,onMouseLeave:a,children:[p.jsxs("button",{className:`navbar-link navbar-org-trigger${e==="organizations"?" navbar-current":""}`,onClick:()=>t(s=>!s),"aria-expanded":n,children:["Organizations ",p.jsx("span",{className:"navbar-org-caret",children:"▾"})]}),n&&p.jsx("div",{className:"navbar-org-menu navbar-org-menu-right",children:am.map(s=>p.jsx(Qr,{to:s.to,className:"navbar-org-menu-item",onClick:()=>t(!1),children:s.label},s.to))})]})]})}const sm="/assets/Image-DgsHldMx.png",lm="/assets/HandsOnGreaterPhoenixLogo-t_QkNJAt.jpg",um="/assets/AZStateParksandTrailsLogo-bjg6v4ly.jpg",cm="/assets/CityOfFlagstaffLogo-DLqi0ajI.jpg",dm="/assets/JuniorAchievementOfArizonaLogo-phlbKpa8.jpg",pm="/assets/FMSCLogo-BcUhIjKK.jpg",hm="/assets/AZSustainabilityAllianceLogo-Gt_x0TzN.jpg",fm="/assets/BureauOfLandManagement-BaEZUK12.jpg",mm="/assets/LostOurHomesPetRescueImageLogo-BENexxV-.jpg",gm=[{to:"/org/hands-on-greater-phoenix",img:lm,name:"HandsOn Greater Phoenix",circular:!0},{to:"/org/arizona-state-parks",img:um,name:"Arizona State Parks and Trails",circular:!1},{to:"/org/city-of-flagstaff",img:cm,name:"City of Flagstaff",circular:!0},{to:"/org/junior-achievement",img:dm,name:"Junior Achievement of Arizona",circular:!0}],ym=[{to:"/org/feed-my-starving-children",img:pm,name:"Feed My Starving Children",circular:!1},{to:"/org/az-sustainability-alliance",img:hm,name:"Arizona Sustainability Alliance",circular:!0},{to:"/org/bureau-of-land-management",img:fm,name:"Bureau of Land Management Arizona",circular:!1},{to:"/org/lost-our-homes-pet-rescue",img:mm,name:"Lost Our Home Pet Rescue",circular:!1}];function Dl({to:e,img:n,name:t,circular:r,isVisible:i,index:o,animationsEnabled:a}){const s=!a||i;return p.jsxs(Qr,{to:e,className:`partner-box${s?" visible":""}${a?"":" no-anim"}`,style:a?{transitionDelay:`${o*.28}s`}:void 0,children:[p.jsx("img",{src:n,alt:t,className:r?"circular":""}),p.jsx("span",{className:"org-name",children:t})]})}function vm(){const e=Hi(),[n,t]=Il(.3),[r,i]=Il(.6),[o,a]=Ul(.35),[s,l]=Ul(.35),[u]=b.useState(()=>rm());b.useEffect(()=>{u&&im()},[u]);const f=wo(90,t,1500,!u),d=wo(100,t,1500,!u),g=wo(92,t,1500,!u);return p.jsxs("div",{className:"main-screen",children:[p.jsx(gr,{current:null}),p.jsxs("div",{className:"main-scroll",children:[p.jsx("div",{className:"hero-section",style:{backgroundImage:`url(${sm})`},children:p.jsxs("div",{className:"hero-text",children:[p.jsx("p",{className:"hero-brand",children:"VolunteerHigh"}),p.jsx("h1",{className:"hero-line1",children:"Discover High School"}),p.jsx("h1",{className:"hero-line2 blue",children:"Volunteer Opportunities"}),p.jsx("p",{className:"hero-sub",children:`Find community service in Arizona.
Together, we can make a lasting
impact and build a better tomorrow
for those in need`})]})}),p.jsxs("div",{className:"project-section",children:[p.jsx("h2",{className:"project-title",children:"The VolunteerHigh Project"}),p.jsx("p",{className:"project-sub",children:"A platform that empowers students to find, explore, and engage in"}),p.jsx("p",{className:"project-sub second",children:"meaningful local volunteer opportunities while creating lasting community impact."}),p.jsxs("div",{className:"stats-row",ref:n,children:[p.jsxs("div",{className:"stat-block",children:[p.jsx("div",{className:"stat-rule",children:"――――――"}),p.jsxs("p",{className:"stat-number",children:[f,"%+"]}),p.jsx("p",{className:"stat-caption",children:`of students participated in volunteer
work before entering
college`})]}),p.jsxs("div",{className:"stat-block",children:[p.jsx("div",{className:"stat-rule",children:"――――――"}),p.jsxs("p",{className:"stat-number",children:[d,"+"]}),p.jsx("p",{className:"stat-caption",children:`volunteering hours by the
average high schooler before
graduating.`})]}),p.jsxs("div",{className:"stat-block",children:[p.jsx("div",{className:"stat-rule",children:"――――――"}),p.jsxs("p",{className:"stat-number",children:[g,"%+"]}),p.jsx("p",{className:"stat-caption",children:`of admissions officers
value 4-year volunteering`})]})]})]}),p.jsxs("div",{className:"partners-divider-row",ref:r,children:[p.jsx("div",{className:"rule"}),p.jsx("span",{className:"label",children:"Our Partner Organizations"}),p.jsx("div",{className:"rule"})]}),p.jsxs("div",{className:"partners-grid-wrap",children:[p.jsx("div",{className:"partners-row",children:gm.map((y,v)=>p.jsx(Dl,{...y,isVisible:i,index:v,animationsEnabled:u},y.to))}),p.jsx("div",{className:"partners-row",children:ym.map((y,v)=>p.jsx(Dl,{...y,isVisible:i,index:v+4,animationsEnabled:u},y.to))})]}),p.jsx("div",{className:"quest-section",children:p.jsxs("div",{className:`scroll-transition${a?" identity":""}`,ref:o,children:[p.jsx("h2",{className:"quest-heading",children:"Quest - Our Volunteering Recommendation Engine"}),p.jsx("p",{className:"quest-body-text",children:`Quest in an intelligent Volunteer Recommendation engine helps you to find the best volunteering opportunities tailored to your
interests and location. By analyzing your preferences and matching them with relevant organizations, Quest simplifies the search process and makes
community involvement more accessible. Quest is designed to help you find the best volunteer opportunities where you can
make the greatest impact while supporting a cause that geniunely matters to you.`}),p.jsx("button",{className:"quest-cta",onClick:()=>e("/quest"),children:"Use Quest"})]})}),p.jsx("div",{className:"maps-section",children:p.jsxs("div",{className:`scroll-transition${l?" identity":""}`,ref:s,children:[p.jsx("h2",{className:"maps-heading",children:"Maps"}),p.jsx("p",{className:"maps-body-text",children:`Want to find the nearest opportunity, and fast? Maps is our location-based volunteer discovery tool that helps
you to find the nearest opportunity. By displaying nearby opportunities on an interactive map, Maps makes it easy
to explore opportunities based on your current location and identify places where you can get involved. Maps simplifies
the process of finding local volunteer opportunities, helping you connect with organizations in your community and make a
meaningful impact close to your home, while earning verified hours.`}),p.jsx("button",{className:"maps-cta",onClick:()=>e("/maps"),children:"Use Maps"})]})})]})]})}const gd="AQ.Ab8RN6ILQtJe2eUTlbveerBT6rJDhIghmyXY_hgBSSADpad49A",wm="gemini-2.5-flash-lite";function yd(){return!!gd}const km=`You are Quest AI, a friendly volunteer recommendation engine for VolunteerHigh, a platform helping Arizona high school students find volunteer opportunities.

Rules:
1. The UI already shows a greeting, so jump straight to helping when the user sends their first message.
2. When the user shares their interests and/or location, search the provided opportunity database and recommend the single best match. Include the name, a brief reason why it fits, and key details like date, time, and location.
3. Answer follow-up questions accurately using the database.
4. Keep responses conversational, warm, and concise.
5. If no opportunities match well, say so honestly and suggest they check back soon as new opportunities are added daily.`;let ko=[],bo=null;async function bm(e,n){var o,a,s,l,u,f;if(!yd())throw new Error("Quest AI isn't configured yet. Add your Gemini API key in src/config/firebaseConfig.js.");bo||(bo=km+`

Volunteer opportunities database:
`+n),ko.push({role:"user",parts:[{text:e}]});const t=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${wm}:generateContent?key=${gd}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({system_instruction:{parts:[{text:bo}]},contents:ko,generationConfig:{maxOutputTokens:1e3,temperature:.7}})});if(!t.ok){const d=await t.json().catch(()=>({}));throw new Error(((o=d==null?void 0:d.error)==null?void 0:o.message)||`API error ${t.status}`)}const i=((f=(u=(l=(s=(a=(await t.json()).candidates)==null?void 0:a[0])==null?void 0:s.content)==null?void 0:l.parts)==null?void 0:u[0])==null?void 0:f.text)??"";return ko.push({role:"model",parts:[{text:i}]}),i}const Pm={title:"HandsOn Greater Phoenix",note:null,opportunities:[{name:"Morning Kitchen Crew at St. Vincent de Paul",description:`We need your help to prepare and clean up as we create over 4,000 meals in the St. Vincent de Paul kitchen! No kitchen experience necessary.

There will be gloves provided. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved shirts (no tank tops or sleeveless shirts).

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 9 with a parent or guardian. All volunteers under the age of 14 must be accompanied by a parent/guardian. Volunteers ages 14 through 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in at the Main Campus, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-08 | 6:30 AM - 9:00 AM

Location: Phoenix, AZ, 85003

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blHuMQI",date:"2026-12-08"},{name:"Nutrition Program Volunteer (Referral)",description:`Advance Community's Nutrition Program offers 2 separate volunteer opportunities. Our first program, Stove to Table delivers healthy, made from scratch meals for seniors living in subsidized housing in Maricopa County. This population experiences disproportionately high levels of food insecurity and chronic illness and our hot, fresh meals go a long way to help ease this burden and improve their quality of life. 

Each week we prepare and individually package over 500 meals for delivery in our kitchen. We rely on volunteers to help us prepare large quantities of ingredients, fresh fruits, and vegetables; as well as package meals and clean the kitchen at the end of a meal.

Our second program is Mercado Fresh where we provide monthly nutritious food boxes to individuals facing food insecurity and chronic health conditions—because giving food is giving dignity.

Shifts available are Tuesdays, Wednesdays & Thursdays:

	
9:00 AM to 1:00 PM

You will be placed where the need is the greatest that day (either the kitchen or warehouse)

We ask that you come dressed appropriately; please no open toed shoes. Volunteers under the age of 16 are welcome with a parent or guardian.

2026-12-08 | 9:00 AM - 1:00 PM

Location: Phoenix, AZ, 85015

Volunteers still needed: 2`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fGBqEMAW",date:"2026-12-08"},{name:"Adaptive Cheer (Referral)",description:`Dates: Tuesdays, December 1, 2026-March 2, 2027

Location: Jefferson Recreation Center - 120 S Jefferson Ave, Mesa, AZ 85208

	
6:30pm-7:30pm (Youth)

	
7:30pm-8:30pm (Adult)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics cheer competitions. Participants are placed on teams based on age and ability to practice cheer routines for competitions.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Practice the cheer routines with the athletes and help participants who are struggling with the choreography

	
Be encouraging and cheer on participants while they practice!

	
Experience is cheer, dance, gymnastics or another related area is preferred

Volunteer Number Requesting: 1-4

Please click express interest to be redirected to our volunteer application.

2026-12-08 | 6:30 PM - 8:30 PM

Location: Mesa, AZ, 85208

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fhoWsMAI",date:"2026-12-08"},{name:"Morning Kitchen Crew at St. Vincent de Paul",description:`We need your help to prepare and clean up as we create over 4,000 meals in the St. Vincent de Paul kitchen! No kitchen experience necessary.

There will be gloves provided. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved shirts (no tank tops or sleeveless shirts).

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 9 with a parent or guardian. All volunteers under the age of 14 must be accompanied by a parent/guardian. Volunteers ages 14 through 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in at the Main Campus, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-09 | 6:30 AM - 9:00 AM

Location: Phoenix, AZ, 85003

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blHvMQI",date:"2026-12-09"},{name:"Picking and Packing Support with Arizona Diaper Bank",description:`Join us at the Arizona Diaper Bank to help with order picking and packing! Arizona Diaper promotes dignity through community partnerships by making diapers, period products, and incontinence supplies accessible.

Volunteers will help prepare diaper orders for distribution to families and partner agencies. You will pack up diaper order based on specific requests as well as organize and label packed orders for easy distribution. Your efforts will directly contribute to ensuring that essential supplies reach those in need efficiently and on time!

Please wear closed-toe shoes. This opportunity takes place in a warehouse which can get warm in the summer months!

The minimum age for this project is 10 with a parent/guardian. All Volunteers under the age of 18 must be accompanied by a parent/guardian.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

2026-12-09 | 9:00 AM - 12:00 PM

Location: Phoenix, AZ, 85043

Volunteers still needed: 6`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00008pzWm4MAE",date:"2026-12-09"},{name:"Nutrition Program Volunteer (Referral)",description:`Advance Community's Nutrition Program offers 2 separate volunteer opportunities. Our first program, Stove to Table delivers healthy, made from scratch meals for seniors living in subsidized housing in Maricopa County. This population experiences disproportionately high levels of food insecurity and chronic illness and our hot, fresh meals go a long way to help ease this burden and improve their quality of life. 

Each week we prepare and individually package over 500 meals for delivery in our kitchen. We rely on volunteers to help us prepare large quantities of ingredients, fresh fruits, and vegetables; as well as package meals and clean the kitchen at the end of a meal.

Our second program is Mercado Fresh where we provide monthly nutritious food boxes to individuals facing food insecurity and chronic health conditions—because giving food is giving dignity.

Shifts available are Tuesdays, Wednesdays & Thursdays:

	
9:00 AM to 1:00 PM

You will be placed where the need is the greatest that day (either the kitchen or warehouse)

We ask that you come dressed appropriately; please no open toed shoes. Volunteers under the age of 16 are welcome with a parent or guardian.

2026-12-09 | 9:00 AM - 1:00 PM

Location: Phoenix, AZ, 85015

Volunteers still needed: 3`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fG8X0MAK",date:"2026-12-09"},{name:"Adaptive Basketball - Youth (Referral)",description:`Dates: Wednesdays, December 2, 2026 – March 3, 2027

Location: Jefferson Recreation Center - 120 S Jefferson Ave, Mesa, AZ 85208

	
6pm-7pm (Ages 6-11)

	
7pm-8pm (Ages 12-15)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions. Participants are placed in groups to practice various basketball skills and play basketball games.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches or independently coach a group on a specific basketball skill

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting: 1-4

Additional committed volunteer option- Unified Partner:

 

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions and play with non-disabled peers. Participants practice various basketball drills and play basketball games with teammates. Beginning in February, teams will play games with other cities instead of practice. Games are typically held on Monday or Wednesday nights in either Tempe or Chandler.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Attend and participate in basketball practices

	
Learn rules of a Unified Partner in Special Olympics basketball games

	
Play in local and Special Olympics competitions/games

	
Prior experience in playing basketball and knowledge of general basketball rules is required

Volunteer Number Requesting: 1-4

Please express interest below to be redirected to our volunteer application.

2026-12-09 | 6:00 PM - 8:00 PM

Location: Mesa, AZ, 85208

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009flBARMA2",date:"2026-12-09"},{name:"Adaptive Basketball- Adult (Referral)",description:`Dates: Wednesdays, December 2, 2026 – March 3, 2027

Location: Eagles Community Center – 828 E Broadway Rd, Mesa, AZ 85204

	
Volunteer time will depend on team but they either practice between 6pm-7pm or 7pm-8pm

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions. Participants are placed in teams to practice various basketball skills and play basketball games. Beginning end of January, teams will play games with other cities instead of practice.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches or independently coach a group on specific basketball skills

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting: 1-4

Please click express interest below to be redirected to our volunteer application.

2026-12-09 | 6:00 PM - 8:00 PM

Location: Mesa, AZ, 85204

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fkzqgMAA",date:"2026-12-09"},{name:"Morning Kitchen Crew at St. Vincent de Paul",description:`We need your help to prepare and clean up as we create over 4,000 meals in the St. Vincent de Paul kitchen! No kitchen experience necessary.

There will be gloves provided. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved shirts (no tank tops or sleeveless shirts).

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 9 with a parent or guardian. All volunteers under the age of 14 must be accompanied by a parent/guardian. Volunteers ages 14 through 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in at the Main Campus, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-10 | 6:30 AM - 9:00 AM

Location: Phoenix, AZ, 85003

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blHwMQI",date:"2026-12-10"},{name:"Nutrition Program Volunteer (Referral)",description:`Advance Community's Nutrition Program offers 2 separate volunteer opportunities. Our first program, Stove to Table delivers healthy, made from scratch meals for seniors living in subsidized housing in Maricopa County. This population experiences disproportionately high levels of food insecurity and chronic illness and our hot, fresh meals go a long way to help ease this burden and improve their quality of life. 

Each week we prepare and individually package over 500 meals for delivery in our kitchen. We rely on volunteers to help us prepare large quantities of ingredients, fresh fruits, and vegetables; as well as package meals and clean the kitchen at the end of a meal.

Our second program is Mercado Fresh where we provide monthly nutritious food boxes to individuals facing food insecurity and chronic health conditions—because giving food is giving dignity.

Shifts available are Tuesdays, Wednesdays & Thursdays:

	
9:00 AM to 1:00 PM

You will be placed where the need is the greatest that day (either the kitchen or warehouse)

We ask that you come dressed appropriately; please no open toed shoes. Volunteers under the age of 16 are welcome with a parent or guardian.

2026-12-10 | 9:00 AM - 1:00 PM

Location: Phoenix, AZ, 85015

Volunteers still needed: 2`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fG4A8MAK",date:"2026-12-10"},{name:"Adaptive Pickleball- Coach/Unified Partner (Referral)",description:`Dates: Thursdays, November 5, 2026 - January 28, 2027 + Tournament on Saturday, January 30, 2027

Location: Mesa Tennis & Pickleball Center - 4125 E McKellips Rd, Mesa, AZ 85215

	
5pm-6pm (Youth)

	
6pm-7pm (Adult – Beginner)

	
7pm-8pm (Adult – Intermediate)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics pickleball competitions. The youth and adult beginner sessions focus on learning pickleball skills, while the adult intermediate session will mainly focus on game play.

Job Description:

	
Coach: will be at practices and if available, play as a Unified Partner in the Special Olympics Pickleball Competition

	
Unified Partner: commit to attending 2-3 practices in January and play in the Special Olympics Pickleball Competition. Must have prior pickleball playing experience and knowledge of pickleball rules

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches in running a court or run a court independently if needed with the guidance of a head coach

	
Gathering balls for each court throughout practice

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting:

	
Volunteers: 1-5

	
Coaches: 2-5

	
Unified Partners: 5-10

Click express interest below to be redirected to our volunteer application.

2026-12-10 | 5:00 PM - 8:00 PM

Location: Mesa, AZ, 85205

Volunteers still needed: 5`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009filgbMAA",date:"2026-12-10"},{name:"Game Night at MANA House",description:`Bring your A-game for this fun social event at MANA House, a peer-support organization of homeless and formerly homeless veterans! Volunteers will facilitate Bingo for the Veterans residing at the facility. Join us to help bring joy to those who have valiantly served our country.

The minimum age for this volunteer opportunity is 18.

2026-12-10 | 6:00 PM - 7:30 PM

Location: Phoenix, AZ, 85009

Volunteers still needed: 2`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00008jt28FMAQ",date:"2026-12-10"},{name:"Morning Kitchen Crew at St. Vincent de Paul",description:`We need your help to prepare and clean up as we create over 4,000 meals in the St. Vincent de Paul kitchen! No kitchen experience necessary.

There will be gloves provided. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved shirts (no tank tops or sleeveless shirts).

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 9 with a parent or guardian. All volunteers under the age of 14 must be accompanied by a parent/guardian. Volunteers ages 14 through 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in at the Main Campus, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-11 | 6:30 AM - 9:00 AM

Location: Phoenix, AZ, 85003

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blHxMQI",date:"2026-12-11"},{name:"State Softball Competition in Peoria-MULTIPLE SHIFTS  (Referral)",description:`Join Special Olympics Arizona for State Softball in Peoria!

 

Volunteers are needed for event support to keep the competition running smoothly and scorekeeping!

 

Please click 'Express Interest' below to move forward. 

 

We have a new volunteer registration system so please email volunteer@specialolympicsarizona.org for questions or assistance getting registered.

2026-12-11 | 8:45 AM - 9:00 PM

Location: Peoria, AZ, 85383

Volunteers still needed: 28`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00008EF4VWMA1",date:"2026-12-11"},{name:"Community Market (Referral)",description:`Come join YWCA Metropolitan Phoenix at our monthly Community Market food distribution! In partnership with St. Mary's Food Bank, we are able to distribute fresh produce, pantry essentials and household goods to community members. 

As we are in our hotter months, we want to limit folks' time outdoors. We will be conducting this Community Market as a walk-up market. Participants will check in at the table and then volunteers will help bring food boxes to the cars.

Some things to note:

	
You will be mostly indoors for assembly of the food packages. However, we will be walking between inside and outside to deliver the food to participants. Make sure you are protected from the sun.

	
Sneakers or comfortable closed-toe shoes required. 

	
If you have it, wear persimmon orange or YWCA gear.

	
YWCA shirts will be available for a donation of $20, but are not required

	
Water and snacks will be provided.

	
Breaks are encouraged all day.

	
Volunteers are allowed to take food from the market only after community members have been served. Please do not take any of the food until a YWCA team member has let you know it is okay.

2026-12-11 | 9:00 AM - 1:00 PM

Location: Glendale, AZ, 85302

Volunteers still needed: 10`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00008E8c67MAB",date:"2026-12-11"},{name:"Lunch Service at St. Vincent de Paul- Phoenix Dining Room",description:`Those who are experiencing homelessness and food insecurity do not know where or when their next meal is coming. SVdP’s dining rooms around the Valley are thriving places where these individuals can come not only for a hot, nutritious meal and a smile, but to find supportive wrap-around services such as shelter, clothing, medical attention, and housing services. Volunteers create an experience many of us take for granted, an opportunity to feel welcome and part of a family.

Our dining room volunteers create a warm and welcoming environment and assist with tasks that include, but are not limited to dining room set up, guest greeting, serving, bussing tables, waiting on tables, washing dishes, dining room clean-up, and assisting with the distribution of clothing and supplies to our dining room guests.

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 16. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-11 | 10:00 AM - 1:30 PM

Location: Phoenix, AZ, 85007

Volunteers still needed: 3`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009iBIAPMA4",date:"2026-12-11"},{name:"Evening Meal Service at St. Vincent de Paul- Phoenix Dining Room",description:`Those who are experiencing homelessness and food insecurity do not know where or when their next meal is coming. SVdP’s dining rooms around the Valley are thriving places where these individuals can come not only for a hot, nutritious meal and a smile, but to find supportive wrap-around services such as shelter, clothing, medical attention, and housing services. Volunteers create an experience many of us take for granted, an opportunity to feel welcome and part of a family.

Our dining room volunteers create a warm and welcoming environment and assist with tasks that include, but are not limited to dining room set up, guest greeting, serving, bussing tables, waiting on tables, washing dishes, dining room clean-up, and assisting with the distribution of clothing and supplies to our dining room guests.

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 16. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-11 | 3:00 PM - 6:00 PM

Location: Phoenix, AZ, 85007

Volunteers still needed: 0`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009iHNf0MAG",date:"2026-12-11"},{name:"State Softball Competition in Peoria-MULTIPLE SHIFTS  (Referral)",description:`Join Special Olympics Arizona for State Softball in Peoria!

 

Volunteers are needed for event support to keep the competition running smoothly and scorekeeping!

 

Please click 'Express Interest' below to move forward. 

 

We have a new volunteer registration system so please email volunteer@specialolympicsarizona.org for questions or assistance getting registered.

2026-12-12 | 7:30 AM - 6:00 PM

Location: Peoria, AZ, 85383

Volunteers still needed: 28`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00008EF4VZMA1",date:"2026-12-12"},{name:"Nature Nurturers at Escalante Community Garden",description:`The Escalante Community Garden is a garden that follows a communal model with healthy growing practices. A portion of the garden’s harvest is given to Tempe Community Action Agency's Food Pantry to supplement emergency food boxes. The garden features a children's area, as well as a desert and herb garden.

Volunteers will help care for the garden. Duties may include weeding, planting, pruning, and harvesting!Please wear closed-toe shoes, and clothes that can get dirty. Bring SPF and water!

The minimum age for this volunteer opportunity is 8 with a parent or guardian. All Volunteers under the age of 16 must be accompanied by a parent/guardian. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

The map below shows the best way to enter the garden off River Dr.

2026-12-12 | 8:00 AM - 11:00 AM

Location: Tempe, AZ, 85281

Volunteers still needed: 5`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009UHXc6MAH",date:"2026-12-12"},{name:"Community Garden Workers with Keep Phoenix Beautiful",description:`Keep Phoenix Beautiful envisions a vibrant Phoenix where each neighborhood is a healthy, beautiful place to live. Every day, Keep Phoenix Beautiful provides tools to empower our diverse communities to improve overall quality of life.

Spend your morning at KPB's Pierson Street Garden and help maintain and enhance this amazing resource for the local community! Volunteers will help with a variety of tasks which may include planting flowers & produce, building compost bins, revamping the chicken coop, painting tables and garden beds, spreading mulch, clearing trash, and removing weeds. Lighter duties may include organizing the barn, wiping down recycling bins, folding t-shirts, organizing gloves, and prepping cleanup kits.

Please wear sturdy closed-toe shoes, and comfy clothes that can get dirty. Bring SPF and a hat. Water and snacks will be provided on site, but bringing water is always recommended!

Please park behind the garden in the Metro Light Rail – Park and Ride parking lot and enter through the gate at the back entrance of the garden!

The minimum age for this volunteer opportunity is 7 with a parent or guardian. All Volunteers under the age of 16 must be accompanied by a parent/guardian. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

2026-12-12 | 8:00 AM - 10:00 AM

Location: Phoenix, AZ, 85015

Volunteers still needed: 0`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00008mYr3nMAC",date:"2026-12-12"},{name:"Community Crafters at HandsOn Greater Phoenix",description:`Bring the family to this fun and engaging volunteer event at the HandsOn Greater Phoenix office in Mesa! Each month, volunteers will be doing crafty projects to benefit our nonprofit partners. Whether it's creating fleece capes for foster kids, making no-sew blankets for Veterans, or decorating canvas bags/bookmarks to supplement our kitted projects for youth, we'll have an activity for you to get creative for a cause!

The minimum age for participation is 6. All Volunteers under the age of 16 must be accompanied by a parent/guardian. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child/children, please email the opportunity coordinator listed below and ask to reserve a guest slot(s). Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

2026-12-12 | 10:00 AM - 11:30 AM

Location: Mesa, AZ, 85204

Volunteers still needed: 14`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00008pLmU6MAK",date:"2026-12-12"},{name:"Afternoon Sort and Pack at St. Mary&#39;s Food Bank - Phoenix",description:`Bring your helping hands to sort, pack, and distribute food that will go to other nonprofits and families in crisis at St. Mary's Food Bank Alliance. You will have a blast meeting new people while working the assembly line!

St. Mary's Food Bank is always in need of donations. Items such as cereal, canned goods, packages of bottled water, sports drinks, as well as dog and cat food are greatly appreciated. Feel free to bring donations with you to the project.

Due to health codes and safety reasons, a volunteer dress code is in effect. Volunteers MUST wear:

 

	
Closed Toe Shoes (sneakers or boots only)

	
Shirts need to be short or long sleeved (No tank tops, spaghetti straps, sleeveless,  midriff or low-cut tops)

	
Pants, jeans preferred.  Shorts are okay at a respectable length. (Must be no shorter than 7” above the knee).

The minimum age for this volunteer opportunity is 12 with a parent or guardian. All Volunteers under the age of 16 must be accompanied by a parent/guardian. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

To speed up the check-in process all volunteers can create an account by clicking the link below. 

Upon arrival, volunteers first need to check in with the Volunteer Leader listed below and sign our check-in sheet, then sign in on St. Mary's tablets to acknowledge the waiver and designate the company/organization you are associated with (HandsOn Greater Phoenix). 

http://stmarysfoodbank.volunteerhub.com/

	
Create account. 

	
Affiliate yourself with HandsOn Greater Phoenix under company name (list is not alphabetized)

	
Sign up for the shift.

	
Please note that all volunteers will need to be affiliated with group name to sign up and view the shift.

New volunteers under 18 attending the project without an adult must complete this waiver of liability for St. Mary's Food Bank Alliance and bring it with them to the project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

2026-12-12 | 12:00 PM - 2:00 PM

Location: Phoenix, AZ, 85009

Volunteers still needed: 0`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00008WxXpTMAV",date:"2026-12-12"},{name:"From the Ground Up: Volunteer Day at the Ranch (Referral)",description:`Join us for a meaningful day of giving back at Wildcat Ranch Phoenix! This in-person volunteer event is a wonderful opportunity to roll up your sleeves, enjoy the outdoors, and make a direct impact on the ranch and the horses who call it home.

Volunteers will work together on a variety of hands-on projects, including fence repairs, stall cleaning and refreshing, barn organization, and general facility beautification. These improvements help create a safer, more welcoming environment for our horses and the individuals who participate in our therapy programs.

No ranch experience is necessary—whether you’re a seasoned ranch hand or simply eager to help, your time and effort truly make a difference. Connect with nature, meet fellow community members, and be part of something meaningful.

2026-12-13 | 7:00 AM - 10:00 AM

Location: PHOENIX, AZ, AZ, 85042

Volunteers still needed: 50`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00008oaIC8MAM",date:"2026-12-13"},{name:"Pick Your Time -10-Minute Opportunity! Chilled Water Station Stewards Roosevelt",description:`PICK YOUR DAY & TIME! This is a 10-minute, independent, flexible, micro-volunteering opportunity!

The City of Phoenix is on a mission to create a sustainable network of chilled drinking water stations in high-density areas of the City, adapting innovative technologies to respond to rising urban temperatures.

The success of these chilled drinking water stations depends on public use- which means keeping them clean and inviting! Take 10 minutes, 1-2 times during the week you sign-up for, to help monitor and clean the drinking station at the Roosevelt Mini Park. Simply check the water temperature & water flow and wipe down the unit!

Do you walk by the mini park every morning? Do you ride your bike down Roosevelt Row once a week? This quick and easy volunteer opportunity is flexible, so you can choose any day/time during the week you sign up for to stop by and conduct the cleaning. Cleaning supplies are located on site. Further instructions will be provided in your confirmation email.

Volunteers must be 16 years or older to sign up. All volunteers must email a signed waiver of liability linked here to benjamin.obrien@phoenix.gov prior to conducting the cleaning. The youth permission slip must also be completed for each youth even if they will be accompanied by an adult.

Be a part of an innovative and sustainable project that provides cool drinking water for Phonecians while reducing the use of plastic water bottles! Sign Up to adopt a week today!

Please note, this is an independent volunteer opportunity. The website will always reflect that one of two slots is filled. Please disregard this. If one spot is remaining, then we still need a volunteer to visit the water station 1-2 times that week. You will not work with another volunteer or meet anyone else on site.

2026-12-13 | 12:00 PM - 1:00 PM

Location: Phoenix, AZ, 85003

Volunteers still needed: 1`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009tTzyQMAS",date:"2026-12-13"},{name:"Pick Your Time-10-Minute Opportunity! Chilled Water Station Stewards Desert West",description:`PICK YOUR DAY & TIME! This is a 10-minute, independent, flexible, micro-volunteering opportunity!

The City of Phoenix is on a mission to create a sustainable network of chilled drinking water stations in high-density areas of the City, adapting innovative technologies to respond to rising urban temperatures.

The success of these chilled drinking water stations depends on public use- which means keeping them clean and inviting! Take 10 minutes, 1-2 times during the week you sign-up for, to help monitor and clean the two drinking stations at Desert West Park. Simply check the water temperature & water flow and wipe down the units!

Do you live close to Desert West Park? Do you walk your dog or ride your bike there once or twice a week? This quick and easy volunteer opportunity is flexible, so you can choose any day/time during the week you sign up for to stop by and conduct the cleanings. Cleaning supplies are located on site. Further instructions will be provided in your confirmation email.

Volunteers must be 16 years or older to sign up. All volunteers must email a signed waiver of liability linked here to benjamin.obrien@phoenix.gov prior to conducting the cleaning. The youth permission slip must also be completed for each youth even if they will be accompanied by an adult.

Be a part of an innovative and sustainable project that provides cool drinking water for Phonecians while reducing the use of plastic water bottles! Sign Up to adopt a week today!

Please note, this is an independent volunteer opportunity. The website will always reflect that one of two slots is filled. Please disregard this. If one spot is remaining, then we still need a volunteer to visit the water station 1-2 times that week. You will not work with another volunteer or meet anyone else on site.

2026-12-13 | 12:00 PM - 1:00 PM

Location: Phoenix, AZ, 85035

Volunteers still needed: 1`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009tUkMCMA0",date:"2026-12-13"},{name:"Pick Your Time -10-Minute Opportunity! Chilled Water Station Stewards-Lindo Park",description:`PICK YOUR DAY & TIME! This is a 10-minute, independent, flexible, micro-volunteering opportunity!

The City of Phoenix is on a mission to create a sustainable network of chilled drinking water stations in high-density areas of the City, adapting innovative technologies to respond to rising urban temperatures.

The success of these chilled drinking water stations depends on public use- which means keeping them clean and inviting! Take 10 minutes, 1-2 times during the week you sign-up for, to help monitor and clean the drinking station at Lindo Park. Simply check the water temperature & water flow and wipe down the units!

Do you live close to Lindo Park? Do you walk your dog or ride your bike there once or twice a week? This quick and easy volunteer opportunity is flexible, so you can choose any day/time during the week you sign up for to stop by and conduct the cleanings. Cleaning supplies are located on site. Further instructions will be provided in your confirmation email.

Volunteers must be 16 years or older to sign up. All volunteers must email a signed waiver of liability linked here to benjamin.obrien@phoenix.gov prior to conducting the cleaning. The youth permission slip must also be completed for each youth even if they will be accompanied by an adult.

Be a part of an innovative and sustainable project that provides cool drinking water for Phonecians while reducing the use of plastic water bottles! Sign Up to adopt a week today!

Please note, this is an independent volunteer opportunity. The website will always reflect that one of two slots is filled. Please disregard this. If one spot is remaining, then we still need a volunteer to visit the water station 1-2 times that week. You will not work with another volunteer or meet anyone else on site.

2026-12-13 | 12:00 PM - 1:00 PM

Location: Phoenix, AZ, 85041

Volunteers still needed: 1`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009tTwUUMA0",date:"2026-12-13"},{name:"Morning Kitchen Crew at St. Vincent de Paul",description:`We need your help to prepare and clean up as we create over 4,000 meals in the St. Vincent de Paul kitchen! No kitchen experience necessary.

There will be gloves provided. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved shirts (no tank tops or sleeveless shirts).

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 9 with a parent or guardian. All volunteers under the age of 14 must be accompanied by a parent/guardian. Volunteers ages 14 through 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in at the Main Campus, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-14 | 6:30 AM - 9:00 AM

Location: Phoenix, AZ, 85003

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blHyMQI",date:"2026-12-14"},{name:"Pick Your Time -10-Minute Opportunity! Chilled Water Station Stewards-Grant Park",description:`PICK YOUR DAY & TIME! This is a 10-minute, independent, flexible, micro-volunteering opportunity!

The City of Phoenix is on a mission to create a sustainable network of chilled drinking water stations in high-density areas of the City, adapting innovative technologies to respond to rising urban temperatures.

The success of these chilled drinking water stations depends on public use- which means keeping them clean and inviting! Take 10 minutes, 1-2 times during the week you sign-up for, to help monitor and clean the drinking station at Grant Park. Simply check the water temperature & water flow and wipe down the units!

Do you live close to Grant Park? Do you walk your dog or ride your bike there once or twice a week? This quick and easy volunteer opportunity is flexible, so you can choose any day/time during the week you sign up for to stop by and conduct the cleanings. Cleaning supplies are located on site. Further instructions will be provided in your confirmation email.

Volunteers must be 16 years or older to sign up. All volunteers must email a signed waiver of liability linked here to benjamin.obrien@phoenix.gov prior to conducting the cleaning. The youth permission slip must also be completed for each youth even if they will be accompanied by an adult.

Be a part of an innovative and sustainable project that provides cool drinking water for Phonecians while reducing the use of plastic water bottles! Sign Up to adopt a week today!

Please note, this is an independent volunteer opportunity. The website will always reflect that one of two slots is filled. Please disregard this. If one spot is remaining, then we still need a volunteer to visit the water station 1-2 times that week. You will not work with another volunteer or meet anyone else on site.

2026-12-14 | 12:00 PM - 1:00 PM

Location: Phoenix, AZ, 85003

Volunteers still needed: 1`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009tURwIMAW",date:"2026-12-14"},{name:"Pick Your Time-10-Minute Opportunity! Chilled Water Station Stewards-Cave Creek",description:`PICK YOUR DAY & TIME! This is a 10-minute, independent, flexible, micro-volunteering opportunity!

The City of Phoenix is on a mission to create a sustainable network of chilled drinking water stations in high-density areas of the City, adapting innovative technologies to respond to rising urban temperatures.

The success of these chilled drinking water stations depends on public use- which means keeping them clean and inviting! Take 10 minutes, 1-2 times during the week you sign-up for, to help monitor and clean the drinking station at Lindo Park. Simply check the water temperature & water flow and wipe down the units!

Do you live close to Cave Creek-Larkspur Park? Do you walk your dog or ride your bike there once or twice a week? This quick and easy volunteer opportunity is flexible, so you can choose any day/time during the week you sign up for to stop by and conduct the cleanings. Cleaning supplies are located on site. Further instructions will be provided in your confirmation email.

Volunteers must be 16 years or older to sign up. All volunteers must email a signed waiver of liability linked here to benjamin.obrien@phoenix.gov prior to conducting the cleaning. The youth permission slip must also be completed for each youth even if they will be accompanied by an adult.

Be a part of an innovative and sustainable project that provides cool drinking water for Phonecians while reducing the use of plastic water bottles! Sign Up to adopt a week today!

Please note, this is an independent volunteer opportunity. The website will always reflect that one of two slots is filled. Please disregard this. If one spot is remaining, then we still need a volunteer to visit the water station 1-2 times that week. You will not work with another volunteer or meet anyone else on site.

2026-12-14 | 12:00 PM - 1:00 PM

Location: Phoenix, AZ, 85029

Volunteers still needed: 1`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009tSufqMAC",date:"2026-12-14"},{name:"Morning Kitchen Crew at St. Vincent de Paul",description:`We need your help to prepare and clean up as we create over 4,000 meals in the St. Vincent de Paul kitchen! No kitchen experience necessary.

There will be gloves provided. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved shirts (no tank tops or sleeveless shirts).

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 9 with a parent or guardian. All volunteers under the age of 14 must be accompanied by a parent/guardian. Volunteers ages 14 through 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in at the Main Campus, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-15 | 6:30 AM - 9:00 AM

Location: Phoenix, AZ, 85003

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blHzMQI",date:"2026-12-15"},{name:"Nutrition Program Volunteer (Referral)",description:`Advance Community's Nutrition Program offers 2 separate volunteer opportunities. Our first program, Stove to Table delivers healthy, made from scratch meals for seniors living in subsidized housing in Maricopa County. This population experiences disproportionately high levels of food insecurity and chronic illness and our hot, fresh meals go a long way to help ease this burden and improve their quality of life. 

Each week we prepare and individually package over 500 meals for delivery in our kitchen. We rely on volunteers to help us prepare large quantities of ingredients, fresh fruits, and vegetables; as well as package meals and clean the kitchen at the end of a meal.

Our second program is Mercado Fresh where we provide monthly nutritious food boxes to individuals facing food insecurity and chronic health conditions—because giving food is giving dignity.

Shifts available are Tuesdays, Wednesdays & Thursdays:

	
9:00 AM to 1:00 PM

You will be placed where the need is the greatest that day (either the kitchen or warehouse)

We ask that you come dressed appropriately; please no open toed shoes. Volunteers under the age of 16 are welcome with a parent or guardian.

2026-12-15 | 9:00 AM - 1:00 PM

Location: Phoenix, AZ, 85015

Volunteers still needed: 3`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fG43XMAS",date:"2026-12-15"},{name:"HeARTsy (Peoria) Art Class Volunteer Adaptive Adults (Referral)",description:`During COVID, in 2020, Heartsy started working with adaptive adults with disabilities here in AZ including the Arc of Tempe, Tempe Pathway to Work, Treasure House and city park and recreation groups in Peoria, Surprise, Mesa, and Phoenix.  We love to have FUN so bring your silly side, your best sence of humor and a joke or two if that's your style! EVERYONE IS ACCEPTED HERE! 

After 4 years of experience specifically teaching this special group of individuals, we know their attention span, we know what arts materials they are able to safely manipulate and how to keep them moving successfully through a 2 hour program. ( While laughing, smiling, and having FUN!) 

As a volunteer in the classroom we sometimes have a student who would benefit from one on one assistance. No arts experience is necessary, just patience, kindness and a smile.

These students have a variety of intellectual, physical and mental disabilities. They sometimes find it hard to fit into a typical public group arts class and therefore need a special program, such as this, which is catered to their special style of learning. You will be AMAZED at what they create! 

We are looking for (5) volunteers MAXIMUM to help us in class. Verifying by phone is mandatory to confirm your enrollment for this class. Please call Tina upon registration at 651-334-3997. Let's meet outside in the parking lot or at the front door 15 minutes early ( I often could use a helping hand carrying materials inside.) Please wait there until we arrive as we are often coming from other classes/locations and timing is a bit flexible within 10-15 minutes. 

The minimum age for this volunteer opportunity is 16 with a parent/guardian. Please let us know if you plan to bring a child under the age of 18.

This is a casual, relaxed atmosphere. Please wear comfortable close-toed shoes, and feel free to wear jeans and a solid black T-shirt so the students know who Heartsy helpers are. (Please no shirts with words on them as they are distracting to this population) 

If you have questions, please call or email Tina Ferguson @ (651) 334-3997 or Tina@beHeARTsy.com

Please note: We are generally not reachable the day of class, during class time or in transit to classes. Questions or comments must be emailed or texted to Tina 24 hours in advance. Pleasr respect our prep time.

Thank you so much for your support! Your assistance in our classes or at 3rd Monday art material preparation day has been absolutely key to our success as a volunteer based NonProfit 501.c3 organization.

2026-12-15 | 10:30 AM - 12:30 PM

Location: Peoria, AZ, 85345

Volunteers still needed: 5`,link:"https://www.handsonphoenix.org/opportunity/a0CUi000099yXx7MAE",date:"2026-12-15"},{name:"HeARTsy (Peoria) Art Class Volunteer-Senior Citizens (Referral)",description:`HeARTsy's Executive director, artist and architect, Tina Ferguson, has worked with Seniors since 2009 when she closed her Architectural Fitm to start a for profit arts education business inspired by her own Nana after her grandfathers unexpected death.  Before COVID, Artsy Smartsy was Minnesota and Arizonas largest Senior arts education provider specializing in the fine arts education of seniors with Alzheimer's, Dementia and Parkinson's Disease. She won the Phoenix Major's Art Award in 2018 for her work with these populations. 

 

Because many low income senior communities in Phoenix could not afford arts classes, Tina founded a non profit 501.C3 in 2018 and Heartsy has now taught classes specifically dedicated to this population in Scottsdale, Phoenix, Peoria, Surprise, Tempe and Sun Lakes! 

Each class teaches different arts mediums including clay, decoupage, weaving, alcohol inks, silk and glass painting, puzzle and umbrella painting and so much more! 

We love to have FUN so bring your silly side, your best sence of humor and a joke or two if that's your style! EVERYONE IS ACCEPTED HERE! 

After 15 total years of experience specifically teaching this special group of individuals, we know their attention span, we know what arts materials they are able to safely manipulate and how to keep them moving successfully through a 2 hour program. ( While laughing, singing, smiling, and having FUN!) 

As a volunteer in the classroom we sometimes have a student who would benefit from one on one assistance. No arts experience is necessary, just patience, kindness and a smile.

These senior students' art abilities vary from independent seniors to those with a care giver and significant cognitive decline (Alzheimer's and Parkinson's Disease). They sometimes find it hard to fit into a typical public group arts class and therefore need a special program, such as this, which is catered to their special style of learning. You will be AMAZED at what they create! 

We are looking for (5) volunteers MAXIMUM to help us in class. Verifying by phone is mandatory to confirm your enrollment for this class. Please call Tina upon registration at 651-334-3997. This is our second class in Peoria on this day (please feel free to volunteer for our adaptive arts class which starts at 12:30-2) so please come in and the staff at the front desk will direct you to our classroom. (I park on the West side of the building by the little park and can always use a helping hand loading up after class if you'd like to park on that side as well!)

The minimum age for this volunteer opportunity is 16 with a parent/guardian. Please let us know if you plan to bring a child under the age of 18.

This is a casual, relaxed atmosphere. Please wear comfortable close-toed shoes, and feel free to wear jeans and a solid black T-shirt so the students know who Heartsy helpers are. (Please no shirts with words on them as they are distracting to this population) 

If you have questions, please call or email Tina Ferguson @ (651) 334-3997 or Tina@beHeARTsy.com

Please note: We are generally not reachable the day of class, during class time or in transit to classes. Questions or comments must be emailed or texted to Tina 24 hours in advance. Pleasr respect our prep time.

Thank you so much for your support! Your assistance in our classes or at 3rd Monday art material preparation day has been absolutely key to our success as a volunteer based NonProfit 501.c3 organization.

2026-12-15 | 12:45 PM - 2:45 PM

Location: Peoria, AZ, 85345

Volunteers still needed: 5`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009A39u5MAB",date:"2026-12-15"},{name:"Adaptive Cheer (Referral)",description:`Dates: Tuesdays, December 1, 2026-March 2, 2027

Location: Jefferson Recreation Center - 120 S Jefferson Ave, Mesa, AZ 85208

	
6:30pm-7:30pm (Youth)

	
7:30pm-8:30pm (Adult)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics cheer competitions. Participants are placed on teams based on age and ability to practice cheer routines for competitions.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Practice the cheer routines with the athletes and help participants who are struggling with the choreography

	
Be encouraging and cheer on participants while they practice!

	
Experience is cheer, dance, gymnastics or another related area is preferred

Volunteer Number Requesting: 1-4

Please click express interest to be redirected to our volunteer application.

2026-12-15 | 6:30 PM - 8:30 PM

Location: Mesa, AZ, 85208

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fhoWtMAI",date:"2026-12-15"},{name:"Morning Kitchen Crew at St. Vincent de Paul",description:`We need your help to prepare and clean up as we create over 4,000 meals in the St. Vincent de Paul kitchen! No kitchen experience necessary.

There will be gloves provided. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved shirts (no tank tops or sleeveless shirts).

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 9 with a parent or guardian. All volunteers under the age of 14 must be accompanied by a parent/guardian. Volunteers ages 14 through 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in at the Main Campus, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-16 | 6:30 AM - 9:00 AM

Location: Phoenix, AZ, 85003

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blI0MQI",date:"2026-12-16"},{name:"HeARTsy (Phoenix) Art Class Volunteer-Adaptive Adults (Referral)",description:`During COVID, in 2020, Heartsy started working with adaptive adults with disabilities here in AZ including the Arc of Tempe, Tempe Pathway to Work, Treasure House and city park and recreation groups in Peoria, Surprise, Mesa, and Phoenix.  We love to have FUN so bring your silly side, your best sence of humor and a joke or two if that's your style! EVERYONE IS ACCEPTED HERE! 

After 6 years of experience specifically teaching this special group of individuals, we know their attention span, we know what arts materials they are able to safely manipulate and how to keep them moving successfully through a 2 hour program. ( While laughing, smiling, and having FUN!) 

As a volunteer in the classroom we sometimes have a student who would benefit from one on one assistance. No arts experience is necessary, just patience, kindness and a smile.

These students have a variety of intellectual, physical and mental disabilities. They sometimes find it hard to fit into a typical public group arts class and therefore need a special program, such as this, which is catered to their special style of learning. You will be AMAZED at what they create! 

We are looking for (5) volunteers MAXIMUM to help us in class. Verifying by email is mandatory to confirm your enrollment for this class. Let's meet outside in the parking lot or at the front door 15 minutes early ( I often could use a helping hand carrying materials inside.) Please wait there until we arrive as we are often coming from other classes/locations and timing is a bit flexible within 10-15 minutes. 

The minimum age for this volunteer opportunity is 16 with a parent/guardian. Please let us know if you plan to bring a child under the age of 18.

This is a casual, relaxed atmosphere. Please wear comfortable close-toed shoes, and feel free to wear jeans and a solid black T-shirt so the students know who Heartsy helpers are. (Please no shirts with words on them as they are distracting to this population) 

If you have questions, please email Tina Ferguson @ Tina@beHeARTsy.com

Please note: We are generally not reachable the day of class, during class time or in transit to classes. Questions or comments must be emailed or texted to Tina 24 hours in advance. Pleasr respect our prep time.

Thank you so much for your support! Your assistance in our classes or at 3rd Monday art material preparation day has been absolutely key to our success as a volunteer based NonProfit 501.c3 organization.

2026-12-16 | 9:45 AM - 11:45 AM

Location: Phoenix, AZ, 85042

Volunteers still needed: 5`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009A3oluMAB",date:"2026-12-16"},{name:"HeARTsy (Phoenix) Art Class Volunteer - Senior Citizens (Referral)",description:`-

2026-12-16 | 12:00 PM - 2:00 PM

Location: Phoenix, AZ, 85042

Volunteers still needed: 5`,link:"https://www.handsonphoenix.org/opportunity/a0CUi000099vpIgMAI",date:"2026-12-16"},{name:"HeARTsy (Tempe) Art Class Volunteer - Adaptive Adults (Referral)",description:`During COVID, in 2020, Heartsy started working with adaptive adults with disabilities here in AZ including the Arc of Tempe, Tempe Pathway to Work, Treasure House and city park and recreation groups in Peoria, Surprise, Mesa, and Phoenix.  We love to have FUN so bring your silly side, your best sence of humor and a joke or two if that's your style! EVERYONE IS ACCEPTED HERE! 

After 4 years of experience specifically teaching this special group of individuals, we know their attention span, we know what arts materials they are able to safely manipulate and how to keep them moving successfully through a 2 hour program. ( While laughing, smiling, and having FUN!) 

As a volunteer in the classroom we sometimes have a student who would benefit from one on one assistance. No arts experience is necessary, just patience, kindness and a smile.

These students have a variety of intellectual, physical and mental disabilities. They sometimes find it hard to fit into a typical public group arts class and therefore need a special program, such as this, which is catered to their special style of learning. You will be AMAZED at what they create! 

We are looking for (5) volunteers MAXIMUM to help us in class. Verifying by phone is mandatory to confirm your enrollment for this class. Please call Tina upon registration at 651-334-3997. Let's meet outside in the parking lot or at the front door 15 minutes early ( I often could use a helping hand carrying materials inside.) Please wait there until we arrive as we are often coming from other classes/locations and timing is a bit flexible within 10-15 minutes. 

The minimum age for this volunteer opportunity is 16 with a parent/guardian. Please let us know if you plan to bring a child under the age of 18.

This is a casual, relaxed atmosphere. Please wear comfortable close-toed shoes, and feel free to wear jeans and a solid black T-shirt so the students know who Heartsy helpers are. (Please no shirts with words on them as they are distracting to this population) 

If you have questions, please call or email Tina Ferguson @ (651) 334-3997 or Tina@beHeARTsy.com

Please note: We are generally not reachable the day of class, during class time or in transit to classes. Questions or comments must be emailed or texted to Tina 24 hours in advance. Pleasr respect our prep time.

Thank you so much for your support! Your assistance in our classes or at 3rd Monday art material preparation day has been absolutely key to our success as a volunteer based NonProfit 501.c3 organization.

2026-12-16 | 6:00 PM - 8:00 PM

Location: Tempe, AZ, 85281

Volunteers still needed: 5`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009A3vaUMAR",date:"2026-12-16"},{name:"Adaptive Basketball - Youth (Referral)",description:`Dates: Wednesdays, December 2, 2026 – March 3, 2027

Location: Jefferson Recreation Center - 120 S Jefferson Ave, Mesa, AZ 85208

	
6pm-7pm (Ages 6-11)

	
7pm-8pm (Ages 12-15)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions. Participants are placed in groups to practice various basketball skills and play basketball games.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches or independently coach a group on a specific basketball skill

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting: 1-4

Additional committed volunteer option- Unified Partner:

 

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions and play with non-disabled peers. Participants practice various basketball drills and play basketball games with teammates. Beginning in February, teams will play games with other cities instead of practice. Games are typically held on Monday or Wednesday nights in either Tempe or Chandler.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Attend and participate in basketball practices

	
Learn rules of a Unified Partner in Special Olympics basketball games

	
Play in local and Special Olympics competitions/games

	
Prior experience in playing basketball and knowledge of general basketball rules is required

Volunteer Number Requesting: 1-4

Please express interest below to be redirected to our volunteer application.

2026-12-16 | 6:00 PM - 8:00 PM

Location: Mesa, AZ, 85208

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009flBASMA2",date:"2026-12-16"},{name:"Adaptive Basketball- Adult (Referral)",description:`Dates: Wednesdays, December 2, 2026 – March 3, 2027

Location: Eagles Community Center – 828 E Broadway Rd, Mesa, AZ 85204

	
Volunteer time will depend on team but they either practice between 6pm-7pm or 7pm-8pm

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions. Participants are placed in teams to practice various basketball skills and play basketball games. Beginning end of January, teams will play games with other cities instead of practice.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches or independently coach a group on specific basketball skills

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting: 1-4

Please click express interest below to be redirected to our volunteer application.

2026-12-16 | 6:00 PM - 8:00 PM

Location: Mesa, AZ, 85204

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fkzqhMAA",date:"2026-12-16"},{name:"Morning Kitchen Crew at St. Vincent de Paul",description:`We need your help to prepare and clean up as we create over 4,000 meals in the St. Vincent de Paul kitchen! No kitchen experience necessary.

There will be gloves provided. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved shirts (no tank tops or sleeveless shirts).

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 9 with a parent or guardian. All volunteers under the age of 14 must be accompanied by a parent/guardian. Volunteers ages 14 through 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in at the Main Campus, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-17 | 6:30 AM - 9:00 AM

Location: Phoenix, AZ, 85003

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blI1MQI",date:"2026-12-17"},{name:"El Rancho Del Sol Community Garden (Referral)",description:`Volunteers are one of the most powerful ways Local First Arizona mobilizes communities across the state. By supporting our food access and community initiatives, volunteers help connect residents to fresh, nourishing foods while creating welcoming spaces that celebrate local food and the people who grow, make and share it.

Depending on the season, volunteers will help with watering, weeding, planting, harvesting and general garden maintenance.

Volunteers should bring plenty of water, sun protection & gardening gloves (if you have them). Parking available in the lot behind the El Rancho Del Sol apartments or on the street (on Ashland, off Main Street). The garden is behind the dumpsters in the back of the parking lot, surrounded by an orange gate. You’ll be performing plant maintenance, composting and harvesting.

Shifts are the 1st and 3rd Thursday of each month.

Shift times vary with the seasons:

7 a.m. - 9 a.m. May - September

8 a.m. - 10 a.m. October - April

Located behind Del Sol Apartments

701 E Main St

Mesa, AZ 85203

To sign up, click express interest below and you will be redirected to our registration page!

2026-12-17 | 8:00 AM - 10:00 AM

Location: Mesa, AZ, 85203

Volunteers still needed: 10`,link:"https://www.handsonphoenix.org/opportunity/a0CUi000093rC84MAE",date:"2026-12-17"},{name:"HeARTsy (Phoenix) Art Class Volunteer-Adaptive Adults (Referral)",description:`During COVID, in 2020, Heartsy started working with adaptive adults with disabilities here in AZ including the Arc of Tempe, Tempe Pathway to Work, Treasure House and city park and recreation groups in Peoria, Surprise, Mesa, and Phoenix.  We love to have FUN so bring your silly side, your best sence of humor and a joke or two if that's your style! EVERYONE IS ACCEPTED HERE! 

After 6 years of experience specifically teaching this special group of individuals, we know their attention span, we know what arts materials they are able to safely manipulate and how to keep them moving successfully through a 2 hour program. ( While laughing, smiling, and having FUN!) 

As a volunteer in the classroom we sometimes have a student who would benefit from one on one assistance. No arts experience is necessary, just patience, kindness and a smile.

These students have a variety of intellectual, physical and mental disabilities. They sometimes find it hard to fit into a typical public group arts class and therefore need a special program, such as this, which is catered to their special style of learning. You will be AMAZED at what they create! 

We are looking for (5) volunteers MAXIMUM to help us in class. Verifying by email is mandatory to confirm your enrollment for this class. Let's meet outside in the parking lot or at the front door 15 minutes early ( I often could use a helping hand carrying materials inside.) Please wait there until we arrive as we are often coming from other classes/locations and timing is a bit flexible within 10-15 minutes. 

The minimum age for this volunteer opportunity is 16 with a parent/guardian. Please let us know if you plan to bring a child under the age of 18.

This is a casual, relaxed atmosphere. Please wear comfortable close-toed shoes, and feel free to wear jeans and a solid black T-shirt so the students know who Heartsy helpers are. (Please no shirts with words on them as they are distracting to this population) 

If you have questions, please email Tina Ferguson @ Tina@beHeARTsy.com

Please note: We are generally not reachable the day of class, during class time or in transit to classes. Questions or comments must be emailed or texted to Tina 24 hours in advance. Pleasr respect our prep time.

Thank you so much for your support! Your assistance in our classes or at 3rd Monday art material preparation day has been absolutely key to our success as a volunteer based NonProfit 501.c3 organization.

2026-12-17 | 9:45 AM - 11:45 AM

Location: Phoenix, AZ, 85042

Volunteers still needed: 5`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009A3x1CMAR",date:"2026-12-17"},{name:"Adaptive Pickleball- Coach/Unified Partner (Referral)",description:`Dates: Thursdays, November 5, 2026 - January 28, 2027 + Tournament on Saturday, January 30, 2027

Location: Mesa Tennis & Pickleball Center - 4125 E McKellips Rd, Mesa, AZ 85215

	
5pm-6pm (Youth)

	
6pm-7pm (Adult – Beginner)

	
7pm-8pm (Adult – Intermediate)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics pickleball competitions. The youth and adult beginner sessions focus on learning pickleball skills, while the adult intermediate session will mainly focus on game play.

Job Description:

	
Coach: will be at practices and if available, play as a Unified Partner in the Special Olympics Pickleball Competition

	
Unified Partner: commit to attending 2-3 practices in January and play in the Special Olympics Pickleball Competition. Must have prior pickleball playing experience and knowledge of pickleball rules

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches in running a court or run a court independently if needed with the guidance of a head coach

	
Gathering balls for each court throughout practice

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting:

	
Volunteers: 1-5

	
Coaches: 2-5

	
Unified Partners: 5-10

Click express interest below to be redirected to our volunteer application.

2026-12-17 | 5:00 PM - 8:00 PM

Location: Mesa, AZ, 85205

Volunteers still needed: 5`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009filgcMAA",date:"2026-12-17"},{name:"Morning Kitchen Crew at St. Vincent de Paul",description:`We need your help to prepare and clean up as we create over 4,000 meals in the St. Vincent de Paul kitchen! No kitchen experience necessary.

There will be gloves provided. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved shirts (no tank tops or sleeveless shirts).

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 9 with a parent or guardian. All volunteers under the age of 14 must be accompanied by a parent/guardian. Volunteers ages 14 through 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in at the Main Campus, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-18 | 6:30 AM - 9:00 AM

Location: Phoenix, AZ, 85003

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blI2MQI",date:"2026-12-18"},{name:"Garden Volunteers at Mesa Urban Farm",description:`The 3,000 square-foot Mesa Urban Farm provides about 500lbs of fresh produce monthly for St. Vincent de Paul's Mesa Dining Room. Spend your morning fertilizing soil, composting, planting, harvesting, and observing the produce that helps feed the local community. Please note, the dining room is adjacent to the farm. Clients who enjoy St. Vincent's daily meal services are likely to be present on site, many of whom are unsheltered.

Please wear Closed-toe shoes, and clothes that can get dirty. Bring SPF and a reusable water bottle. There are shade structures, but be prepared to be in the sun. An air-conditioned area is available if you need to cool off!

Please Note: Volunteers serving court-ordered hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 8 with a parent or guardian. All Volunteers under the age of 16 must be accompanied by a parent/guardian. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

2026-12-18 | 8:00 AM - 11:00 AM

Location: Mesa, AZ, 85210

Volunteers still needed: 9`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009yv3GmMAI",date:"2026-12-18"},{name:"Lunch Service at St. Vincent de Paul- Phoenix Dining Room",description:`Those who are experiencing homelessness and food insecurity do not know where or when their next meal is coming. SVdP’s dining rooms around the Valley are thriving places where these individuals can come not only for a hot, nutritious meal and a smile, but to find supportive wrap-around services such as shelter, clothing, medical attention, and housing services. Volunteers create an experience many of us take for granted, an opportunity to feel welcome and part of a family.

Our dining room volunteers create a warm and welcoming environment and assist with tasks that include, but are not limited to dining room set up, guest greeting, serving, bussing tables, waiting on tables, washing dishes, dining room clean-up, and assisting with the distribution of clothing and supplies to our dining room guests.

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 16. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-18 | 10:00 AM - 1:30 PM

Location: Phoenix, AZ, 85007

Volunteers still needed: 3`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009iGDeYMAW",date:"2026-12-18"},{name:"Chef&#39;s Night Off at HomeBase Surprise",description:`Roll up your sleeves and help chop, slice, and dice with love as you prepare and serve dinner for homeless youth and young adults (ages 18-26) at HomeBase Youth Services in Surprise. You can also help pack lunches that will be distributed throughout the week to homeless youth and young adults. Allow the busy chef to have a nice evening off.

Volunteers must wear closed-toe shoes, and long hair should be pulled back.

The minimum age for this project is 11 with a parent/guardian. All Volunteers under the age of 16 must be accompanied by a parent/guardian. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

2026-12-18 | 3:00 PM - 5:00 PM

Location: Surprise, AZ, 85378

Volunteers still needed: 1`,link:"https://www.handsonphoenix.org/opportunity/a0CUi000093Co2lMAC",date:"2026-12-18"},{name:"Evening Meal Service at St. Vincent de Paul- Phoenix Dining Room",description:`Those who are experiencing homelessness and food insecurity do not know where or when their next meal is coming. SVdP’s dining rooms around the Valley are thriving places where these individuals can come not only for a hot, nutritious meal and a smile, but to find supportive wrap-around services such as shelter, clothing, medical attention, and housing services. Volunteers create an experience many of us take for granted, an opportunity to feel welcome and part of a family.

Our dining room volunteers create a warm and welcoming environment and assist with tasks that include, but are not limited to dining room set up, guest greeting, serving, bussing tables, waiting on tables, washing dishes, dining room clean-up, and assisting with the distribution of clothing and supplies to our dining room guests.

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 16. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-18 | 3:00 PM - 6:00 PM

Location: Phoenix, AZ, 85007

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009iHTkVMAW",date:"2026-12-18"},{name:"December 2026 Monthly Park Cleanup and Stinknet Removal –Hayden Butte (Referral)",description:`Join Keep Tempe Beautiful on Saturday, December 19th to clean up Hayden Butte (A Mountain) and remove invasive stinknet.

We will be in the parking lot next to Mill and 3rd Street (281 S Mill Ave, Tempe, AZ 85281).

Here is more information on what we will be working on:

o Trash and litter removal

o Stinknet removal

If you need additional support in identifying stinknet, we recommend the iNaturalist app (press + to create a new observation, take a photo, then review suggestions). If you would like to support larger efforts to stop the spread, please report your findings on Stinknet.org (push the red button, input the details, then submit). Bring water, sunscreen, hat and gloves. Your time slot will start and end on time; we won’t ask you to stay longer. There is no minimum age to participate in this event and we will have staff on-site to sign any documents for community service requirements. 1 Hour Shifts – 3 Shifts in Total: 8am-9am, 9am-10am, 10am-11am. You are welcome to sign up for one session or multiple.

We are also looking for Day Chairs to assist in managing the event! Day Chairs are the lifeblood of our operations and are the first step to greater leadership opportunities within Keep Tempe Beautiful. Some of the things Day Chairs are tasked with are event setup, teardown, sign-in, sign-out, event raffles (if applicable), parking lot attendance, diverting trash from recyclables, photo/video taker, and more (these aren’t things that you choose; rather, everyone does a little of each depending where the needs are during the event)!

Click express interest below to be redirected to our sign up page!

2026-12-19 | 8:00 AM - 11:00 AM

Location: Tempe, AZ, 85281

Volunteers still needed: 20`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00006oU7ZZMA0",date:"2026-12-19"},{name:"Sort and Pack at St. Mary&#39;s Food Bank - Phoenix",description:`Bring your helping hands to sort, pack, and distribute food that will go to other nonprofits and families in crisis at St. Mary's Food Bank Alliance. You will have a blast meeting new people while working the conveyer belt!

St. Mary's Food Bank is always in need of donations. Items such as cereal, canned goods, packages of bottled water, sports drinks, as well as dog and cat food are greatly appreciated. Feel free to bring donations with you to the project.

Due to health codes and safety reasons, a volunteer dress code is in effect. Volunteers MUST wear:

 

	
Closed Toe Shoes (sneakers or boots only)

	
Shirts need to be short or long sleeved (No tank tops, spaghetti straps, sleeveless,  midriff or low-cut tops)

	
Pants, jeans preferred.  Shorts are okay at a respectable length. (Must be no shorter than 7” above the knee).

The minimum age for this volunteer opportunity is 12 with a parent or guardian. All Volunteers under the age of 16 must be accompanied by a parent/guardian. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

To speed up the check-in process all volunteers can create an account by clicking the link below. 

Upon arrival, volunteers first need to check in with the Volunteer Leader listed below and sign our check-in sheet, then sign in on St. Mary's tablets to acknowledge the waiver and designate the company/organization you are associated with (HandsOn Greater Phoenix). 

http://stmarysfoodbank.volunteerhub.com/

	
Create account. 

	
Affiliate yourself with HandsOn Greater Phoenix under company name (list is not alphabetized)

	
Sign up for the shift.

	
Please note that all volunteers will need to be affiliated with group name to sign up and view the shift.

New volunteers under 18 attending the project without an adult must complete this Waiver of Liability for St. Mary's Food Bank Alliance and bring it with them to the project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

2026-12-19 | 8:00 AM - 10:00 AM

Location: Phoenix, AZ, 85009

Volunteers still needed: 0`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00008WxWAEMA3",date:"2026-12-19"},{name:"The People&#39;s Garden (Referral)",description:`Volunteers are one of the most powerful ways Local First Arizona mobilizes communities across the state. By supporting our food access and community initiatives, volunteers help connect residents to fresh, nourishing foods while creating welcoming spaces that celebrate local food and the people who grow, make and share it.

Dig in at The People’s Garden, a thriving Central Phoenix space uplifting community growers and entrepreneurs while fostering environmental sustainability and connection.

Depending on the season, volunteers will help with:

	
Watering, weeding, planting and harvesting

	
Performing general garden maintenance and beautification

	
Composting and site cleanup

	 

Shift times vary with the seasons:

7 a.m. - 10 a.m. May - October

9 a.m. - 12 p.m.  November - February

8 a.m. - 11 a.m. March - April

 

Located in south Phoenix

123 E Durango St

Phoenix, AZ 85004

 

Please express interest below to be redirected to our sign up page!

2026-12-19 | 9:00 AM - 12:00 PM

Location: Phoenix, AZ, 85004

Volunteers still needed: 10`,link:"https://www.handsonphoenix.org/opportunity/a0CUi000092joe2MAA",date:"2026-12-19"},{name:"Medical Sort and Pack at Project C.U.R.E.",description:`Bring hope and health to the world with Project C.U.R.E., a national faith-based organization! Join us as we sort and pack desperately needed medical supplies that are shipped to hospitals, clinics, and orphanages in over 100 poverty stricken countries worldwide! Volunteers will meet new people and learn a lot about medical supplies and the urgent needs of them in under-resourced countries around the world.

The minimum age for this volunteer opportunity is 14 with a parent or guardian. All volunteers under the age of 18 must be accompanied by a parent/guardian.

Volunteers must create an account with Project C.U.R.E. and sign in through their system at the warehouse. To make this process faster, please register here to set up your account before the project date.

Note: The building is a warehouse, so please wear close-toed shoes, appropriate clothing and bring water. You may be packing in either the warehouse or the sorting center. Please be prepared to do some lifting (up to 30 pounds). 

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

2026-12-19 | 9:00 AM - 12:00 PM

Location: Phoenix, AZ, 85009

Volunteers still needed: 2`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00008lVlYHMA0",date:"2026-12-19"},{name:"Yard Games with Civitan House",description:`Join the residents of Civitan House, a home for adults with developmental disabilities, in a morning of fun! Play classic yard games like corn hole, bocci ball, croquet, and more in this social volunteer opportunity.

This opportunity will take place outside. In the event of rain, we will move inside and play Bingo.

The minimum age for this volunteer opportunity is 8 with a parent or guardian. All volunteers under the age of 18 must be accompanied by a parent/guardian.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

2026-12-19 | 9:00 AM - 11:00 AM

Location: Phoenix, AZ, 85015

Volunteers still needed: 8`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000ABMWAqMQP",date:"2026-12-19"},{name:"Game Room Nights (Referral)",description:`Game Room Nights

Upcoming dates:

	
Saturday, November 14, 5-9pm at Jefferson Recreation Center - 120 S Jefferson Ave, Mesa, AZ 85208

	
Saturday, December 19, from 4-8pm at Eagles Community Center - 828 E Broadway Rd, Mesa, AZ 85204

Volunteer job description:

	
Assist with set up and clean up 30 minutes before and after event

	
Play video games or board games with participants (may need to assist with teaching how to play the game)

	
Serving pizza and drinks

Please express interest below to be redirected to our volunteer application.

2026-12-19 | 4:00 PM - 8:00 PM

Location: Mesa, AZ, 85208

Volunteers still needed: 2`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fi6LeMAI",date:"2026-12-19"},{name:"Pick Your Time -10-Minute Opportunity! Chilled Water Station Stewards Roosevelt",description:`PICK YOUR DAY & TIME! This is a 10-minute, independent, flexible, micro-volunteering opportunity!

The City of Phoenix is on a mission to create a sustainable network of chilled drinking water stations in high-density areas of the City, adapting innovative technologies to respond to rising urban temperatures.

The success of these chilled drinking water stations depends on public use- which means keeping them clean and inviting! Take 10 minutes, 1-2 times during the week you sign-up for, to help monitor and clean the drinking station at the Roosevelt Mini Park. Simply check the water temperature & water flow and wipe down the unit!

Do you walk by the mini park every morning? Do you ride your bike down Roosevelt Row once a week? This quick and easy volunteer opportunity is flexible, so you can choose any day/time during the week you sign up for to stop by and conduct the cleaning. Cleaning supplies are located on site. Further instructions will be provided in your confirmation email.

Volunteers must be 16 years or older to sign up. All volunteers must email a signed waiver of liability linked here to benjamin.obrien@phoenix.gov prior to conducting the cleaning. The youth permission slip must also be completed for each youth even if they will be accompanied by an adult.

Be a part of an innovative and sustainable project that provides cool drinking water for Phonecians while reducing the use of plastic water bottles! Sign Up to adopt a week today!

Please note, this is an independent volunteer opportunity. The website will always reflect that one of two slots is filled. Please disregard this. If one spot is remaining, then we still need a volunteer to visit the water station 1-2 times that week. You will not work with another volunteer or meet anyone else on site.

2026-12-20 | 12:00 PM - 1:00 PM

Location: Phoenix, AZ, 85003

Volunteers still needed: 1`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009tTzyRMAS",date:"2026-12-20"},{name:"Pick Your Time-10-Minute Opportunity! Chilled Water Station Stewards Desert West",description:`PICK YOUR DAY & TIME! This is a 10-minute, independent, flexible, micro-volunteering opportunity!

The City of Phoenix is on a mission to create a sustainable network of chilled drinking water stations in high-density areas of the City, adapting innovative technologies to respond to rising urban temperatures.

The success of these chilled drinking water stations depends on public use- which means keeping them clean and inviting! Take 10 minutes, 1-2 times during the week you sign-up for, to help monitor and clean the two drinking stations at Desert West Park. Simply check the water temperature & water flow and wipe down the units!

Do you live close to Desert West Park? Do you walk your dog or ride your bike there once or twice a week? This quick and easy volunteer opportunity is flexible, so you can choose any day/time during the week you sign up for to stop by and conduct the cleanings. Cleaning supplies are located on site. Further instructions will be provided in your confirmation email.

Volunteers must be 16 years or older to sign up. All volunteers must email a signed waiver of liability linked here to benjamin.obrien@phoenix.gov prior to conducting the cleaning. The youth permission slip must also be completed for each youth even if they will be accompanied by an adult.

Be a part of an innovative and sustainable project that provides cool drinking water for Phonecians while reducing the use of plastic water bottles! Sign Up to adopt a week today!

Please note, this is an independent volunteer opportunity. The website will always reflect that one of two slots is filled. Please disregard this. If one spot is remaining, then we still need a volunteer to visit the water station 1-2 times that week. You will not work with another volunteer or meet anyone else on site.

2026-12-20 | 12:00 PM - 1:00 PM

Location: Phoenix, AZ, 85035

Volunteers still needed: 1`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009tUkMDMA0",date:"2026-12-20"},{name:"Pick Your Time -10-Minute Opportunity! Chilled Water Station Stewards-Lindo Park",description:`PICK YOUR DAY & TIME! This is a 10-minute, independent, flexible, micro-volunteering opportunity!

The City of Phoenix is on a mission to create a sustainable network of chilled drinking water stations in high-density areas of the City, adapting innovative technologies to respond to rising urban temperatures.

The success of these chilled drinking water stations depends on public use- which means keeping them clean and inviting! Take 10 minutes, 1-2 times during the week you sign-up for, to help monitor and clean the drinking station at Lindo Park. Simply check the water temperature & water flow and wipe down the units!

Do you live close to Lindo Park? Do you walk your dog or ride your bike there once or twice a week? This quick and easy volunteer opportunity is flexible, so you can choose any day/time during the week you sign up for to stop by and conduct the cleanings. Cleaning supplies are located on site. Further instructions will be provided in your confirmation email.

Volunteers must be 16 years or older to sign up. All volunteers must email a signed waiver of liability linked here to benjamin.obrien@phoenix.gov prior to conducting the cleaning. The youth permission slip must also be completed for each youth even if they will be accompanied by an adult.

Be a part of an innovative and sustainable project that provides cool drinking water for Phonecians while reducing the use of plastic water bottles! Sign Up to adopt a week today!

Please note, this is an independent volunteer opportunity. The website will always reflect that one of two slots is filled. Please disregard this. If one spot is remaining, then we still need a volunteer to visit the water station 1-2 times that week. You will not work with another volunteer or meet anyone else on site.

2026-12-20 | 12:00 PM - 1:00 PM

Location: Phoenix, AZ, 85041

Volunteers still needed: 1`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009tTwUVMA0",date:"2026-12-20"},{name:"Morning Kitchen Crew at St. Vincent de Paul",description:`We need your help to prepare and clean up as we create over 4,000 meals in the St. Vincent de Paul kitchen! No kitchen experience necessary.

There will be gloves provided. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved shirts (no tank tops or sleeveless shirts).

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 9 with a parent or guardian. All volunteers under the age of 14 must be accompanied by a parent/guardian. Volunteers ages 14 through 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in at the Main Campus, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-21 | 6:30 AM - 9:00 AM

Location: Phoenix, AZ, 85003

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blI3MQI",date:"2026-12-21"},{name:"Pick Your Time -10-Minute Opportunity! Chilled Water Station Stewards-Grant Park",description:`PICK YOUR DAY & TIME! This is a 10-minute, independent, flexible, micro-volunteering opportunity!

The City of Phoenix is on a mission to create a sustainable network of chilled drinking water stations in high-density areas of the City, adapting innovative technologies to respond to rising urban temperatures.

The success of these chilled drinking water stations depends on public use- which means keeping them clean and inviting! Take 10 minutes, 1-2 times during the week you sign-up for, to help monitor and clean the drinking station at Grant Park. Simply check the water temperature & water flow and wipe down the units!

Do you live close to Grant Park? Do you walk your dog or ride your bike there once or twice a week? This quick and easy volunteer opportunity is flexible, so you can choose any day/time during the week you sign up for to stop by and conduct the cleanings. Cleaning supplies are located on site. Further instructions will be provided in your confirmation email.

Volunteers must be 16 years or older to sign up. All volunteers must email a signed waiver of liability linked here to benjamin.obrien@phoenix.gov prior to conducting the cleaning. The youth permission slip must also be completed for each youth even if they will be accompanied by an adult.

Be a part of an innovative and sustainable project that provides cool drinking water for Phonecians while reducing the use of plastic water bottles! Sign Up to adopt a week today!

Please note, this is an independent volunteer opportunity. The website will always reflect that one of two slots is filled. Please disregard this. If one spot is remaining, then we still need a volunteer to visit the water station 1-2 times that week. You will not work with another volunteer or meet anyone else on site.

2026-12-21 | 12:00 PM - 1:00 PM

Location: Phoenix, AZ, 85003

Volunteers still needed: 1`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009tURwJMAW",date:"2026-12-21"},{name:"Pick Your Time-10-Minute Opportunity! Chilled Water Station Stewards-Cave Creek",description:`PICK YOUR DAY & TIME! This is a 10-minute, independent, flexible, micro-volunteering opportunity!

The City of Phoenix is on a mission to create a sustainable network of chilled drinking water stations in high-density areas of the City, adapting innovative technologies to respond to rising urban temperatures.

The success of these chilled drinking water stations depends on public use- which means keeping them clean and inviting! Take 10 minutes, 1-2 times during the week you sign-up for, to help monitor and clean the drinking station at Lindo Park. Simply check the water temperature & water flow and wipe down the units!

Do you live close to Cave Creek-Larkspur Park? Do you walk your dog or ride your bike there once or twice a week? This quick and easy volunteer opportunity is flexible, so you can choose any day/time during the week you sign up for to stop by and conduct the cleanings. Cleaning supplies are located on site. Further instructions will be provided in your confirmation email.

Volunteers must be 16 years or older to sign up. All volunteers must email a signed waiver of liability linked here to benjamin.obrien@phoenix.gov prior to conducting the cleaning. The youth permission slip must also be completed for each youth even if they will be accompanied by an adult.

Be a part of an innovative and sustainable project that provides cool drinking water for Phonecians while reducing the use of plastic water bottles! Sign Up to adopt a week today!

Please note, this is an independent volunteer opportunity. The website will always reflect that one of two slots is filled. Please disregard this. If one spot is remaining, then we still need a volunteer to visit the water station 1-2 times that week. You will not work with another volunteer or meet anyone else on site.

2026-12-21 | 12:00 PM - 1:00 PM

Location: Phoenix, AZ, 85029

Volunteers still needed: 1`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009tSufrMAC",date:"2026-12-21"},{name:"Morning Kitchen Crew at St. Vincent de Paul",description:`We need your help to prepare and clean up as we create over 4,000 meals in the St. Vincent de Paul kitchen! No kitchen experience necessary.

There will be gloves provided. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved shirts (no tank tops or sleeveless shirts).

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 9 with a parent or guardian. All volunteers under the age of 14 must be accompanied by a parent/guardian. Volunteers ages 14 through 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in at the Main Campus, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-22 | 6:30 AM - 9:00 AM

Location: Phoenix, AZ, 85003

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blI4MQI",date:"2026-12-22"},{name:"Adaptive Cheer (Referral)",description:`Dates: Tuesdays, December 1, 2026-March 2, 2027

Location: Jefferson Recreation Center - 120 S Jefferson Ave, Mesa, AZ 85208

	
6:30pm-7:30pm (Youth)

	
7:30pm-8:30pm (Adult)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics cheer competitions. Participants are placed on teams based on age and ability to practice cheer routines for competitions.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Practice the cheer routines with the athletes and help participants who are struggling with the choreography

	
Be encouraging and cheer on participants while they practice!

	
Experience is cheer, dance, gymnastics or another related area is preferred

Volunteer Number Requesting: 1-4

Please click express interest to be redirected to our volunteer application.

2026-12-22 | 6:30 PM - 8:30 PM

Location: Mesa, AZ, 85208

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fhoWuMAI",date:"2026-12-22"},{name:"Morning Kitchen Crew at St. Vincent de Paul",description:`We need your help to prepare and clean up as we create over 4,000 meals in the St. Vincent de Paul kitchen! No kitchen experience necessary.

There will be gloves provided. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved shirts (no tank tops or sleeveless shirts).

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 9 with a parent or guardian. All volunteers under the age of 14 must be accompanied by a parent/guardian. Volunteers ages 14 through 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in at the Main Campus, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-23 | 6:30 AM - 9:00 AM

Location: Phoenix, AZ, 85003

Volunteers still needed: 2`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blI5MQI",date:"2026-12-23"},{name:"Adaptive Basketball - Youth (Referral)",description:`Dates: Wednesdays, December 2, 2026 – March 3, 2027

Location: Jefferson Recreation Center - 120 S Jefferson Ave, Mesa, AZ 85208

	
6pm-7pm (Ages 6-11)

	
7pm-8pm (Ages 12-15)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions. Participants are placed in groups to practice various basketball skills and play basketball games.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches or independently coach a group on a specific basketball skill

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting: 1-4

Additional committed volunteer option- Unified Partner:

 

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions and play with non-disabled peers. Participants practice various basketball drills and play basketball games with teammates. Beginning in February, teams will play games with other cities instead of practice. Games are typically held on Monday or Wednesday nights in either Tempe or Chandler.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Attend and participate in basketball practices

	
Learn rules of a Unified Partner in Special Olympics basketball games

	
Play in local and Special Olympics competitions/games

	
Prior experience in playing basketball and knowledge of general basketball rules is required

Volunteer Number Requesting: 1-4

Please express interest below to be redirected to our volunteer application.

2026-12-23 | 6:00 PM - 8:00 PM

Location: Mesa, AZ, 85208

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009flBATMA2",date:"2026-12-23"},{name:"Adaptive Basketball- Adult (Referral)",description:`Dates: Wednesdays, December 2, 2026 – March 3, 2027

Location: Eagles Community Center – 828 E Broadway Rd, Mesa, AZ 85204

	
Volunteer time will depend on team but they either practice between 6pm-7pm or 7pm-8pm

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions. Participants are placed in teams to practice various basketball skills and play basketball games. Beginning end of January, teams will play games with other cities instead of practice.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches or independently coach a group on specific basketball skills

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting: 1-4

Please click express interest below to be redirected to our volunteer application.

2026-12-23 | 6:00 PM - 8:00 PM

Location: Mesa, AZ, 85204

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fkzqiMAA",date:"2026-12-23"},{name:"Morning Kitchen Crew at St. Vincent de Paul",description:`We need your help to prepare and clean up as we create over 4,000 meals in the St. Vincent de Paul kitchen! No kitchen experience necessary.

There will be gloves provided. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved shirts (no tank tops or sleeveless shirts).

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 9 with a parent or guardian. All volunteers under the age of 14 must be accompanied by a parent/guardian. Volunteers ages 14 through 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in at the Main Campus, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-24 | 6:30 AM - 9:00 AM

Location: Phoenix, AZ, 85003

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blI6MQI",date:"2026-12-24"},{name:"Adaptive Pickleball- Coach/Unified Partner (Referral)",description:`Dates: Thursdays, November 5, 2026 - January 28, 2027 + Tournament on Saturday, January 30, 2027

Location: Mesa Tennis & Pickleball Center - 4125 E McKellips Rd, Mesa, AZ 85215

	
5pm-6pm (Youth)

	
6pm-7pm (Adult – Beginner)

	
7pm-8pm (Adult – Intermediate)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics pickleball competitions. The youth and adult beginner sessions focus on learning pickleball skills, while the adult intermediate session will mainly focus on game play.

Job Description:

	
Coach: will be at practices and if available, play as a Unified Partner in the Special Olympics Pickleball Competition

	
Unified Partner: commit to attending 2-3 practices in January and play in the Special Olympics Pickleball Competition. Must have prior pickleball playing experience and knowledge of pickleball rules

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches in running a court or run a court independently if needed with the guidance of a head coach

	
Gathering balls for each court throughout practice

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting:

	
Volunteers: 1-5

	
Coaches: 2-5

	
Unified Partners: 5-10

Click express interest below to be redirected to our volunteer application.

2026-12-24 | 5:00 PM - 8:00 PM

Location: Mesa, AZ, 85205

Volunteers still needed: 5`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009filgdMAA",date:"2026-12-24"},{name:"Salvation Army Christmas Meal- MULTIPLE ROLES/SHIFTS",description:`PLEASE NOTE: This year, all volunteers must select a shift and register directly through the Salvation Army's website. You are not officially signed up until you have completed the Salvations Army's registration! DUE TO SECURITY REQUIREMENTS, IF A NAME IS NOT ON THE LIST, YOU WILL NOT BE ALLOWED TO STAY AND VOLUNTEER.

This year, the Salvation Army will provide approximately 3,000 hot sit-down plated meals at the South Building of the Phoenix Convention Center. In addition, our volunteers will home deliver approximately 4,000 meals and prepare additional meals to be distributed throughout the Valley.

Volunteers are needed to help in a variety of ways to make the holidays memorable for our neighbors in need. Your assistance is essential in helping us prepare and serve meals, decorate the Phoenix Convention Center to create a festive atmosphere, organize engaging activities such as hair styling, games, coloring, and family photos, set up various guest areas prior to arrival, and deliver meals to homebound individuals.

PLEASE NOTE: This year, all volunteers must select a shift and register directly through the Salvation Army's website. You are not officially signed up until you have completed the Salvations Army's registration! DUE TO SECURITY REQUIREMENTS, IF A NAME IS NOT ON THE LIST, YOU WILL NOT BE ALLOWED TO STAY AND VOLUNTEER.

Click "Sign Up" below to be redirected to The Salvation Army's volunteer registration site.

2026-12-25 | 8:00 AM - 3:30 PM

Location: Phoenix, AZ, 85004

Volunteers still needed: 16`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009VfunoMAB",date:"2026-12-25"},{name:"From the Ground Up: Volunteer Day at the Ranch (Referral)",description:`Join us for a meaningful day of giving back at Wildcat Ranch Phoenix! This in-person volunteer event is a wonderful opportunity to roll up your sleeves, enjoy the outdoors, and make a direct impact on the ranch and the horses who call it home.

Volunteers will work together on a variety of hands-on projects, including fence repairs, stall cleaning and refreshing, barn organization, and general facility beautification. These improvements help create a safer, more welcoming environment for our horses and the individuals who participate in our therapy programs.

No ranch experience is necessary—whether you’re a seasoned ranch hand or simply eager to help, your time and effort truly make a difference. Connect with nature, meet fellow community members, and be part of something meaningful.

2026-12-26 | 7:00 AM - 10:00 AM

Location: PHOENIX, AZ, AZ, 85042

Volunteers still needed: 50`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00008obwYnMAI",date:"2026-12-26"},{name:"Rise and Dine at HomeBase",description:`Start your morning off right by providing a warm, wholesome breakfast for homeless youth and young adults (ages 18-24) at HomeBase Youth Services. Serve up pancakes, bacon, eggs and toast with a smile, while giving the residents energy to start their day off right!

Volunteers must wear closed-toe shoes, and long hair must be pulled back.

The minimum age for this volunteer opportunity is 11 with a parent or guardian. All Volunteers under the age of 16 must be accompanied by a parent/guardian. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project. 

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

**Please check your Email Junk/Spam folders the week of the event for instructions from the Volunteer Leader.**

2026-12-26 | 8:00 AM - 10:00 AM

Location: Phoenix, AZ, 85014

Volunteers still needed: 0`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00008lUkXiMAK",date:"2026-12-26"},{name:"Citrus U-Pick Volunteer Opportunity (Referral)",description:`Our annual citrus U-pick is one of the most beloved days on the farm, and we’d love your help making it a success! Volunteers play a big part in creating a smooth, fun, and welcoming experience for everyone who joins us in the orchard. Every hour you give directly supports our farm operations and helps us keep connecting our community with local, organic agriculture.

What will volunteers do?

As a volunteer, you’ll be the friendly face guests see first. You’ll help welcome and guide visitors throughout the event, including:

	
Greeting guests and showing them where to go

	
Helping with check-in and check-out

	
Assisting visitors as they navigate the orchard

No experience is needed. Just bring a helpful attitude and a love of being outdoors.

2026-12-26 | 9:00 AM - 12:00 PM

Location: Gilbert, AZ, 85296

Volunteers still needed: 20`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A0Qqp7MQC",date:"2026-12-26"},{name:"Thrift Shop Assistants at Hope&#39;s Closet",description:`Hope's Closet is New Life Center's social enterprise thrift store, open to both the organization's emergency shelter residents and the local community. Join us at Hope's Closet to collect and sort through clothing donations, move items to the sales floor, and organize clothing racks.

New Life Center's mission is “Helping to eliminate domestic and sexual violence through support services, education, and expertise.” New Life Center provides services to over 1,100 adults and children each year. In addition to a safe place to stay, they provide advocacy, employment services, legal assistance, comprehensive children's services, transportation and outreach services to individual survivors and their families who have experienced domestic violence, sexual abuse, or human trafficking. All proceeds from Hope's Closet go back to our participating families and help to fund shelter operations. 

The minimum age for this volunteer opportunity is 14. All Volunteers under the age of 16 must be accompanied by a parent/guardian. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

2026-12-26 | 10:00 AM - 12:00 PM

Location: Goodyear, AZ, 85338

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00008layPtMAI",date:"2026-12-26"},{name:"Pick Your Time -10-Minute Opportunity! Chilled Water Station Stewards Roosevelt",description:`PICK YOUR DAY & TIME! This is a 10-minute, independent, flexible, micro-volunteering opportunity!

The City of Phoenix is on a mission to create a sustainable network of chilled drinking water stations in high-density areas of the City, adapting innovative technologies to respond to rising urban temperatures.

The success of these chilled drinking water stations depends on public use- which means keeping them clean and inviting! Take 10 minutes, 1-2 times during the week you sign-up for, to help monitor and clean the drinking station at the Roosevelt Mini Park. Simply check the water temperature & water flow and wipe down the unit!

Do you walk by the mini park every morning? Do you ride your bike down Roosevelt Row once a week? This quick and easy volunteer opportunity is flexible, so you can choose any day/time during the week you sign up for to stop by and conduct the cleaning. Cleaning supplies are located on site. Further instructions will be provided in your confirmation email.

Volunteers must be 16 years or older to sign up. All volunteers must email a signed waiver of liability linked here to benjamin.obrien@phoenix.gov prior to conducting the cleaning. The youth permission slip must also be completed for each youth even if they will be accompanied by an adult.

Be a part of an innovative and sustainable project that provides cool drinking water for Phonecians while reducing the use of plastic water bottles! Sign Up to adopt a week today!

Please note, this is an independent volunteer opportunity. The website will always reflect that one of two slots is filled. Please disregard this. If one spot is remaining, then we still need a volunteer to visit the water station 1-2 times that week. You will not work with another volunteer or meet anyone else on site.

2026-12-27 | 12:00 PM - 1:00 PM

Location: Phoenix, AZ, 85003

Volunteers still needed: 1`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009tTzySMAS",date:"2026-12-27"},{name:"Pick Your Time-10-Minute Opportunity! Chilled Water Station Stewards Desert West",description:`PICK YOUR DAY & TIME! This is a 10-minute, independent, flexible, micro-volunteering opportunity!

The City of Phoenix is on a mission to create a sustainable network of chilled drinking water stations in high-density areas of the City, adapting innovative technologies to respond to rising urban temperatures.

The success of these chilled drinking water stations depends on public use- which means keeping them clean and inviting! Take 10 minutes, 1-2 times during the week you sign-up for, to help monitor and clean the two drinking stations at Desert West Park. Simply check the water temperature & water flow and wipe down the units!

Do you live close to Desert West Park? Do you walk your dog or ride your bike there once or twice a week? This quick and easy volunteer opportunity is flexible, so you can choose any day/time during the week you sign up for to stop by and conduct the cleanings. Cleaning supplies are located on site. Further instructions will be provided in your confirmation email.

Volunteers must be 16 years or older to sign up. All volunteers must email a signed waiver of liability linked here to benjamin.obrien@phoenix.gov prior to conducting the cleaning. The youth permission slip must also be completed for each youth even if they will be accompanied by an adult.

Be a part of an innovative and sustainable project that provides cool drinking water for Phonecians while reducing the use of plastic water bottles! Sign Up to adopt a week today!

Please note, this is an independent volunteer opportunity. The website will always reflect that one of two slots is filled. Please disregard this. If one spot is remaining, then we still need a volunteer to visit the water station 1-2 times that week. You will not work with another volunteer or meet anyone else on site.

2026-12-27 | 12:00 PM - 1:00 PM

Location: Phoenix, AZ, 85035

Volunteers still needed: 1`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009tUkMEMA0",date:"2026-12-27"},{name:"Pick Your Time -10-Minute Opportunity! Chilled Water Station Stewards-Lindo Park",description:`PICK YOUR DAY & TIME! This is a 10-minute, independent, flexible, micro-volunteering opportunity!

The City of Phoenix is on a mission to create a sustainable network of chilled drinking water stations in high-density areas of the City, adapting innovative technologies to respond to rising urban temperatures.

The success of these chilled drinking water stations depends on public use- which means keeping them clean and inviting! Take 10 minutes, 1-2 times during the week you sign-up for, to help monitor and clean the drinking station at Lindo Park. Simply check the water temperature & water flow and wipe down the units!

Do you live close to Lindo Park? Do you walk your dog or ride your bike there once or twice a week? This quick and easy volunteer opportunity is flexible, so you can choose any day/time during the week you sign up for to stop by and conduct the cleanings. Cleaning supplies are located on site. Further instructions will be provided in your confirmation email.

Volunteers must be 16 years or older to sign up. All volunteers must email a signed waiver of liability linked here to benjamin.obrien@phoenix.gov prior to conducting the cleaning. The youth permission slip must also be completed for each youth even if they will be accompanied by an adult.

Be a part of an innovative and sustainable project that provides cool drinking water for Phonecians while reducing the use of plastic water bottles! Sign Up to adopt a week today!

Please note, this is an independent volunteer opportunity. The website will always reflect that one of two slots is filled. Please disregard this. If one spot is remaining, then we still need a volunteer to visit the water station 1-2 times that week. You will not work with another volunteer or meet anyone else on site.

2026-12-27 | 12:00 PM - 1:00 PM

Location: Phoenix, AZ, 85041

Volunteers still needed: 1`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009tTwUWMA0",date:"2026-12-27"},{name:"Morning Kitchen Crew at St. Vincent de Paul",description:`We need your help to prepare and clean up as we create over 4,000 meals in the St. Vincent de Paul kitchen! No kitchen experience necessary.

There will be gloves provided. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved shirts (no tank tops or sleeveless shirts).

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 9 with a parent or guardian. All volunteers under the age of 14 must be accompanied by a parent/guardian. Volunteers ages 14 through 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in at the Main Campus, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-28 | 6:30 AM - 9:00 AM

Location: Phoenix, AZ, 85003

Volunteers still needed: 3`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blI8MQI",date:"2026-12-28"},{name:"Pick Your Time -10-Minute Opportunity! Chilled Water Station Stewards-Grant Park",description:`PICK YOUR DAY & TIME! This is a 10-minute, independent, flexible, micro-volunteering opportunity!

The City of Phoenix is on a mission to create a sustainable network of chilled drinking water stations in high-density areas of the City, adapting innovative technologies to respond to rising urban temperatures.

The success of these chilled drinking water stations depends on public use- which means keeping them clean and inviting! Take 10 minutes, 1-2 times during the week you sign-up for, to help monitor and clean the drinking station at Grant Park. Simply check the water temperature & water flow and wipe down the units!

Do you live close to Grant Park? Do you walk your dog or ride your bike there once or twice a week? This quick and easy volunteer opportunity is flexible, so you can choose any day/time during the week you sign up for to stop by and conduct the cleanings. Cleaning supplies are located on site. Further instructions will be provided in your confirmation email.

Volunteers must be 16 years or older to sign up. All volunteers must email a signed waiver of liability linked here to benjamin.obrien@phoenix.gov prior to conducting the cleaning. The youth permission slip must also be completed for each youth even if they will be accompanied by an adult.

Be a part of an innovative and sustainable project that provides cool drinking water for Phonecians while reducing the use of plastic water bottles! Sign Up to adopt a week today!

Please note, this is an independent volunteer opportunity. The website will always reflect that one of two slots is filled. Please disregard this. If one spot is remaining, then we still need a volunteer to visit the water station 1-2 times that week. You will not work with another volunteer or meet anyone else on site.

2026-12-28 | 12:00 PM - 1:00 PM

Location: Phoenix, AZ, 85003

Volunteers still needed: 1`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009tURwKMAW",date:"2026-12-28"},{name:"Pick Your Time-10-Minute Opportunity! Chilled Water Station Stewards-Cave Creek",description:`PICK YOUR DAY & TIME! This is a 10-minute, independent, flexible, micro-volunteering opportunity!

The City of Phoenix is on a mission to create a sustainable network of chilled drinking water stations in high-density areas of the City, adapting innovative technologies to respond to rising urban temperatures.

The success of these chilled drinking water stations depends on public use- which means keeping them clean and inviting! Take 10 minutes, 1-2 times during the week you sign-up for, to help monitor and clean the drinking station at Lindo Park. Simply check the water temperature & water flow and wipe down the units!

Do you live close to Cave Creek-Larkspur Park? Do you walk your dog or ride your bike there once or twice a week? This quick and easy volunteer opportunity is flexible, so you can choose any day/time during the week you sign up for to stop by and conduct the cleanings. Cleaning supplies are located on site. Further instructions will be provided in your confirmation email.

Volunteers must be 16 years or older to sign up. All volunteers must email a signed waiver of liability linked here to benjamin.obrien@phoenix.gov prior to conducting the cleaning. The youth permission slip must also be completed for each youth even if they will be accompanied by an adult.

Be a part of an innovative and sustainable project that provides cool drinking water for Phonecians while reducing the use of plastic water bottles! Sign Up to adopt a week today!

Please note, this is an independent volunteer opportunity. The website will always reflect that one of two slots is filled. Please disregard this. If one spot is remaining, then we still need a volunteer to visit the water station 1-2 times that week. You will not work with another volunteer or meet anyone else on site.

2026-12-28 | 12:00 PM - 1:00 PM

Location: Phoenix, AZ, 85029

Volunteers still needed: 1`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009tSufsMAC",date:"2026-12-28"},{name:"Chef&#39;s Night Off at HomeBase",description:`Roll up your sleeves and help chop, slice, and dice with love as you prepare and serve dinner for homeless youth and young adults (ages 18-21) at HomeBase Youth Services. You can also help pack lunches that will be distributed throughout the week to homeless youth and young adults. Allow the busy chef to have a nice evening off.

Volunteers must wear closed-toe shoes, and long hair should be pulled back.

The minimum age for this project is 11 with a parent/guardian. All Volunteers under the age of 16 must be accompanied by a parent/guardian. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

2026-12-28 | 4:00 PM - 6:00 PM

Location: Phoenix, AZ, 85014

Volunteers still needed: 0`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00008qxikXMAQ",date:"2026-12-28"},{name:"Morning Kitchen Crew at St. Vincent de Paul",description:`We need your help to prepare and clean up as we create over 4,000 meals in the St. Vincent de Paul kitchen! No kitchen experience necessary.

There will be gloves provided. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved shirts (no tank tops or sleeveless shirts).

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 9 with a parent or guardian. All volunteers under the age of 14 must be accompanied by a parent/guardian. Volunteers ages 14 through 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in at the Main Campus, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-29 | 6:30 AM - 9:00 AM

Location: Phoenix, AZ, 85003

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blI9MQI",date:"2026-12-29"},{name:"Adaptive Cheer (Referral)",description:`Dates: Tuesdays, December 1, 2026-March 2, 2027

Location: Jefferson Recreation Center - 120 S Jefferson Ave, Mesa, AZ 85208

	
6:30pm-7:30pm (Youth)

	
7:30pm-8:30pm (Adult)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics cheer competitions. Participants are placed on teams based on age and ability to practice cheer routines for competitions.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Practice the cheer routines with the athletes and help participants who are struggling with the choreography

	
Be encouraging and cheer on participants while they practice!

	
Experience is cheer, dance, gymnastics or another related area is preferred

Volunteer Number Requesting: 1-4

Please click express interest to be redirected to our volunteer application.

2026-12-29 | 6:30 PM - 8:30 PM

Location: Mesa, AZ, 85208

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fhoWvMAI",date:"2026-12-29"},{name:"Morning Kitchen Crew at St. Vincent de Paul",description:`We need your help to prepare and clean up as we create over 4,000 meals in the St. Vincent de Paul kitchen! No kitchen experience necessary.

There will be gloves provided. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved shirts (no tank tops or sleeveless shirts).

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 9 with a parent or guardian. All volunteers under the age of 14 must be accompanied by a parent/guardian. Volunteers ages 14 through 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in at the Main Campus, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-30 | 6:30 AM - 9:00 AM

Location: Phoenix, AZ, 85003

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blIAMQY",date:"2026-12-30"},{name:"Adaptive Basketball - Youth (Referral)",description:`Dates: Wednesdays, December 2, 2026 – March 3, 2027

Location: Jefferson Recreation Center - 120 S Jefferson Ave, Mesa, AZ 85208

	
6pm-7pm (Ages 6-11)

	
7pm-8pm (Ages 12-15)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions. Participants are placed in groups to practice various basketball skills and play basketball games.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches or independently coach a group on a specific basketball skill

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting: 1-4

Additional committed volunteer option- Unified Partner:

 

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions and play with non-disabled peers. Participants practice various basketball drills and play basketball games with teammates. Beginning in February, teams will play games with other cities instead of practice. Games are typically held on Monday or Wednesday nights in either Tempe or Chandler.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Attend and participate in basketball practices

	
Learn rules of a Unified Partner in Special Olympics basketball games

	
Play in local and Special Olympics competitions/games

	
Prior experience in playing basketball and knowledge of general basketball rules is required

Volunteer Number Requesting: 1-4

Please express interest below to be redirected to our volunteer application.

2026-12-30 | 6:00 PM - 8:00 PM

Location: Mesa, AZ, 85208

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009flBAUMA2",date:"2026-12-30"},{name:"Adaptive Basketball- Adult (Referral)",description:`Dates: Wednesdays, December 2, 2026 – March 3, 2027

Location: Eagles Community Center – 828 E Broadway Rd, Mesa, AZ 85204

	
Volunteer time will depend on team but they either practice between 6pm-7pm or 7pm-8pm

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions. Participants are placed in teams to practice various basketball skills and play basketball games. Beginning end of January, teams will play games with other cities instead of practice.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches or independently coach a group on specific basketball skills

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting: 1-4

Please click express interest below to be redirected to our volunteer application.

2026-12-30 | 6:00 PM - 8:00 PM

Location: Mesa, AZ, 85204

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fkzqjMAA",date:"2026-12-30"},{name:"Morning Kitchen Crew at St. Vincent de Paul",description:`We need your help to prepare and clean up as we create over 4,000 meals in the St. Vincent de Paul kitchen! No kitchen experience necessary.

There will be gloves provided. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved shirts (no tank tops or sleeveless shirts).

Please Note: Volunteers serving court-ordered volunteer hours must register directly through St. Vincent de Paul and attend a virtual orientation before being scheduled to volunteer.

The minimum age for this volunteer opportunity is 9 with a parent or guardian. All volunteers under the age of 14 must be accompanied by a parent/guardian. Volunteers ages 14 through 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

This project is led by the staff at St. Vincent de Paul. When you sign in at the Main Campus, please mark that you are volunteering with HandsOn Greater Phoenix.

2026-12-31 | 6:30 AM - 9:00 AM

Location: Phoenix, AZ, 85003

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blIBMQY",date:"2026-12-31"},{name:"Adaptive Pickleball- Coach/Unified Partner (Referral)",description:`Dates: Thursdays, November 5, 2026 - January 28, 2027 + Tournament on Saturday, January 30, 2027

Location: Mesa Tennis & Pickleball Center - 4125 E McKellips Rd, Mesa, AZ 85215

	
5pm-6pm (Youth)

	
6pm-7pm (Adult – Beginner)

	
7pm-8pm (Adult – Intermediate)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics pickleball competitions. The youth and adult beginner sessions focus on learning pickleball skills, while the adult intermediate session will mainly focus on game play.

Job Description:

	
Coach: will be at practices and if available, play as a Unified Partner in the Special Olympics Pickleball Competition

	
Unified Partner: commit to attending 2-3 practices in January and play in the Special Olympics Pickleball Competition. Must have prior pickleball playing experience and knowledge of pickleball rules

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches in running a court or run a court independently if needed with the guidance of a head coach

	
Gathering balls for each court throughout practice

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting:

	
Volunteers: 1-5

	
Coaches: 2-5

	
Unified Partners: 5-10

Click express interest below to be redirected to our volunteer application.

2026-12-31 | 5:00 PM - 8:00 PM

Location: Mesa, AZ, 85205

Volunteers still needed: 5`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009filgeMAA",date:"2026-12-31"},{name:"Food Box Distribution with Creighton Community Foundation",description:`Creighton Community Foundation (CCF) works in east-central Phoenix to cultivate a sense of school-centered identity, foster neighborhood interaction, increase social capacity, and improve adult supportive relationships within vibrant communities. Our ultimate goal is to improve youth life outcomes and create multi-generational in-community transformation.

Join us at Excelencia School to distribute food boxes to families through a mobile delivery line. Spend your morning making sure the Phoenix community has plenty of food for the week ahead!

There is no minimum age for this opportunity if youth are attending with a parent or guardian. Volunteers under 16 must attend with a parent/guardian. Volunteers aged 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

2027-01-02 | 8:00 AM - 12:00 PM

Location: Phoenix, AZ, 85006

Volunteers still needed: 8`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000AB1eEbMQJ",date:"2027-01-02"},{name:"Farmer&#39;s Market Outreach (Referral)",description:`Farmer's Market outreach. Help with setting up table and tent. Engaging with people and answering questions. Helping people sign up for composting program.

2027-01-02 | 8:30 AM - 1:00 PM

Location: Glendale, AZ, 85308

Volunteers still needed: 2`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000ACB3jBMQT",date:"2027-01-02"},{name:"Maggie&#39;s Place Spruce Up",description:`Maggie’s Place provides safe housing and a nurturing community for homeless pregnant women, empowering them to thrive throughout their lifetime.

Work alongside the moms residing at The Michael House in Glendale to help clean and maintain their home.

The minimum age for this volunteer opportunity is 12 with a parent or guardian. All Volunteers under the age of 16 must be accompanied by a parent/guardian. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

2027-01-02 | 10:00 AM - 12:00 PM

Location: Glendale, AZ, 85302

Volunteers still needed: 8`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000ACDZEWMQ5",date:"2027-01-02"},{name:"Adaptive Cheer (Referral)",description:`Dates: Tuesdays, December 1, 2026-March 2, 2027

Location: Jefferson Recreation Center - 120 S Jefferson Ave, Mesa, AZ 85208

	
6:30pm-7:30pm (Youth)

	
7:30pm-8:30pm (Adult)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics cheer competitions. Participants are placed on teams based on age and ability to practice cheer routines for competitions.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Practice the cheer routines with the athletes and help participants who are struggling with the choreography

	
Be encouraging and cheer on participants while they practice!

	
Experience is cheer, dance, gymnastics or another related area is preferred

Volunteer Number Requesting: 1-4

Please click express interest to be redirected to our volunteer application.

2027-01-05 | 6:30 PM - 8:30 PM

Location: Mesa, AZ, 85208

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fhoWwMAI",date:"2027-01-05"},{name:"BINGO! with St. Vincent de Paul",description:`Join the residents of St. Vincent de Paul's Washington Street Shelter for a fun game of BINGO! Volunteers will help run the game, read the winning numbers, and hand out prizes.

Please arrive at least 5 minutes early. The game will begin promptly at 4pm.

The minimum age for this project is 18 (adults only).

2027-01-06 | 4:00 PM - 5:00 PM

Location: Phoenix, AZ, 85034

Volunteers still needed: 3`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2GLF9MQO",date:"2027-01-06"},{name:"Adaptive Basketball - Youth (Referral)",description:`Dates: Wednesdays, December 2, 2026 – March 3, 2027

Location: Jefferson Recreation Center - 120 S Jefferson Ave, Mesa, AZ 85208

	
6pm-7pm (Ages 6-11)

	
7pm-8pm (Ages 12-15)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions. Participants are placed in groups to practice various basketball skills and play basketball games.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches or independently coach a group on a specific basketball skill

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting: 1-4

Additional committed volunteer option- Unified Partner:

 

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions and play with non-disabled peers. Participants practice various basketball drills and play basketball games with teammates. Beginning in February, teams will play games with other cities instead of practice. Games are typically held on Monday or Wednesday nights in either Tempe or Chandler.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Attend and participate in basketball practices

	
Learn rules of a Unified Partner in Special Olympics basketball games

	
Play in local and Special Olympics competitions/games

	
Prior experience in playing basketball and knowledge of general basketball rules is required

Volunteer Number Requesting: 1-4

Please express interest below to be redirected to our volunteer application.

2027-01-06 | 6:00 PM - 8:00 PM

Location: Mesa, AZ, 85208

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009flBAVMA2",date:"2027-01-06"},{name:"Adaptive Basketball- Adult (Referral)",description:`Dates: Wednesdays, December 2, 2026 – March 3, 2027

Location: Eagles Community Center – 828 E Broadway Rd, Mesa, AZ 85204

	
Volunteer time will depend on team but they either practice between 6pm-7pm or 7pm-8pm

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions. Participants are placed in teams to practice various basketball skills and play basketball games. Beginning end of January, teams will play games with other cities instead of practice.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches or independently coach a group on specific basketball skills

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting: 1-4

Please click express interest below to be redirected to our volunteer application.

2027-01-06 | 6:00 PM - 8:00 PM

Location: Mesa, AZ, 85204

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fkzqkMAA",date:"2027-01-06"},{name:"Adaptive Pickleball- Coach/Unified Partner (Referral)",description:`Dates: Thursdays, November 5, 2026 - January 28, 2027 + Tournament on Saturday, January 30, 2027

Location: Mesa Tennis & Pickleball Center - 4125 E McKellips Rd, Mesa, AZ 85215

	
5pm-6pm (Youth)

	
6pm-7pm (Adult – Beginner)

	
7pm-8pm (Adult – Intermediate)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics pickleball competitions. The youth and adult beginner sessions focus on learning pickleball skills, while the adult intermediate session will mainly focus on game play.

Job Description:

	
Coach: will be at practices and if available, play as a Unified Partner in the Special Olympics Pickleball Competition

	
Unified Partner: commit to attending 2-3 practices in January and play in the Special Olympics Pickleball Competition. Must have prior pickleball playing experience and knowledge of pickleball rules

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches in running a court or run a court independently if needed with the guidance of a head coach

	
Gathering balls for each court throughout practice

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting:

	
Volunteers: 1-5

	
Coaches: 2-5

	
Unified Partners: 5-10

Click express interest below to be redirected to our volunteer application.

2027-01-07 | 5:00 PM - 8:00 PM

Location: Mesa, AZ, 85205

Volunteers still needed: 5`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009filgfMAA",date:"2027-01-07"},{name:"Chef&#39;s Night Off at HomeBase Surprise",description:`Roll up your sleeves and help chop, slice, and dice with love as you prepare and serve dinner for homeless youth and young adults (ages 18-26) at HomeBase Youth Services in Surprise. You can also help pack lunches that will be distributed throughout the week to homeless youth and young adults. Allow the busy chef to have a nice evening off.

Volunteers must wear closed-toe shoes, and long hair should be pulled back.

The minimum age for this project is 11 with a parent/guardian. All Volunteers under the age of 16 must be accompanied by a parent/guardian. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

2027-01-08 | 3:00 PM - 5:00 PM

Location: Surprise, AZ, 85378

Volunteers still needed: 2`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2aQyeMQE",date:"2027-01-08"},{name:"Community Garden Workers with Keep Phoenix Beautiful",description:`Keep Phoenix Beautiful envisions a vibrant Phoenix where each neighborhood is a healthy, beautiful place to live. Every day, Keep Phoenix Beautiful provides tools to empower our diverse communities to improve overall quality of life.

Spend your morning at KPB's Pierson Street Garden and help maintain and enhance this amazing resource for the local community! Volunteers will help with a variety of tasks which may include planting flowers & produce, building compost bins, revamping the chicken coop, painting tables and garden beds, spreading mulch, clearing trash, and removing weeds. Lighter duties may include organizing the barn, wiping down recycling bins, folding t-shirts, organizing gloves, and prepping cleanup kits.

Please wear sturdy closed-toe shoes, and comfy clothes that can get dirty. Bring SPF and a hat. Water and snacks will be provided on site, but bringing water is always recommended!

Please park behind the garden in the Metro Light Rail – Park and Ride parking lot and enter through the gate at the back entrance of the garden!

The minimum age for this volunteer opportunity is 7 with a parent or guardian. All Volunteers under the age of 16 must be accompanied by a parent/guardian. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

2027-01-09 | 8:00 AM - 10:00 AM

Location: Phoenix, AZ, 85015

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2blL4MQI",date:"2027-01-09"},{name:"Afternoon Sort and Pack at St. Mary&#39;s Food Bank - Phoenix",description:`Bring your helping hands to sort, pack, and distribute food that will go to other nonprofits and families in crisis at St. Mary's Food Bank Alliance. You will have a blast meeting new people while working the assembly line!

St. Mary's Food Bank is always in need of donations. Items such as cereal, canned goods, packages of bottled water, sports drinks, as well as dog and cat food are greatly appreciated. Feel free to bring donations with you to the project.

Due to health codes and safety reasons, a volunteer dress code is in effect. Volunteers MUST wear:

 

	
Closed Toe Shoes (sneakers or boots only)

	
Shirts need to be short or long sleeved (No tank tops, spaghetti straps, sleeveless,  midriff or low-cut tops)

	
Pants, jeans preferred.  Shorts are okay at a respectable length. (Must be no shorter than 7” above the knee).

The minimum age for this volunteer opportunity is 12 with a parent or guardian. All Volunteers under the age of 16 must be accompanied by a parent/guardian. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

To speed up the check-in process all volunteers can create an account by clicking the link below. 

Upon arrival, volunteers first need to check in with the Volunteer Leader listed below and sign our check-in sheet, then sign in on St. Mary's tablets to acknowledge the waiver and designate the company/organization you are associated with (HandsOn Greater Phoenix). 

http://stmarysfoodbank.volunteerhub.com/

	
Create account. 

	
Affiliate yourself with HandsOn Greater Phoenix under company name (list is not alphabetized)

	
Sign up for the shift.

	
Please note that all volunteers will need to be affiliated with group name to sign up and view the shift.

New volunteers under 18 attending the project without an adult must complete this waiver of liability for St. Mary's Food Bank Alliance and bring it with them to the project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

2027-01-09 | 12:00 PM - 2:00 PM

Location: Phoenix, AZ, 85009

Volunteers still needed: 16`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2HDc6MQG",date:"2027-01-09"},{name:"Adaptive Cheer (Referral)",description:`Dates: Tuesdays, December 1, 2026-March 2, 2027

Location: Jefferson Recreation Center - 120 S Jefferson Ave, Mesa, AZ 85208

	
6:30pm-7:30pm (Youth)

	
7:30pm-8:30pm (Adult)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics cheer competitions. Participants are placed on teams based on age and ability to practice cheer routines for competitions.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Practice the cheer routines with the athletes and help participants who are struggling with the choreography

	
Be encouraging and cheer on participants while they practice!

	
Experience is cheer, dance, gymnastics or another related area is preferred

Volunteer Number Requesting: 1-4

Please click express interest to be redirected to our volunteer application.

2027-01-12 | 6:30 PM - 8:30 PM

Location: Mesa, AZ, 85208

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fhoWxMAI",date:"2027-01-12"},{name:"Adaptive Basketball - Youth (Referral)",description:`Dates: Wednesdays, December 2, 2026 – March 3, 2027

Location: Jefferson Recreation Center - 120 S Jefferson Ave, Mesa, AZ 85208

	
6pm-7pm (Ages 6-11)

	
7pm-8pm (Ages 12-15)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions. Participants are placed in groups to practice various basketball skills and play basketball games.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches or independently coach a group on a specific basketball skill

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting: 1-4

Additional committed volunteer option- Unified Partner:

 

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions and play with non-disabled peers. Participants practice various basketball drills and play basketball games with teammates. Beginning in February, teams will play games with other cities instead of practice. Games are typically held on Monday or Wednesday nights in either Tempe or Chandler.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Attend and participate in basketball practices

	
Learn rules of a Unified Partner in Special Olympics basketball games

	
Play in local and Special Olympics competitions/games

	
Prior experience in playing basketball and knowledge of general basketball rules is required

Volunteer Number Requesting: 1-4

Please express interest below to be redirected to our volunteer application.

2027-01-13 | 6:00 PM - 8:00 PM

Location: Mesa, AZ, 85208

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009flBAWMA2",date:"2027-01-13"},{name:"Adaptive Basketball- Adult (Referral)",description:`Dates: Wednesdays, December 2, 2026 – March 3, 2027

Location: Eagles Community Center – 828 E Broadway Rd, Mesa, AZ 85204

	
Volunteer time will depend on team but they either practice between 6pm-7pm or 7pm-8pm

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics basketball competitions. Participants are placed in teams to practice various basketball skills and play basketball games. Beginning end of January, teams will play games with other cities instead of practice.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches or independently coach a group on specific basketball skills

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting: 1-4

Please click express interest below to be redirected to our volunteer application.

2027-01-13 | 6:00 PM - 8:00 PM

Location: Mesa, AZ, 85204

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fkzqlMAA",date:"2027-01-13"},{name:"Adaptive Pickleball- Coach/Unified Partner (Referral)",description:`Dates: Thursdays, November 5, 2026 - January 28, 2027 + Tournament on Saturday, January 30, 2027

Location: Mesa Tennis & Pickleball Center - 4125 E McKellips Rd, Mesa, AZ 85215

	
5pm-6pm (Youth)

	
6pm-7pm (Adult – Beginner)

	
7pm-8pm (Adult – Intermediate)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics pickleball competitions. The youth and adult beginner sessions focus on learning pickleball skills, while the adult intermediate session will mainly focus on game play.

Job Description:

	
Coach: will be at practices and if available, play as a Unified Partner in the Special Olympics Pickleball Competition

	
Unified Partner: commit to attending 2-3 practices in January and play in the Special Olympics Pickleball Competition. Must have prior pickleball playing experience and knowledge of pickleball rules

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Assist coaches in running a court or run a court independently if needed with the guidance of a head coach

	
Gathering balls for each court throughout practice

	
Be encouraging and cheer on participants while they practice!

	
Experience is preferred but not required but volunteers must engage in the activity

Volunteer Number Requesting:

	
Volunteers: 1-5

	
Coaches: 2-5

	
Unified Partners: 5-10

Click express interest below to be redirected to our volunteer application.

2027-01-14 | 5:00 PM - 8:00 PM

Location: Mesa, AZ, 85205

Volunteers still needed: 5`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009filggMAA",date:"2027-01-14"},{name:"Game Night at MANA House",description:`Bring your A-game for this fun social event at MANA House, a peer-support organization of homeless and formerly homeless veterans! Volunteers will facilitate Bingo for the Veterans residing at the facility. Join us to help bring joy to those who have valiantly served our country.

The minimum age for this volunteer opportunity is 18.

2027-01-14 | 6:00 PM - 7:30 PM

Location: Phoenix, AZ, 85009

Volunteers still needed: 3`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A6RFnEMQW",date:"2027-01-14"},{name:"January 2027 Park Cleanup – Kiwanis Park (at The Cloud) (Referral)",description:`Join Keep Tempe Beautiful on Saturday, January 16th to clean up Kiwanis Park! We'll pick up trash and litter.

We will be at The Cloud at Kiwanis Park (5233 S Ash Ave, Tempe, AZ 85283).

Click Express Interest below to be redirected to our SIGN UP.

1-hour shifts, 3 in total: 8–9am, 9–10am and 10–11am. Sign up for one session or several. Your time slot will start and end on time; we won't ask you to stay longer.

Bring water, sunscreen, a hat and gloves.

There is no minimum age to participate, and we will have staff on-site to sign any documents for community service requirements.

We're also looking for Day Chairs to help run the event: setup and teardown, sign-in and sign-out, the raffle, the parking lot, sorting trash from recyclables, photos and video, and more. Day Chairs get public recognition in our post-event summaries.

2027-01-16 | 8:00 AM - 11:00 AM

Location: Tempe, AZ, 85283

Volunteers still needed: 10`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A7QNUeMQO",date:"2027-01-16"},{name:"2027 MLK Service Weekend: Sort and Pack at St. Mary&#39;s Food Bank",description:`Bring your helping hands to sort, pack, and distribute food that will go to other nonprofits and families in crisis at St. Mary's Food Bank Alliance. You will have a blast meeting new people while working the conveyer belt!

St. Mary's Food Bank is always in need of donations. Items such as cereal, canned goods, packages of bottled water, sports drinks, as well as dog and cat food are greatly appreciated. Feel free to bring donations with you to the project.

Due to health codes and safety reasons, a volunteer dress code is in effect. Volunteers MUST wear:

 

	
Closed Toe Shoes (sneakers or boots only)

	
Shirts need to be short or long sleeved (No tank tops, spaghetti straps, sleeveless,  midriff or low-cut tops)

	
Pants, jeans preferred.  Shorts are okay at a respectable length. (Must be no shorter than 7” above the knee).

The minimum age for this volunteer opportunity is 12 with a parent or guardian. All Volunteers under the age of 16 must be accompanied by a parent/guardian. Volunteers ages 16 and 17 who aren't attending a project with a parent/guardian MUST bring a Youth Waiver signed by a parent or guardian, to each project.

To speed up the check-in process all volunteers can create an account by clicking the link below. 

Upon arrival, volunteers first need to check in with the Volunteer Leader listed below and sign our check-in sheet, then sign in on St. Mary's tablets to acknowledge the waiver and designate the company/organization you are associated with (HandsOn Greater Phoenix). 

http://stmarysfoodbank.volunteerhub.com/

	
Create account. 

	
Affiliate yourself with HandsOn Greater Phoenix under company name (list is not alphabetized)

	
Sign up for the shift.

	
Please note that all volunteers will need to be affiliated with group name to sign up and view the shift.

New volunteers under 18 attending the project without an adult must complete this Waiver of Liability for St. Mary's Food Bank Alliance and bring it with them to the project.

If you would like to register your child, please email the opportunity coordinator listed below and ask to reserve a guest slot. Please note, volunteers 13 years or older can create their own HandsOn account and sign up for opportunities directly (activation fee is not applicable for those under the age of 16).

2027-01-16 | 8:00 AM - 10:00 AM

Location: Phoenix, AZ, 85009

Volunteers still needed: 14`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2aFNUMQ2",date:"2027-01-16"},{name:"2027 MLK Service Weekend: Furry Friends at Forever Loved Pet Sanctuary",description:`Forever Loved's mission is to help overlooked senior dogs in Arizona find their forever homes. Help care for these furry friends while they wait for adoption!

Volunteer duties may include feeding, cleaning, grooming, walking, and socializing with the dogs.

The minimum age for this opportunity is 16. All volunteers aged 16 & 17 attending without a parent/guardian MUST bring a signed Youth Waiver to each project.

Volunteers must show up at 8:30am. No one will be present to let you through the gates if you are more than 5 minutes late.

Please wear closed-toe shoes and long pants that can get dirty! We recommend bringing a water bottle and wearing sunscreen. The sanctuary is located on a private residence. Please park on the street in front of the house without blocking any driveways. Your volunteer leader will meet you out front!

2027-01-16 | 8:30 AM - 10:00 AM

Location: Scottsdale, AZ, 85254

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2Zv8cMQC",date:"2027-01-16"},{name:"2027 MLK Service Weekend: Medical Sort and Pack at Project C.U.R.E.",description:`-

2027-01-16 | 9:00 AM - 12:00 PM

Location: Phoenix, AZ, 85009

Volunteers still needed: 13`,link:"https://www.handsonphoenix.org/opportunity/a0CUi0000A2bBuHMQU",date:"2027-01-16"},{name:"HeARTsy (Peoria) Art Class Volunteer Adaptive Adults (Referral)",description:`During COVID, in 2020, Heartsy started working with adaptive adults with disabilities here in AZ including the Arc of Tempe, Tempe Pathway to Work, Treasure House and city park and recreation groups in Peoria, Surprise, Mesa, and Phoenix.  We love to have FUN so bring your silly side, your best sence of humor and a joke or two if that's your style! EVERYONE IS ACCEPTED HERE! 

After 4 years of experience specifically teaching this special group of individuals, we know their attention span, we know what arts materials they are able to safely manipulate and how to keep them moving successfully through a 2 hour program. ( While laughing, smiling, and having FUN!) 

As a volunteer in the classroom we sometimes have a student who would benefit from one on one assistance. No arts experience is necessary, just patience, kindness and a smile.

These students have a variety of intellectual, physical and mental disabilities. They sometimes find it hard to fit into a typical public group arts class and therefore need a special program, such as this, which is catered to their special style of learning. You will be AMAZED at what they create! 

We are looking for (5) volunteers MAXIMUM to help us in class. Verifying by phone is mandatory to confirm your enrollment for this class. Please call Tina upon registration at 651-334-3997. Let's meet outside in the parking lot or at the front door 15 minutes early ( I often could use a helping hand carrying materials inside.) Please wait there until we arrive as we are often coming from other classes/locations and timing is a bit flexible within 10-15 minutes. 

The minimum age for this volunteer opportunity is 16 with a parent/guardian. Please let us know if you plan to bring a child under the age of 18.

This is a casual, relaxed atmosphere. Please wear comfortable close-toed shoes, and feel free to wear jeans and a solid black T-shirt so the students know who Heartsy helpers are. (Please no shirts with words on them as they are distracting to this population) 

If you have questions, please call or email Tina Ferguson @ (651) 334-3997 or Tina@beHeARTsy.com

Please note: We are generally not reachable the day of class, during class time or in transit to classes. Questions or comments must be emailed or texted to Tina 24 hours in advance. Pleasr respect our prep time.

Thank you so much for your support! Your assistance in our classes or at 3rd Monday art material preparation day has been absolutely key to our success as a volunteer based NonProfit 501.c3 organization.

2027-01-19 | 10:30 AM - 12:30 PM

Location: Peoria, AZ, 85345

Volunteers still needed: 5`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009A3AnuMAF",date:"2027-01-19"},{name:"HeARTsy (Peoria) Art Class Volunteer-Senior Citizens (Referral)",description:`HeARTsy's Executive director, artist and architect, Tina Ferguson, has worked with Seniors since 2009 when she closed her Architectural Fitm to start a for profit arts education business inspired by her own Nana after her grandfathers unexpected death.  Before COVID, Artsy Smartsy was Minnesota and Arizonas largest Senior arts education provider specializing in the fine arts education of seniors with Alzheimer's, Dementia and Parkinson's Disease. She won the Phoenix Major's Art Award in 2018 for her work with these populations. 

 

Because many low income senior communities in Phoenix could not afford arts classes, Tina founded a non profit 501.C3 in 2018 and Heartsy has now taught classes specifically dedicated to this population in Scottsdale, Phoenix, Peoria, Surprise, Tempe and Sun Lakes! 

Each class teaches different arts mediums including clay, decoupage, weaving, alcohol inks, silk and glass painting, puzzle and umbrella painting and so much more! 

We love to have FUN so bring your silly side, your best sence of humor and a joke or two if that's your style! EVERYONE IS ACCEPTED HERE! 

After 15 total years of experience specifically teaching this special group of individuals, we know their attention span, we know what arts materials they are able to safely manipulate and how to keep them moving successfully through a 2 hour program. ( While laughing, singing, smiling, and having FUN!) 

As a volunteer in the classroom we sometimes have a student who would benefit from one on one assistance. No arts experience is necessary, just patience, kindness and a smile.

These senior students' art abilities vary from independent seniors to those with a care giver and significant cognitive decline (Alzheimer's and Parkinson's Disease). They sometimes find it hard to fit into a typical public group arts class and therefore need a special program, such as this, which is catered to their special style of learning. You will be AMAZED at what they create! 

We are looking for (5) volunteers MAXIMUM to help us in class. Verifying by phone is mandatory to confirm your enrollment for this class. Please call Tina upon registration at 651-334-3997. This is our second class in Peoria on this day (please feel free to volunteer for our adaptive arts class which starts at 12:30-2) so please come in and the staff at the front desk will direct you to our classroom. (I park on the West side of the building by the little park and can always use a helping hand loading up after class if you'd like to park on that side as well!)

The minimum age for this volunteer opportunity is 16 with a parent/guardian. Please let us know if you plan to bring a child under the age of 18.

This is a casual, relaxed atmosphere. Please wear comfortable close-toed shoes, and feel free to wear jeans and a solid black T-shirt so the students know who Heartsy helpers are. (Please no shirts with words on them as they are distracting to this population) 

If you have questions, please call or email Tina Ferguson @ (651) 334-3997 or Tina@beHeARTsy.com

Please note: We are generally not reachable the day of class, during class time or in transit to classes. Questions or comments must be emailed or texted to Tina 24 hours in advance. Pleasr respect our prep time.

Thank you so much for your support! Your assistance in our classes or at 3rd Monday art material preparation day has been absolutely key to our success as a volunteer based NonProfit 501.c3 organization.

2027-01-19 | 12:45 PM - 2:45 PM

Location: Peoria, AZ, 85345

Volunteers still needed: 5`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009A3CWwMAN",date:"2027-01-19"},{name:"Adaptive Cheer (Referral)",description:`Dates: Tuesdays, December 1, 2026-March 2, 2027

Location: Jefferson Recreation Center - 120 S Jefferson Ave, Mesa, AZ 85208

	
6:30pm-7:30pm (Youth)

	
7:30pm-8:30pm (Adult)

Activity Description:

	
This program is for individuals with intellectual disabilities to prepare them for Special Olympics cheer competitions. Participants are placed on teams based on age and ability to practice cheer routines for competitions.

Job Description:

	
Assist with set up and clean up 15-30 minutes before and after practice

	
Practice the cheer routines with the athletes and help participants who are struggling with the choreography

	
Be encouraging and cheer on participants while they practice!

	
Experience is cheer, dance, gymnastics or another related area is preferred

Volunteer Number Requesting: 1-4

Please click express interest to be redirected to our volunteer application.

2027-01-19 | 6:30 PM - 8:30 PM

Location: Mesa, AZ, 85208

Volunteers still needed: 4`,link:"https://www.handsonphoenix.org/opportunity/a0CUi00009fhoWyMAI",date:"2027-01-19"}]},Sm={title:"City of Flagstaff",note:null,opportunities:[{name:"Open Space Working Group meeting",description:`Come meet with Open Space Stewards, and get updates on Flagstaff Open Space's projects at Picture Canyon, McMillan Mesa, and Observatory Mesa Natural Preserves!

2026-12-09 | 10:30 AM - 12:00 PM

Location: White Dove Coffee Shop

Category: Stewardship`,date:"2026-12-09",link:"https://volunteer.flagstaffaz.gov/Calendar"},{name:"The Great Pinecone Drop Clean-Up",description:`Ring in the new year with service! Join fellow volunteers in tidying downtown following the Great Pinecone Drop on New Year’s Eve! All necessary supplies and warm drinks will be provided.

2027-01-01 | 9:00 AM - 10:00 AM

Location: Heritage Square

Category: Community Clean Up

• ALL Sustainability Volunteers - Litter Pickup & Removal (28 spots available)`,date:"2027-01-01",link:"https://volunteer.flagstaffaz.gov/Calendar"},{name:"Full Moon Hike",description:`PROSE - Open Space hosts a full moon walk on one of our beautiful Open Space properties--a different spot each month. We start about a half-hour before the moon rises, walk on either a loop trail or out-and-back, and watch the full moon rise. Come check out your open spaces, and meet new people! Check each month for specific starting time, meeting place, and what trail we'll walk for that full moon. Wear sturdy shoes, dress for the weather, and bring a red-light flashlight and hiking poles, but we'll have extras! This month, we'll walk the 2-mile Nate Avery Loop at Buffalo Park, which has some incline but is primarily flat. We'll meet at Buffalo Park by the buffalo!

2026-12-23 | 4:45 PM - 6:00 PM

Location: Buffalo Park

Category: Special Event`,date:"2026-12-23",link:"https://volunteer.flagstaffaz.gov/Calendar"}]},Si={handsOnGreaterPhoenix:Pm,cityOfFlagstaff:Sm};function zl(e){return e&&e.replace(/&#39;/g,"'").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&#8217;/g,"’").replace(/&#8216;/g,"‘").replace(/&#8220;/g,"“").replace(/&#8221;/g,"”").replace(/&nbsp;/g," ")}function Fi(e,n){let t=e;if(!t&&n){const o=n.match(/(\d{4}-\d{2}-\d{2})\s*\|/);o&&(t=o[1])}if(!t)return!0;const r=new Date(t+"T23:59:59");if(isNaN(r.getTime()))return!0;const i=new Date;return i.setHours(0,0,0,0),r>=i}function vd(e){return e.map(n=>({...n,name:zl(n.name),description:zl(n.description)})).filter(n=>Fi(n.date,n.description))}const wd={title:"HandsOn Greater Phoenix",note:'For referral volunteer opportunities (marked "Referral" in the title), please contact the listed volunteer coordinator directly to confirm whether service hours can be verified, since HandsOn cannot sign off on hours for projects run by partner organizations.',opportunities:[{name:"TopGolf Competition - Gilbert",link:"https://www.handsonphoenix.org/calendar",description:`Volunteers are needed for event support.
In addition, cheer and support the athletes at the Gilbert TopGolf Competition! 


Time: 8:45 AM- 1:00 PM

Date: Saturday, August 1, 2026

Location: 1689 S Santan Village Pkwy, Gilbert, AZ 85295

Age: 8+

Interests: Sports & Recreation`},{name:"Maggie's Place Spruce Up",link:"https://www.handsonphoenix.org/calendar",description:`Maggie's Place provides safe housing and community for homeless pregnant women. 
Work alongside the moms residing at The Michael House in Glendale to help clean and maintain their home.


Time: 10:00 AM - 12:00 PM

Date: Saturday, August 1, 2026

Location: Details about location will be provided after registration

Age: 12+ 
The minimum age for this volunteer opportunity is 12 with a parent or guardian. Any volunteer UNDER the age of 16 MUST be accompanied by a parent/gaurdian. Volunteers 16 and 17 MUST bring a Youth Waiver signed by a parent or guardian, to each project.

Interests: Family Services`},{name:"Grief Peer Support Group Facilitators for Kids & Caregivers",link:"https://www.handsonphoenix.org/calendar",description:`Seeking volunteers who enjoy helping grieving kids and families and can facilitate a peer support group. 
Note: Training and orientations are required (Provided).
This opportunity is great for students who want to explore the mental health field or individuals who have lost a loved one and want to support others.


Time: 5:30 PM - 8:15 PM

Date: Tuesday, August 4, 2026

Location: 21505 N 78th Ave #120, Peoria, AZ 85382

Age: 14+ 
The minimum age to volunteer is 14, however, an adult is required. Any volunteers 18+ don't need a parent /guardian.

Interests: Mental Health, colleges`},{name:"Heart of Isaac Community Center - Food Distribution",link:"https://www.handsonphoenix.org/calendar",description:`Seeking for volunteers to support families in communities. Help to create a safe and welcoming place where families can quickly access food.


Time: 8:00 AM - 11:00 AM

Date: Thursday, August 6, 2026

Location: Heart of Isaac, 1403 N 32nd Avenue, Phoenix, AZ, 85009

Age: 18+

Interests: Help the homeless, passionate about helping others`},{name:"From the Ground Up: Volunteeer Day at the Ranch",link:"https://www.handsonphoenix.org/calendar",description:`Interested in helping animals? Then this opportunitiy is for you! Seeking for volunteers who enjoy the outdoors and want to make an impact on the ranch and the horses who call it home. Volunteers will work together on multiple hands-on projects, such as: Fence repairs, stall cleaning and refreshing, barn organization, and general facility beautification. Voluunteers wil help to create a safer and more welcoming environment for horses and animals. In addition, no experience is needed! Connect with nature and be part of something meaningful.


Time: 7:00 AM - 9:30 AM

Date: Saturday, August 8, 2026
August 22, 2026

Location: Wildcat Ranch Phoenix, AZ, 85042

Age: 12+
The minimum age to volunteer for this opportunity is 12, however, an adult is required. Any volunteers 18+ don't need a parent/guardian

Interests: Animals, outdoors`},{name:"August 2026 Monthly Park Cleanup and Stinknet Removal - Kiwanis Park",link:"https://www.handsonphoenix.org/calendar",description:`Join Keep Tempe Beautiful to clean up Kiwanis Park and remove invasive stinknet. Volunteers will help to remove trash, litter, and stinknet. In addition, volunteers can also do shifts anywhere from 1 hour - 2 hours. Volunteers can also expect to help with event setup, teardwon, event raffles, parking lot attendence, taking photos, and more.


Time: 7:00 AM - 9:00 AM

Date: Saturday, August 15, 2026

Location: Kiwanis Park (6111 S All America Way, Tempe, AZ 85283); More location details will be provided upon registration.

Age: There is NO MINIMUM AGE TO VOLUNTEER!!!`},{name:"Chef's Night Off at HomeBase",link:"https://www.handsonphoenix.org/calendar",description:`Enjoy cooking? Then this opportunitiy is for you. Seeking for volutneers who want to help prepare and serve dinner for homeless youth and young adults. In addition, volunteers will also help pack lunches that willl be distributed to homeless youth and young adults. Volunteers must wear closed-toed shoes to every project, and long hair should be pulled back.


Time: 4:00 PM - 6:00 PM

Date: Monday, August 10, 2026

Location: HomeBase Youth Services, Phoenix, AZ, 85014

11+ 
The minimum age for this opportunitiy is 11+, however, a parent/guardian is required. Ages 16-17 can volunteer without a parent or guardian, but they MUST bring a youth waiver signed by a parent/guardian.

Interests: Cooking, Helping the homeless`},{name:"Rise and Dine at HomeBase",link:"https://www.handsonphoenix.org/calendar",description:`Seeking for volunteers who  will provide a warm, wholesome breakfast for homeless youth and young adults at HomeBase Youth Services. Sere up pancakes, bacon, eggs and toast with a smile! Volunteers must wear closed-toe shoes, and long hair must be pulled back.


Location: HomeBase Youth Services, Phoenix, AZ, 85014
Date: Saturday, August 15, 2026Time: 8:00 AM - 10:00 AM

Age: 11+ 
The minimum age for this opportunitiy is 11+, however, a parent/guardian is required. Ages 16-17 can volunteer without a parent or guardian, but they MUST bring a youth waiver.

Interests: Cooking, Helping the homeless`},{name:"Afternoon Sort and Pack at St. Mary's Food Bank-Phoenix",link:"https://www.handsonphoenix.org/calendar",description:`Seeking for volunteers to sort, pack, and distribute food that will go to other nonprofits and families in crisis. Volunteers MUST wear closed toe shoes, short/long sleeved shirts, and pants/jeans.


Location: Full details will be proided after registration.

Date: Saturday, August 15, 2026

Time: 12:00 PM - 2:00 PM

Age: 12+ 
The minimum age for this opportunitiy is 12+, however,a parent/guardian is required. Ages 16-17 can volunteer without a parent or guardian, but they MUST bring a youth waiver.

Interests: Helping the homeless`},{name:"August 2026 #TrashTag Cleanup and Stinknet Removal - Tempe Town Lake",link:"https://www.handsonphoenix.org/calendar",description:`Enjoy helping our enviornment? Join Keep Tempe Beautiful to clean up Tempe Town Lake and remove invasive stinknet. You'll be in the area between the Mill Ave Bridges next to North Shore Beach Tempe, AZ, 85288. While volunteering, you will work on Trash and litter removal, along with stinknet removal. You can spend anywhere from 1 hour shifts to even 3 hour shifts. Volunteers can also expect to help with event setup, teardwon, event raffles, parking lot attendence, taking photos, and more.


Location: Tempe, AZ, 85288; Further details about location will be provided after registering.
Date: Monday, August 24, 2026

Time: 4:00 PM - 6:00 PM

Age: 14+ 
The minimum age to volunteer for this opportunitiy is 14, however, a parent/guardian is required. Ages 16-17 can volunteer without a parent or guardian, but they MUST bring a youth waiver.

Interests: Helping the environment, Cleaning`},{name:"Thrift Shop Assistants at Hope's Closet",link:"https://www.handsonphoenix.org/opportunity/a0CUi00006H5HDeMAN/thrift-shop-assistants-at-hopes-closet",description:`Hope's Closet is a New Life Center's social enterprise thrift store, and are seeking for volunteers who can collect and sort clothing donations, move items to the sales floor, and organize clothing racks.


Location: Hope's Closet, Goodyear, AZ, 85338

Date: Saturday, August 22, 2026

Time: 10:00 AM - 12:00 PM

Age: 14+ 
The minimum age to volunteer for this opportunitiy is 14, however, a parent/guardian is required. Ages 16 to 17 can volunteer without a parent.guardian, but they MUST bring a youth waiver.

Interests: Cleaning, Helping the community`},{name:"Administrative Tasks - Tempe Office",link:"https://www.handsonphoenix.org/calendar",description:`Help with administrative tasks at the Tempe office.

Date: Various dates available.

Location: Tempe, AZ

Age: 14+`},{name:"Pizza Maing with St. Vincent de Paul",link:"https://www.handsonphoenix.org/calendar",description:`Do you enjoy cooking? Help prepare 150 pizzas for Friday night dinner service at St. Vincent de Paul. Volunteers will help roll out dough, spread out the sauce, layer on toppings, and get the pizzas into the ovens to cook. Please wear closed-toe shoes, mid-thigh length shorts or pants, and sleeved skirts. Hairnets, gloves, and aprons will be provided, but pizza making ccan get messy, so ensure to dress accordingly!


Location: Full details will be provided after registration.

Date: August 28, 2026

Time: 1:00 PM - 3:00 PMAge 12+ 
The minimum age for this opportunity is 12, however, a parent or guardian is required. Ages 16 to 17 can volunteer without a parent.guardian, but they MUST bring a youth waiver.

Interests: Cooking, helping the homeless`}]},kd={title:"City of Flagstaff",note:null,opportunities:[{name:"Full Moon Bike Ride/Hike!",link:"https://volunteer.flagstaffaz.gov/Calendar",description:`Enjoy outdoor activites? Then this opportunitiy is for you! Enjoy a night out walking on a trail or out and back, and watch the full moon rise. You can meet new people, bike, and hike during this event. You will go on the Karen Cooper FUTS trail, which lasts about 6 miles.


Age: 0+
Any age can participate.

Location: Frances Short Pond

Date: July 29, 2026

Time: 7:30 PM - 9:30 PM`},{name:"Garden Maintenance Volunteer Day - Bonito",link:"https://volunteer.flagstaffaz.gov/Calendar",description:`Enjoy nature and plants? Then this opportunitiy is for you.

**Note: The Garden Maintenance Volunteer Opportunitiy is available in multiple locations across Flagstaff. Scroll down for more locations.**

Garden Volunteer days are a great way to become directly involved in a community garden, interact with other gardeners, and ensure the gardens continue to thrive in the future. As a volunteer, here are the things you might do:

•Turning compost
•Weeding
•Caring for communal plots
•Hands-on learning expereinces and creative, garden inspired projects.

This opportunitiy is wonderful if you are looking to build gardening skills, meet new people, or simply spend time giving back to the community.


Age: 0+
Any age can participate.

Location: Bonito Community Garden Pond

Date: August 04, 2026  

Time: 7:30 PM - 9:30 PM`},{name:"Garden Maintenance Volunteer Day - Southside",link:"https://volunteer.flagstaffaz.gov/Calendar",description:`Enjoy nature and plants? Then this opportunitiy is for you.

Garden Volunteer days are a great way to become directly involved in a community garden, interact with other gardeners, and ensure the gardens continue to thrive in the future. As a volunteer, here are the things you might do: 

•Turning compost
•Weeding
•Caring for communal plots
•Hands-on learning expereinces and creative, garden inspired projects.


Age: 0+
Any age can participate.

Location: Southside Community Garden

Date: August 04, 2026  

Time: 4:00 PM - 6:00 PM`},{name:"Garden Maintenance Volunteer Day - Hal Jensen",link:"https://volunteer.flagstaffaz.gov/Calendar",description:`Enjoy nature and plants? Then this opportunitiy is for you.

Garden Volunteer days are a great way to become directly involved in a community garden, interact with other gardeners, and ensure the gardens continue to thrive in the future. As a volunteer, here are the things you might do: 

•Turning compost
•Weeding
•Caring for communal plots
•Hands-on learning expereinces and creative, garden inspired projects.


Age: 0+
Any age can participate.

Location: Hal Jensen Recreation Center Garden

Date: August 21, 2026

Time: 4:00 PM - 6:00 PM`},{name:"Invasive Weed Identification, Removal & Reseeding",link:"https://volunteer.flagstaffaz.gov/Calendar",description:`Volunteers are requested to help manage invasive weeds at Picture Canyon. In addition to helping the enviornment, you will also learn valuable information on gardening skills, such as how to remove weeds, and plant flowers. This event is on every other Wednesday.

Age: 0+
Any Age can participate.

Location: Picture Canyon Natural & Cultural Preserve

Dates: Every other Wednesday morning.

Time: 7:00 AM - 10:00 AM`},{name:"Mushroom Walk!",link:"https://volunteer.flagstaffaz.gov/Calendar",description:`Join mushroom enthusiasts for the Arizona Watchable Wildlife Experience's afternoon mushroom walk! During this event, you will assist with finding fungi and mushrooms. The event is free, but participation is limited to 20.

Age: 0+
Any age can participate. 

Location: Location details will be revealed after registration.

Date: August 22, 2026

Times:
•9:00 AM - 11:00 AM
•11:30 AM - 1:30 PM`},{name:"Full Moon Hike -- Mars Hill Trail",link:"https://volunteer.flagstaffaz.gov/Calendar",description:`Enjoy outdoor activites? Then this opportunitiy is for you! Enjoy a night out walking on a trail or out and back, and watch the full moon rise. You can meet new people and hike during this event. You will go on the Mars Hill Trail, which lasts about 3 miles.


Age: 0+
Any age can participate.

Location: Observatory Mesa - Mars Hill Trail

Date: July 29, 2026

Time: 6:15 PM - 8:15 PM`}]};var Hl,Fl;const Ir=((Fl=(Hl=Si.handsOnGreaterPhoenix)==null?void 0:Hl.opportunities)==null?void 0:Fl.length)>0?Si.handsOnGreaterPhoenix:wd,xm={...Ir,note:'For referral volunteer opportunities (marked "Referral" in the title), please contact HandsOn Greater Phoenix to confirm whether volunteer hours can be verified for that project before signing up.',opportunities:Ir===wd?Ir.opportunities.filter(e=>Fi(e.date)):vd(Ir.opportunities).map(e=>({...e,link:e.link||"https://www.handsonphoenix.org/calendar"}))};var Bl,Yl;const Ur=((Yl=(Bl=Si.cityOfFlagstaff)==null?void 0:Bl.opportunities)==null?void 0:Yl.length)>0?Si.cityOfFlagstaff:kd,Am={...Ur,opportunities:Ur===kd?Ur.opportunities.filter(e=>Fi(e.date)):vd(Ur.opportunities).map(e=>({...e,link:e.link||"https://volunteer.flagstaffaz.gov/Calendar"}))},ye={handsOnGreaterPhoenix:xm,arizonaStateParks:{title:"Arizona State Parks and Trails",note:`Note: The following opportunities require an application, which can be done through this link:
                                 https://azstateparks.com/Open-Volunteer-Positions
                                         Apply to learn more about dates and times.`,opportunities:[{name:"Fort Verde State Historic Park",link:"https://azstateparks.com/Open-Volunteer-Positions",description:`Seeking volunteers for the following positions:

•Special Event Ambassador: Assist with various event duties throughout the year during many fun events.

•Front Desk/Visitor Services - Greet park visitors at the park's first point of contact and collect park entry fees, assist in the Visitor Center with retail sales, and provide general park information.

•Interpretive Services - Assist park staff in communicating information relating to the history of Fort Verde State Historic Park, the town of Camp Verde, and surrounding areas.`},{name:"Jerome State Historic Park",link:"https://azstateparks.com/Open-Volunteer-Positions",description:`Seeking volunteers for the following positions:

•Interpretive Services - Assist park staff in communicating information relating to Jerome State Historic Park, the Douglas family, mining, geology, and the town of Jerome.

•Visitor Services - Welcome guests, assist in the Park Store with retail sales, and provide general park information.`},{name:"Picacho Peak State Park",link:"https://azstateparks.com/Open-Volunteer-Positions",description:`Seeking volunteers for the following positions: 

•Trail Maintenance - General trail maintenance and litter removal

•Visitor Services - Welcome guests, assist in the Visitor Center with retail sales, and provide general park information`},{name:"Rockin' River Ranch State Park",link:"https://azstateparks.com/Open-Volunteer-Positions",description:`Seeking volunteers for the following positions: 

•Trail Ambassador - Welcome and guide guests along our beautiful trail system.

•Visitor Services - Greet park visitors at the park's first point of contact and collect park entry fees, assist in the Visitor Center with retail sales, and provide general park information.`},{name:"Red Rock State Park",link:"https://azstateparks.com/Open-Volunteer-Positions",description:`Seeking volunteers for the following positions:

•Entry Station Attendant - Greet park visitors at the park's first point of contact and collect park entry fees. Must be friendly, patient, and willing to answer basic visitor questions about the park and surrounding Sedona area. Volunteer shifts are typically 3.5 hours (afternoon shift) or 4 hours (morning shift) but shorter shifts on a weekly or every other week basis may be considered.`},{name:"Catalina State Park",link:"https://azstateparks.com/Open-Volunteer-Positions",description:`Seeking volunteers for the following positions:

•Visitor Services - Welcome guests, assist in the Park Store with retail sales, and provide general park information.`}]},cityOfFlagstaff:Am,juniorAchievement:{title:"Junior Achievement of Arizona",note:`                                               Fill out the Youth Consent here:
 https://drive.google.com/file/d/1bXq56e-_GomNSrz1bKU4tejfmIB1fouD/view?usp=sharing`,opportunities:[{name:"Administrative Tasks-Tempe Office",link:"https://www.jaaz.org/volunteer/admin-tasks/",description:`Help Junior Achievement with various tasks while helping students. This opportunitiy requires a positive attitude and good attention. 

Dates: Thursdays, but contact taylors@jaaz.org in order to reschedule if needed.

Time: 2:00 PM - 4:00 PM, but contact taylors@jaaz.org to reschedule if needed. 

Ages: Any age can generally volunteer, but contact taylors@jaaz.org to confirm. 


Location:
Junior Achievement Tempe Office
636 W. Southern Ave., Tempe, AZ 85282`},{name:"JA High School Heroes",link:"https://www.jaaz.org/program/ja-high-school-heroes/",description:`JA High School Heroes provides exciting leadership opportunities to high school students. You will help students in elementary schools as well. 

After participation in this program, you will not only gain leadership, but will also:
 •Identify qualities of a leader and recognize the role of civic leadership in a community.
•Use strong presentation skills to communicate effectively.
•Recognize and use techniques that further teamwork and achieve group goals.
•Use a problem-solving technique to solve personal and professional problems.
• Apply critical-thinking skills to work-based problems.
•Recognize that decisions have consequences.
•Recognize the value of constructive feedback and the growth mind-set.
•Develop a personal action plan. 

Date: Contact taylors@jaaz.org for more information on upcoming dates. 

Time: Contact taylors@jaaz.org for more information on upcoming times.

Location: Contact taylors@jaaz.org for more information on upcoming location.`}]},feedMyStarvingChildren:{title:"Feed My Starving Children",note:null,opportunities:[{name:"FMSC MobilePack",link:"https://www.fmsc.org/volunteer-listing/?search_term=85260&search_start=2026-06-28&search_end=2026-07-31&miles=150&chosen_mode=Near%20Location&users_zip=85260",description:`Seeking volunteers to measure and pack dry meals, such as rice, soy, dried vegetables, and vitamins. This opportunitiy takes just two hours of your time!

Location: Multiple locations, register to find all locations.

Times: Multiple times, register to view all times.

Age: 5+`}]},azSustainabilityAlliance:{title:"Arizona Sustainability Alliance",note:null,opportunities:[{name:"",link:"https://www.azsustain.org/volunteer",description:""}]},bureauOfLandManagement:{title:"Bureau Of Land Management Arizona",note:null,opportunities:[{name:"Preserving History: A Freedom 250 Volunteer Day",link:"https://www.blm.gov/get-involved/resource-advisory-councils/near-you/oregon-washington/klamath-falls/volunteer",date:"2026-06-20",description:`Join the Bureau of Land Management's Klamath Falls Field Office to take part in hands-on projects that support future generations.

Volunteers are requested to help remove invasive weeds to help the wetland ecosystem.

The BLM will provide tools and supplies, though volunteers are still encouraged to bring lunch, water, hats, gloves, sturdy shoes, long-sleeved clothing, and a camera to capture the experience!

Date: June 20, 2026

Time: 10 AM - 2 PM

Location: Wood River Wetland`}]},lostOurHomesPetRescue:{title:"Lost Our Homes Pet Rescue",note:null,opportunities:[{name:"Shadow Shift",link:"https://lostourhome.galaxydigital.com/calendar/2026/08?",description:`This opportunity is mainly for new volunteers at Lost Our Homes Pet Rescue.

During this opportunitiy, you will tour the Lost Our Homes Facility go over proper Shelter Care, procedures, and other volunteer growth opportunities. After this opportunitiy, you will not only be confident and ready, but will also be eligible for independent Shelter Care shifts and more!

To proceed with this opportunity, specific orientations are needed. 


Age: 8+ 
The minimum age to volunteer for this opportunitiy is 8, however, anyone 8-15 require a parent/guardian. Ages 16-17 can volunteer without a parent, but require a parental waiver. Anyone above the age of 18 can volunteer alone.


Dates and Times: There are numerous dates and times to volunteer for this opportunitiy. Each session is 2 hours long. Visit Lost Our Homes Pet Rescue to learn more information.


Location: 
2323 S Hardy Dr 
Tempe, AZ  85282`},{name:"Shelter Care",link:"https://lostourhome.galaxydigital.com/calendar/2026/08?",description:`Shelter Care is a wonderful opportunity to help pets in need.

Volunteers are requeted for the following: 

•Laundry and dishes 

•Cleaning kennels 

•Logging donations, 

•Sweeping and mopping 

•Restocking and organizing supplies

•Other special projects. 

This opportunity is VERY family friendly and wonderful for animal lovers. 

To proceed with this opportunity, specific orientations are needed. 


Age: 8+ 
The minimum age to volunteer for this opportunitiy is 8, however, anyone 8-15 require a parent/guardian. Ages 16-17 can volunteer without a parent, but require a parental waiver. Anyone above the age of 18 can volunteer alone.


Dates and Times: There are numerous dates and times to volunteer for this opportunitiy. Each session is 2 hours long. Visit Lost Our Homes Pet Rescue to learn more information.


Location: 
2323 S Hardy Dr 
Tempe, AZ  85282`}]}};Object.keys(ye).forEach(e=>{ye[e]={...ye[e],opportunities:ye[e].opportunities.filter(n=>Fi(n.date,n.description))}});const Mm=Object.freeze(Object.defineProperty({__proto__:null,organizations:ye},Symbol.toStringTag,{value:"Module"}));function Cm(){const[e,n]=b.useState([{sender:"ai",text:"Hi! I'm Quest AI. Tell me your interests and location, and I will find the best volunteer opportunity near you!"}]),[t,r]=b.useState(""),[i,o]=b.useState(!1),a=b.useRef(null);b.useEffect(()=>{a.current&&(a.current.scrollTop=a.current.scrollHeight)},[e]);const s=JSON.stringify(ye);async function l(){if(!t.trim()||i)return;const f=t;r(""),o(!0),n(d=>[...d,{sender:"user",text:f}]);try{const d=await bm(f,s);n(g=>[...g,{sender:"ai",text:d}])}catch(d){n(g=>[...g,{sender:"ai",text:`Error: ${d.message}`}])}finally{o(!1)}}function u(f){f.key==="Enter"&&!f.shiftKey&&(f.preventDefault(),l())}return p.jsxs("div",{className:"quest-page-wrap",children:[p.jsx(gr,{current:"quest"}),p.jsxs("div",{className:"quest-page",children:[p.jsx("h1",{className:"quest-title",children:"Quest AI"}),!yd()&&p.jsxs("div",{className:"quest-config-banner",children:["Quest AI isn't connected yet. Add your Firebase API key in ",p.jsx("code",{children:"src/config/firebaseConfig.js"})," to enable live responses."]}),p.jsx("div",{className:"quest-chat-scroll",ref:a,children:e.map((f,d)=>p.jsxs("div",{className:`quest-message-row ${f.sender}`,children:[f.sender==="ai"&&p.jsx("span",{className:`quest-avatar ai${i&&d===e.length-1?" loading":""}`,children:"✨"}),p.jsx("div",{className:`quest-bubble ${f.sender}`,children:f.text}),f.sender==="user"&&p.jsx("span",{className:"quest-avatar user",children:"👤"})]},d))}),p.jsxs("div",{className:"quest-input-bar",children:[p.jsxs("div",{className:"quest-input-wrap",children:[p.jsx("input",{className:"quest-input",value:t,onChange:f=>r(f.target.value),onKeyDown:u}),!t&&p.jsx("span",{className:"quest-input-placeholder",children:"Ask Quest AI..."})]}),p.jsx("button",{className:"quest-send-btn",onClick:l,children:i?"⋯":"➤"})]})]})]})}const Tm="modulepreload",Em=function(e){return"/"+e},_l={},Nm=function(n,t,r){let i=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),s=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));i=Promise.allSettled(t.map(l=>{if(l=Em(l),l in _l)return;_l[l]=!0;const u=l.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${f}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":Tm,u||(d.as="script"),d.crossOrigin="",d.href=l,s&&d.setAttribute("nonce",s),document.head.appendChild(d),u)return new Promise((g,y)=>{d.addEventListener("load",g),d.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${l}`)))})}))}function o(a){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=a,window.dispatchEvent(s),!s.defaultPrevented)throw a}return i.then(a=>{for(const s of a||[])s.status==="rejected"&&o(s.reason);return n().catch(o)})},bd="AIzaSyDyePdZI22sIGwZ84yK5mwOzjhtrVwq8us";function Wl(){return!!bd}const jm={handsOnGreaterPhoenix:"/org/hands-on-greater-phoenix",arizonaStateParks:"/org/arizona-state-parks",azSustainabilityAlliance:"/org/az-sustainability-alliance",bureauOfLandManagement:"/org/bureau-of-land-management",cityOfFlagstaff:"/org/city-of-flagstaff",feedMyStarvingChildren:"/org/feed-my-starving-children",lostOurHomesPetRescue:"/org/lost-our-homes-pet-rescue",juniorAchievement:"/org/junior-achievement"},Pd="vh_geocode_cache_v5";let Dr=null;function Vm(e){var n;return(n=window.google)!=null&&n.maps?Promise.resolve(window.google):Dr||(Dr=new Promise((t,r)=>{const i=document.createElement("script");i.src=`https://maps.googleapis.com/maps/api/js?key=${e}&libraries=places,geometry`,i.async=!0,i.onload=()=>{const o=document.createElement("script");o.src="https://unpkg.com/@googlemaps/markerclusterer/dist/index.min.js",o.onload=()=>t(window.google),o.onerror=()=>t(window.google),document.head.appendChild(o)},i.onerror=r,document.head.appendChild(i)}),Dr)}function Lm(e){if(!e)return null;const n=e.match(/Location:\s*([^\n]+)/i);if(!n)return null;let t=n[1].trim();return t=t.replace(/,?\s*AZ,\s*AZ/i,", AZ"),t.toLowerCase().includes("details")||t.toLowerCase().includes("provided after")||t.toLowerCase().includes("provided upon")||t.toLowerCase().includes("contact")||t.toLowerCase().includes("various")||t.toLowerCase().includes("multiple")||t.toLowerCase().includes("tbd")||t.length<4?null:/^\d{5}$/.test(t)?`${t}, AZ`:t}function Om(){try{const e=localStorage.getItem(Pd);return e?JSON.parse(e):{}}catch{return{}}}function Rm(e){try{localStorage.setItem(Pd,JSON.stringify(e))}catch{}}async function Im(e,n,t){const r=n.toLowerCase().trim();return t[r]?t[r]:new Promise(i=>{new e.maps.Geocoder().geocode({address:n+", Arizona",componentRestrictions:{country:"us"},bounds:new e.maps.LatLngBounds(new e.maps.LatLng(31.3,-114.8),new e.maps.LatLng(37,-109))},(a,s)=>{if(s==="OK"&&a[0]){const{lat:l,lng:u}=a[0].geometry.location,f={lat:l(),lng:u()};t[r]=f,i(f)}else t[r]=null,i(null)})})}async function Um(e,n,t){const r=Om(),i=[],o=[];for(const[s,l]of Object.entries(n))for(const u of l.opportunities){const f=Lm(u.description);f&&o.push({name:u.name,orgKey:s,loc:f})}t(`Locating ${o.length} opportunities...`);let a=0;for(const s of o){const l=await Im(e,s.loc,r);l&&i.push({name:s.name,orgKey:s.orgKey,lat:l.lat,lng:l.lng}),a++,a%10===0&&t(`Locating opportunities... (${a}/${o.length})`),await new Promise(u=>setTimeout(u,60))}return Rm(r),i}function Dm(){const e=Hi(),n=b.useRef(null),t=b.useRef(null),r=b.useRef([]),[i,o]=b.useState(""),[a,s]=b.useState(""),[l,u]=b.useState(null),[f,d]=b.useState(!1),[g,y]=b.useState(""),[v,k]=b.useState(""),[A,h]=b.useState("Loading map..."),[c,m]=b.useState([]);b.useEffect(()=>{if(!Wl())return;let S=!1;return Vm(bd).then(async T=>{var Le;if(S||!n.current)return;const E=new T.maps.Map(n.current,{center:{lat:33.4484,lng:-111.95},zoom:9,mapTypeControl:!1});if(t.current=E,h("Locating opportunities..."),await new Promise(X=>setTimeout(X,150)),S)return;const{organizations:I}=await Nm(async()=>{const{organizations:X}=await Promise.resolve().then(()=>Mm);return{organizations:X}},void 0);if(S)return;const V=Object.values(I).reduce((X,Ge)=>X+Ge.opportunities.length,0);console.log(`MapsPage: loaded ${V} opportunities`);const q=await Um(T,I,h);if(S)return;m(q),r.current.forEach(X=>X.setMap(null));const J=q.map(X=>{const Ge=new T.maps.Marker({position:{lat:X.lat,lng:X.lng},title:X.name});return Ge.addListener("click",()=>u(X)),Ge});r.current=J,(Le=window.markerClusterer)!=null&&Le.MarkerClusterer?new window.markerClusterer.MarkerClusterer({map:E,markers:J}):J.forEach(X=>X.setMap(E)),d(!0),h("")}).catch(()=>{S||(y("Google Maps failed to load. Check your API key in src/config/googleMapsConfig.js."),h(""))}),()=>{S=!0}},[]);function w(){var E;if(k(""),s(""),!f){k("The map is still loading — try again in a moment.");return}if(!i.trim()){k("Enter an address first.");return}const S=window.google;if(!((E=S==null?void 0:S.maps)!=null&&E.Geocoder)){k("Geocoding not available. Try reloading.");return}new S.maps.Geocoder().geocode({address:i,componentRestrictions:{country:"us"},bounds:new S.maps.LatLngBounds(new S.maps.LatLng(31.3,-114.8),new S.maps.LatLng(37,-109))},(I,V)=>{var Ge,Gn;if(V!=="OK"||!I[0]){k(`Couldn't find that address. Try adding a city, e.g. "1110 W Washington, Phoenix".`);return}const q=I[0].geometry.location;let J=null,Le=1/0;for(const Oe of c){const M=(Gn=(Ge=S.maps.geometry)==null?void 0:Ge.spherical)!=null&&Gn.computeDistanceBetween?S.maps.geometry.spherical.computeDistanceBetween(q,new S.maps.LatLng(Oe.lat,Oe.lng)):zm(q.lat(),q.lng(),Oe.lat,Oe.lng);M<Le&&(Le=M,J=Oe)}if(!J){k("No mapped opportunities found.");return}u(J),t.current.panTo({lat:J.lat,lng:J.lng}),t.current.setZoom(13),new S.maps.DirectionsService().route({origin:q,destination:{lat:J.lat,lng:J.lng},travelMode:S.maps.TravelMode.DRIVING},(Oe,M)=>{if(M==="OK"){const N=Oe.routes[0].legs[0],j=Math.round(N.duration.value/60),W=(N.distance.value/1609.34).toFixed(1);s(`📍 ${J.name} — ${W} mi · ${j} min away`)}else k(`Found nearest opportunity (${J.name}) but couldn't calculate drive time.`)})})}function x(){if(!l)return;const S=jm[l.orgKey];S&&e(S),u(null)}return p.jsxs("div",{className:"maps-page",children:[p.jsx(gr,{current:"maps"}),p.jsxs("div",{className:"maps-map-wrap",children:[Wl()?p.jsx("div",{className:"maps-map-canvas",ref:n}):p.jsx("div",{className:"maps-not-configured",children:p.jsxs("p",{children:["Add your Google Maps API key in ",p.jsx("code",{children:"src/config/googleMapsConfig.js"})]})}),g&&p.jsx("div",{className:"maps-not-configured",style:{background:"rgba(40,0,0,0.85)"},children:p.jsx("p",{children:g})}),A&&p.jsxs("div",{className:"maps-loading-banner",children:[p.jsx("span",{className:"maps-loading-spinner"})," ",A]}),p.jsxs("div",{className:"maps-search-panel",children:[p.jsx("input",{className:"maps-address-input",placeholder:"Address",value:i,onChange:S=>o(S.target.value),onKeyDown:S=>S.key==="Enter"&&w()}),p.jsx("button",{className:"maps-find-btn",onClick:w,children:"Find Nearest Opportunity"}),v&&p.jsx("span",{className:"maps-find-error",children:v}),a&&p.jsx("span",{className:"maps-travel-time",children:a}),p.jsx("p",{className:"maps-location-note",children:"📌 Some pin locations are approximate based on the area listed. Register with the organization for exact details."})]})]}),l&&p.jsx("div",{className:"maps-sheet-overlay",onClick:()=>u(null),children:p.jsxs("div",{className:"maps-sheet",onClick:S=>S.stopPropagation(),children:[p.jsx("span",{className:"maps-sheet-name",children:l.name}),p.jsx("button",{className:"maps-sheet-btn",onClick:x,children:"Click to View Organization"})]})})]})}function zm(e,n,t,r){const o=u=>u*Math.PI/180,a=o(t-e),s=o(r-n),l=Math.sin(a/2)**2+Math.cos(o(e))*Math.cos(o(t))*Math.sin(s/2)**2;return 6371e3*2*Math.atan2(Math.sqrt(l),Math.sqrt(1-l))}const _m="/assets/Image2-DbNKlkYW.png";function Wm(){return p.jsxs("div",{className:"about-page",children:[p.jsx(gr,{current:"about"}),p.jsxs("div",{className:"about-scroll",children:[p.jsx("div",{className:"about-hero",style:{backgroundImage:`url(${_m})`},children:p.jsxs("div",{className:"about-hero-text",children:[p.jsx("h1",{className:"about-mission-title",children:"Our Mission"}),p.jsx("p",{className:"about-mission-body",children:`With the right tools and access to meaningful opportunities,
any student can make a difference. VolunteerHigh empowers
students to connect with
causes they care about, building lasting community
impact and growing service.`})]})}),p.jsxs("div",{className:"about-section",children:[p.jsxs("div",{className:"about-divider-row",children:[p.jsx("div",{className:"rule"}),p.jsx("span",{className:"label",children:"About VolunteerHigh"}),p.jsx("div",{className:"rule"})]}),p.jsx("p",{className:"about-body-text",children:`Created By A Student, for Students.

VolunteerHigh is a platform designed to help high school students in Arizona discover meaningful volunteer opportunities
 in their lcoal communities. Finding volunteer work can be difficult, with opportunities scattered across different websites and organizations.
VolunteerHigh simplifies this process by displaying various organizations in one place.`})]})]})]})}function va(e){const n=/(https?:\/\/[^\s]+)/g;return e.split(n).map((r,i)=>n.test(r)&&r.startsWith("http")?p.jsx("a",{href:r,target:"_blank",rel:"noopener noreferrer",children:r},i):p.jsx(Sa.Fragment,{children:r},i))}const Hm=[{question:"Is VolunteerHigh Free?",answer:"Yes! VolunteerHigh is a completely free tool that can be used by anybody in Arizona."},{question:"Do I have to sign up to use VolunteerHigh?",answer:"No. VolunteerHigh requires no sign ups, though some opportunities require an account or aplication."},{question:"What organizations is VolunteerHigh partnered with?",answer:"VolunteerHigh is partnered with 8 organizations across the valley as of now."},{question:"Can I use VolunteerHigh in California?",answer:"No. VolunteerHigh is currently a platform designed only for students in Arizona."},{question:"How can I contact VolunteerHigh",answer:"Email VolunteerHighSupport@gmail.com"},{question:"Where can I contact the organizations?",answer:`Here are our following partner organizations, and their contact information:

Arizona State Parks and Trails:
Phone: (602) 542-7152
Email: crichards@azstateparks.gov

HandsOnGreaterPhoenix:
Main: 602.973.2212
Email: info@handsonphoenix.org

City of Flagstaff:
Email: Blake.Commisso@flagstaffaz.gov

Junior Achievement of Arizona:
Email: taylors@jaaz.org

Feed My Starving Children:
Email: info@fmsc.org

Arizona Sustainability Alliance:
Email: info@azsustain.org

Bureau of Land Management:
Email: elitchfield@az.go

Lost Our Home Pet Rescue:
Email: Volunteering@lostourhome.org`}];function Fm({question:e,answer:n}){const[t,r]=b.useState(!1);return p.jsxs("div",{className:"faq-row",children:[p.jsxs("button",{className:"faq-question-row",onClick:()=>r(i=>!i),children:[p.jsx("span",{children:e}),p.jsx("span",{className:"faq-toggle-icon",children:t?"−":"+"})]}),t&&p.jsx("p",{className:"faq-answer",children:va(n)})]})}function Bm(){return p.jsxs("div",{className:"faq-page",children:[p.jsx(gr,{current:"faq"}),p.jsx("div",{className:"faq-scroll",children:p.jsxs("div",{className:"faq-inner",children:[p.jsxs("div",{className:"faq-divider-row",children:[p.jsx("div",{className:"rule"}),p.jsx("span",{className:"label",children:"FAQ's"}),p.jsx("div",{className:"rule"})]}),Hm.map((e,n)=>p.jsx(Fm,{question:e.question,answer:e.answer},n))]})})]})}function Cn({title:e,note:n,opportunities:t,centerTitle:r,bannerImage:i,contactEmail:o}){const[a,s]=b.useState(null),[l,u]=b.useState(""),f=b.useMemo(()=>{if(!l.trim())return t;const y=l.toLowerCase();return t.filter(v=>v.name.toLowerCase().includes(y)||v.description.toLowerCase().includes(y))},[t,l]),d=a!==null?t[a]:null;function g(y){if(!o)return null;const v=`Volunteering Inquiry — ${y}`,k=`Hi,

I'm interested in the "${y}" volunteer opportunity with ${e}, and I'd like to learn more.

Thank you!`;return`mailto:${o}?subject=${encodeURIComponent(v)}&body=${encodeURIComponent(k)}`}return p.jsxs("div",{className:"org-page",children:[i&&p.jsx("div",{className:"org-banner",style:{backgroundImage:`url(${i})`}}),p.jsxs("div",{className:`org-header${r?" center-title":""}`,children:[p.jsx("h1",{className:"org-title",children:e}),n&&p.jsx("p",{className:"org-note",children:va(n)})]}),p.jsxs("div",{className:"org-body",children:[p.jsxs("div",{className:"org-list-pane",children:[p.jsx("h2",{className:"org-list-heading",children:"Opportunities Near You 📍"}),p.jsx("input",{className:"org-search-input",type:"text",placeholder:"Search opportunities...",value:l,onChange:y=>u(y.target.value)}),p.jsx("div",{className:"org-list-scroll",children:f.length===0?p.jsx("p",{className:"org-list-empty",children:"No opportunities match your search."}):f.map(y=>{const v=t.indexOf(y);return p.jsx("button",{className:`org-list-item${a===v?" selected":""}`,onClick:()=>s(v),children:y.name},v)})})]}),p.jsx("div",{className:"org-divider"}),p.jsx("div",{className:"org-detail-pane",children:p.jsx("div",{className:"org-detail-scroll",children:d?p.jsxs(p.Fragment,{children:[p.jsx("h3",{className:"org-detail-name",children:d.name}),p.jsx("p",{className:"org-detail-description",children:va(d.description)}),p.jsxs("div",{className:"org-detail-actions",children:[d.link&&p.jsx("a",{className:"org-apply-button",href:d.link,target:"_blank",rel:"noopener noreferrer",children:"View Official Listing ↗"}),o&&p.jsxs("a",{className:"org-apply-button org-apply-button-secondary",href:g(d.name),children:["✉ Email ",e]})]})]}):p.jsx("p",{className:"org-detail-placeholder",children:"Select an opportunity on the left to view details"})})})]})]})}const Tn={arizonaStateParks:"crichards@azstateparks.gov",handsOnGreaterPhoenix:"info@handsonphoenix.org",cityOfFlagstaff:"Blake.Commisso@flagstaffaz.gov",juniorAchievement:"taylors@jaaz.org",feedMyStarvingChildren:"info@fmsc.org",azSustainabilityAlliance:"info@azsustain.org",bureauOfLandManagement:"elitchfield@az.go",lostOurHomesPetRescue:"Volunteering@lostourhome.org"};function Ym(){const e=ye.handsOnGreaterPhoenix;return p.jsx(Cn,{title:e.title,note:e.note,opportunities:e.opportunities,contactEmail:Tn.handsOnGreaterPhoenix})}function Zm(){const e=ye.arizonaStateParks;return p.jsx(Cn,{title:e.title,note:e.note,opportunities:e.opportunities,centerTitle:!0,contactEmail:Tn.arizonaStateParks})}function Gm(){const e=ye.cityOfFlagstaff;return p.jsx(Cn,{title:e.title,note:e.note,opportunities:e.opportunities,contactEmail:Tn.cityOfFlagstaff})}function $m(){const e=ye.juniorAchievement;return p.jsx(Cn,{title:e.title,note:e.note,opportunities:e.opportunities,centerTitle:!0,contactEmail:Tn.juniorAchievement})}function qm(){const e=ye.feedMyStarvingChildren;return p.jsx(Cn,{title:e.title,note:e.note,opportunities:e.opportunities,contactEmail:Tn.feedMyStarvingChildren})}function Jm(){const e=ye.azSustainabilityAlliance;return p.jsx(Cn,{title:e.title,note:e.note,opportunities:e.opportunities,contactEmail:Tn.azSustainabilityAlliance})}function Qm(){const e=ye.bureauOfLandManagement;return p.jsx(Cn,{title:e.title,note:e.note,opportunities:e.opportunities,contactEmail:Tn.bureauOfLandManagement})}function Km(){const e=ye.lostOurHomesPetRescue;return p.jsx(Cn,{title:e.title,note:e.note,opportunities:e.opportunities,contactEmail:Tn.lostOurHomesPetRescue})}function Xm(){return p.jsx(Qf,{children:p.jsxs(Bf,{children:[p.jsx(ce,{path:"/",element:p.jsx(nm,{})}),p.jsx(ce,{path:"/home",element:p.jsx(vm,{})}),p.jsx(ce,{path:"/quest",element:p.jsx(Cm,{})}),p.jsx(ce,{path:"/maps",element:p.jsx(Dm,{})}),p.jsx(ce,{path:"/about",element:p.jsx(Wm,{})}),p.jsx(ce,{path:"/faq",element:p.jsx(Bm,{})}),p.jsx(ce,{path:"/org/hands-on-greater-phoenix",element:p.jsx(Ym,{})}),p.jsx(ce,{path:"/org/arizona-state-parks",element:p.jsx(Zm,{})}),p.jsx(ce,{path:"/org/city-of-flagstaff",element:p.jsx(Gm,{})}),p.jsx(ce,{path:"/org/junior-achievement",element:p.jsx($m,{})}),p.jsx(ce,{path:"/org/feed-my-starving-children",element:p.jsx(qm,{})}),p.jsx(ce,{path:"/org/az-sustainability-alliance",element:p.jsx(Jm,{})}),p.jsx(ce,{path:"/org/bureau-of-land-management",element:p.jsx(Qm,{})}),p.jsx(ce,{path:"/org/lost-our-homes-pet-rescue",element:p.jsx(Km,{})})]})})}Po.createRoot(document.getElementById("root")).render(p.jsx(Sa.StrictMode,{children:p.jsx(Xm,{})}));
