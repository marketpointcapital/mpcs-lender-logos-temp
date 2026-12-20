export default async function(Q){
 const W=s=>'https://images.weserv.nl/?url='+encodeURIComponent(s)+'&output=png';
 const out=[],log=[];
 for(const q of Q){
  const isB=q.slot.startsWith('B'), svg=q.op.startsWith('svg');
  let u=W(q.src)+(svg?(isB?'&w=1600':'&w=800'):'');
  try{
   const i=new Image();i.crossOrigin='anonymous';i.src=u;await i.decode();
   const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;
   const x=c.getContext('2d');x.drawImage(i,0,0);
   const im=x.getImageData(0,0,c.width,c.height),d=im.data;
   const op=q.op.replace(/^svg/,'');
   for(let k=0;k<d.length;k+=4){ if(!d[k+3])continue;
     const r=d[k],g=d[k+1],b=d[k+2],L=.3*r+.59*g+.11*b,mx=Math.max(r,g,b),mn=Math.min(r,g,b);
     if(op=='white'){d[k]=d[k+1]=d[k+2]=255}
     else if(op=='black'){d[k]=d[k+1]=d[k+2]=17}
     else if(op=='d2w'&&L<100){d[k]=d[k+1]=d[k+2]=255}
     else if(op=='w2b'&&L>190&&mx-mn<40){d[k]=d[k+1]=d[k+2]=17}
   }
   // trim
   let x0=c.width,y0=c.height,x1=-1,y1=-1;
   for(let y=0;y<c.height;y++)for(let xx=0;xx<c.width;xx++){if(d[(y*c.width+xx)*4+3]>8){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y}}
   x.putImageData(im,0,0);
   if(x1<0){log.push(q.cid+' '+q.slot+' empty');continue}
   const w=x1-x0+1,h=y1-y0+1,p=Math.round(Math.max(w,h)*0.03);
   const c2=document.createElement('canvas');c2.width=w+2*p;c2.height=h+2*p;
   c2.getContext('2d').drawImage(c,x0,y0,w,h,p,p,w,h);
   const blob=await new Promise(r=>c2.toBlob(r,'image/png'));
   for(const s of q.slot.split('+')){
     const nm=q.cid+'-'+(s[0]=='B'?'BNR':'TMB')+'-'+(s[1]=='L'?'BLO':'WHT')+'.png';
     out.push({name:nm,blob,slot:s,cid:q.cid,w:c2.width,h:c2.height,check:q.check||0});
   }
  }catch(e){log.push(q.cid+' '+q.slot+' ERR '+e)}
 }
 window.__out=out;
 return {n:out.length,log};
}
export async function sheet(items){ // items: [{src(url or blob), slot, label}]
 document.body.innerHTML='';document.body.style.cssText='margin:0;background:#888;font:11px sans-serif';
 const g=document.createElement('div');g.style.cssText='display:flex;flex-wrap:wrap;gap:4px;padding:4px';document.body.append(g);
 for(const it of items){const b=document.createElement('div');const dark=it.slot[1]=='D';
  b.style.cssText='width:'+(it.slot[0]=='B'?300:140)+'px;height:110px;background:'+(dark?'#111':'#fff')+';display:flex;flex-direction:column;align-items:center;justify-content:center;color:'+(dark?'#ccc':'#333');
  const im=new Image();im.src=it.src;im.style.cssText='max-width:92%;max-height:80px;object-fit:contain';b.append(im);const t=document.createElement('div');t.textContent=it.label;b.append(t);g.append(b)}
 await new Promise(r=>setTimeout(r,4000));return items.length;
}
