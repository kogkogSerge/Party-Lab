// прогон трёх чаш без игрока: node tools/sim.js index.html <минут> <прогонов>
const {chromium}=require('playwright');const path=require('path');
(async()=>{const [file,mins,runs]=[process.argv[2],+process.argv[3]||15,+process.argv[4]||3];
const b=await chromium.launch();
const one=async(i)=>{const pg=await b.newPage({viewport:{width:393,height:852}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(500);
 const r=await pg.evaluate(async(mins)=>{
  fresh();while(S.dishes.length<3)S.dishes.push({food:[],ams:[],spawn:0});S.focus=-1;const made={lime:0,spore:0,bone:0};const _l=loot;loot=function(d,k,x,y,n){made[k]+=(n||1);return _l(d,k,x,y,n)};
  S.dishes.forEach(d=>{d.ams.length=0;for(const nf of['sponge','hunter','fungus']){const G=GEN.fresh();G.nf=nf;const L2=newLin(),[x,y]=rndIn(.5);d.ams.push(newAm({x,y,e:.8,G,hue:L2.hue,lin:L2.lin,gn:{fear:.5,soc:.5,rep:.5}}))}});
  const out=[];const snap=()=>S.dishes.map(d=>{const c={g:0,p:0,f:0},st={g:0,p:0,f:0};for(const a of d.ams)if(a.G){const s=nfSp(a);c[s]++;st[s]=Math.max(st[s],stageOf(a))}return c.g+'/'+c.p+'/'+c.f+' st'+st.g+st.p+st.f});
  const sum={g:0,p:0,f:0,n:0,pa:0,noAd:0},zero={g:0,p:0,f:0};
  for(let m=1;m<=mins;m++){for(let k=0;k<600;k++){update(.1)}
   if(m%60===0)await new Promise(r=>setTimeout(r,0));
   S.dishes.forEach(d=>{const c={g:0,p:0,f:0};for(const a of d.ams)if(a.G)c[nfSp(a)]++;if(m>3){const pa=d.ams.filter(a=>a.G&&a.G.bent==='hunter').length;sum.pa+=pa;if(!pa)sum.noAd++;for(const s in c){sum[s]+=c[s];if(!c[s])zero[s]++}sum.n++}});
   if(m%5===0||m===mins)out.push(m+'m: '+snap().join(' | '))}
  return {out,avg:{g:(sum.g/sum.n).toFixed(1),p:(sum.p/sum.n).toFixed(1),f:(sum.f/sum.n).toFixed(1),adultP:(sum.pa/sum.n).toFixed(1),noAdultShare:(sum.noAd/sum.n).toFixed(2)},zeroMin:zero,madePerMinPerDish:Object.fromEntries(Object.entries(made).map(([k,v])=>[k,(v/mins/3).toFixed(2)]))};
 },mins);
 console.log("avg",JSON.stringify(r.avg),"zero",JSON.stringify(r.zeroMin),"loot",JSON.stringify(r.madePerMinPerDish),r.out[r.out.length-1],errs.slice(0,2).join("|"));await pg.close();return r};
await Promise.all(Array.from({length:runs},(_,i)=>one(i)));await b.close()})();
