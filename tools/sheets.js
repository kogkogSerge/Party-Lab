// листы всех форм по позам и проверка обрезки холстом: node tools/sheets.js index.html <папка для png>
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1500,height:1300}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+path.resolve(process.argv[2]));await pg.waitForTimeout(400);
const res=await pg.evaluate(()=>{
 const keys=Object.keys(NF.F).sort((a,b)=>(a[0]+a[1]+a.slice(2).padStart(4,'0')).localeCompare(b[0]+b[1]+b.slice(2).padStart(4,'0')));
 const poses=[['idle',{act:'idle',bob:0,leg:0,atk:0,def:0}],['walk a',{act:'walk',bob:1,leg:1,atk:0,def:0}],['walk b',{act:'walk',bob:0,leg:0,atk:0,def:0}]];
 for(const s of [1,3,5,7])poses.push(['atk'+s,{act:'attack',bob:0,leg:0,atk:NF.ATK[s],def:0,stp:s,emit:s===3,fr:true}]);
 poses.push(['defend',{act:'defend',bob:0,leg:0,atk:0,def:1}]);
 const clip=[],sheets=[],per=12,CW=180,CH=135;
 const one=(k,p,tk)=>{const c=document.createElement('canvas');c.width=280;c.height=210;const x=c.getContext('2d');const NK=.72*(NZ[+k[1]]||1);x.setTransform(1,0,0,1,140,125);x.translate(0,30);x.scale(NK,NK);const ps=[];try{NF.draw(x,k,Object.assign({shot:3,tk:tk,emit:false,stp:0,fr:false},p),ps,false,1.3/NK)}catch(e){clip.push(k+' ERR '+e.message)}return c};
 const edge=c=>{const d=c.getContext('2d').getImageData(0,0,280,210).data;let hit='';for(let i=0;i<280;i++){if(d[(i)*4+3]>20)hit+='T';if(d[(209*280+i)*4+3]>20)hit+='B'}for(let j=0;j<210;j++){if(d[(j*280)*4+3]>20)hit+='L';if(d[(j*280+279)*4+3]>20)hit+='R'}return[...new Set(hit)].join('')};
 for(let s=0;s<keys.length;s+=per){const ks=keys.slice(s,s+per),cv=document.createElement('canvas');cv.width=90+CW*poses.length;cv.height=22+CH*ks.length;const g=cv.getContext('2d');g.fillStyle='#CFE4F7';g.fillRect(0,0,cv.width,cv.height);g.fillStyle='#14112B';g.font='12px sans-serif';poses.forEach((p,i)=>g.fillText(p[0],90+i*CW+6,14));
  ks.forEach((k,r)=>{g.fillStyle='#14112B';g.font='bold 13px sans-serif';g.fillText(k,4,22+r*CH+20);g.font='11px sans-serif';const nm=(NFM[k]||[''])[0];nm.split(' ').forEach((w,i)=>g.fillText(w,4,22+r*CH+38+i*13));g.fillText(NF.LEGGED[k]?nfGait(k):'-',4,22+r*CH+90);
   poses.forEach((p,i)=>{for(const tk of [0,3,7]){const c=one(k,p[1],tk);const e=edge(c);if(e)clip.push(k+' '+p[0]+' tk'+tk+' '+e);if(tk===3){g.strokeStyle='#9bb8d6';g.strokeRect(90+i*CW,22+r*CH,CW,CH);g.drawImage(c,0,0,280,210,90+i*CW,22+r*CH,CW,CH)}}})});
  sheets.push(cv.toDataURL('image/png'))}
 return{n:keys.length,clip:[...new Set(clip)],sheets}});
res.sheets.forEach((d,i)=>fs.writeFileSync((process.argv[3]||'.')+'/s'+String(i).padStart(2,'0')+'.png',Buffer.from(d.split(',')[1],'base64')));
console.log('forms',res.n,'sheets',res.sheets.length,'errors',errs,'\nобрезано:',res.clip.join('\n'));await b.close()})();
