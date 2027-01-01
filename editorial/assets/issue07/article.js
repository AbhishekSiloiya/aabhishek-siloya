
const $=id=>document.getElementById(id), p=$('p'),c=$('c'),fmt=x=>x.toLocaleString('en-GB'),days=[20,16,14,12,10,8,8];
let active=0;
const persons=Array.from({length:60},(_,i)=>{
 const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
 s.setAttribute('viewBox','0 0 18 27');s.innerHTML='<g fill="currentColor"><circle cx="9" cy="5" r="4"/><path d="M2 24V16Q2 11 9 11T16 16V24Q9 27 2 24"/></g>';
 $('team').append(s);return s;
});
const bars=days.map((d,i)=>{
 const a=document.createElement('button');a.innerHTML='<span></span><span class="bar"></span><span>Day '+(i+1)+'</span>';
 a.onclick=()=>{active=i;run()};document.querySelector('.bars').append(a);return a;
});
function run(){
 const size=+p.value,rate=+c.value,total=days.reduce((a,b)=>a+b)*size;
 for(const i of [1,2,3,4,10]){ $('h'+i).textContent=fmt(total*i);$('v'+i).textContent='£'+fmt(total*rate*i) }
 $('param').textContent=size+(size===1?' person':' people')+' at £'+rate+' per hour';
 $('equiv').textContent='That’s '+fmt(total*10/8)+' eight-hour days across the team.';
 $('n').textContent=size;$('r').textContent='£'+rate;c.setAttribute('aria-valuetext','£'+rate+' per hour');
 $('hours').textContent=fmt(total);$('value').textContent='£'+fmt(total*rate);
 $('people').textContent=size+(size===1?' person × 88 hours':' people × 88 hours each');
 persons.forEach((el,i)=>el.classList.toggle('void',i>=size));
 bars.forEach((a,i)=>{a.firstChild.textContent=fmt(days[i]*size);a.setAttribute('aria-pressed',i===active);a.setAttribute('aria-label','Day '+(i+1)+': '+fmt(days[i]*size)+' team hours')});
 const d=days[active];$('daycopy').innerHTML='<b>Day '+(active+1)+'</b> · '+d+' hours per person · £'+fmt(size*rate*d)+' for the team';
}
p.oninput=c.oninput=run;$('reset').onclick=()=>{p.value=30;c.value=100;active=0;run()};run();
function progress(){$('progress').style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')'}
addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.animate([{opacity:.5,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:530,easing:'ease-out'})}));
document.querySelectorAll('.intro,.margin svg,.pull,.balance,.close blockquote').forEach(el=>io.observe(el));
}
