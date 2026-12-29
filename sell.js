{ // shared selling tools: size helper, follow-along buy bar, 10% popup
const $=i=>document.getElementById(i),shown=e=>e&&e.offsetParent!==null;
// size helper: usual size + how they like it to fit picks the size for them
document.querySelectorAll('.fit').forEach(f=>{const go=()=>{const u=f.querySelector('[data-u][aria-pressed=true]'),b=f.querySelector('[data-w][aria-pressed=true]');if(!u||!b)return;
const S=['S','M','L','XL','2XL'],w=S[Math.min(4,S.indexOf(u.dataset.u)+ +b.dataset.w)],t=[...f.parentElement.querySelectorAll('fieldset label')].find(l=>l.textContent.trim()===w),i=t&&t.querySelector('input'),out=i&&(i.disabled||t.querySelector('.sold'));if(i&&!out)i.click();
f.querySelector('output').textContent=out?`You'd want ${w}, but it's sold out right now.`:t?`Go with ${w}. We picked it for you.`:`Go with ${w}.`};
f.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));go()})});
// buy bar appears once the real Add to bag button is off screen
const bar=$('bar'),buys=[...document.querySelectorAll('[data-buy]')];
if(bar&&buys.length){const T=()=>{const b=buys.find(shown),r=b&&b.getBoundingClientRect(),L=document.querySelector('#list form')?.getBoundingClientRect(),free=!L||L.top>innerHeight-40||L.bottom<0,on=!!b&&free&&(r.bottom<70||(innerWidth<861&&r.top>innerHeight-20&&b.closest('#buy,.pdp').getBoundingClientRect().top<innerHeight*.5&&!b.closest('.panel,.info').querySelector('.fit[open]')));bar.classList.toggle('on',on);bar.inert=!on;if(!on)return;const box=b.closest('.panel,.info'),s=box.querySelector('fieldset:not([hidden]) input:checked');
$('barn').textContent=box.querySelector('[data-name]').textContent;$('bars').textContent=(s?'Size '+s.closest('label').textContent.trim()+', ':'')+[...box.querySelector('[data-price]').childNodes].filter(n=>n.nodeName!=='S').map(n=>n.textContent.trim()).filter(Boolean).join(', ').replace('Save','save');$('barb').disabled=b.disabled;$('barb').textContent=b.textContent};
addEventListener('scroll',T,{passive:true});addEventListener('resize',T);addEventListener('hashchange',()=>setTimeout(T,50));document.addEventListener('change',T);$('barb').onclick=()=>buys.find(shown).click();T()}
// popup: once per visitor, after 12 seconds or when the mouse heads for the exit
const pop=$('pop');if(pop){let seen=false;try{seen=!!localStorage.getItem('goatd-pop')}catch{}
const open=()=>{if(seen||document.documentElement.hasAttribute('data-joined')||document.querySelector('dialog[open]')||(document.activeElement&&document.activeElement.matches('input[type=email],textarea')))return;seen=true;try{localStorage.setItem('goatd-pop','1')}catch{}pop.showModal()};
if(/customer_posted/.test(location.search))seen=true;setTimeout(open,12000);document.addEventListener('mouseout',e=>{if(!e.relatedTarget&&e.clientY<=0)open()});
pop.addEventListener('click',e=>{if(e.target===pop||e.target.closest('[data-x]'))pop.close()})}
// phone menu: label follows its state, and tapping away or Escape closes it
const nav=$('nav'),mb=$('mb');if(nav&&mb){const was=mb.textContent,set=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};new MutationObserver(()=>{mb.textContent=nav.classList.contains('open')?'Close':was}).observe(nav,{attributes:true,attributeFilter:['class']});
document.addEventListener('pointerdown',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target))set(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){set(false);mb.focus()}})}
// phone sheets: drag the top edge down to put them away
document.querySelectorAll('.grab').forEach(gr=>{const d=gr.closest('dialog'),zone=[gr,d.querySelector('header')].filter(Boolean);let y0=null,t0=0,dy=0;
zone.forEach(z=>{z.addEventListener('pointerdown',e=>{if(innerWidth>560||e.target.closest('button'))return;y0=e.clientY;t0=e.timeStamp;dy=0;z.setPointerCapture(e.pointerId);d.classList.add('dragging')});
z.addEventListener('pointermove',e=>{if(y0===null)return;dy=e.clientY-y0;d.style.setProperty('--drag',(dy>0?dy:dy*.15)+'px')});
const end=e=>{if(y0===null)return;const v=dy/Math.max(1,e.timeStamp-t0);y0=null;d.classList.remove('dragging');if(e.type==='pointerup'&&(dy>120||(dy>24&&v>.5)))d.close();d.style.removeProperty('--drag')};z.addEventListener('pointerup',end);z.addEventListener('pointercancel',end)})});
}
