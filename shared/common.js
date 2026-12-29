(function(){
const P=[];   // предсказания задаются на странице (NY.P.splice)
const q=new URLSearchParams(location.search);
const raw=(q.get('name')||'').replace(/\s+/g,' ').trim().replace(/!+$/,'').slice(0,60).trim();
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const name=esc(raw);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let last=-1;
function predict(){let i;do{i=Math.floor(Math.random()*P.length)}while(i===last&&P.length>1);last=i;return P[i]}
function vibe(p){try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}}
// snow
function snow(opts){opts=opts||{};const c=document.getElementById('snow');if(!c)return;const x=c.getContext('2d');let w,h,d=Math.min(devicePixelRatio||1,2),fl=[];
function rs(){w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0)}rs();addEventListener('resize',rs);
const N=RM?25:(opts.n||70);for(let i=0;i<N;i++)fl.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2.2+.6,s:Math.random()*.6+.25,o:Math.random()*Math.PI*2,a:Math.random()*.5+.35});
let boost=0;window.snowBoost=v=>boost=v;
(function f(t){if(window.snowPaused){requestAnimationFrame(f);return}x.clearRect(0,0,w,h);for(const p of fl){p.y+=p.s*(1+boost);p.x+=Math.sin(t/1600+p.o)*.3;if(p.y>h+4){p.y=-4;p.x=Math.random()*w}x.globalAlpha=p.a;x.fillStyle='#e6f0ff';x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()}boost*=.97;if(!RM||true)requestAnimationFrame(f)})(0)}
window.NY={P,predict,vibe,snow,RM,name};
})();
(function(){
// Tilda-like autoscale: fixed artboard, scaled to fit viewport (portrait 390x844, landscape 1280x800)
NY.fit=function(board,onChange){let last='';function f(){const vw=innerWidth,vh=innerHeight,land=vw/vh>1;const W=land?1280:390,H=land?800:844;const s=Math.min(vw/W,vh/H);
board.style.width=W+'px';board.style.height=H+'px';board.style.transform=`translate(${(vw-W*s)/2}px,${(vh-H*s)/2}px) scale(${s})`;NY.scale=s;document.body.classList.toggle('land',land);const m=land?'L':'P';if(m!==last){last=m;onChange&&onChange(land)}}
f();addEventListener('resize',f);addEventListener('orientationchange',()=>setTimeout(f,200))};
// map client coords into board coords
NY.toBoard=function(el,e){const r=el.getBoundingClientRect();return{x:(e.clientX-r.left)/NY.scale,y:(e.clientY-r.top)/NY.scale}};
})();

