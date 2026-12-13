importScripts('process.js');
var URL_DATA='https://raw.githubusercontent.com/Jonty/airline-route-data/main/airline_routes.json';
onmessage=function(e){
  var url=(e.data&&e.data.url)||URL_DATA,ctl=new AbortController(),tm=setTimeout(function(){ctl.abort()},90000);
  fetch(url,{cache:'no-store',signal:ctl.signal}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()})
  .then(function(d){clearTimeout(tm);var out=processRoutes(d,'BTS');var n=(out.e[out.home]||[]).length;if(n<10)throw new Error('podozrivo málo liniek ('+n+')');postMessage({ok:true,data:out})})
  .catch(function(err){clearTimeout(tm);postMessage({ok:false,error:err&&err.name==='AbortError'?'vypršal čas sťahovania':String(err&&err.message||err)})});
};
