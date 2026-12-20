export default async function(){

function bgOf(el){while(el&&el!==document.documentElement){const c=getComputedStyle(el).backgroundColor;if(c&&!/rgba\(0, 0, 0, 0\)|transparent/.test(c))return c;el=el.parentElement;}return getComputedStyle(document.body).backgroundColor;}
function where(el){return el.closest('footer,[class*="footer" i],[id*="footer" i]')?'F':(el.closest('header,nav,[class*="header" i],[id*="header" i],[class*="navbar" i]')?'H':'B');}
function lum(c){const m=(c||'').match(/\d+/g);if(!m)return -1;return Math.round(.2126*m[0]+.7152*m[1]+.0722*m[2]);}
async function an(url){try{const res=await fetch(url);const ct=(res.headers.get('content-type')||'').split(';')[0];const b=await res.blob();const im=new Image();im.src=URL.createObjectURL(b);await im.decode();const W=im.naturalWidth||0,H=im.naturalHeight||0;const sc=Math.min(1,300/Math.max(W,H,1));const cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(W*sc));cv.height=Math.max(1,Math.round(H*sc));const x=cv.getContext('2d');x.drawImage(im,0,0,cv.width,cv.height);const d=x.getImageData(0,0,cv.width,cv.height).data;let n=d.length/4,tr=0,v=0,dk=0,lt=0;for(let i=0;i<d.length;i+=4){if(d[i+3]<40){tr++;continue}if(d[i+3]>=200){v++;const L=.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];if(L<80)dk++;else if(L>200)lt++;}}const c0=d[3]<40?-1:Math.round(.2126*d[0]+.7152*d[1]+.0722*d[2]);return {ct:ct.replace('image/',''),kb:Math.round(b.size/1024),w:W,h:H,tr:Math.round(tr/n*100),dk:v?Math.round(dk/v*100):0,lt:v?Math.round(lt/v*100):0,c0}}catch(e){return {err:1}}}
const out=[],seen=new Set();
const imgs=[...document.querySelectorAll('img')];
for(const img of imgs){let s=img.currentSrc||img.src;if(!s||s.startsWith('data:'))continue;s=s.split('?')[0].split('#')[0];if(seen.has(s))continue;const a=[img.alt,img.className,img.id,s,img.parentElement&&img.parentElement.className].join(' ');const al=img.closest('a');let home=false;try{home=al&&new URL(al.href,location.href).pathname==='/'}catch(e){};if(!(/logo/i.test(a)||home))continue;seen.add(s);out.push({k:'i',src:s,wh:where(img),bg:lum(bgOf(img))});}
let ns=0;for(const svg of document.querySelectorAll('svg')){const r=svg.getBoundingClientRect();if(r.width<60)continue;const a=[svg.getAttribute('class'),svg.id,svg.getAttribute('aria-label'),svg.parentElement&&svg.parentElement.className].join(' ');const al=svg.closest('a');let home=false;try{home=al&&new URL(al.href,location.href).pathname==='/'}catch(e){};if(/logo/i.test(a)||home)ns++;}
for(const l of document.querySelectorAll('link[rel~="apple-touch-icon"],link[rel~="icon"],meta[property="og:image"]')){let h=(l.href||l.content||'');if(!h||h.startsWith('data:'))continue;h=h.split('?')[0];if(!seen.has(h)){seen.add(h);out.push({k:l.tagName==='META'?'og':'c',src:h});}}
const c=out.slice(0,12);for(const o of c)Object.assign(o,await an(o.src));
const keep=c.filter(o=>!o.err&&Math.max(o.w,o.h)>=100||(o.err&&o.k==='i'));
return JSON.stringify({u:location.origin+location.pathname,t:document.title.slice(0,50),ns,c:keep.map(o=>[o.k,o.wh||'',o.bg??'',o.err?'ERR':o.ct,o.w,o.h,o.kb,o.tr,o.dk,o.lt,o.c0,o.src.slice(0,200)])});

}
