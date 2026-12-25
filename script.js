let s='<g fill="none" stroke="#c98a2b" stroke-width="1.6">';
[[190,32,16],[150,24,19],[108,16,20],[66,12,17],[32,8,13]].forEach(([r,n,w])=>{for(let i=0;i<n;i++)s+=`<path transform="rotate(${i*360/n})" d="M0 ${-r+34}Q${w} ${-r+14} 0 ${-r}Q${-w} ${-r+14} 0 ${-r+34}"/><circle transform="rotate(${(i+.5)*360/n})" cy="${-r+12}" r="3"/>`;s+=`<circle r="${r-34>0?r-34:8}"/>`});
for(const c of ['l','r'])document.body.insertAdjacentHTML('afterbegin',`<svg class="m ${c}" style="z-index:-1" viewBox="-200 -200 400 400" aria-hidden="true">${s}</g></svg>`);
for(let i=0;i<18;i++){const p=document.createElement('i');p.className='petal';p.style.cssText=`left:${Math.random()*100}%;animation-duration:${8+Math.random()*9}s;animation-delay:-${Math.random()*15}s`;document.body.append(p)}
function tick(){const d=new Date('2027-02-10T00:00:00+05:30')-Date.now(),c=document.getElementById('c');
if(d<=0){c.textContent=d>-864e5?'Today is the wedding day':'We are married';return}
c.innerHTML=[['days',d/864e5],['hours',d/36e5%24],['minutes',d/6e4%60]].map(([n,v])=>`<div><b>${Math.floor(v)}</b>${n}</div>`).join('')}
tick();setInterval(tick,3e4);
const add=(cls,css)=>{const e=document.createElement('i');e.className=cls;e.style.cssText=css;document.body.append(e)},R=n=>Math.random()*n;
for(let i=0;i<9;i++){const w=60+R(160);add('glow',`width:${w}px;height:${w}px;left:${R(95)}%;top:${R(90)}%;animation-delay:-${R(7)}s`)}
for(let i=0;i<35;i++)add('star',`left:${R(100)}%;top:${R(100)}%;animation-delay:-${R(3)}s`);
const cv=document.getElementById('cover'),mn=document.querySelector('main');
document.getElementById('cg').src=document.querySelector('.hero img').src;mn.inert=true;
document.getElementById('ob').onclick=()=>{scrollTo(0,0);cv.classList.add('open');mn.inert=false;setTimeout(()=>cv.remove(),1500)};
const mm=document.querySelector('.m').innerHTML;
cv.querySelectorAll('.door').forEach(d=>['t','u'].forEach(c=>d.insertAdjacentHTML('beforeend',`<svg class="k ${c}" viewBox="-200 -200 400 400" aria-hidden="true">${mm}</svg>`)));
for(let i=0;i<30;i++){add('star',`left:${R(100)}%;top:${R(100)}%;animation-delay:-${R(3)}s`);cv.append(document.body.lastChild)}
for(let i=0;i<14;i++){add('petal',`left:${R(100)}%;animation-duration:${7+R(8)}s;animation-delay:-${R(12)}s`);cv.append(document.body.lastChild)}

const song=document.getElementById('song'),mb=document.getElementById('mb');
const label=()=>mb.textContent=song.paused?'Play music':'Pause music';
song.onplay=song.onpause=label;
mb.onclick=()=>song.paused?song.play().catch(label):song.pause();
document.getElementById('ob').addEventListener('click',()=>{song.play().then(()=>mb.hidden=false).catch(()=>{mb.hidden=!!song.error;label()})});

song.onplay=()=>{mb.hidden=false;mb.textContent='Pause music'};
song.play().catch(()=>{});
document.getElementById('cover').addEventListener('click',()=>{if(song.paused)song.play().catch(()=>{})});
