// Spracuje airline_routes.json (Jonty/airline-route-data) na kompaktnú sieť nízkonákladových liniek.
var LCC_OTHER={'Jet2':'Jet2','Jet2.com':'Jet2','Eurowings':'Eurowings','Eurowings Europe':'Eurowings','Vueling':'Vueling','Norwegian Air Shuttle':'Norwegian','Norwegian Air Sweden':'Norwegian','Norwegian Air International':'Norwegian','Volotea':'Volotea','Transavia':'Transavia','Transavia France':'Transavia','Pegasus':'Pegasus','AJet':'AJet','Air Arabia':'Air Arabia','Air Arabia Maroc':'Air Arabia','Air Arabia Egypt':'Air Arabia','Air Arabia Abu Dhabi':'Air Arabia','flydubai':'flydubai','Flynas':'flynas','flyadeal':'flyadeal','Air Cairo':'Air Cairo','Fly One':'FLYONE','FlyOne Armenia':'FLYONE','FlyArystan':'FlyArystan','Iberia Express':'Iberia Express','Level':'Level','PLAY':'PLAY'};
function lccFam(n){var l=n.toLowerCase();
  if(l.indexOf('ryanair')===0||n==='Malta Air'||n==='Buzz'||n.indexOf('Lauda')===0)return'R';
  if(l.indexOf('wizz')===0)return'W';
  if(l.indexOf('easyjet')===0)return'E';
  return null}
function processRoutes(d,home){
  home=home||'BTS';
  var ap={},e={},othIdx={},oth=[];
  function addap(c){if(ap[c])return;var a=d[c];ap[c]=[a.city_name,a.country_code,Math.round(+a.latitude*1000)/1000,Math.round(+a.longitude*1000)/1000,a.name]}
  Object.keys(d).forEach(function(c){
    var out=[];(d[c].routes||[]).forEach(function(r){
      if(!d[r.iata])return;var f={},o={};
      r.carriers.forEach(function(x){var k=lccFam(x.name);if(k)f[k]=1;else if(LCC_OTHER[x.name])o[LCC_OTHER[x.name]]=1});
      var fam=Object.keys(f).sort().join(''),os=Object.keys(o).sort().map(function(n){if(!(n in othIdx)){othIdx[n]=oth.length;oth.push(n)}return othIdx[n]});
      if(!fam&&!os.length)return;addap(r.iata);out.push([r.iata,fam,os,r.km||0,r.min||0])});
    if(out.length){addap(c);e[c]=out.sort(function(a,b){return a[0]<b[0]?-1:1})}
  });
  if(!e[home])throw new Error('Letisko '+home+' v dátach chýba');
  return{v:2,home:home,ap:ap,e:e,oth:oth}
}
if(typeof module!=='undefined')module.exports={processRoutes:processRoutes};
