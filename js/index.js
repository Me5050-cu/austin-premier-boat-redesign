{
const $=id=>document.getElementById(id);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* packages */
const FH='https://fareharbor.com/embeds/book/austinpremierboat/items/';
const P={
 austin:[
  {n:'Party Cove',rate:250,min:4,img:'waterpad',d:'Cruise out, anchor up at the cove, throw the water pad in and float.',u:FH+'366151/?flow=708798&full-items=yes'},
  {n:'Wakeboard and wakesurf',rate:350,min:3,img:'surf-green',d:'Time behind the boat for every rider, plus a stop at the party cove.',u:FH+'366165/?flow=708798&full-items=yes'},
  {n:'Full day',flat:2800,hrs:8,img:'group-bridge',d:'Eight hours with surfing and wakeboarding included. The best deal for a big group.',u:FH+'366166/?flow=708798&full-items=yes'}],
 travis:[
  {n:"Devil's Cove",rate:300,min:4,img:'group-bridge-2',d:"Cruise to Devil's Cove, tie up with everyone else and spend the afternoon in the water.",u:FH+'366167/?flow=708799&full-items=yes'},
  {n:'Wakeboard and wakesurf',rate:350,min:null,img:'surf-blue',d:'Wakeboarding or wakesurfing on the big lake. Set your hours when you book.',u:FH+'366168/?flow=708799&full-items=yes'},
  {n:'Full day',flat:2800,hrs:8,img:'surf-air',d:'Eight hours with surfing and wakeboarding included. The best deal for a big group.',u:FH+'366203/?flow=708799&full-items=yes'}]
};
const LN={austin:'Lake Austin',travis:'Lake Travis'};
let lake='austin',sel=0,hrs=4;
const money=v=>'$'+v.toLocaleString('en-US');
const card=(p,i)=>{
 const price=p.flat?`${money(p.flat)}<span> for ${p.hrs} hrs</span>`:`${money(p.rate)}<span> an hour</span>`;
 const min=p.flat?'Up to 15 guests':(p.min?`${p.min}-hour minimum, up to 15 guests`:'Up to 15 guests');
 return `<article class="card${i===sel?' on':''}"><img src="m/${p.img}.jpg" alt="" loading="lazy"><div class="in"><h3>${p.n}</h3><div class="price">${price}</div><div class="min">${min}</div><p>${p.d}</p><div class="row"><button class="btn ghost" type="button" data-i="${i}" aria-pressed="${i===sel}">Estimate</button><a class="btn b-acc" href="${p.u}">Book</a></div></div></article>`;
};
const render=()=>{
 const L=P[lake];$('pk').innerHTML=L.map(card).join('');
 document.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-selected',b.dataset.lake===lake));
 const p=L[sel],lo=p.flat?p.hrs:(p.min||1);
 hrs=p.flat?p.hrs:Math.max(hrs,lo);
 $('e-name').textContent=`${p.n}, ${LN[lake]}`;
 $('e-hrs').textContent=hrs+(hrs===1?' hr':' hrs');
 $('e-minus').disabled=!!p.flat||hrs<=lo;$('e-plus').disabled=!!p.flat||hrs>=8;
 $('e-tot').textContent=money(p.flat?p.flat:p.rate*hrs);
};
const setLake=l=>{lake=l;sel=0;hrs=P[l][0].min||4;render();};
document.querySelector('.seg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setLake(b.dataset.lake);});
document.querySelector('.seg').addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){setLake(lake==='austin'?'travis':'austin');$(lake==='austin'?'t-austin':'t-travis').focus();}});
$('pk').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(!b)return;sel=+b.dataset.i;hrs=P[lake][sel].min||3;render();});
$('e-minus').addEventListener('click',()=>{hrs--;render();});
$('e-plus').addEventListener('click',()=>{hrs++;render();});
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{setLake(b.dataset.go);$('packages').scrollIntoView({behavior:RM?'auto':'smooth'});}));
render();

/* statement words */
const st=$('statement');st.innerHTML=st.textContent.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ');
const words=[...st.querySelectorAll('.w')];

/* reveal on enter */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* boat walkthrough */
const pics=[...$('pics').querySelectorAll('img')],steps=[...document.querySelectorAll('.step')];
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const i=+e.target.dataset.i;steps.forEach(s=>s.classList.toggle('on',s===e.target));pics.forEach((p,j)=>p.classList.toggle('on',j===i));$('ptag').textContent=e.target.dataset.t;}),{rootMargin:'-45% 0px -45% 0px'});
steps.forEach(s=>sio.observe(s));

/* scroll-driven pieces */
const nav=$('nav'),film=document.querySelector('.film'),frame=$('frame'),hcopy=$('hcopy'),reel=$('reel'),track=$('track'),covev=$('covev'),pars=[...document.querySelectorAll('[data-par]')];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
let tick=false;
const frameFn=()=>{
 tick=false;
 const vh=innerHeight,y=scrollY;
 nav.classList.toggle('solid',y>vh*.6);
 const wide=innerWidth>760;
 if(!RM&&wide){
  const fr=film.getBoundingClientRect(),p=clamp(-fr.top/(fr.height-vh),0,1);
  const ix=p*7,iy=p*12,r=p*28;
  frame.style.clipPath=`inset(${iy}% ${ix}% ${iy}% ${ix}% round ${r}px)`;
  hcopy.style.opacity=1-p*1.6;hcopy.style.transform=`translateY(${-p*60}px)`;
  const rr=reel.getBoundingClientRect(),q=clamp(-rr.top/(rr.height-vh),0,1);
  const max=track.scrollWidth-innerWidth;track.style.transform=`translateX(${-q*Math.max(0,max)}px)`;
  const cr=covev.parentElement.getBoundingClientRect();covev.style.transform=`translateY(${(cr.top/vh)*-40}px)`;
  pars.forEach(im=>{const b=im.parentElement.getBoundingClientRect();im.style.transform=`translateY(${((b.top+b.height/2)/vh-.5)*-50}px)`;});
 }else{frame.style.clipPath='';hcopy.style.opacity='';hcopy.style.transform='';track.style.transform='';}
 const sb=st.getBoundingClientRect(),sp=RM?1:clamp((vh*.85-sb.top)/(sb.height+vh*.35),0,1),n=Math.round(sp*words.length);
 words.forEach((w,i)=>w.classList.toggle('on',i<n));
};
const onScroll=()=>{if(!tick){tick=true;requestAnimationFrame(frameFn);}};
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);
frameFn();
/* pause videos off-screen */
const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){const pr=v.play();if(pr)pr.catch(()=>{});}else v.pause();}),{threshold:.05});
[$('hero'),covev].forEach(v=>vio.observe(v));
}
