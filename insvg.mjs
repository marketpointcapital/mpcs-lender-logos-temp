const C=()=>[...document.querySelectorAll('svg')].filter(s=>{const r=s.getBoundingClientRect();return r.width>40&&r.height>12&&r.width<900&&!s.closest('[aria-hidden=true] svg use')});
function lum(c){const m=c.match(/[\d.]+/g);if(!m)return -1;return Math.round(.3*m[0]+.59*m[1]+.11*m[2])}
export function list(){return C().map((s,i)=>{const r=s.getBoundingClientRect();const p=s.closest('header,nav,[class*=logo],[id*=logo],a[href="/"],footer');const f=s.querySelector('path,polygon,rect,text,g,circle');const col=f?getComputedStyle(f).fill:'';return [i,Math.round(r.width),Math.round(r.height),Math.round(r.top+scrollY),p?(p.tagName+'.'+(typeof p.className=='string'?p.className.slice(0,20):'')):'-',col,lum(col),s.querySelectorAll('*').length].join('|')}).join('\n')}
function ser(s){const c=s.cloneNode(true);const a=[s,...s.querySelectorAll('*')],b=[c,...c.querySelectorAll('*')];
 a.forEach((e,i)=>{const cs=getComputedStyle(e);const t=b[i];for(const p of['fill','stroke','stroke-width','opacity','fill-opacity','fill-rule','display','visibility','font-family','font-size','font-weight','stop-color','stop-opacity']){const v=cs.getPropertyValue(p);if(v)t.style.setProperty(p,v)}});
 const r=s.getBoundingClientRect();if(!c.getAttribute('viewBox'))c.setAttribute('viewBox','0 0 '+r.width+' '+r.height);c.setAttribute('xmlns','http://www.w3.org/2000/svg');c.setAttribute('xmlns:xlink','http://www.w3.org/1999/xlink');
 c.querySelectorAll('use').forEach(u=>{const h=u.getAttribute('href')||u.getAttribute('xlink:href');if(h&&h[0]=='#'){const d=document.querySelector(h);if(d){const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=d.innerHTML;u.replaceWith(g)}}});
 const vb=c.getAttribute('viewBox').split(/[\s,]+/).map(Number);return [new XMLSerializer().serializeToString(c),vb[2]/vb[3]]}
async function proc(svgText,ar,slot,op){const W=slot[0]=='B'?1600:800;const H=Math.round(W/ar);const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgText);await i.decode();
 const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(i,0,0,W,H);const im=x.getImageData(0,0,W,H),d=im.data;
 for(let k=0;k<d.length;k+=4){if(!d[k+3])continue;const r=d[k],g=d[k+1],b=d[k+2],L=.3*r+.59*g+.11*b,mx=Math.max(r,g,b),mn=Math.min(r,g,b);
  if(op=='white'){d[k]=d[k+1]=d[k+2]=255}else if(op=='black'){d[k]=d[k+1]=d[k+2]=17}else if(op=='d2w'&&L<100){d[k]=d[k+1]=d[k+2]=255}else if(op=='w2b'&&L>190&&mx-mn<40){d[k]=d[k+1]=d[k+2]=17}}
 let x0=W,y0=H,x1=-1,y1=-1;for(let y=0;y<H;y++)for(let xx=0;xx<W;xx++){if(d[(y*W+xx)*4+3]>8){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y}}
 x.putImageData(im,0,0);if(x1<0)return null;const w=x1-x0+1,h=y1-y0+1,p=Math.round(Math.max(w,h)*.03);const c2=document.createElement('canvas');c2.width=w+2*p;c2.height=h+2*p;c2.getContext('2d').drawImage(c,x0,y0,w,h,p,p,w,h);
 return {blob:await new Promise(r=>c2.toBlob(r,'image/png')),w:c2.width,h:c2.height,url:c2.toDataURL()}}
export async function go(cid,jobs){const S=C();const out=[],log=[];
 for(const j of jobs){const s=S[j.idx];if(!s){log.push('noidx '+j.idx);continue}const [t,ar]=ser(s);
  for(const slot of j.slots){const op=(j.ops||{})[slot]||'';const r=await proc(t,ar,slot,op);if(!r){log.push(slot+' empty');continue}
   const name=cid+'-'+(slot[0]=='B'?'BNR':'TMB')+'-'+(slot[1]=='L'?'BLO':'WHT')+'.png';out.push({name,blob:r.blob});log.push(slot+' '+r.w+'x'+r.h);
   // preview
   const pv=document.createElement('div');pv.style.cssText='position:fixed;z-index:2147483647;left:'+(10+out.length*10)+'px;top:'+(10+out.length*95)+'px;background:'+(slot[1]=='D'?'#111':'#fff')+';padding:8px;border:2px solid red';const im=new Image();im.src=r.url;im.style.cssText='max-height:80px;max-width:500px';pv.append(im);document.body.append(pv)}}
 const w=window.open('','ghup');let sent=false;try{if(w&&w.location.href=='about:blank'){w.close()}else{w.postMessage({files:out},'*');sent=true}}catch(e){w.postMessage({files:out},'*');sent=true}
 return {sent,log}}
