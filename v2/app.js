const APP_VERSION="4.0.0";
const CASARDI_WIRE_SCHEMA={"scenes":["casardi","pantheon","foro","epidauro","biblioteca","paestum","colosseo","acropoli","pompei","taormina","casteldelmonte","castellobarletta"],"fields":[{"key":"build","values":["snello","medio","minuto"]},{"key":"face","values":["ovale","squadrato","affusolato","tondo"]},{"key":"eye_shape","values":["classici","mandorla","tondi"]},{"key":"brows","values":["naturali","folte","sottili"]},{"key":"nose","values":["piccolo","largo","aquilino"]},{"key":"mouth","values":["sottili","piene"]},{"key":"hair","values":["corti","caschetto","ricci","lunghi","coda","crocchia","trecce","ondulati","cresta","longhawk","cornrows","dreadlocks","afro","rasati","calvo"]},{"key":"beard","values":["none","baffi","barba","barba_lunga"]},{"key":"expression","values":["neutra","sorriso","entusiasta","seria","curiosa","sorpresa"]},{"key":"top","values":["cyber_jacket","field_suit","tech_vest","cappotto","trench","tshirt","camicia","felpa","maglione","giacca"]},{"key":"bottom","values":["cargo","jeans","chino","shorts","gonna","gonna_lunga"]},{"key":"shoes","values":["tech_boots","sneakers","stivaletti","mocassini","sandali"]},{"key":"hat","values":["none","cuffie","berretto","bandana","cappuccio","corona_alloro"]},{"key":"glasses","values":["none","tondi","sole","spessi","visore"]},{"key":"accessory","values":["none","exopack","collana","sciarpa","zaino","tracolla"]},{"key":"held","values":["none","libro","tablet","pergamena","cetra","oloproiettore"]},{"key":"pose","values":["rilassata","movimento","aperta","libro"]},{"key":"skin","values":["porcellana","chiara","dorata","ambra","olivastra","bruna","ebano"]},{"key":"hair_color","values":["nero","castano","nocciola","biondo","ramato","rosso","cenere","platino","viola","verde","ciano","rosa","blu_elettrico"]},{"key":"eyes","values":["castani","neri","verdi","azzurri","grigi","ambra"]},{"key":"top_color","values":["bianco","crema","rosso","bordeaux","blu","navy","azzurro","verde","oliva","giallo","senape","grigio","antracite","nero","rosa","lilla","ciano","magenta"]},{"key":"inner_color","values":["bianco","crema","rosso","bordeaux","blu","navy","azzurro","verde","oliva","giallo","senape","grigio","antracite","nero","rosa","lilla","ciano","magenta"]},{"key":"bottom_color","values":["jeans","jeans-chiaro","jeans-scuro","nero","grigio","beige","verde","bordeaux","bianco","crema","rosso","blu","navy","azzurro","oliva","giallo","senape","antracite","rosa","lilla","ciano","magenta"]},{"key":"belt_color","values":["nero","cuoio","cognac","bianco","rosso","blu"]},{"key":"shoes_color","values":["nero","cuoio","cognac","bianco","rosso","blu"]},{"key":"hat_color","values":["bianco","crema","rosso","bordeaux","blu","navy","azzurro","verde","oliva","giallo","senape","grigio","antracite","nero","rosa","lilla","ciano","magenta"]},{"key":"accessory_color","values":["bianco","crema","rosso","bordeaux","blu","navy","azzurro","verde","oliva","giallo","senape","grigio","antracite","nero","rosa","lilla","ciano","magenta","oro","argento","bronzo","rame"]}],"animals":[{"id":"gatto","variants":["soriano","nero","bianco","grigio"],"poses":["seduto","in_piedi"]},{"id":"cane","variants":["cucciolo","nero","bianco"],"poses":["seduto","in_piedi"]},{"id":"volpe","variants":["rossa","argento"],"poses":["seduto","accovacciato"]},{"id":"gufo","variants":["comune","neve"],"poses":["posato","ali"]},{"id":"coniglio","variants":["grigio","bianco","marrone"],"poses":["seduto","in_piedi"]},{"id":"corvo","variants":["nero","blu"],"poses":["posato","ali"]},{"id":"tartaruga","variants":["verde","marrone"],"poses":["cammina","ritirata"]},{"id":"drago","variants":["smeraldo","rubino","ambra"],"poses":["seduto","ali"]}],"stickers":["alloro","pegaso","lira","libro","teatro","capitello","astrolabio","logo_casardi"],"plaque":{"theme":["originale","notte","avorio","pergamena"],"ornament":["none","alloro","pegaso","lira","libro","teatro","capitello","astrolabio","logo_casardi"],"position":["scene","top-left","top-right","bottom-left","bottom-right"],"track":["none","classico","scienze_umane","musicale"]},"revision":[220,6,175,121]};
const CASARDI_ASSET_CONFIG={"online":true,"assets":{"scene-casardi-nes":"images/casardi-nes.webp","scene-casardi-photo":"images/casardi-photo.avif","scene-pantheon-nes":"images/pantheon-nes.webp","scene-pantheon-photo":"images/pantheon-photo.avif","scene-foro-nes":"images/foro-nes.webp","scene-foro-photo":"images/foro-photo.avif","scene-epidauro-nes":"images/epidauro-nes.webp","scene-epidauro-photo":"images/epidauro-photo.avif","scene-biblioteca-nes":"images/biblioteca-nes.webp","scene-biblioteca-photo":"images/biblioteca-photo.avif","scene-paestum-nes":"images/paestum-nes.webp","scene-paestum-photo":"images/paestum-photo.avif","scene-colosseo-nes":"images/colosseo-nes.webp","scene-colosseo-photo":"images/colosseo-photo.avif","scene-acropoli-nes":"images/acropoli-nes.webp","scene-acropoli-photo":"images/acropoli-photo.avif","scene-pompei-nes":"images/pompei-nes.webp","scene-pompei-photo":"images/pompei-photo.avif","scene-taormina-nes":"images/taormina-nes.webp","scene-taormina-photo":"images/taormina-photo.avif","scene-casteldelmonte-nes":"images/casteldelmonte-nes.webp","scene-casteldelmonte-photo":"images/casteldelmonte-photo.avif","scene-castellobarletta-nes":"images/castellobarletta-nes.webp","scene-castellobarletta-photo":"images/castellobarletta-photo.avif","sticker-alloro-photo":"stickers/alloro-photo.webp","sticker-alloro-nes":"stickers/alloro-nes.webp","sticker-pegaso-photo":"stickers/pegaso-photo.webp","sticker-pegaso-nes":"stickers/pegaso-nes.webp","sticker-lira-photo":"stickers/lira-photo.webp","sticker-lira-nes":"stickers/lira-nes.webp","sticker-libro-photo":"stickers/libro-photo.webp","sticker-libro-nes":"stickers/libro-nes.webp","sticker-teatro-photo":"stickers/teatro-photo.webp","sticker-teatro-nes":"stickers/teatro-nes.webp","sticker-capitello-photo":"stickers/capitello-photo.webp","sticker-capitello-nes":"stickers/capitello-nes.webp","sticker-astrolabio-photo":"stickers/astrolabio-photo.webp","sticker-astrolabio-nes":"stickers/astrolabio-nes.webp","sticker-logo_casardi-photo":"stickers/logo_casardi-photo.webp","sticker-logo_casardi-nes":"stickers/logo_casardi-nes.webp"},"cache":{}};
/* Embedded groups are decoded asynchronously. Full art is read only on demand.
 * This module never contacts another origin. Online mode uses same-origin files.
 */
globalThis.PORTABLE={images:{},stickerImages:{},thumbs:{},examples:{},licenses:{},lpcCredits:''};
globalThis.CasardiAssets=(()=>{
 'use strict';
 const pending=new Map(),loaded=new Set(),timings=[];
 const tick=()=>new Promise(r=>setTimeout(r,0));
 const progress=(n,text)=>{const p=document.getElementById('boot-progress'),s=document.getElementById('boot-status');if(p)p.value=n;if(s)s.textContent=text;};
 async function group(id){
  if(loaded.has(id))return;if(pending.has(id))return pending.get(id);
  const task=(async()=>{
   await tick();let text;
   if(CASARDI_ASSET_CONFIG.online){const r=await fetch('assets/groups/'+id+'.json',{credentials:'omit'});if(!r.ok)throw new Error('Risorsa '+id+' non disponibile. Controlla Internet e ricarica.');text=await r.text();}
   else{const node=document.getElementById('assets-'+id);if(!node)throw new Error('Blocco '+id+' mancante: apri il file HTML completo.');const raw=Uint8Array.from(atob(node.textContent.trim()),c=>c.charCodeAt(0));if(!globalThis.DecompressionStream)throw new Error('Per questa edizione compatta occorre un browser aggiornato con DecompressionStream (Chrome/Edge aggiornato, Firefox 113+, Safari 16.4+). L’edizione precedente resta utilizzabile.');const stream=new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate'));text=await new Response(stream).text();node.remove();}
   await tick();const t=performance.now(),value=JSON.parse(text);const end=performance.now();performance.measure('casardi-parse-'+id,{start:t,end});timings.push({group:id,bytes:text.length,parse_ms:end-t});Object.assign(PORTABLE,value);loaded.add(id);pending.delete(id);
  })();pending.set(id,task);try{await task;}catch(e){pending.delete(id);throw e;}
 }
 async function image(key){
  const path=CASARDI_ASSET_CONFIG.assets[key];if(!path)throw new Error('Risorsa grafica non presente nel catalogo.');
  if(CASARDI_ASSET_CONFIG.online)return 'assets/'+path;
  const node=document.getElementById('asset-'+key);if(!node){if(CASARDI_ASSET_CONFIG.cache[key])return CASARDI_ASSET_CONFIG.cache[key];throw new Error('Immagine incorporata mancante. Ripristina il file HTML completo.');}
  await tick();const t=performance.now(),uri=JSON.parse(node.textContent);const end=performance.now();performance.measure('casardi-parse-'+key,{start:t,end});timings.push({group:key,bytes:node.textContent.length,parse_ms:end-t});CASARDI_ASSET_CONFIG.cache[key]=uri;node.remove();return uri;
 }
 async function scene(scene,mode){const uri=await image('scene-'+scene+'-'+mode);PORTABLE.images[scene]??={};PORTABLE.images[scene][mode]=uri;return uri;}
 async function stickers(){
  for(const id of Object.keys(PORTABLE.stickerManifest.stickers)){PORTABLE.stickerImages[id]??={};for(const mode of ['photo','nes'])PORTABLE.stickerImages[id][mode]=await image('sticker-'+id+'-'+mode);}
 }
 async function boot(){
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const steps=[['core','Catalogo e dodici luoghi'],['thumbs','Miniature leggere'],['examples','Esempi dei due stili'],['avatar','Livelli originali dei personaggi']];let n=0;
  for(const [id,label]of steps){progress(n,label+'…');await group(id);progress(++n,label+' pronti · '+n+'/6');}
  progress(4,'Font incorporati…');const fonts=await Promise.all(['Cinzel','Garamond','Pixel'].map(f=>document.fonts.load('40px "'+f+'"')));if(fonts.some(x=>!x.length))throw new Error('Un font non è stato caricato: non genero una copia con caratteri sostitutivi. Ricarica il file completo.');progress(5,'Preparo i controlli…');
 }
 return{group,image,scene,stickers,boot,progress,timings};
})();

async function startReceiver(){await CasardiAssets.group("core");await CasardiAssets.group("avatar");
// Generated helpers/animals/equipment from Python + independent LPC assembler.
globalThis.CasardiSprites=(()=>{
/* Python-compatible helpers and hard-edged rasteriser for the shared sprites.
 * Original project code, MIT; sprite artwork CC0. No third-party interpreter.
 */
const pyTruth=v=>v!==null&&v!==undefined&&v!==false&&v!==0&&v!==''&&(!(Array.isArray(v)||typeof v==='object')||Object.keys(v).length>0);
const pyAnd=(a,b)=>pyTruth(a)?b():a,pyOr=(a,b)=>pyTruth(a)?a:b();
const pyEq=(a,b)=>Array.isArray(a)&&Array.isArray(b)?a.length===b.length&&a.every((v,i)=>pyEq(v,b[i])):a===b;
const pyKey=k=>Array.isArray(k)?'~'+JSON.stringify(k):k;
const pyGet=(o,k)=>o[Array.isArray(o)&&typeof k==='number'&&k<0?o.length+k:pyKey(k)];
const pySet=(o,k,v)=>(o[pyKey(k)]=v);
const pyDGet=(o,k,d=null)=>Object.prototype.hasOwnProperty.call(o,pyKey(k))?o[pyKey(k)]:d;
const pySetDefault=(o,k,d)=>Object.prototype.hasOwnProperty.call(o,pyKey(k))?o[pyKey(k)]:(o[pyKey(k)]=d);
const pyItems=o=>Object.entries(o).map(([k,v])=>[k.startsWith('~[')?JSON.parse(k.slice(1)):k,v]);
const pyIter=o=>typeof o==='string'||Array.isArray(o)||ArrayBuffer.isView(o)?o:Object.keys(o);
const pyIn=(v,o)=>Array.isArray(o)?o.some(x=>pyEq(x,v)):typeof o==='string'?o.includes(v):Object.prototype.hasOwnProperty.call(o,pyKey(v));
const pyMul=(a,b)=>typeof a==='string'?a.repeat(Math.max(0,Math.trunc(b))):typeof b==='string'?b.repeat(Math.max(0,Math.trunc(a))):a*b;
const pyMod=(a,b)=>((a%b)+b)%b;
const pyRound=x=>{const f=Math.floor(x),d=x-f;return d<.5?f:d>.5?f+1:(f%2===0?f:f+1);};
const pyRadians=d=>d*Math.PI/180;
const pyDict=(o={})=>({...o});
const pyEnumerate=o=>Array.from(pyIter(o),(v,i)=>[i,v]);
const pyAny=o=>Array.from(pyIter(o)).some(pyTruth);
function pyRange(a,b,step=1){if(b===undefined){b=a;a=0;}const r=[];for(let i=a;step>0?i<b:i>b;i+=step)r.push(i);return r;}
const __rampCache=new Map();
function ramp(base){
 const key=JSON.stringify(base);if(__rampCache.has(key))return __rampCache.get(key);
 const rgb=typeof base==='string'?[1,3,5].map(i=>parseInt(base.slice(i,i+2),16)):base.slice(0,3);
 const mix=(a,b,t)=>a.map((v,i)=>pyRound(v+(b[i]-v)*t));
 const shadow=[58,48,74],light=[255,246,226];
 const out=[mix(mix(rgb,[0,0,0],.42),shadow,.42),mix(mix(rgb,shadow,.30),[0,0,0],.10),rgb,mix(rgb,light,.30),mix(rgb,light,.58)].map(c=>[...c,255]);
 __rampCache.set(key,out);return out;
}
const DENIM_COLORS=PORTABLE.palette.denim,EYE_COLORS=PORTABLE.palette.eyes,FABRIC_COLORS=PORTABLE.palette.fabric,HAIR_COLORS=PORTABLE.palette.hair,LEATHER_COLORS=PORTABLE.palette.leather,METAL_COLORS=PORTABLE.palette.metal,SKIN_TONES=PORTABLE.palette.skin;
class PixelCanvas {
 constructor(w,h,fill=[0,0,0,0]){this.w=w;this.h=h;this.buf=Array(w*h).fill(fill);}
 inside(x,y){return x>=0&&x<this.w&&y>=0&&y<this.h;}
 get(x,y){return this.inside(x,y)?this.buf[y*this.w+x]:[0,0,0,0];}
 set(x,y,c){x=Math.trunc(x);y=Math.trunc(y);if(this.inside(x,y))this.buf[y*this.w+x]=c;}
 alpha(x,y){return this.inside(x,y)?this.buf[y*this.w+x][3]:0;}
 rect(x0,y0,x1,y1,c){[x0,x1]=[Math.trunc(x0),Math.trunc(x1)].sort((a,b)=>a-b);[y0,y1]=[Math.trunc(y0),Math.trunc(y1)].sort((a,b)=>a-b);for(let y=Math.max(0,y0);y<=Math.min(this.h-1,y1);y++)for(let x=Math.max(0,x0);x<=Math.min(this.w-1,x1);x++)this.buf[y*this.w+x]=c;}
 hline(x0,x1,y,c,width=1){this.rect(x0,y,x1,y+width-1,c);}
 vline(x,y0,y1,c,width=1){this.rect(x,y0,x+width-1,y1,c);}
 ellipse(cx,cy,rx,ry,c){if(rx<=0||ry<=0)return;for(let y=Math.max(0,Math.floor(cy-ry));y<=Math.min(this.h-1,Math.ceil(cy+ry));y++){const t=1-((y+.5-cy)/ry)**2;if(t<=0)continue;const dx=rx*Math.sqrt(t),x0=Math.max(0,Math.ceil(cx-dx-.5)),x1=Math.min(this.w-1,Math.floor(cx+dx-.5));for(let x=x0;x<=x1;x++)this.buf[y*this.w+x]=c;}}
 circle(cx,cy,r,c){this.ellipse(cx,cy,r,r,c);}
 poly(pts,c){if(pts.length<3)return;const y0=Math.max(0,Math.floor(Math.min(...pts.map(p=>p[1])))),y1=Math.min(this.h-1,Math.ceil(Math.max(...pts.map(p=>p[1]))));for(let y=y0;y<=y1;y++){const fy=y+.5,xs=[];for(let i=0;i<pts.length;i++){const [ax,ay]=pts[i],[bx,by]=pts[(i+1)%pts.length];if((ay<=fy&&fy<by)||(by<=fy&&fy<ay))xs.push(ax+(fy-ay)*(bx-ax)/(by-ay));}xs.sort((a,b)=>a-b);for(let j=0;j+1<xs.length;j+=2){const a=Math.max(0,Math.ceil(xs[j]-.5)),b=Math.min(this.w-1,Math.floor(xs[j+1]-.5));for(let x=a;x<=b;x++)this.buf[y*this.w+x]=c;}}}
 line(x0,y0,x1,y1,c,width=1){x0=pyRound(x0);y0=pyRound(y0);x1=pyRound(x1);y1=pyRound(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,off=Math.floor(width/2);let err=dx+dy;while(true){if(width<=1)this.set(x0,y0,c);else this.rect(x0-off,y0-off,x0-off+width-1,y0-off+width-1,c);if(x0===x1&&y0===y1)break;const e2=2*err;if(e2>=dy){err+=dy;x0+=sx;}if(e2<=dx){err+=dx;y0+=sy;}}}
 thick_curve(pts,c,width=2){for(let i=0;i<pts.length-1;i++)this.line(...pts[i],...pts[i+1],c,width);}
 outline_all(color){const add=[],w=this.w,h=this.h,b=this.buf;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(b[i][3])continue;if((x>0&&b[i-1][3])||(x<w-1&&b[i+1][3])||(y>0&&b[i-w][3])||(y<h-1&&b[i+w][3]))add.push(i);}for(const i of add)b[i]=color;}
 blit(other,ox,oy){for(let y=0;y<other.h;y++)for(let x=0;x<other.w;x++){const c=other.buf[y*other.w+x];if(c[3]&&this.inside(ox+x,oy+y))this.buf[(oy+y)*this.w+ox+x]=c;}}
 bounds(){let x0=this.w,y0=this.h,x1=-1,y1=-1;for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++)if(this.buf[y*this.w+x][3]){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}return x1<0?[0,0,0,0]:[x0,y0,x1,y1];}
}


function capsule(c,x0,y0,x1,y1,w,col,dark=null,light=null,caps=true) {
let cols,dx,dy,half,i,j,kx,ky,ln,nx,ny,off,px,py,steps,t,v;
[dx,dy] = [(x1-x0),(y1-y0)];
ln = Math.max(1e-06,Math.hypot(dx,dy));
[nx,ny] = [((-dy)/ln),(dx/ln)];
half = ((w-1)/2.0);
steps = (Math.trunc(pyMul(ln,2))+3);
cols = ({});
for (const __item1 of pyIter(pyRange((steps+1)))) {
i = __item1;
t = (i/steps);
[px,py] = [(x0+pyMul(dx,t)),(y0+pyMul(dy,t))];
for (const __item2 of pyIter(pyRange(w))) {
j = __item2;
off = ((-half)+j);
pySet(cols,[pyRound((px+pyMul(nx,off))),pyRound((py+pyMul(ny,off)))],col);
}
}
if (pyTruth(caps)) {
c.ellipse(x0,y0,(half+0.25),(half+0.25),col);
c.ellipse(x1,y1,(half+0.25),(half+0.25),col);
}
for (const __item3 of pyIter(pyItems(cols))) {
[[kx,ky],v] = __item3;
c.set(kx,ky,v);
}
if (pyTruth(((dark!==null)))) {
for (const __item4 of pyIter(pyRange((steps+1)))) {
i = __item4;
t = (i/steps);
[px,py] = [(x0+pyMul(dx,t)),(y0+pyMul(dy,t))];
c.set(pyRound((px+pyMul(nx,half))),pyRound((py+pyMul(ny,half))),dark);
}
}
if (pyTruth(((light!==null)))) {
for (const __item5 of pyIter(pyRange((steps+1)))) {
i = __item5;
t = (i/steps);
[px,py] = [(x0+pyMul(dx,t)),(y0+pyMul(dy,t))];
c.set(pyRound((px-pyMul(nx,half))),pyRound((py-pyMul(ny,half))),light);
}
}
}
function hand(c,x,y,skin,r=2.3) {
c.ellipse(x,y,r,pyMul(r,1.1),pyGet(skin,2));
c.rect((x+0.4),(y+pyMul(r,0.5)),(x+pyMul(r,0.9)),(y+pyMul(r,1.0)),pyGet(skin,1));
c.set(Math.trunc((x-pyMul(r,0.6))),Math.trunc((y-pyMul(r,0.6))),pyGet(skin,3));
}
let ANIMALS,CX,GROUND,H,W;


[W,H] = [74,100];
[CX,GROUND] = [37,97];


ANIMALS = ({["gatto"]:({["label"]:"Gatto",["variants"]:[["soriano","Soriano","#c98b4b"],["nero","Nero","#2f2b33"],["bianco","Bianco","#e5dfd2"],["grigio","Grigio tigrato","#8b8f96"]],["poses"]:["seduto","in_piedi"]}),["cane"]:({["label"]:"Cane",["variants"]:[["cucciolo","Cucciolo caramello","#b8793f"],["nero","Nero focato","#3a3330"],["bianco","Bianco","#e2dbcc"]],["poses"]:["seduto","in_piedi"]}),["volpe"]:({["label"]:"Volpe",["variants"]:[["rossa","Rossa","#c05a2a"],["argento","Argentata","#7c8290"]],["poses"]:["seduto","accovacciato"]}),["gufo"]:({["label"]:"Gufo",["variants"]:[["comune","Comune","#8a6a45"],["neve","Nevato","#d9d3c4"]],["poses"]:["posato","ali"]}),["coniglio"]:({["label"]:"Coniglio",["variants"]:[["grigio","Grigio","#a8a29a"],["bianco","Bianco","#e6e1d6"],["marrone","Marrone","#8b6a4c"]],["poses"]:["seduto","in_piedi"]}),["corvo"]:({["label"]:"Corvo",["variants"]:[["nero","Nero","#2b2b38"],["blu","Blu notte","#2f3f5e"]],["poses"]:["posato","ali"]}),["tartaruga"]:({["label"]:"Tartaruga",["variants"]:[["verde","Verde","#5d7a3a"],["marrone","Terracotta","#8a6a3a"]],["poses"]:["cammina","ritirata"]}),["drago"]:({["label"]:"Piccolo drago",["variants"]:[["smeraldo","Smeraldo","#3f7a52"],["rubino","Rubino","#8a3a4a"],["ambra","Ambra","#b0823a"]],["poses"]:["seduto","ali"]})});
function _pal(variant_hex) {
return ramp(variant_hex);
}
function _eyes(c,x,y,scale=1.0,kind="round") {
if (pyTruth((pyEq(kind,"round")))) {
c.rect((x-1),(y-1),(x+1),(y+1),[250,246,240,255]);
c.rect(x,(y-1),(x+1),(y+1),[32,26,32,255]);
c.set(Math.trunc((x+1)),Math.trunc((y-1)),[255,255,255,255]);
} else {
if (pyTruth((pyEq(kind,"bird")))) {
c.rect((x-1),y,(x+1),(y+1),[246,238,210,255]);
c.set(Math.trunc(x),Math.trunc(y),[26,22,26,255]);
} else {
if (pyTruth((pyEq(kind,"lazy")))) {
c.hline(Math.trunc((x-1)),Math.trunc((x+1)),Math.trunc(y),[40,32,36,255]);
}
}
}
}
function draw_animal(kind,variant="",pose="",style="photo") {
let H1,H2,L1,L2,M,_lab,base,c,dark,fur,hexv,hx,i,info,k,markings,paint,px,tan,x,xx,yy;
c = new PixelCanvas(W,H);
info = pyDGet(ANIMALS,kind,pyGet(ANIMALS,"gatto"));
variant = pyOr(variant,()=>pyGet(pyGet(pyGet(info,"variants"),0),0));
hexv = pyGet(pyGet(pyGet(info,"variants"),0),2);
for (const __item6 of pyIter(pyGet(info,"variants"))) {
[k,_lab,hx] = __item6;
if (pyTruth((pyEq(k,variant)))) {
hexv = hx;
}
}
pose = pyOr(pose,()=>pyGet(pyGet(info,"poses"),0));
[L2,L1,M,H1,H2] = _pal(hexv);
dark = (pyTruth((!pyEq(style,"nes")))?[44,36,40,255]:[16,14,20,255]);
base = (GROUND-1);
if (pyTruth((pyEq(kind,"gatto")))) {
_cat(c,pose,L2,L1,M,H1,H2,base);
} else {
if (pyTruth((pyEq(kind,"cane")))) {
_dog(c,pose,L2,L1,M,H1,H2,base);
} else {
if (pyTruth((pyEq(kind,"volpe")))) {
_fox(c,pose,L2,L1,M,H1,H2,base);
} else {
if (pyTruth((pyEq(kind,"gufo")))) {
_owl(c,pose,L2,L1,M,H1,H2,base);
} else {
if (pyTruth((pyEq(kind,"coniglio")))) {
_rabbit(c,pose,L2,L1,M,H1,H2,base);
} else {
if (pyTruth((pyEq(kind,"corvo")))) {
_crow(c,pose,L2,L1,M,H1,H2,base);
} else {
if (pyTruth((pyEq(kind,"tartaruga")))) {
_turtle(c,pose,L2,L1,M,H1,H2,base);
} else {
if (pyTruth((pyEq(kind,"drago")))) {
_dragon(c,pose,L2,L1,M,H1,H2,base);
}
}
}
}
}
}
}
}
markings = new PixelCanvas(W,H);
if (pyTruth(pyAnd((pyEq(kind,"gatto")),()=>(pyIn(variant,["soriano","grigio"]))))) {
x = (CX-1);
if (pyTruth((pyEq(pose,"seduto")))) {
for (const __item7 of pyIter([[(x-8),(base-13)],[(x-4),(base-16)],[(x+1),(base-20)],[(x+4),(base-28)]])) {
[xx,yy] = __item7;
markings.line(xx,yy,(xx+2),(yy+3),L1,1);
}
} else {
for (const __item8 of pyIter([(x-6),(x-1),(x+4)])) {
xx = __item8;
markings.line(xx,(base-14),(xx+1),(base-8),L1,1);
}
}
}
if (pyTruth(pyAnd((pyEq(kind,"cane")),()=>(pyEq(variant,"nero"))))) {
tan = ramp("#ac744b");
if (pyTruth((pyEq(pose,"seduto")))) {
markings.rect(38,91,43,95,pyGet(tan,2));
markings.rect(44,79,49,83,pyGet(tan,2));
markings.hline(41,43,76,pyGet(tan,3));
} else {
for (const __item9 of pyIter([27,31,36,39])) {
xx = __item9;
markings.rect(xx,92,(xx+1),96,pyGet(tan,2));
}
markings.rect(44,76,49,80,pyGet(tan,2));
}
}
fur = [L2,L1,M,H1,H2];
for (const __item10 of pyIter(pyEnumerate(markings.buf))) {
[i,paint] = __item10;
if (pyTruth(pyAnd(pyGet(paint,3),()=>(pyIn(pyGet(c.buf,i),fur))))) {
pySet(c.buf,i,paint);
}
}
c.outline_all(dark);
if (pyTruth((pyEq(style,"nes")))) {
function q(v) {
v = Math.min(255,Math.max(0,Math.trunc((pyMul((v-128),1.2)+132))));
return Math.min(255,Math.max(0,(pyMul(Math.trunc(pyRound((v/42.5))),42)+21)));
}
for (const __item11 of pyIter(pyEnumerate(c.buf))) {
[i,px] = __item11;
if (pyTruth(pyGet(px,3))) {
pySet(c.buf,i,[q(pyGet(px,0)),q(pyGet(px,1)),q(pyGet(px,2)),pyGet(px,3)]);
}
}
}
return c;
}
function _cat(c,pose,L2,L1,M,H1,H2,base) {
let dx,hx,hy,pink,ruff,x;
x = (CX-1);
pink = [208,146,148,255];
ruff = [236,226,212,255];
if (pyTruth((pyEq(pose,"seduto")))) {
c.thick_curve([[(x-11),(base-2)],[(x-2),(base-2)],[(x+6),(base-4)]],M,2);
c.thick_curve([[(x-11),(base-2)],[(x-4),(base-2)]],H1,1);
c.ellipse((x-5),(base-8),7.5,7.0,M);
c.ellipse((x-6),(base-9),5.0,4.6,H1);
c.ellipse((x+2),(base-13),6.5,10.0,M);
c.ellipse((x+3),(base-13),4.6,8.4,H1);
c.ellipse((x+3),(base-9),3.6,5.4,ruff);
for (const __item12 of pyIter([1.0,5.0])) {
dx = __item12;
c.rect((x+dx),(base-11),((x+dx)+1.6),(base-2),M);
c.rect((x+dx),(base-11),((x+dx)+0.6),(base-2),H1);
c.ellipse(((x+dx)+0.8),(base-2.2),2.0,1.5,M);
}
[hx,hy] = [(x+6.0),(base-25.0)];
c.ellipse(hx,hy,5.6,4.9,M);
c.ellipse((hx-0.8),(hy-1.0),4.0,3.0,H1);
c.poly([[(hx-5.0),(hy-2.6)],[(hx-3.6),(hy-7.4)],[(hx-1.0),(hy-3.6)]],M);
c.poly([[(hx+0.6),(hy-3.8)],[(hx+3.6),(hy-7.2)],[(hx+4.6),(hy-2.4)]],M);
c.poly([[(hx-4.0),(hy-3.6)],[(hx-3.4),(hy-6.0)],[(hx-1.8),(hy-4.0)]],pink);
c.poly([[(hx+1.4),(hy-4.2)],[(hx+3.4),(hy-6.0)],[(hx+3.8),(hy-3.4)]],pink);
c.ellipse((hx+2.4),(hy+1.6),2.8,2.0,ruff);
_eyes(c,Math.trunc((hx+1.0)),Math.trunc((hy-0.2)));
c.set(Math.trunc((hx+4)),Math.trunc((hy+1)),pink);
c.set(Math.trunc((hx+4)),Math.trunc((hy+2)),[86,62,60,255]);
} else {
c.ellipse(x,(base-9),9.0,4.8,M);
c.ellipse((x-1),(base-10),7.0,3.4,H1);
c.ellipse((x+4),(base-8),4.0,3.0,ruff);
for (const __item13 of pyIter([(-7),(-3),2,6])) {
dx = __item13;
c.rect((x+dx),(base-6),((x+dx)+1.6),(base-1),M);
c.rect((x+dx),(base-6),((x+dx)+0.6),(base-1),H1);
c.ellipse(((x+dx)+0.8),(base-1.4),1.8,1.2,M);
}
c.thick_curve([[(x-8),(base-11)],[(x-13),(base-15)],[(x-13),(base-19)]],M,2);
c.thick_curve([[(x-13),(base-15)],[(x-13),(base-19)]],H1,1);
[hx,hy] = [(x+8.0),(base-14.0)];
c.ellipse(hx,hy,4.8,4.2,M);
c.ellipse((hx-0.8),(hy-0.8),3.2,2.6,H1);
c.poly([[(hx-4.0),(hy-2.4)],[(hx-2.6),(hy-6.6)],[(hx-0.4),(hy-3.4)]],M);
c.poly([[(hx+0.8),(hy-3.4)],[(hx+3.4),(hy-6.4)],[(hx+4.2),(hy-2.2)]],M);
c.poly([[(hx-3.2),(hy-3.2)],[(hx-2.6),(hy-5.4)],[(hx-1.2),(hy-3.6)]],pink);
c.poly([[(hx+1.6),(hy-3.6)],[(hx+3.2),(hy-5.4)],[(hx+3.6),(hy-3.2)]],pink);
_eyes(c,Math.trunc((hx+0.8)),Math.trunc((hy-0.4)));
c.set(Math.trunc((hx+4)),Math.trunc((hy+1)),pink);
c.hline(Math.trunc((hx+1)),Math.trunc((hx+4)),Math.trunc((hy+2)),[86,62,60,255]);
}
}
function _dog(c,pose,L2,L1,M,H1,H2,base) {
let dx,hx,hy,x;
x = (CX-3);
if (pyTruth((pyEq(pose,"seduto")))) {
c.ellipse(x,(base-8),9.0,7.5,M);
c.ellipse((x-2),(base-9),7.0,6.0,H1);
c.rect((x+5),(base-9),(x+9),(base-1),M);
c.rect((x+7),(base-9),(x+9),(base-1),L1);
c.ellipse((x+6),(base-2),3.2,1.8,M);
c.ellipse((x+9),(base-2),3.0,1.7,M);
c.thick_curve([[(x-7),(base-4)],[(x-11),(base-9)],[(x-10),(base-13)]],M,2);
[hx,hy] = [(x+7.5),(base-17.0)];
c.ellipse(hx,hy,6.0,5.2,M);
c.ellipse((hx-1.0),(hy-1.2),4.0,3.2,H1);
c.ellipse((hx+4.4),(hy+1.4),3.2,2.6,M);
c.ellipse((hx+5.4),(hy+0.6),2.2,1.6,H1);
c.ellipse((hx-4.2),(hy+1.4),2.6,4.4,L1);
c.ellipse((hx+2.0),(hy-4.6),2.2,2.0,L1);
_eyes(c,Math.trunc((hx+1.6)),Math.trunc((hy-0.4)));
c.rect((hx+6.4),(hy+1.6),(hx+8.4),(hy+2.6),[34,30,34,255]);
c.set(Math.trunc((hx+7.4)),Math.trunc((hy+1.4)),[240,236,230,255]);
c.hline(Math.trunc((hx+5)),Math.trunc((hx+8)),Math.trunc((hy+4)),[140,68,68,255]);
} else {
c.ellipse(x,(base-11),9.0,4.6,M);
c.ellipse((x-1),(base-12),7.4,3.4,H1);
for (const __item14 of pyIter([(-6),(-2),3,6])) {
dx = __item14;
c.rect((x+dx),(base-8),((x+dx)+1),(base-1),M);
c.rect(((x+dx)-0.6),(base-2),((x+dx)+1.8),(base-1),L1);
}
c.thick_curve([[(x-8),(base-13)],[(x-12),(base-17)],[(x-11),(base-20)]],M,2);
[hx,hy] = [(x+8.0),(base-16.0)];
c.ellipse(hx,hy,5.4,4.6,M);
c.ellipse((hx+3.6),(hy+1.6),3.0,2.4,M);
c.ellipse((hx-4.0),(hy+1.0),2.4,4.0,L1);
_eyes(c,Math.trunc((hx+1.4)),Math.trunc((hy-0.6)));
c.rect((hx+5.4),(hy+1.6),(hx+7.2),(hy+2.6),[34,30,34,255]);
}
}
function _fox(c,pose,L2,L1,M,H1,H2,base) {
let cream,hx,hy,x;
cream = [238,226,206,255];
x = (CX-2);
if (pyTruth((pyEq(pose,"accovacciato")))) {
c.ellipse(x,(base-5),10.0,5.2,M);
c.ellipse((x-1),(base-6),8.0,3.6,H1);
c.ellipse((x+6),(base-4),4.0,2.6,cream);
c.thick_curve([[(x-9),(base-6)],[(x-14),(base-8)],[(x-15),(base-11)]],M,3);
c.thick_curve([[(x-14),(base-8)],[(x-15),(base-11)]],cream,2);
[hx,hy] = [(x+6.0),(base-9.0)];
c.ellipse(hx,hy,4.6,4.0,M);
c.poly([[(hx-3.6),(hy-2.4)],[(hx-2.4),(hy-7.0)],[(hx-0.2),(hy-3.2)]],M);
c.poly([[(hx+0.8),(hy-3.4)],[(hx+3.4),(hy-6.6)],[(hx+4.0),(hy-2.2)]],M);
c.ellipse((hx+3.0),(hy+1.6),3.0,2.0,cream);
_eyes(c,Math.trunc((hx+0.6)),Math.trunc(hy));
c.rect((hx+5.0),(hy+1.0),(hx+6.0),(hy+1.6),[34,30,34,255]);
} else {
c.ellipse(x,(base-8),8.0,6.4,M);
c.ellipse((x-1),(base-9),6.4,5.0,H1);
c.ellipse((x+3),(base-6),5.0,4.4,cream);
c.rect((x+4),(base-6),(x+7),(base-1),M);
c.ellipse((x+5),(base-2),2.6,1.6,[44,36,40,255]);
c.thick_curve([[(x-7),(base-10)],[(x-12),(base-12)],[(x-14),(base-16)],[(x-12),(base-18)]],M,3);
c.thick_curve([[(x-12),(base-12)],[(x-14),(base-16)],[(x-12),(base-18)]],cream,2);
[hx,hy] = [(x+5.0),(base-15.0)];
c.ellipse(hx,hy,5.0,4.2,M);
c.poly([[(hx-4.0),(hy-2.6)],[(hx-2.8),(hy-7.4)],[(hx-0.4),(hy-3.4)]],M);
c.poly([[(hx+1.0),(hy-3.6)],[(hx+3.8),(hy-7.0)],[(hx+4.4),(hy-2.4)]],M);
c.poly([[(hx-3.2),(hy-3.4)],[(hx-2.6),(hy-6.0)],[(hx-1.4),(hy-3.8)]],[206,140,132,255]);
c.poly([[(hx+2.0),(hy-3.8)],[(hx+3.4),(hy-5.8)],[(hx+3.8),(hy-3.4)]],[206,140,132,255]);
c.ellipse((hx+3.4),(hy+1.8),3.2,2.2,cream);
_eyes(c,Math.trunc((hx+0.8)),Math.trunc(hy));
c.rect((hx+5.6),(hy+1.2),(hx+6.8),(hy+1.8),[34,30,34,255]);
c.rect((x+4),(base-3),(x+7),(base-1),[56,44,48,255]);
}
}
function _owl(c,pose,L2,L1,M,H1,H2,base) {
let belly,ex,side,x,xx,y;
x = CX;
belly = [232,220,198,255];
if (pyTruth((pyEq(pose,"ali")))) {
c.poly([[(x-9),(base-14)],[(x-16),(base-6)],[(x-8),(base-4)]],L1);
c.poly([[(x+9),(base-14)],[(x+16),(base-6)],[(x+8),(base-4)]],L1);
}
c.ellipse(x,(base-10),9.0,9.4,M);
c.ellipse(x,(base-8),6.4,7.0,belly);
for (const __item15 of pyIter(pyRange(Math.trunc((base-14)),Math.trunc((base-2)),2))) {
y = __item15;
for (const __item16 of pyIter(pyRange(Math.trunc((x-5)),Math.trunc((x+6)),2))) {
xx = __item16;
c.set((xx+pyMod(y,2)),y,L1);
}
}
c.ellipse(x,(base-19),8.0,6.4,M);
c.poly([[(x-7.4),(base-22)],[(x-6.0),(base-27.4)],[(x-3.2),(base-23)]],M);
c.poly([[(x+3.2),(base-23)],[(x+6.0),(base-27.4)],[(x+7.4),(base-22)]],M);
for (const __item17 of pyIter([(-1),1])) {
side = __item17;
ex = (x+pyMul(side,3.4));
c.ellipse(ex,(base-20),3.2,3.0,[248,244,232,255]);
c.ellipse(ex,(base-20),1.6,1.6,[32,26,30,255]);
c.set(Math.trunc((ex+0.4)),Math.trunc((base-21)),[255,255,255,255]);
(pyTruth(false)?c.ellipse(ex,(base-20.2),3.4,3.2,[0,0,0,0]):null);
}
c.poly([[(x-1.4),(base-18)],[(x+1.4),(base-18)],[x,(base-15.4)]],[218,160,62,255]);
c.hline(Math.trunc((x-3)),Math.trunc((x+3)),Math.trunc((base-25)),L1);
for (const __item18 of pyIter([(-1),1])) {
side = __item18;
c.poly([[(x+pyMul(side,3)),(base-1)],[(x+pyMul(side,6)),(base-1)],[(x+pyMul(side,6.4)),(base-2)]],[218,160,62,255]);
}
}
function _rabbit(c,pose,L2,L1,M,H1,H2,base) {
let hx,hy,side,x;
x = (CX-1);
if (pyTruth((pyEq(pose,"in_piedi")))) {
c.ellipse(x,(base-8),6.4,7.4,M);
c.ellipse((x-0.6),(base-9),4.8,5.6,H1);
c.ellipse((x-4.4),(base-3),3.6,2.4,M);
c.ellipse((x+4.0),(base-3),3.2,2.2,M);
c.ellipse((x+4.6),(base-6),2.6,3.2,M);
[hx,hy] = [(x+1.0),(base-16.0)];
c.ellipse(hx,hy,4.8,4.4,M);
for (const __item19 of pyIter([(-1),1])) {
side = __item19;
c.ellipse((hx+pyMul(side,2.2)),(hy-6.4),1.7,5.2,M);
c.ellipse((hx+pyMul(side,2.2)),(hy-6.4),0.9,3.8,[212,158,158,255]);
}
_eyes(c,Math.trunc((hx+0.6)),Math.trunc((hy-0.4)));
c.set(Math.trunc((hx+3.4)),Math.trunc((hy+1.4)),[212,138,140,255]);
c.hline(Math.trunc((hx+2)),Math.trunc((hx+4)),Math.trunc((hy+2.4)),[240,236,230,255]);
} else {
c.ellipse(x,(base-6),7.4,5.6,M);
c.ellipse((x-0.8),(base-7),5.6,4.2,H1);
c.ellipse((x-5.0),(base-2),3.0,1.8,M);
[hx,hy] = [(x+5.0),(base-10.0)];
c.ellipse(hx,hy,4.4,4.0,M);
c.ellipse((hx+2.6),(hy+1.2),2.4,1.8,H1);
for (const __item20 of pyIter([(-1),1])) {
side = __item20;
c.ellipse(((hx+pyMul(side,1.8))-0.4),(hy-5.8),1.6,4.6,M);
c.ellipse(((hx+pyMul(side,1.8))-0.4),(hy-5.8),0.8,3.2,[212,158,158,255]);
}
_eyes(c,Math.trunc((hx+1.0)),Math.trunc((hy-0.6)));
c.set(Math.trunc((hx+3.6)),Math.trunc((hy+1.2)),[212,138,140,255]);
c.ellipse((x-7.4),(base-5),2.2,2.0,H1);
}
}
function _crow(c,pose,L2,L1,M,H1,H2,base) {
let beak,side,x;
x = CX;
beak = [226,176,66,255];
if (pyTruth((pyEq(pose,"ali")))) {
c.poly([[(x-6),(base-14)],[(x-18),(base-20)],[(x-12),(base-6)],[(x-4),(base-8)]],L1);
c.poly([[(x+4),(base-13)],[(x+15),(base-18)],[(x+10),(base-5)]],H1);
}
c.ellipse(x,(base-11),5.6,7.4,M);
c.ellipse((x-0.6),(base-12),3.6,5.2,H1);
c.poly([[(x-5),(base-6)],[(x-9),(base-1)],[(x-1),(base-2)]],L1);
c.ellipse((x+1),(base-19),4.0,3.8,M);
c.poly([[(x+4.2),(base-19.6)],[(x+9.4),(base-18.2)],[(x+4.2),(base-17)]],beak);
c.poly([[(x+4.2),(base-19.6)],[(x+9.4),(base-18.2)],[(x+4.2),(base-18.6)]],[186,138,48,255]);
_eyes(c,Math.trunc((x+2.6)),Math.trunc((base-20)),undefined,"bird");
for (const __item21 of pyIter([(-1),1])) {
side = __item21;
c.rect(((x+pyMul(side,1.6))-0.5),(base-2),((x+pyMul(side,1.6))+0.5),(base-1),beak);
}
}
function _turtle(c,pose,L2,L1,M,H1,H2,base) {
let i,rim,side,skin,skin_l,x;
x = CX;
rim = ramp("#a88b52");
skin = [156,146,104,255];
skin_l = [176,166,122,255];
if (pyTruth((pyEq(pose,"ritirata")))) {
c.ellipse(x,(base-7),11.5,6.8,M);
c.ellipse(x,(base-8),9.6,5.2,H1);
for (const __item22 of pyIter(pyRange((-2),3))) {
i = __item22;
c.ellipse((x+pyMul(i,3.6)),(base-8),1.8,1.5,L1);
c.ellipse((x+pyMul(i,3.6)),(base-8.4),1.0,0.8,M);
}
c.hline(Math.trunc((x-10)),Math.trunc((x+10)),Math.trunc((base-3)),pyGet(rim,1));
c.ellipse(x,(base-7),6.0,2.6,L2);
return null;
}
for (const __item23 of pyIter([(-1),1])) {
side = __item23;
c.ellipse((x+pyMul(side,8.4)),(base-3),3.6,2.8,skin);
c.rect(((x+pyMul(side,8.4))-1),(base-3),((x+pyMul(side,8.4))+1),(base-1),skin);
}
c.ellipse((x-13.4),(base-3),2.6,2.0,skin);
c.ellipse(x,(base-7),10.0,6.2,pyGet(rim,2));
c.ellipse(x,(base-8),8.6,5.0,M);
c.ellipse((x-1),(base-9),6.6,3.4,H1);
for (const __item24 of pyIter(pyRange((-2),3))) {
i = __item24;
c.ellipse((x+pyMul(i,3.2)),(base-8.6),1.9,1.6,L1);
c.ellipse((x+pyMul(i,3.2)),(base-9.0),1.0,0.8,M);
}
c.rect((x+8),(base-7),(x+11),(base-4),skin);
c.ellipse((x+12.6),(base-8),3.6,2.9,skin_l);
c.ellipse((x+11.6),(base-9),2.4,1.8,skin);
_eyes(c,Math.trunc((x+13.6)),Math.trunc((base-8.6)),undefined,"lazy");
c.set(Math.trunc((x+15.4)),Math.trunc((base-7.4)),[100,92,68,255]);
c.hline(Math.trunc((x+10)),Math.trunc((x+14)),Math.trunc((base-5.4)),[132,122,88,255]);
}
function _dragon(c,pose,L2,L1,M,H1,H2,base) {
let belly,dx,horn,hx,hy,i,wing,x;
x = (CX-2);
wing = ramp("#c2a06a");
belly = [234,216,172,255];
horn = [224,214,186,255];
c.thick_curve([[(x-5),(base-5)],[(x-11),(base-7)],[(x-15),(base-10)],[(x-16),(base-13)]],M,3);
c.poly([[(x-19),(base-15)],[(x-14),(base-13)],[(x-16),(base-10)]],[206,130,96,255]);
if (pyTruth((pyEq(pose,"ali")))) {
c.poly([[(x-2),(base-15)],[(x-9),(base-26)],[(x-14),(base-20)],[(x-12),(base-11)],[(x-4),(base-10)]],pyGet(wing,2));
c.poly([[(x-3),(base-15)],[(x-8),(base-23)],[(x-10),(base-15)]],pyGet(wing,3));
c.thick_curve([[(x-2),(base-15)],[(x-12),(base-11)]],pyGet(wing,1),1);
}
c.ellipse(x,(base-8),7.6,7.0,M);
c.ellipse((x+1.6),(base-7.6),5.0,5.2,belly);
c.ellipse((x-3.4),(base-5),4.4,4.2,L1);
for (const __item25 of pyIter([(-3.6),2.6])) {
dx = __item25;
c.ellipse((x+dx),(base-2.2),3.4,2.2,M);
c.rect(((x+dx)-2),(base-2),((x+dx)+2),(base-1),[146,122,84,255]);
for (const __item26 of pyIter(pyRange(3))) {
i = __item26;
c.set(Math.trunc((((x+dx)-2)+pyMul(i,2))),Math.trunc((base-1)),horn);
}
}
c.rect((x+4),(base-8),(x+6),(base-3),M);
c.rect((x+5),(base-8),(x+6),(base-3),L1);
c.rect((x+3),(base-15),(x+7),(base-9),M);
[hx,hy] = [(x+6.0),(base-17.0)];
c.ellipse(hx,hy,5.0,4.4,M);
c.ellipse((hx+0.6),(hy-0.6),3.2,2.8,H1);
c.poly([[(hx+3.2),(hy-0.4)],[(hx+8.2),(hy+1.2)],[(hx+8.4),(hy+3.4)],[(hx+3.6),(hy+2.6)]],M);
c.poly([[(hx+5.0),(hy+1.6)],[(hx+8.2),(hy+2.4)],[(hx+5.2),(hy+3.0)]],belly);
c.poly([[(hx-2.4),(hy-3.4)],[(hx-3.6),(hy-8.0)],[(hx+0.4),(hy-4.2)]],horn);
c.poly([[(hx+2.8),(hy-3.6)],[(hx+4.0),(hy-7.6)],[(hx+5.0),(hy-3.0)]],horn);
_eyes(c,Math.trunc((hx+2.4)),Math.trunc((hy-0.6)));
c.set(Math.trunc((hx+7.6)),Math.trunc((hy+1.6)),[58,46,48,255]);
for (const __item27 of pyIter(pyRange(3))) {
i = __item27;
c.poly([[((x-3.4)+pyMul(i,3.0)),(base-14.6)],[((x-2.0)+pyMul(i,3.0)),(base-18.0)],[((x-0.6)+pyMul(i,3.0)),(base-14.2)]],horn);
}
c.poly([[(hx-3.0),(hy+1.0)],[(hx-6.0),(hy+3.0)],[(hx-2.4),(hy+3.4)]],[206,130,96,255]);
}
function default_animal(kind="gatto") {
let info;
info = pyGet(ANIMALS,kind);
return ({["animal"]:kind,["variant"]:pyGet(pyGet(pyGet(info,"variants"),0),0),["pose"]:pyGet(pyGet(info,"poses"),0)});
}

function equipment_color(table,key,fallback) {
let _label,hx,ident;
for (const __item28 of pyIter(table)) {
[ident,_label,hx] = __item28;
if (pyTruth((pyEq(ident,key)))) {
return ramp(hx);
}
}
return ramp(fallback);
}
function plate(c,x,y,w,h,dark,mid,light) {
c.poly([[(x+1),y],[((x+w)-1),y],[(x+w),(y+1)],[(x+w),((y+h)-1)],[((x+w)-1),(y+h)],[(x+1),(y+h)],[x,((y+h)-1)],[x,(y+1)]],dark);
c.rect((x+1),(y+1),((x+w)-1),((y+h)-1),mid);
c.hline((x+1),((x+w)-2),(y+1),light);
c.vline((x+1),(y+1),((y+h)-2),light);
}
function paint_equipment(c,s,stage,pose) {
let ac,acc,ad,ah,al,am,anchor,base,bc,bd,bh,bl,bm,deep,hat,hc,hd,held,hh,hl,hm,ink,left_cuff,light,mc,md,mh,ml,mm,right_cuff,sd,sh,shadow,shine,shoulder_y,sk,sl,sm,top,xx,yy;
ink = [14,20,30,255];
[deep,shadow,base,light,shine] = equipment_color(FABRIC_COLORS,pyGet(s,"inner_color"),"#4bcabb");
[ad,am,ac,al,ah] = equipment_color(FABRIC_COLORS,pyGet(s,"accessory_color"),"#8b9aa5");
[bd,bm,bc,bl,bh] = equipment_color(LEATHER_COLORS,pyGet(s,"belt_color"),"#232b36");
[md,mm,mc,ml,mh] = equipment_color(METAL_COLORS,"argento","#a4b4c1");
[sd,sm,sk,sl,sh] = equipment_color(SKIN_TONES,pyGet(s,"skin"),"#eec4a4");
top = pyGet(s,"top");
acc = pyGet(s,"accessory");
if (pyTruth((pyEq(acc,"collana")))) {
[ad,am,ac,al,ah] = equipment_color(METAL_COLORS,pyGet(s,"accessory_color"),"#b9bcc2");
}
if (pyTruth((pyEq(stage,"back")))) {
if (pyTruth((pyIn(acc,["zaino","exopack"])))) {
plate(c,22,34,20,17,ink,am,al);
if (pyTruth((pyEq(acc,"exopack")))) {
plate(c,40,34,5,14,ink,[39,54,67,255],[91,116,131,255]);
c.vline(43,26,34,ink);
c.set(43,25,light);
c.set(44,25,shine);
c.vline(43,37,40,light);
c.vline(43,43,46,base);
}
}
if (pyTruth((pyEq(acc,"tracolla")))) {
plate(c,40,43,7,8,ink,am,al);
}
return null;
}
shoulder_y = 35;
[left_cuff,right_cuff] = pyGet([[[20,44],[42,44]],[[21,44],[47,40]],[[17,33],[45,33]],[[26,39],[36,39]]],pose);
if (pyTruth((pyIn(top,["cyber_jacket","field_suit","tech_vest"])))) {
if (pyTruth((!pyEq(pose,3)))) {
c.poly([[29,36],[35,36],[36,40],[35,45],[28,45],[28,40]],ink);
c.rect(30,37,34,44,shadow);
c.vline(31,38,44,base);
c.set(33,38,light);
}
if (pyTruth((pyEq(top,"cyber_jacket")))) {
c.line(27,36,29,39,[116,132,145,255]);
c.line(37,36,35,39,[67,83,101,255]);
c.line(27,37,27,42,ink);
c.line(36,39,36,45,ink);
c.vline(37,41,43,base);
c.hline(23,26,36,light);
c.hline(38,41,36,base);
c.hline(24,26,37,shadow);
c.hline(38,40,37,shadow);
c.rect(24,41,26,42,ink);
c.hline(24,25,41,light);
c.set(35,44,mc);
c.set(36,44,ml);
} else {
if (pyTruth((pyEq(top,"field_suit")))) {
c.poly([[26,36],[29,38],[35,38],[38,36],[39,41],[36,44],[27,44],[24,41]],ink);
c.poly([[27,37],[30,39],[34,39],[37,37],[37,41],[35,42],[28,42],[26,41]],[67,83,99,255]);
c.line(27,38,30,40,[125,148,156,255]);
c.line(34,40,36,38,[96,119,133,255]);
c.hline(29,34,42,base);
c.hline(30,33,43,light);
plate(c,22,35,5,3,ink,[62,80,95,255],[119,142,155,255]);
plate(c,38,35,4,3,ink,[47,64,82,255],[91,115,132,255]);
c.hline(23,26,36,light);
c.hline(39,41,36,base);
} else {
c.poly([[26,35],[29,37],[34,37],[37,35],[39,38],[38,46],[25,46],[24,38]],ink);
c.poly([[27,36],[29,39],[34,39],[36,36],[37,39],[36,45],[27,45],[26,39]],[54,66,81,255]);
c.vline(31,39,44,[119,137,144,255]);
c.vline(32,39,44,ink);
plate(c,26,40,4,3,ink,[83,99,111,255],[130,149,157,255]);
plate(c,34,40,3,3,ink,[67,84,103,255],[107,133,145,255]);
c.hline(26,29,37,light);
c.set(35,38,shine);
}
}
for (const __item29 of pyIter([left_cuff,right_cuff])) {
anchor = __item29;
[xx,yy] = anchor;
if (pyTruth(c.alpha(xx,yy))) {
c.hline(xx,(xx+2),yy,ink);
c.hline(xx,(xx+2),(yy-1),base);
c.set(xx,(yy-1),light);
}
}
if (pyTruth((!pyEq(pose,3)))) {
c.vline(33,40,44,ink);
}
}
if (pyTruth((pyIn(top,["cappotto","trench"])))) {
c.hline(24,27,35,light);
c.hline(37,40,35,base);
c.line(29,37,31,41,ink);
c.vline(32,42,48,ink);
c.rect(35,39,38,40,ink);
c.hline(35,37,39,light);
c.set(29,47,mc);
c.set(29,50,mc);
}
if (pyTruth(pyAnd((pyIn(pyGet(s,"bottom"),["cargo","jeans","chino","shorts"])),()=>(!pyIn(top,["cappotto","trench"]))))) {
c.hline(26,37,47,bd);
c.hline(27,36,46,bc);
c.rect(30,46,33,47,ink);
c.hline(31,32,46,ml);
}
if (pyTruth(pyAnd((pyEq(pyGet(s,"bottom"),"cargo")),()=>(!pyIn(top,["cappotto","trench"]))))) {
for (const __item30 of pyIter([25,36])) {
xx = __item30;
plate(c,xx,49,3,4,ink,[43,59,76,255],[88,106,117,255]);
c.hline((xx+1),(xx+2),50,base);
}
for (const __item31 of pyIter([26,35])) {
xx = __item31;
c.rect(xx,54,(xx+2),55,ink);
c.hline(xx,(xx+2),54,[84,100,114,255]);
}
}
if (pyTruth((pyEq(pyGet(s,"shoes"),"tech_boots")))) {
for (const __item32 of pyIter([25,35])) {
xx = __item32;
c.hline(xx,(xx+3),57,ink);
c.hline(xx,(xx+3),56,base);
c.hline(xx,(xx+3),60,[83,105,120,255]);
c.set((xx+1),58,[138,155,160,255]);
}
}
if (pyTruth((pyIn(acc,["zaino","exopack"])))) {
c.line(25,35,27,44,ink,2);
c.line(37,35,36,44,ink,2);
c.line(25,35,27,43,ac);
c.line(37,35,36,43,al);
c.set(27,42,ml);
c.set(36,42,mc);
} else {
if (pyTruth((pyEq(acc,"tracolla")))) {
c.line(24,35,40,47,ink,3);
c.line(24,35,40,47,ac);
c.set(36,44,ml);
} else {
if (pyTruth((pyEq(acc,"collana")))) {
c.line(28,36,31,39,al);
c.line(35,36,32,39,ac);
c.set(31,40,ac);
c.set(32,40,ah);
}
}
}
if (pyTruth(pyAnd(!pyTruth(pyDGet(s,"blink")),()=>(!pyIn(pyGet(s,"expression"),["sorriso","entusiasta"]))))) {
if (pyTruth((pyEq(pyGet(s,"eye_shape"),"mandorla")))) {
c.hline(26,28,28,ink);
c.hline(35,37,28,ink);
} else {
if (pyTruth((pyEq(pyGet(s,"eye_shape"),"tondi")))) {
c.set(27,27,[250,239,216,255]);
c.set(36,27,[250,239,216,255]);
c.set(27,28,ink);
c.set(36,28,ink);
}
}
}
if (pyTruth(pyAnd((pyEq(pyGet(s,"mouth"),"piene")),()=>pyAnd((pyEq(pyGet(s,"beard"),"none")),()=>(pyIn(pyGet(s,"expression"),["neutra","seria","curiosa"])))))) {
c.hline(31,33,33,[141,71,70,255]);
c.set(32,34,[196,118,105,255]);
}
hat = pyGet(s,"hat");
if (pyTruth((pyEq(hat,"cuffie")))) {
[hd,hm,hc,hl,hh] = equipment_color(FABRIC_COLORS,pyGet(s,"hat_color"),"#263143");
c.line(22,24,24,17,ink,2);
c.line(24,17,39,17,ink,2);
c.line(39,17,41,24,ink,2);
c.hline(25,38,16,hl);
plate(c,20,25,4,7,ink,hm,hl);
plate(c,40,25,4,7,ink,hc,hh);
c.vline(21,27,29,light);
c.vline(42,27,29,base);
} else {
if (pyTruth((pyEq(hat,"berretto")))) {
[hd,hm,hc,hl,hh] = equipment_color(FABRIC_COLORS,pyGet(s,"hat_color"),"#263143");
c.poly([[22,22],[24,17],[28,15],[36,15],[40,18],[42,23],[39,25],[24,25]],ink);
c.poly([[23,21],[26,17],[35,16],[39,19],[40,22],[26,22]],hc);
c.hline(26,36,17,hl);
c.hline(22,40,23,hm);
c.hline(27,42,24,ink);
c.hline(28,41,23,hc);
c.set(35,19,light);
} else {
if (pyTruth((pyEq(hat,"corona_alloro")))) {
for (const __item33 of pyIter([[23,21],[24,19],[26,18],[28,18],[35,18],[37,18],[39,19],[40,21]])) {
[xx,yy] = __item33;
c.line(xx,yy,(xx+1),(yy+1),[51,74,39,255]);
c.set(xx,yy,[139,161,80,255]);
}
}
}
}
if (pyTruth((pyEq(pyGet(s,"glasses"),"visore")))) {
c.hline(23,40,27,ink);
c.hline(24,39,30,ink);
c.rect(24,28,39,29,shadow);
c.hline(25,31,28,light);
c.hline(34,38,28,base);
c.set(25,29,shine);
c.set(32,28,ink);
c.rect(40,27,42,29,[59,76,92,255]);
c.set(41,27,light);
}
held = pyGet(s,"held");
if (pyTruth((!pyEq(held,"none")))) {
if (pyTruth((pyEq(held,"libro")))) {
c.poly([[25,38],[30,37],[32,39],[34,37],[39,38],[39,46],[34,45],[32,46],[30,45],[25,46]],ink);
c.poly([[26,39],[30,38],[31,40],[31,45],[27,44],[26,45]],[234,218,179,255]);
c.poly([[33,40],[35,38],[38,39],[38,45],[34,44],[33,45]],[205,186,148,255]);
c.vline(32,39,45,[100,65,55,255]);
c.hline(27,29,40,[160,145,119,255]);
c.hline(34,36,41,[145,132,108,255]);
} else {
if (pyTruth((pyEq(held,"tablet")))) {
plate(c,26,37,12,9,ink,[53,71,89,255],[134,156,166,255]);
c.rect(28,39,36,43,[21,46,59,255]);
c.hline(29,34,40,light);
c.hline(29,32,42,base);
c.set(37,42,mc);
} else {
if (pyTruth((pyEq(held,"pergamena")))) {
c.rect(26,38,38,45,ink);
c.rect(27,39,37,44,[224,201,153,255]);
c.hline(28,35,40,[146,123,87,255]);
c.hline(28,34,42,[171,143,105,255]);
c.rect(25,38,27,39,[245,226,184,255]);
c.rect(37,44,39,45,[245,226,184,255]);
} else {
if (pyTruth((pyEq(held,"cetra")))) {
c.poly([[26,36],[29,35],[29,39],[35,39],[35,35],[38,36],[38,45],[35,47],[29,47],[26,45]],ink);
c.line(27,37,28,44,[185,132,58,255],2);
c.line(37,37,36,44,[232,184,91,255],2);
c.hline(28,36,36,[242,202,120,255]);
c.hline(28,36,44,[184,135,62,255],2);
for (const __item34 of pyIter([30,32,34])) {
xx = __item34;
c.vline(xx,37,44,[239,211,160,255]);
}
} else {
plate(c,26,42,12,4,ink,[47,68,87,255],[97,127,145,255]);
c.hline(28,36,42,light);
c.hline(29,35,40,base);
c.poly([[32,32],[36,36],[32,40],[28,36]],shadow);
c.line(32,32,36,36,shine);
c.line(36,36,32,40,base);
c.line(32,40,28,36,base);
c.line(28,36,32,32,light);
c.set(32,35,shine);
c.set(31,36,light);
}
}
}
}
c.set(25,42,sk);
c.set(25,43,sl);
c.set(39,42,sk);
c.set(39,43,sl);
}
}
function native_over(top,bottom) {
let a,b,n;
a = pyGet(top,3);
b = pyGet(bottom,3);
if (pyTruth((pyEq(a,255)))) {
return top;
}
if (pyTruth((pyEq(a,0)))) {
return bottom;
}
n = (pyMul(a,255)+pyMul(b,(255-a)));
return [Math.floor(((pyMul(pyMul(pyGet(top,0),a),255)+pyMul(pyMul(pyGet(bottom,0),b),(255-a)))+Math.floor(n/2))/n),Math.floor(((pyMul(pyMul(pyGet(top,1),a),255)+pyMul(pyMul(pyGet(bottom,1),b),(255-a)))+Math.floor(n/2))/n),Math.floor(((pyMul(pyMul(pyGet(top,2),a),255)+pyMul(pyMul(pyGet(bottom,2),b),(255-a)))+Math.floor(n/2))/n),Math.floor((n+127)/255)];
}
/* Independent MIT renderer for the pinned, licensed LPC pose atlases.
 * No generator code / game runtime / CDN. Indexed pixels decode synchronously.
 * Palettes preserve the artists' six-shade ramps; equipment geometry is shared.
 */
const L=PORTABLE.lpc,atlasCache=new Map(),recolorCache=new Map();
const default_spec=()=>({...PORTABLE.catalogue.defaults.character});
function compatible(raw){const s={...raw};for(const[field,table]of Object.entries(L.compatibility)){const allowed=table[s[field]];if(allowed&&!allowed.includes(s.build))s[field]=field==='top'?'cyber_jacket':'gonna';}return s;}
const lpcRGB=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function targetPalette(material,color){let name=(L.maps[material]||L.maps.cloth)[color]||color;if(material==='body'&&color==='porcellana')name='porcelain';const pal=L.custom[material]?.[name]||L.palettes[material][name]||Object.values(L.palettes[material])[0];return pal.map(h=>[...lpcRGB(h),255]);}
function colorsFor(part,s){
 if(part==='body'||/^(head|face|nose)\//.test(part))return[['body',s.skin],['eye',s.eyes]];
 if(/^(hair|beard|brows)\//.test(part))return[['hair',s.hair_color]];
 if(/^(top|coat)\//.test(part))return[['cloth',s.top_color]];
 if(part.startsWith('bottom/'))return[['cloth',s.bottom_color]];
 if(part.startsWith('shoes/'))return[['cloth',s.shoes_color]];
 if(part.startsWith('hat/'))return[['cloth',s.hat_color]];
 if(part.startsWith('accessory/'))return[['cloth',s.accessory_color]];
 return[];
}
function getAtlas(id){
 if(atlasCache.has(id))return atlasCache.get(id);
 const src=L.atlases[id],bytes=Uint8Array.from(atob(src.r),c=>c.charCodeAt(0)),pixels=[];
 for(let i=0;i<bytes.length;i+=2)for(let n=0;n<bytes[i];n++)pixels.push(src.p[bytes[i+1]]);
 if(pixels.length!==16384)throw new Error('Atlante del personaggio incompleto.');
 atlasCache.set(id,pixels);return pixels;
}
function recolored(layer,pose,materials){
 const key=JSON.stringify([layer.id,pose,materials,layer.source_variant]);if(recolorCache.has(key))return recolorCache.get(key);
 const mapping=[];
 for(const[material,color]of materials){let base=L.bases[material];if(material==='cloth'&&L.palettes.cloth[layer.source_variant])base=layer.source_variant;const source=L.palettes[material][base].map(lpcRGB),dest=targetPalette(material,color);source.forEach((src,i)=>mapping.push([src,dest[i]]));}
 if(layer.id===L.trenchId){const dst=targetPalette('cloth',Object.fromEntries(materials).cloth||'nero');for(const[h,i]of[['#302732',0],['#5e5252',2],['#7e7068',3],['#867e7f',4]])mapping.push([lpcRGB(h),dst[i]]);}
 const src=getAtlas(layer.id),result=[];
 for(let y=0;y<64;y++)for(let x=0;x<64;x++){let p=src[y*256+pose*64+x];if(p[3])for(const[a,b]of mapping)if(a.every((v,i)=>Math.abs(p[i]-v)<=1)){p=[b[0],b[1],b[2],p[3]];break;}result.push(p);}
 recolorCache.set(key,result);if(recolorCache.size>1024)recolorCache.delete(recolorCache.keys().next().value);return result;
}
function chosenParts(s){
 const frame=L.builds[s.build],headFrame=s.face==='ovale'?'female':'male',top=s.top,topPart=(['cappotto','trench'].includes(top)?'coat/':'top/')+(L.topBase[top]||top),bottom=s.bottom==='cargo'?'jeans':s.bottom,shoes=s.shoes==='tech_boots'?'stivaletti':s.shoes;
 const parts=[['body',frame],['head/'+L.faceParts[s.face],frame],[topPart,frame],['bottom/'+bottom,frame],['shoes/'+shoes,frame],['face/'+(s.blink?'closed':s.expression),headFrame]];
 if(s.brows!=='naturali')parts.push(['brows/'+s.brows,frame]);if(s.nose!=='piccolo')parts.push(['nose/'+s.nose,frame]);
 if(s.hair!=='calvo'&&!['cappuccio','berretto'].includes(s.hat))parts.push(['hair/'+s.hair,frame]);
 if(s.beard!=='none')parts.push(['beard/'+s.beard,frame]);
 if(['bandana','cappuccio'].includes(s.hat))parts.push(['hat/'+s.hat,frame]);
 if(['tondi','sole','spessi'].includes(s.glasses))parts.push(['glasses/'+s.glasses,frame]);
 if(s.accessory==='sciarpa')parts.push(['accessory/sciarpa',frame]);return parts;
}
function render(raw={},style='photo'){
 const s=compatible({...default_spec(),...raw});if(s.held!=='none')s.pose='libro';else if(s.pose==='libro')s.held='libro';const pose=L.poseIndex[s.pose];
 const c=new PixelCanvas(64,64);paint_equipment(c,s,'back',pose);
 const layers=[];for(const[part,frame]of chosenParts(s))for(const layer of L.parts[part].frames[frame])layers.push({z:layer.z,part,layer});layers.sort((a,b)=>a.z-b.z);
 for(const{part,layer}of layers){const pixels=recolored(layer,pose,colorsFor(part,s));for(let i=0;i<pixels.length;i++)if(pixels[i][3])c.buf[i]=pixels[i][3]===255?pixels[i]:native_over(pixels[i],c.buf[i]);}
 paint_equipment(c,s,'front',pose);for(let i=0;i<c.buf.length;i++){const p=c.buf[i];if(p[3]>0&&p[3]<255)c.buf[i]=p[3]>=128?[p[0],p[1],p[2],255]:[0,0,0,0];}return c;
}
function credit(raw={}){
 const s=compatible({...default_spec(),...raw}),keys=[...new Set(chosenParts(s).map(([part])=>part))];
 return 'PERSONAGGIO MODULARE LPC\nFonte: '+L.upstream+'\nRevisione: '+L.commit+'\n'+keys.map(k=>L.parts[k].creditText).join('\n')+'\nModifiche: selezione di quattro pose frontali, estrazione dei livelli, armonizzazione delle palette e composizione; equipaggiamento fantascientifico originale Casardi (CC0 1.0). Le licenze delle parti originali non sono sostituite. Nessun asset di Cyberpunk 2077 o ARK.\n';
}

return {render,draw_animal,default_spec,PixelCanvas,ramp,compatible,chosenParts,credit};
})();

/* Optional composition, shared authoring units: 600×400. No runtime network. */
globalThis.CasardiComposition=(()=>{
 'use strict';
 const round=v=>{const f=Math.floor(v),d=v-f;return d<.5?f:d>.5?f+1:f%2===0?f:f+1;};
 const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
 const defaults=()=>({actor:null,plaque:{theme:'originale',ornament:'none',position:'scene',track:'none'},stickers:[]});
 const records=()=>PORTABLE.stickerManifest.stickers;
 const prop=(o,k,d)=>Object.hasOwn(o,k)?o[k]:d;
 const int=(v,l,h)=>{if(!Number.isInteger(v)||v<l||v>h)throw new Error('Valore della composizione non valido.');return v;};
 function normalize(raw){
  if(raw==null)return defaults();if(typeof raw!=='object'||Array.isArray(raw))throw new Error('Composizione non valida.');
  const c=defaults(),a=raw.actor,p=Object.hasOwn(raw,'plaque')?raw.plaque:{},items=Object.hasOwn(raw,'stickers')?raw.stickers:[];if(!p||typeof p!=='object'||Array.isArray(p))throw new Error('Targhetta non valida.');if(a!=null&&(typeof a!=='object'||Array.isArray(a)))throw new Error('Posizione del personaggio non valida.');
  if(a!=null)c.actor={x:int(a.x,0,600),y:int(a.y,0,400),scale:int(prop(a,'scale',100),65,135)};
  for(const [key,allowed]of Object.entries({track:['none','classico','scienze_umane','musicale'],theme:['originale','notte','avorio','pergamena'],position:['scene','top-left','top-right','bottom-left','bottom-right'],ornament:['none',...Object.keys(records())]})){
   const value=Object.hasOwn(p,key)?p[key]:c.plaque[key];if(!allowed.includes(value))throw new Error('Targhetta non valida.');c.plaque[key]=value;
  }
  if(!Array.isArray(items)||items.length>6)throw new Error('Puoi aggiungere al massimo sei sticker.');
  c.stickers=items.map(s=>{if(!s||typeof s.id!=='string'||!Object.hasOwn(records(),s.id))throw new Error('Sticker non valido.');const rotation=int(prop(s,'rotation',0),-30,30);if(s.id==='logo_casardi'&&rotation)throw new Error('Il logo ufficiale mantiene l’orientamento originale.');return{id:s.id,x:int(prop(s,'x',500),0,600),y:int(prop(s,'y',75),0,400),size:int(prop(s,'size',80),36,132),rotation};});return c;
 }
 const ratios={gatto:.30,cane:.40,volpe:.36,gufo:.34,coniglio:.32,corvo:.30,tartaruga:.10,drago:.34};
 function actorGeometry(job,p,a,reference=1,p2=null,fitScale=null){
  const nes=job.mode==='nes',lay=(nes?PORTABLE.nes:PORTABLE.photo)[job.scene],u=nes?1:.2,c=normalize(job.composition),actor=c.actor;
  const bx=lay.char.x*u,by=lay.ground_y*u,base=Math.max(1,round(lay.char.h/p.h))*u,zoom=(fitScale??actor?.scale??100)/100,sc=Math.max(1,round(base*zoom/u))*u;
  const sc2=p2?Math.max(1,round(lay.char.h/p2.h*zoom))*u:0,offset2=p2?((p.w-p.anchor)*sc+p2.anchor*sc2+12):0;
  let x=actor?.x??(bx-offset2/2),y=actor?.y??by,left=-p.anchor*sc,right=p2?offset2+(p2.w-p2.anchor)*sc2:(p.w-p.anchor)*sc,top=Math.min(-p.h*sc,p2?-p2.h*sc2:0),companion=null;
  if(a&&job.companion){const asc=Math.max(1,round(p.h*sc*ratios[job.companion.animal]/reference/u))*u,offset=p2?left-a.w*asc/2-12:((nes?lay.comp.x:lay.companion.x)*u-bx)*sc/base;companion={offset,scale:asc,w:a.w*asc,h:a.h*asc};left=Math.min(left,offset-companion.w/2);right=Math.max(right,offset+companion.w/2);top=Math.min(top,-companion.h);}
  if(p2&&(right-left>576||-top>376)){const current=fitScale??actor?.scale??100;if(current>1)return actorGeometry(job,p,a,reference,p2,Math.max(1,Math.min(current-1,Math.floor(current*Math.min(576/(right-left),376/-top)))));throw new Error('Il gruppo non entra nella cornice. Riduci la dimensione dei personaggi.');}
  if(actor||p2){x=clamp(x,12-left,588-right);y=clamp(y,12-top,388);}if(nes){x=round(x);y=round(y);}
  const character={x:x-p.anchor*sc,y:y-p.h*sc,w:p.w*sc,h:p.h*sc,scale:sc,cx:x,ground:y};
  if(companion)Object.assign(companion,{cx:x+companion.offset,ground:y,x:x+companion.offset-companion.w/2,y:y-companion.h});
  const secondCharacter=p2?{x:x+offset2-p2.anchor*sc2,y:y-p2.h*sc2,w:p2.w*sc2,h:p2.h*sc2,scale:sc2,cx:x+offset2,ground:y}:null;
  return{actor:{x,y,scale:actor?.scale??100},character,secondCharacter,companion,fitScale:fitScale??actor?.scale??100,fitted:fitScale!==null,group:{x:x+left,y:y+top,w:right-left,h:-top},recommended:{x:bx,y:by},manual:actor!==null};
 }
 function stickerGeometry(item){
  const r=records()[item.id],ratio=item.size/Math.max(...r.size),w=r.size[0]*ratio,h=r.size[1]*ratio,t=item.rotation*Math.PI/180,rw=Math.abs(w*Math.cos(t))+Math.abs(h*Math.sin(t)),rh=Math.abs(w*Math.sin(t))+Math.abs(h*Math.cos(t)),cx=clamp(item.x,10+rw/2,590-rw/2),cy=clamp(item.y,10+rh/2,390-rh/2);
  return{id:item.id,cx,cy,w,h,x:cx-rw/2,y:cy-rh/2,box_w:rw,box_h:rh,rotation:item.rotation,size:item.size};
 }
 const imageCache=new Map();
 function image(id,mode){const key=id+'/'+mode;if(imageCache.has(key))return imageCache.get(key);const promise=(async()=>{const uri=globalThis.CasardiAssets?await CasardiAssets.image('sticker-'+id+'-'+mode):PORTABLE.stickerImages[id][mode];return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(new Error('Decorazione non leggibile. Ripristina il file completo o riprova il caricamento.'));im.src=uri;});})();imageCache.set(key,promise);return promise;}
 const customPlaque=job=>{const p=normalize(job.composition).plaque;return p.theme!=='originale'||p.ornament!=='none'||p.position!=='scene'||p.track!=='none';};
 async function drawPlaque(card,job,zone){
  const p=normalize(job.composition).plaque,nes=job.mode==='nes',k=card.width/600,x=card.getContext('2d'),orn=p.ornament==='none'?null:await image(p.ornament,job.mode);
  const theme=p.theme==='originale'?(nes?'notte':'avorio'):p.theme;
  const colors={notte:{bg:'#151b32',ink:'#f5efd9',accent:'#f1c675',edge:'#65718d'},avorio:{bg:'#faf6e8',ink:'#202d42',accent:'#916b2f',edge:'#b8aa83'},pergamena:{bg:'#ecdbb3',ink:'#342d29',accent:'#6e5030',edge:'#b29763'}}[theme];
  const family=nes?'Pixel':'Cinzel',rows=[{t:'LICEO ALFREDO CASARDI',s:nes?8:14.2,f:family,a:nes?12:20},{t:'OPEN DAY 2026/27',s:nes?7:10.4,f:nes?'Pixel':'Garamond',a:nes?11:16},{t:'BARLETTA',s:nes?6:9,f:family,a:nes?10:15}];if(p.track!=='none')rows.push({t:({classico:'LICEO CLASSICO',scienze_umane:'SCIENZE UMANE',musicale:'LICEO MUSICALE'})[p.track],s:nes?6:8.6,f:nes?'Pixel':'Cinzel',a:nes?10:14});if(job.name)rows.push({t:job.name,s:nes?8:12,f:nes?'Pixel':'Garamond',a:nes?12:18});
  x.save();x.scale(k,k);for(const r of rows){x.font=r.s+'px "'+r.f+'"';while(x.measureText(r.t).width>232&&r.s>(nes?6:8)){r.s-=nes?1:.2;x.font=r.s+'px "'+r.f+'"';}}
  const tw=Math.ceil(Math.max(...rows.map(r=>{x.font=r.s+'px "'+r.f+'"';return x.measureText(r.t).width;}))),w=tw+20+(orn?56:0),h=Math.max(rows.reduce((s,r)=>s+r.a,0)+16,orn?76:0);
  const pos=p.position==='scene'?(zone.includes('right')?'top-right':zone==='bottom-left'?'bottom-left':'top-left'):p.position,bx=pos.includes('right')?580-w:20,by=pos.includes('bottom')?380-h:20;
  x.fillStyle='#090e1d';x.fillRect(bx+3,by+3,w,h);x.fillStyle=colors.edge;x.fillRect(bx,by,w,h);x.fillStyle=colors.bg;x.fillRect(bx+2,by+2,w-4,h-4);x.fillStyle=colors.accent;
  for(const xx of [bx+5,bx+w-17])for(const yy of [by+5,by+h-6])x.fillRect(xx,yy,12,1);
  if(orn){const fit=Math.min(44/orn.naturalWidth,(h-16)/orn.naturalHeight);x.imageSmoothingEnabled=p.ornament==='logo_casardi'&&!nes;x.drawImage(orn,bx+9+(44-orn.naturalWidth*fit)/2,by+(h-orn.naturalHeight*fit)/2,orn.naturalWidth*fit,orn.naturalHeight*fit);}
  let yy=by+8;for(const r of rows){x.font=r.s+'px "'+r.f+'"';x.textBaseline='top';x.fillStyle=r.t==='BARLETTA'?colors.accent:colors.ink;x.fillText(r.t,bx+10+(orn?56:0),yy);yy+=r.a;}
  x.restore();return{x:bx,y:by,w,h};
 }
 async function drawStickers(card,job){
  const c=normalize(job.composition),k=card.width/600,x=card.getContext('2d');
  const loaded=await Promise.all(c.stickers.map(s=>image(s.id,job.mode)));
  for(let i=0;i<c.stickers.length;i++){const s=c.stickers[i],g=stickerGeometry(s);x.save();x.translate(g.cx*k,g.cy*k);x.rotate(g.rotation*Math.PI/180);x.imageSmoothingEnabled=s.id==='logo_casardi'&&job.mode!=='nes';x.drawImage(loaded[i],-g.w*k/2,-g.h*k/2,g.w*k,g.h*k);x.restore();}
 }
 function credit(job){const c=normalize(job.composition),ids=new Set(c.stickers.map(s=>s.id));if(c.plaque.ornament!=='none')ids.add(c.plaque.ornament);if(!ids.size)return'';return'\nDECORAZIONI FACOLTATIVE\n'+[...ids].sort().map(id=>{const r=records()[id];return r.label+': '+r.license+' — '+r.license_url+'\n'+(id==='logo_casardi'?r.attribution+'\n'+r.source_pdf+'\n'+r.legal_notice:'Sticker originale assistito da IA, rifinito su griglia 96×96. Non è un logo istituzionale; nessuna esclusiva sugli elementi automatici.');}).join('\n')+'\n';}
 return{round,clamp,defaults,normalize,actorGeometry,stickerGeometry,customPlaque,drawPlaque,drawStickers,credit};
})();

/* Browser composition. MIT code; modular LPC artwork has per-asset licenses.
 * No fetch, import, CDN, interpreter, screen capture or server API is used.
 * Photo assets are licensed source photographs, not screenshots of the app.
 */
globalThis.CasardiRender=(()=>{
 'use strict';
 const C=CasardiComposition,S=CasardiSprites,round=x=>{const f=Math.floor(x),d=x-f;return d<.5?f:d>.5?f+1:f%2===0?f:f+1;};
 const pause=()=>new Promise(resolve=>setTimeout(resolve,0));
 const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
 const context=c=>{const x=c.getContext('2d',{willReadFrequently:true});if(!x)throw new Error('Canvas 2D non disponibile o memoria esaurita. Chiudi altre schede e riprova; nessuna copia incompleta viene salvata.');return x;};
 // Canvas backing stores are native memory, not part of the small JS heap.
 // Dispose consumed outputs explicitly; do not wait for mobile-browser GC.
 const dispose=c=>{if(c){if(c.editor){dispose(c.editor.clean);dispose(c.editor.ghost);delete c.editor;}c.width=1;c.height=1;}};
 const check=signal=>{if(signal?.aborted)throw new DOMException('Composizione annullata','AbortError');};
 let fontPromise=null;const fontsReady=()=>fontPromise??=(async()=>{const f=await Promise.all(['Cinzel','Garamond','Pixel'].map(f=>document.fonts.load('40px "'+f+'"')));if(f.some(x=>!x.length))throw new Error('Font originale non disponibile. Ricarica il file completo e riprova.');return f;})();
 const ratios={gatto:.30,cane:.40,volpe:.36,gufo:.34,coniglio:.32,corvo:.30,tartaruga:.10,drago:.34};
 const cleanName=v=>Array.from(String(v||'').normalize('NFC').replace(/[\p{C}]/gu,'').trim().replace(/\s+/gu,' ')).slice(0,24).join('');
 function normalize(raw={}){
  const c={...S.default_spec()},choices=PORTABLE.catalogue.choices;
  for(const [key,values] of Object.entries(choices))if(values.includes(raw[key]))c[key]=raw[key];
  for(const [key,table] of Object.entries(PORTABLE.colorFields))if(table.includes(raw[key]))c[key]=raw[key];
  Object.assign(c,S.compatible(c));
  if(c.held!=='none')c.pose='libro';else if(c.pose==='libro')c.held='libro';
  if(raw.blink===true)c.blink=true;
  return c;
 }
 // Actual composited-pixel effects for the CURRENT outfit, not icon previews.
 function applyField(raw,field,value){
  const s={...normalize(raw),[field]:value};
  if(field==='held')s.pose=value==='none'?'rilassata':'libro';
  if(field==='pose'){if(value!=='libro')s.held='none';else if(s.held==='none')s.held='libro';}
  if(field==='accessory'){const colors=value==='collana'?PORTABLE.catalogue.colors.metal:PORTABLE.catalogue.colors.fabric;if(!colors.some(c=>c.id===s.accessory_color))s.accessory_color=colors[0].id;}
  return normalize(s);
 }
 function revealFor(s,field){
  let changes={};
  if(['eyes','eye_shape','brows','nose'].includes(field)){
   changes={glasses:'none',expression:'neutra'};
   if(field==='brows')Object.assign(changes,{hair:'rasati',hat:'none'});
   if(field==='nose')changes.beard='none';
  }else if(field==='mouth'){changes={beard:'none',expression:'neutra'};if(s.accessory==='sciarpa')changes.accessory='none';}
  else if(['hair','hair_color'].includes(field)){changes={hat:'none'};if(field==='hair_color'&&s.hair==='calvo')changes.hair='corti';}
  else if(['bottom','bottom_color','belt_color'].includes(field)){changes={top:'cyber_jacket'};if(field==='belt_color'&&['gonna','gonna_lunga'].includes(s.bottom))changes.bottom='cargo';}
  else if(['shoes','shoes_color'].includes(field))changes={top:'cyber_jacket',bottom:'chino'};
  else if(field==='inner_color')changes={top:'cyber_jacket',held:'none',pose:'rilassata'};
  return Object.fromEntries(Object.entries(changes).filter(([k,v])=>s[k]!==v));
 }
 let effectCache={key:null,base:null,fields:{}};
 function controlEffects(raw,field,values){
  const spec=normalize(raw),key=JSON.stringify(spec);
  if(key!==effectCache.key)effectCache={key,base:S.render(spec),fields:{}};
  if(effectCache.fields[field])return effectCache.fields[field];
  const pixels={},allowed=PORTABLE.catalogue.compatibility?.[field]||{};
  for(const value of values){
   if(allowed[value]&&!allowed[value].includes(spec.build)){pixels[value]=null;continue;}
   const after=S.render(applyField(spec,field,value));let count=0;
   after.buf.forEach((p,i)=>{const b=effectCache.base.buf[i];if((p[3]||b[3])&&p.some((v,k)=>v!==b[k]))count++;});pixels[value]=count;
  }
  return effectCache.fields[field]={pixels,reveal:revealFor(spec,field)};
 }
 function faceDetail(raw){const c=canvas(28,28);context(c).drawImage(spriteCanvas(S.render(normalize(raw))),18,8,28,28,0,0,28,28);return c.toDataURL();}
 function spriteCanvas(p){
  const c=canvas(p.w,p.h),x=context(c),data=x.createImageData(p.w,p.h);
  for(let i=0,j=0;i<p.buf.length;i++,j+=4)data.data.set(p.buf[i],j);
  x.putImageData(data,0,0);return c;
 }
 function cropSprite(p){
  const b=p.bounds(),x=Math.max(0,b[0]-1),y=Math.max(0,b[1]-1),w=Math.min(p.w,b[2]+2)-x,h=Math.min(p.h,b[3]+1)-y;
  const c=canvas(w,h);context(c).drawImage(spriteCanvas(p),x,y,w,h,0,0,w,h);if(p.w===64&&p.h===64)c.anchorX=32-x;return c;
 }
 const character=(spec,mode)=>cropSprite(S.render(normalize(spec),mode));
 const animal=(spec,mode)=>cropSprite(S.draw_animal(spec.animal,spec.variant,spec.pose,mode));
 const faceFields=['hair','face','beard','hat','glasses','expression','eye_shape','brows','nose','mouth'];
 const iconCache=new Map();
 function characterIcon(mode,field,value){
  const key=mode+'/'+field+'/'+value;if(iconCache.has(key))return iconCache.get(key);
  const raw={...S.default_spec(),[field]:value};const allowed=PORTABLE.catalogue.compatibility?.[field]?.[value];if(allowed)raw.build=allowed[0];
  if(['face','eye_shape','eyes','brows','nose','mouth'].includes(field)){raw.hair='rasati';raw.expression='neutra';}
  const p=S.render(normalize(raw),mode);let c;
  if(faceFields.includes(field)){c=canvas(31,28);context(c).drawImage(spriteCanvas(p),17,8,31,28,0,0,31,28);}else c=cropSprite(p);
  const uri=c.toDataURL();iconCache.set(key,uri);return uri;
 }
 function animalIcon(mode,a){return animal({animal:a.id,variant:a.variants[0].id,pose:a.poses[0]},mode).toDataURL();}
 const refHeights={};
 function referenceHeight(kind){
  if(refHeights[kind])return refHeights[kind];
  const a=PORTABLE.catalogue.animals.find(x=>x.id===kind);
  return refHeights[kind]=Math.max(...a.poses.map(p=>animal({animal:kind,variant:a.variants[0].id,pose:p},'photo').height));
 }
 let imageCache={key:null,promise:null},backgroundCache=null;
 function imageFor(scene,mode){
  const key=scene+'/'+mode;if(imageCache.key===key)return imageCache.promise;
  const promise=(async()=>{const uri=globalThis.CasardiAssets?await CasardiAssets.scene(scene,mode):PORTABLE.images[scene][mode];return new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>reject(new Error('Sfondo non decodificabile: usa un browser aggiornato con supporto AVIF/WebP oppure ricarica la risorsa completa.'));image.src=uri;});})();
  imageCache={key,promise};return promise;
 }
 async function photoBackground(scene,width,signal,progress){
  const key=scene+'/'+width;if(backgroundCache?.key===key){backgroundCache.c.users++;return backgroundCache.c;}
  const source=await imageFor(scene,'photo');check(signal);
  const cfg=PORTABLE.photo[scene],height=round(width*2/3),c=canvas(width,height),x=context(c);
  let completed=false;try{
  let [x0,y0,x1,y1]=cfg.crop.map((v,i)=>Math.trunc(v*(i%2===0?source.naturalWidth:source.naturalHeight)));
  let sw=x1-x0,sh=y1-y0;
  if(sw/sh>1.5){const nw=Math.trunc(sh*1.5);x0+=Math.floor((sw-nw)/2);sw=nw;}
  else{const nh=Math.trunc(sw/1.5);y0+=Math.trunc((sh-nh)*(cfg.crop_anchor_y??.5));sh=nh;}
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(source,x0,y0,sw,sh,0,0,width,height);
  const tint=cfg.ambient.tint,strength=cfg.ambient.strength*.5,nx2=new Float64Array(width);
  for(let xx=0;xx<width;xx++)nx2[xx]=((xx-width/2)/(width/2))**2;
  let seed=7;
  const random=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296;};
  for(let y=0;y<height;y+=16){
   check(signal);const rows=Math.min(16,height-y),im=x.getImageData(0,y,width,rows),d=im.data;
   for(let yy=0,i=0;yy<rows;yy++){
    const ny2=((y+yy-height/2)/(height/2))**2;
    for(let xx=0;xx<width;xx++,i+=4){
     let r=127.5+(d[i]-127.5)*1.06,g=127.5+(d[i+1]-127.5)*1.06,b=127.5+(d[i+2]-127.5)*1.06;
     const lum=(r+g+b)/3;
     r=r*(1-strength)+(lum+(tint[0]-128)*.55)*strength;
     g=g*(1-strength)+(lum+(tint[1]-128)*.55)*strength;
     b=b*(1-strength)+(lum+(tint[2]-128)*.55)*strength;
     const gray=(r+g+b)/3,mask=Math.max(0,1-cfg.vignette*Math.pow(Math.sqrt(nx2[xx]+ny2)/1.414,2.1)*1.6);
     const noise=cfg.grain>0?(random()+random()+random()-1.5)*2*255*cfg.grain:0;
     d[i]=Math.max(0,Math.min(255,Math.trunc((gray+(r-gray)*.90)*mask+noise)));
     d[i+1]=Math.max(0,Math.min(255,Math.trunc((gray+(g-gray)*.90)*mask+noise)));
     d[i+2]=Math.max(0,Math.min(255,Math.trunc((gray+(b-gray)*.90)*mask+noise)));
    }
   }
   x.putImageData(im,0,y);if(progress)progress(.12+.39*(y+rows)/height);await pause();
  }
  check(signal);const previous=backgroundCache?.c;c.users=1;backgroundCache={key,c};if(previous&&!previous.users)dispose(previous);completed=true;return c;
  }finally{if(!completed)dispose(c);}
 }
 function harmonise(c,cfg){
  const x=context(c),im=x.getImageData(0,0,c.width,c.height),d=im.data,amb=cfg.ambient.tint,mean=(amb[0]+amb[1]+amb[2])/3,st=cfg.ambient.strength,ws=.10+cfg.light.strength*.08;
  for(let i=0;i<d.length;i+=4){
   const lum=(d[i]+d[i+1]+d[i+2])/765,shade=Math.max(0,Math.min(1,1-lum*1.6)),hi=Math.max(0,Math.min(1,(lum-.55)*1.8)),rgb=[];
   for(let k=0;k<3;k++){let v=d[i+k]*(1-st)+d[i+k]*(amb[k]/Math.max(1,mean))*st;v+=(amb[k]-v)*shade*.035;v+=(cfg.light.warm[k]-v)*hi*ws;rgb.push(v);}
   const gray=(rgb[0]+rgb[1]+rgb[2])/3;for(let k=0;k<3;k++)d[i+k]=Math.max(0,Math.min(255,Math.trunc(gray+(rgb[k]-gray)*(cfg.sprite_desat??1))));
  }
  x.putImageData(im,0,0);return c;
 }
 function flipped(c){const out=canvas(c.width,c.height),x=context(out);x.translate(c.width,0);x.scale(-1,1);x.drawImage(c,0,0);return out;}
 function shadow(x,s,cx,ground,scale,light){
  cx+=(s.width/2-(s.anchorX??s.width/2))*scale;
  const w=s.width*scale,h=s.height*scale,unit=Math.max(1,h/100),im=context(s).getImageData(0,0,s.width,s.height).data;
  let a=s.width,b=-1;
  for(let yy=Math.max(0,s.height-Math.ceil(s.height*.08));yy<s.height;yy++)for(let xx=0;xx<s.width;xx++)if(im[(yy*s.width+xx)*4+3]){a=Math.min(a,xx);b=Math.max(b,xx);}
  const footW=b>=a?(b-a+1)*scale:w*.5,footCX=b>=a?cx-w/2+(a+b+1)/2*scale:cx;
  x.save();x.filter='blur('+Math.max(1,unit*.4)+'px)';x.fillStyle='rgba(20,19,23,.57)';x.beginPath();x.ellipse(footCX,ground,Math.max(8,footW*.95)/2,Math.max(3,unit*1.15),0,0,Math.PI*2);x.fill();x.restore();
  const dx=Math.trunc(-light.dx*h*.26),depth=Math.max(4,Math.trunc(h*Math.max(.018,(light.dy??.2)*.15))),blur=Math.max(1,unit*.55),pad=Math.ceil(blur*3+4),base=pad+Math.max(0,-dx);
  const cast=canvas(Math.ceil(w+Math.abs(dx)+pad*2),Math.ceil(depth+pad*2)),cx2=context(cast),t=canvas(s.width,s.height),tx=context(t);
  tx.drawImage(s,0,0);tx.globalCompositeOperation='source-in';tx.fillStyle='rgb(23,21,26)';tx.fillRect(0,0,s.width,s.height);
  cx2.setTransform(1,0,-dx/h,-depth/h,base+dx,pad+depth);cx2.imageSmoothingEnabled=false;cx2.drawImage(t,0,0,w,h);cx2.resetTransform();
  const fade=cx2.createLinearGradient(0,pad,0,pad+depth);fade.addColorStop(0,'rgba(0,0,0,1)');fade.addColorStop(1,'rgba(0,0,0,0)');cx2.globalCompositeOperation='destination-in';cx2.fillStyle=fade;cx2.fillRect(0,0,cast.width,cast.height);
  x.save();x.globalAlpha=.35*light.strength;x.filter='blur('+blur+'px)';x.drawImage(cast,Math.trunc(cx-w/2-base),Math.trunc(ground-pad-unit*.5));x.restore();dispose(cast);dispose(t);
 }
 function putSprite(x,s,cx,ground,scale){
  const w=s.width*scale,h=s.height*scale,xx=round(cx-(s.anchorX??s.width/2)*scale),yy=round(ground-h);
  x.save();x.imageSmoothingEnabled=false;x.drawImage(s,xx,yy,w,h);x.restore();return[xx,yy,w,h];
 }
 function pixelShadow(x,cx,gy,w){const center=round(cx+w*.025),rx=Math.max(1,round(w*.375));x.save();x.fillStyle='rgba(21,26,27,.35)';for(let y=gy-1;y<gy+3;y++){const t=1-((y+.5-(gy+1))/2)**2;if(t<=0)continue;const dx=rx*Math.sqrt(t),a=Math.ceil(center-dx-.5),b=Math.floor(center+dx-.5);x.fillRect(a,y,b-a+1,1);}x.restore();}
 function grass(x,bg,cx,gy,sw,unit){
  let seed=19;const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
  x.save();x.beginPath();for(let i=0;i<36;i++){const xx=Math.trunc(cx+(rand()-.5)*.92*sw),yy=Math.trunc(gy+(-1+rand()*5)*unit),h=Math.max(1,Math.trunc((4+rand()*7)*unit)),w=Math.max(1,Math.trunc((1+rand()*3)*unit));x.moveTo(xx-w,yy);x.lineTo(xx+1,yy-h);x.lineTo(xx+w,yy);x.closePath();}x.clip();x.globalAlpha=.86;x.drawImage(bg,0,0);x.restore();
 }
 function frame(x,w,h,scale,mode){
  const px=v=>round(v*scale),nes=mode==='nes',m1=px(nes?40:54),m2=px(nes?52:70),w1=Math.max(nes?2:1,px(nes?6:2)),w2=Math.max(1,px(nes?3:1));
  const edge=(m,t,c)=>{x.fillStyle=c;x.fillRect(m,m,w-2*m,t);x.fillRect(m,h-m-t,w-2*m,t);x.fillRect(m,m,t,h-2*m);x.fillRect(w-m-t,m,t,h-2*m);};
  x.save();edge(m1,w1,nes?'rgba(16,14,20,.824)':'rgba(246,240,226,.431)');edge(m2,w2,nes?'rgba(16,14,20,.47)':'rgba(246,240,226,.216)');x.restore();
 }
 function nesTexts(card,job,zone){
  const layer=canvas(card.width,card.height),x=context(layer);
  const rows=[['LICEO ALFREDO CASARDI',8,'#f5f0d8',12],['OPEN DAY 2026/27',7,'#cbd7e4',11],['BARLETTA',6,'#79dcc2',10]];
  if(cleanName(job.name))rows.push([cleanName(job.name),8,'#f1c675',12]);
  for(const r of rows){x.font=r[1]+'px "Pixel"';while(r[1]>6&&x.measureText(r[0]).width>202){r[1]--;x.font=r[1]+'px "Pixel"';}}
  const w=Math.ceil(Math.max(...rows.map(r=>{x.font=r[1]+'px "Pixel"';return x.measureText(r[0]).width;})))+18,h=rows.reduce((s,r)=>s+r[3],0)+12;
  const bx=zone==='top-right'?card.width-18-w:18,by=18;
  x.fillStyle='#090e1d';x.fillRect(bx+4,by+4,w,h);x.fillStyle='#45516c';x.fillRect(bx+1,by,w-2,h);x.fillRect(bx,by+1,w,h-2);x.fillStyle='#151b32';x.fillRect(bx+2,by+2,w-4,h-4);
  x.fillStyle='#f1c675';for(const xx of [bx+2,bx+w-8])for(const yy of [by+2,by+h-3])x.fillRect(xx,yy,6,1);
  let yy=by+6;for(const r of rows){x.font=r[1]+'px "Pixel"';x.fillStyle=r[2];x.textBaseline='top';x.fillText(r[0],bx+9,yy);yy+=r[3];}
  const im=x.getImageData(0,0,layer.width,layer.height);for(let i=3;i<im.data.length;i+=4)im.data[i]=im.data[i]>=112?255:0;x.putImageData(im,0,0);context(card).drawImage(layer,0,0);dispose(layer);
 }
 function texts(card,job,zone){
  if(job.mode==='nes'){nesTexts(card,job,zone);return;}
  const w=card.width,h=card.height,x=context(card),scale=w/3000,px=v=>round(v*scale),nes=job.mode==='nes';
  const layer=nes?canvas(w,h):card,tx=nes?context(layer):x;
  const dark=nes&&['biblioteca','foro'].includes(job.scene),family=nes?'Pixel':'Cinzel';
  let ink=dark?'#2c241c':nes?'#faf8f0':'#fcf9f2',mute=dark?'#433121':nes?'#dee2d6':'#f5eee0',accent=dark?'#6c4220':nes?'#f0ce78':'#ceb06c';
  const school={text:'LICEO ALFREDO CASARDI',size:px(nes?50:74),family,tracking:px(nes?4:9)},event={text:'OPEN DAY 2026/27',size:px(nes?34:56),family:nes?'Pixel':'Garamond',tracking:px(nes?3:7)},city={text:'BARLETTA',size:px(nes?30:44),family,tracking:px(nes?3:11)},name={text:cleanName(job.name),size:px(nes?38:66),family:nes?'Pixel':'Garamond',tracking:px(3)};
  const font=row=>(!nes&&job.scene==='foro'?'600 ':'')+row.size+'px "'+row.family+'", Georgia, serif';
  const width=row=>{tx.font=font(row);return Array.from(row.text).reduce((sum,ch)=>sum+tx.measureText(ch).width,0)+row.tracking*Math.max(0,Array.from(row.text).length-1);};
  while(name.text&&width(name)>Math.max(width(school),w*.42)&&name.size>px(28))name.size--;
  const bw=Math.max(width(school),width(event),width(city),name.text?width(name):0),gap=px(18),bh=px(74)+px(56)+px(44)+gap*3+(name.text?px(80):0),m=px(nes?110:150);
  let bx=m,by=m;
  if(['top-right','right'].includes(zone))bx=w-m-bw;
  if(zone==='top-center')bx=(w-bw)/2;
  if(zone==='right')by=Math.trunc(h*.13);if(zone==='left')by=Math.trunc(h*.14);if(zone==='bottom-left')by=h-m-bh;
  let shadowColor=dark?'#2c241c':'rgba(18,18,22,.745)',sx=dark?0:px(2),sy=sx;
  if(!nes){
   const probe=canvas(64,24),p=context(probe);p.drawImage(card,bx,by,Math.min(bw,w-bx),Math.min(bh,h-by),0,0,64,24);const data=p.getImageData(0,0,64,24).data;let lum=0;for(let i=0;i<data.length;i+=4)lum+=data[i]*.299+data[i+1]*.587+data[i+2]*.114;lum/=64*24;
   if(lum>143){ink='#1d272d';mute='#293135';accent='#6f4f1e';shadowColor='rgba(250,246,234,.51)';sx=sy=px(1);}
   else{if(job.scene==='foro')accent='#f4e0b5';x.save();x.translate(bx+bw*.36,by+bh*.42);x.scale(Math.max(1,bw*.9),Math.max(1,bh*1.3));const g=x.createRadialGradient(0,0,0,0,0,1.7),a=(job.scene==='foro'?100:32)/255;g.addColorStop(0,'rgba(13,16,21,'+a+')');g.addColorStop(.5/1.7,'rgba(13,16,21,'+(a*.61)+')');g.addColorStop(1/1.7,'rgba(13,16,21,'+(a*.135)+')');g.addColorStop(1,'rgba(13,16,21,0)');x.fillStyle=g;x.fillRect(-2,-2,4,4);x.restore();}
  }
  const draw=(row,yy,color)=>{tx.save();tx.font=font(row);tx.textBaseline='top';tx.textAlign='left';tx.fillStyle=color;tx.strokeStyle=shadowColor;tx.lineWidth=nes?0:Math.max(1,px(2))*2;tx.lineJoin='round';let xx=bx;for(const ch of Array.from(row.text)){tx.fillStyle=shadowColor;tx.fillText(ch,round(xx+sx),round(yy+sy));if(!nes)tx.strokeText(ch,xx,yy);tx.fillStyle=color;tx.fillText(ch,nes?round(xx):xx,yy);xx+=tx.measureText(ch).width+row.tracking;}tx.restore();};
  tx.fillStyle=accent;tx.fillRect(round(bx),by+px(6),px(90),Math.max(1,px(3)));
  let y=by;draw(school,y,ink);y+=px(74)+gap;draw(event,y,mute);y+=px(56)+gap;draw(city,y,accent);if(name.text){y+=px(44)+gap;draw(name,y,ink);}
  if(nes){const im=tx.getImageData(0,0,w,h),d=im.data;for(let i=3;i<d.length;i+=4)d[i]=d[i]>=112?255:0;tx.putImageData(im,0,0);x.drawImage(layer,0,0);}
 }
 async function compose(raw,width=3000,{signal,onProgress,editor=false}={}){
  check(signal);const job={...raw,name:cleanName(raw.name),character:normalize(raw.character),secondCharacter:raw.secondCharacter?normalize(raw.secondCharacter):null,composition:C.normalize(raw.composition)},nes=job.mode==='nes',nativeWidth=nes?600:width,nativeHeight=round(nativeWidth*2/3),scale=nativeWidth/3000,k=nativeWidth/600;
  await fontsReady();check(signal);onProgress?.(.04);await pause();
  const card=canvas(nativeWidth,nativeHeight),x=context(card);x.imageSmoothingEnabled=!nes;
  const cfg=PORTABLE.photo[job.scene],lay=nes?PORTABLE.nes[job.scene]:cfg;
  let bg=null,returned=false,actors=null,clean=null,s=null,s2=null,a=null;try{
  bg=nes?await imageFor(job.scene,'nes'):await photoBackground(job.scene,width,signal,onProgress);check(signal);x.drawImage(bg,0,0,nativeWidth,nativeHeight);
  if(editor){clean=canvas(nativeWidth,nativeHeight);context(clean).drawImage(card,0,0);actors=canvas(nativeWidth,nativeHeight);}
  const target=editor?context(actors):x;
  onProgress?.(.56);await pause();check(signal);
  s=character(job.character,job.mode);if(job.secondCharacter)s2=character(job.secondCharacter,job.mode);if(job.companion)a=animal(job.companion,job.mode);
  const desc=c=>({w:c.width,h:c.height,anchor:c.anchorX??c.width/2}),geo=C.actorGeometry(job,desc(s),a?desc(a):null,job.companion?referenceHeight(job.companion.animal):1,s2?desc(s2):null);
  if(!nes){s=harmonise(s,cfg);if(s2)s2=harmonise(s2,cfg);if(a){a=harmonise(a,cfg);if(cfg.companion.flip){const old=a;a=flipped(a);dispose(old);}}}
  const put=(sprite,g)=>{const cx=g.cx*k,gy=g.ground*k,sc=g.scale*k;if(nes)pixelShadow(target,cx,gy,sprite.width*sc);else shadow(target,sprite,cx,gy,sc,cfg.light);putSprite(target,sprite,cx,gy,sc);};
  put(s,geo.character);if(s2)put(s2,geo.secondCharacter);if(a)put(a,geo.companion);if(editor)x.drawImage(actors,0,0);
  if(!nes&&cfg.occluders.includes('grass')){const g=geo.character;grass(x,bg,g.cx*k,g.ground*k,g.h*k*.5,scale);if(s2){const g=geo.secondCharacter;grass(x,bg,g.cx*k,g.ground*k,g.h*k*.5,scale);}if(a){const g=geo.companion;grass(x,bg,g.cx*k,g.ground*k,g.w*k,scale);}}
  onProgress?.(.75);await pause();check(signal);
  let plaque=null;
  for(const image of editor?[card,clean]:[card]){frame(context(image),nativeWidth,nativeHeight,scale,job.mode);if(C.customPlaque(job))plaque=await C.drawPlaque(image,job,lay.text_zone);else texts(image,job,lay.text_zone);}
  if(editor){
   const data=context(actors).getImageData(0,0,nativeWidth,nativeHeight).data;let x0=nativeWidth,y0=nativeHeight,x1=0,y1=0;
   for(let yy=0,i=3;yy<nativeHeight;yy++)for(let xx=0;xx<nativeWidth;xx++,i+=4)if(data[i]){x0=Math.min(x0,xx);y0=Math.min(y0,yy);x1=Math.max(x1,xx+1);y1=Math.max(y1,yy+1);}
   const ghost=canvas(Math.max(1,x1-x0),Math.max(1,y1-y0));context(ghost).drawImage(actors,x0,y0,ghost.width,ghost.height,0,0,ghost.width,ghost.height);
   card.editor={clean,ghost,meta:{...geo,ghost:{x:x0/k,y:y0/k,w:ghost.width/k,h:ghost.height/k},stickers:job.composition.stickers.map(C.stickerGeometry),plaque}};clean=null;
  }else await C.drawStickers(card,job);
  check(signal);let out=card;
  if(nes&&width!==600){out=canvas(width,round(width*2/3));const ox=context(out);ox.imageSmoothingEnabled=false;ox.drawImage(card,0,0,out.width,out.height);if(card.editor){out.editor=card.editor;delete card.editor;}dispose(card);}
  onProgress?.(.86);returned=true;return out;
  }finally{
   dispose(s);dispose(s2);dispose(a);dispose(actors);dispose(clean);if(!returned)dispose(card);
   if(!nes&&bg){bg.users--;if(bg!==backgroundCache?.c&&!bg.users)dispose(bg);}
  }
 }
 function credit(job){
  const m=PORTABLE.metadata[job.scene],nes=job.mode==='nes',author=m.artist==='Unknown authorUnknown author'?'Autore non identificato (archivio storico)':m.artist;
  const changes=nes?'Nuova illustrazione pixel art assistita da IA, ricostruita dal riferimento architettonico autorizzato; rifinitura a 600 × 400 e palette di 64 colori; aggiunta di sprite e testi. Nessuna generazione a runtime.':'Fonte AVIF ricompressa dal JPEG rilasciato, qualità 35, senza riduzione delle dimensioni (lato massimo 3000 px; Casardi storico 707 × 491); ritaglio, finitura cromatica, ombre; aggiunta di sprite e testi. Composizione locale Canvas.';
  const text='CARTOLINA OPEN DAY 2026/27 — LICEO ALFREDO CASARDI — BARLETTA\n\n'+(nes?'Ricostruzione pixel art':'Fotografia')+': '+m.title.slice(5)+'\nAutore della fotografia di riferimento: '+author+'\nFonte: '+m.page+'\nOriginale: '+m.url+'\nLicenza della fotografia di riferimento: '+m.lic+'\n'+m.licurl+'\nLicenza della composizione derivata: CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0/\nModifiche: '+changes+'\n'+S.credit(job.character)+(job.secondCharacter?'\nSECONDO PERSONAGGIO\n'+S.credit(job.secondCharacter):'')+'\nCompanion originali Casardi: CC0 1.0. Nessun endorsement dei fotografi o degli autori LPC. Le parti originali mantengono le loro licenze.\nFont: Cinzel, EB Garamond, Press Start 2P — SIL Open Font License 1.1; sottoinsiemi Unicode U+0000–U+052F in WOFF2; il derivato di Press Start 2P è rinominato Casardi Pixel.\nConserva questi crediti quando ridistribuisci il file.\n'+C.credit(job)+'\nPROGETTO\nIdeazione e creazione: CARLO RELLA. Credito distinto dagli autori dei materiali.\nLuogo: '+PORTABLE.catalogue.scenes.find(s=>s.id===job.scene).label+' · '+PORTABLE.catalogue.scenes.find(s=>s.id===job.scene).place+'\nData di composizione: '+new Date((job.created||Math.floor(Date.now()/1000))*1000).toISOString()+'\n';
  return{author,text,source:m.page,copyright:'CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0/'};
 }
 const crcTable=Uint32Array.from({length:256},(_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0;});
 function chunk(type,body){const out=new Uint8Array(body.length+12),dv=new DataView(out.buffer),enc=new TextEncoder();dv.setUint32(0,body.length);out.set(enc.encode(type),4);out.set(body,8);let crc=0xffffffff;for(let i=4;i<body.length+8;i++)crc=crcTable[(crc^out[i])&255]^(crc>>>8);dv.setUint32(body.length+8,(crc^0xffffffff)>>>0);return out;}
 async function pngBlob(c,job,signal){
  check(signal);const b=await new Promise((resolve,reject)=>c.toBlob(blob=>blob?resolve(blob):reject(new Error('Il browser non ha memoria sufficiente per il PNG. Chiudi altre schede e riprova.')),'image/png'));check(signal);
  const raw=new Uint8Array(await b.arrayBuffer()),view=new DataView(raw.buffer),enc=new TextEncoder(),cr=credit(job),fields={Title:'LICEO ALFREDO CASARDI — OPEN DAY 2026/27 — BARLETTA',Author:cr.author,Source:cr.source,Copyright:cr.copyright,Description:cr.text,Software:'Casardi Postcard Studio '+APP_VERSION+' · Canvas locale',ProjectCreator:'CARLO RELLA',Project:'Liceo Alfredo Casardi · Open Day 2026/27',Location:PORTABLE.catalogue.scenes.find(s=>s.id===job.scene).label+' · '+PORTABLE.catalogue.scenes.find(s=>s.id===job.scene).place,'Creation Time':new Date((job.created||Math.floor(Date.now()/1000))*1000).toISOString()};
  const parts=[raw.subarray(0,33)];
  for(const [key,text]of Object.entries(fields))parts.push(chunk('iTXt',enc.encode(key+'\0\0\0\0\0'+text)));
  const dpi=new Uint8Array(9),dv=new DataView(dpi.buffer);dv.setUint32(0,11811);dv.setUint32(4,11811);dpi[8]=1;parts.push(chunk('pHYs',dpi));
  for(let p=33;p<raw.length;){const size=view.getUint32(p),type=String.fromCharCode(...raw.subarray(p+4,p+8));if(type!=='pHYs')parts.push(raw.subarray(p,p+size+12));p+=size+12;}
  check(signal);return new Blob(parts,{type:'image/png'});
 }
 function clear(){iconCache.clear();effectCache={key:null,base:null,fields:{}};imageCache={key:null,promise:null};const old=backgroundCache?.c;backgroundCache=null;if(old&&!old.users)dispose(old);}
 return{dispose,normalize,applyField,controlEffects,revealFor,faceDetail,cleanName,character,animal,characterIcon,animalIcon,compose,pngBlob,credit,fontsReady,clear,round};
})();

/* Static QR format v2. Isolated from the frozen v1 renderer/assets.
   Original code, MIT. Lossless bit fields + UTF-8 + CRC32, no compression. */
globalThis.CasardiWire=(()=>{
 'use strict';
 const S=CASARDI_WIRE_SCHEMA,R=CasardiRender,C=CasardiComposition;
 const fail=()=>{throw new Error('Codice cartolina non valido o di un’altra versione.');};
 const width=n=>Math.ceil(Math.log2(n));
 function integer(n,lo,hi){if(!Number.isInteger(n)||n<lo||n>hi)fail();return n;}
 const idx=(xs,v)=>{const n=xs.indexOf(v);if(n<0)fail();return n;};
 function keys(o,allowed){if(!o||typeof o!=='object'||Array.isArray(o)||Object.keys(o).some(k=>!allowed.includes(k)))fail();}
 function canonical(job){
  keys(job,['mode','scene','name','character','secondCharacter','companion','composition','created','expires']);
  integer(job.created,0,4294967295);integer(job.expires,0,4294967295);if(job.expires&&(job.expires<job.created||job.expires-job.created>366*86400))fail();
  idx(['photo','nes'],job.mode);idx(S.scenes,job.scene);
  if(typeof job.name!=='string'||R.cleanName(job.name)!==job.name)fail();
  keys(job.character,S.fields.map(f=>f.key));
  for(const f of S.fields)idx(f.values,job.character[f.key]);
  const character=R.normalize(job.character);
  for(const f of S.fields)if(character[f.key]!==job.character[f.key])fail();
  let secondCharacter=null;if(job.secondCharacter!==null){keys(job.secondCharacter,S.fields.map(f=>f.key));secondCharacter=R.normalize(job.secondCharacter);for(const f of S.fields)if(secondCharacter[f.key]!==job.secondCharacter[f.key])fail();}
  let companion=null;
  if(job.companion!==null){keys(job.companion,['animal','variant','pose']);const a=S.animals[idx(S.animals.map(a=>a.id),job.companion.animal)];idx(a.variants,job.companion.variant);idx(a.poses,job.companion.pose);companion={...job.companion};}
  keys(job.composition,['actor','plaque','stickers']);
  if(job.composition.actor!==null)keys(job.composition.actor,['x','y','scale']);
  keys(job.composition.plaque,['theme','ornament','position','track']);
  if(!Array.isArray(job.composition.stickers))fail();
  for(const s of job.composition.stickers)keys(s,['id','x','y','size','rotation']);
  return{mode:job.mode,scene:job.scene,name:job.name,character,secondCharacter,companion,composition:C.normalize(job.composition),created:job.created,expires:job.expires};
 }
 function crc(raw){let c=0xffffffff;for(const v of raw){c^=v;for(let n=0;n<8;n++)c=(c>>>1)^((c&1)?0xedb88320:0);}return(c^0xffffffff)>>>0;}
 function base64(a){let s='';for(const v of a)s+=String.fromCharCode(v);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
 function encode(raw){
  const j=canonical(raw),bytes=[],put=(v,n)=>{integer(v,0,2**n-1);for(let k=n-1;k>=0;k--){const i=bits>>>3;if(!(bits&7))bytes[i]=0;bytes[i]|=((v>>>k)&1)<<(7-(bits&7));bits++;}};let bits=0;
  put(2,8);for(const v of S.revision)put(v,8);put(j.created,32);put(j.expires,32);
  put(idx(['photo','nes'],j.mode),1);put(idx(S.scenes,j.scene),4);
  for(const f of S.fields)put(idx(f.values,j.character[f.key]),width(f.values.length));
  put(j.secondCharacter?1:0,1);if(j.secondCharacter)for(const f of S.fields)put(idx(f.values,j.secondCharacter[f.key]),width(f.values.length));
  put(j.companion?1:0,1);
  if(j.companion){const a=S.animals[idx(S.animals.map(a=>a.id),j.companion.animal)];put(idx(S.animals.map(a=>a.id),a.id),3);put(idx(a.variants,j.companion.variant),2);put(idx(a.poses,j.companion.pose),1);}
  const c=j.composition;put(c.actor?1:0,1);if(c.actor){put(c.actor.x,10);put(c.actor.y,9);put(c.actor.scale-65,7);}
  for(const [k,values]of Object.entries(S.plaque))put(idx(values,c.plaque[k]),width(values.length));
  put(c.stickers.length,3);
  for(const s of c.stickers){put(idx(S.stickers,s.id),3);put(s.x,10);put(s.y,9);put(s.size-36,7);put(s.rotation+30,6);}
  const name=new TextEncoder().encode(j.name);integer(name.length,0,96);put(name.length,7);for(const v of name)put(v,8);
  const sum=crc(bytes);for(let k=3;k>=0;k--)bytes.push((sum>>>(k*8))&255);
  if(bytes.length>190)fail();return base64(bytes);
 }
 function decode(token){
  if(typeof token!=='string'||token.length<43||token.length>254||!/^[A-Za-z0-9_-]+$/.test(token))fail();
  let a;try{a=Uint8Array.from(atob(token.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-token.length%4)%4)),v=>v.charCodeAt(0));}catch(_){fail();}
  if(a.length<32||a.length>190||base64(a)!==token)fail();
  const raw=a.subarray(0,a.length-4),view=new DataView(a.buffer,a.byteOffset,a.length);if(crc(raw)!==view.getUint32(a.length-4))fail();
  let bit=0;const get=n=>{if(bit+n>raw.length*8)fail();let v=0;for(let i=0;i<n;i++,bit++)v=v*2+((raw[bit>>>3]>>>(7-(bit&7)))&1);return v;};
  const pick=xs=>{const v=get(width(xs.length));if(v>=xs.length)fail();return xs[v];};
  if(get(8)!==2)fail();for(const v of S.revision)if(get(8)!==v)fail();const created=get(32),expires=get(32);
  const mode=pick(['photo','nes']),scene=pick(S.scenes),character={};for(const f of S.fields)character[f.key]=pick(f.values);
  let secondCharacter=null;if(get(1)){secondCharacter={};for(const f of S.fields)secondCharacter[f.key]=pick(f.values);}
  let companion=null;if(get(1)){const a=S.animals[get(3)];if(!a)fail();const v=get(2),p=get(1);if(!a.variants[v]||!a.poses[p])fail();companion={animal:a.id,variant:a.variants[v],pose:a.poses[p]};}
  const c={actor:get(1)?{x:get(10),y:get(9),scale:get(7)+65}:null,plaque:{},stickers:[]};for(const [k,values]of Object.entries(S.plaque))c.plaque[k]=pick(values);
  const count=get(3);if(count>6)fail();for(let i=0;i<count;i++)c.stickers.push({id:S.stickers[get(3)],x:get(10),y:get(9),size:get(7)+36,rotation:get(6)-30});
  const n=get(7);if(n>96)fail();const nameBytes=Uint8Array.from({length:n},()=>get(8));let name;try{name=new TextDecoder('utf-8',{fatal:true}).decode(nameBytes);}catch(_){fail();}
  if(raw.length*8-bit>7)fail();while(bit<raw.length*8)if(get(1)!==0)fail();
  return canonical({mode,scene,name,character,secondCharacter,companion,composition:c,created,expires});
 }
 return{canonical,encode,decode,crc,base64};
})();

/* Actual PNG file APIs. No upload, storage, directory permission or network. */
globalThis.CasardiTransfer=(()=>{
 'use strict';
 function mount({share,picker,getFile,notify}){
  share?.addEventListener('click',async()=>{const file=getFile();if(!file)return;try{await navigator.share({files:[file],title:'Cartolina Casardi · Open Day 2026/27'});notify('Il file è stato consegnato al canale scelto. L’app non può verificarne l’arrivo al destinatario.');}catch(e){if(e.name==='AbortError')notify('Condivisione annullata. Il PNG resta disponibile.');else notify('Condivisione non disponibile o rifiutata. Usa Scarica PNG, Salva con nome o Apri immagine.',true);}});
  picker?.addEventListener('click',async()=>{
   const file=getFile();if(!file)return;let writer;
   try{const handle=await showSaveFilePicker({suggestedName:file.name,types:[{description:'Cartolina PNG',accept:{'image/png':['.png']}}]});writer=await handle.createWritable();await writer.write(file);await writer.close();writer=null;notify('PNG salvato nel percorso scelto.');}
   catch(e){try{await writer?.abort();}catch(_){}if(e.name==='AbortError')notify('Salvataggio annullato. Il PNG resta disponibile.');else if(e.name==='QuotaExceededError')notify('Spazio insufficiente nel percorso scelto. Scegli un’altra unità oppure usa Scarica PNG.',true);else notify('Il sistema non ha consentito il salvataggio diretto. Usa Scarica PNG oppure Apri immagine.',true);}
  });
  return{update(file){let supported=false;try{supported=!!navigator.share&&!!navigator.canShare?.({files:[file]});}catch(_){}if(share)share.hidden=!supported;if(picker)picker.hidden=typeof globalThis.showSaveFilePicker!=='function';}};
 }
 async function copy(text,field){
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);return true;}}catch(_){}
  const old=field?.value,n=field||document.createElement('textarea');if(!field){n.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:.01';document.body.append(n);}n.value=text;n.focus();n.select();n.setSelectionRange(0,text.length);let ok=false;try{ok=document.execCommand('copy');}catch(_){}if(!field)n.remove();else if(old!==text)n.value=old;return ok;
 }
 return{mount,copy};
})();

for(const n of document.querySelectorAll("[data-app-version]"))n.textContent="Studio "+APP_VERSION;
/* New receiver: same compact assets, complete avatars, composition and expiry.
 * Expiry is an honest client-side courtesy, not revocation or access control.
 */
(()=>{
 'use strict';const $=s=>document.querySelector(s),R=CasardiRender;let file=null,imageURL=null,creditsURL=null,active=null;
 const notice=(text,error=false)=>{$('#save-help').textContent=text;$('#save-help').classList.toggle('warning',error);};
 const Transfer=CasardiTransfer.mount({share:$('#share'),picker:$('#save-picker'),getFile:()=>file,notify:notice});
 function clear(){active?.abort();file=null;for(const u of [imageURL,creditsURL])if(u)URL.revokeObjectURL(u);imageURL=creditsURL=null;$('#postcard').removeAttribute('src');$('#print-card').removeAttribute('src');for(const id of ['#save','#open-image','#credits-download'])$(id).removeAttribute('href');$('#result').hidden=true;}
 function fail(text,expired=false){clear();$('#loading').hidden=true;$('#failure').hidden=false;$('#recovery').hidden=expired;$('#status').textContent=text;$('#failure-copy').textContent=expired?'La scadenza facoltativa è verificata dal browser, non è una revoca sicura e non elimina le copie già salvate. Nessuna cartolina è stata rigenerata.':'Controlla Internet e usa Riprova. Il tuo codice resta nel link: non viene generata una copia incompleta.';globalThis.CASARDI_RECEIVER_FINISHED=true;}
 async function route(token){try{const r=await fetch('../routing-v2.json',{credentials:'omit',cache:'no-cache'});if(!r.ok)return;const cfg=await r.json();for(const value of [cfg.primary,cfg.backup]){if(!value)continue;const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password||u.port||u.search||u.hash||!u.pathname.endsWith('/v2/')||(!u.hostname.endsWith('.github.io')&&!u.hostname.endsWith('.netlify.app')))continue;if(u.href!==location.href.split('#')[0]){$('#other-host').href=u.href+'#'+token;$('#other-host').hidden=false;break;}}}catch(_){}}
 async function start(){
  clear();globalThis.CASARDI_RECEIVER_FINISHED=false;$('#failure').hidden=true;$('#recovery').hidden=true;let card=null,timer=null;const ctl=active=new AbortController();
  try{const token=location.hash.slice(1);if(!token){$('#loading').hidden=true;$('#status').textContent='Scansiona il QR personale o incolla qui sotto il codice ricetta ricevuto.';globalThis.CASARDI_RECEIVER_FINISHED=true;return;}const job=CasardiWire.decode(token);if(job.expires&&Date.now()>=job.expires*1000){fail('Il termine scelto per questo link è trascorso.',true);return;}route(token);$('#loading').hidden=false;
   const render=(async()=>{const fonts=await R.fontsReady();if(fonts.some(f=>!f.length))throw new Error('Font non disponibili. Riprova il caricamento.');return R.compose(job,3000,{signal:ctl.signal,onProgress:p=>{if(ctl.signal.aborted)return;$('#progress').value=p;$('#status').textContent=p<.56?'Carico e preparo lo sfondo del luogo scelto…':'Ricostruisco persone, companion e decorazioni…';}});})();
   const timeout=new Promise((_,reject)=>{timer=setTimeout(()=>{ctl.abort();reject(new Error('Caricamento troppo lento. Controlla Internet e premi Riprova.'));},90000);});card=await Promise.race([render,timeout]);
   if(job.expires&&Date.now()>=job.expires*1000){fail('Il termine del link è trascorso durante la composizione.',true);return;}$('#progress').value=.9;$('#status').textContent='Codifica PNG e crediti…';const blob=await R.pngBlob(card,job,ctl.signal);R.dispose(card);card=null;const filename='cartolina-casardi-'+job.scene+'-'+(job.mode==='nes'?'pixel':'foto')+'.png';file=new File([blob],filename,{type:'image/png'});imageURL=URL.createObjectURL(blob);creditsURL=URL.createObjectURL(new Blob([R.credit(job).text],{type:'text/plain;charset=utf-8'}));
   $('#postcard').src=imageURL;$('#postcard').classList.toggle('pixel',job.mode==='nes');try{await $('#postcard').decode();}catch(_){throw new Error('Il PNG non è stato decodificato dal browser. Chiudi altre schede e premi Riprova.');}$('#save').href=imageURL;$('#save').download=filename;$('#open-image').href=imageURL;$('#credits-download').href=creditsURL;Transfer.update(file);
   $('#file-details').textContent='PNG · 3000 × 2000 px · '+(blob.size/1048576).toLocaleString('it-IT',{maximumFractionDigits:1})+' MB · 300 dpi · crediti nei metadati';$('#print-card').src=imageURL;const scene=PORTABLE.catalogue.scenes.find(s=>s.id===job.scene);$('#print-credit').textContent=scene.label+' · '+scene.place+'\nFoto: '+R.credit(job).author+' · '+PORTABLE.metadata[job.scene].lic+' · '+R.credit(job).source+'\nComposizione CC BY-SA 4.0; attribuzioni Universal LPC e licenze complete nei metadati e nel file crediti.\nIdeazione e creazione del progetto: CARLO RELLA.';
   $('#expiry-status').textContent=job.expires?'Apertura nell’app fino al '+new Date(job.expires*1000).toLocaleString('it-IT')+'. Non è revoca o protezione sicura.':'Link senza scadenza: resta utilizzabile finché questa revisione è pubblicata.';$('#progress').value=1;$('#loading').hidden=true;$('#result').hidden=false;$('#status').textContent='La tua cartolina è pronta.';globalThis.CASARDI_RECEIVER_FINISHED=true;
  }catch(e){if(active===ctl)fail(e.message||'Caricamento incompleto. Riprova.');}finally{clearTimeout(timer);R.dispose(card);R.clear();}
 }
 $('#retry').addEventListener('click',()=>location.reload());$('#print').addEventListener('click',async()=>{if(!file)return;try{await $('#print-card').decode();print();}catch(_){notice('Scarica il PNG e stampalo da un visualizzatore in A5 orizzontale.',true);}});
 $('#open-code').addEventListener('click',()=>{let token=$('#recipe-input').value.trim();try{if(token.startsWith('https://')){const u=new URL(token);if(!u.pathname.endsWith('/v2/')||(!u.hostname.endsWith('.github.io')&&!u.hostname.endsWith('.netlify.app')))throw new Error('Questo link non appartiene alla revisione v2.');token=u.hash.slice(1);}CasardiWire.decode(token);if(location.hash==='#'+token)location.reload();else location.hash=token;}catch(e){$('#code-error').textContent=e.message||'Codice non valido. Incolla la ricetta completa.';}});
 let legalLoaded=false;$('#legal').addEventListener('toggle',async()=>{if(!$('#legal').open||legalLoaded)return;try{await CasardiAssets.group('legal');$('#lpc-credits').textContent=PORTABLE.lpcCredits;for(const [name,text]of Object.entries(PORTABLE.licenses)){const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('pre');s.textContent=name;p.textContent=text;d.append(s,p);$('#licenses').append(d);}const box=$('#sources');for(const s of PORTABLE.catalogue.scenes){const p=document.createElement('p'),m=PORTABLE.metadata[s.id];p.textContent=s.label+' · '+m.artist+' · '+m.lic+' · ';const a=document.createElement('a');a.href=m.page;a.textContent='Fonte';a.target='_blank';a.rel='noopener noreferrer';p.append(a);box.append(p);}legalLoaded=true;}catch(e){$('#legal-status').textContent='Non riesco a caricare i testi completi. I crediti della cartolina sono anche nel PNG e nel file TXT scaricabile.';}});
 addEventListener('hashchange',()=>location.reload());addEventListener('pagehide',clear);start();
})();

}
startReceiver().catch(e=>{document.getElementById("status").textContent=e.message||"Caricamento incompleto";document.getElementById("failure").hidden=false;document.getElementById("recovery").hidden=false;document.getElementById("loading").hidden=true;});