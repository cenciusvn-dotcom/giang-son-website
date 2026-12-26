(() => {
 'use strict';
 const q=s=>document.querySelector(s);
 const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 const shortNames={khienmay:'Khiên Mây',phuthuyen:'Phu Thuyền',giaodai:'Giáo Dài',lienchau:'Liên Châu',nguoinhai:'Người Nhái',songkiem:'Song Kiếm',trongtran:'Trống Trận',thaythuoc:'Thầy Thuốc',hoaho:'Hỏa Hổ',thanco:'Thần Cơ'};
 const root=q('#nhan-vat');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let units=[],current=-1,group=0,visible=false,playing=!reduce.matches;
 const pad=n=>String(n+1).padStart(2,'0');
 function skillCard(s){const box=el('div','roster-skill');const icon=el('img');icon.src=s.icon;icon.alt='';icon.width=40;icon.height=40;const h=el('h3');h.append(el('small','',s.kind),document.createTextNode(s.name));box.append(icon,h,el('p','',s.summary));return box;}
 function syncCast(){const u=units[current];if(!u)return;const active=playing&&visible&&!document.hidden;const im=q('#roster-cast');const src=active?u.cast:u.still;if(im.getAttribute('src')!==src)im.src=src;const t=q('#roster-cast-toggle');t.textContent=playing?'Tạm dừng':'Phát diễn hoạt';t.setAttribute('aria-pressed',String(playing));}
 const portrait=u=>'assets/characters/anh-tai/'+u.id+'.webp';
 function renderThumbs(){const box=q('#roster-thumbs');box.replaceChildren(...units.slice(group*8,group*8+8).map((u,k)=>{const i=group*8+k;const b=el('button');b.type='button';b.dataset.i=i;b.setAttribute('aria-label',`${u.name}, ${u.type}`);b.setAttribute('aria-pressed',String(i===current));const im=el('img');im.src=portrait(u);im.alt='';b.append(im);b.addEventListener('click',()=>select(i));b.addEventListener('keydown',e=>{const n={ArrowRight:1,ArrowLeft:-1}[e.key];if(!n)return;e.preventDefault();step(n,true);});return b;}));for(const g of document.querySelectorAll('.roster-groups button'))g.setAttribute('aria-pressed',String(+g.dataset.group===group));}
 function select(i,focus){const u=units[i];if(!u)return;const newGroup=i<8?0:1;current=i;if(newGroup!==group||!q('#roster-thumbs').children.length){group=newGroup;renderThumbs();}
  for(const b of q('#roster-thumbs').children)b.setAttribute('aria-pressed',String(+b.dataset.i===i));
  const words=(shortNames[u.id]||u.name).split(' ');const a=words.shift(),b=words.join(' ');
  q('.roster-name-a').textContent=a;q('.roster-name-b').textContent=b;q('.roster-name-echo').textContent=a+'\n'+b;
  q('#roster-name').setAttribute('aria-label',u.name);
  q('#roster-quote').textContent=u.description;q('#roster-full').textContent=u.name;q('#roster-type').textContent=u.type;q('#roster-role').textContent=u.role;
  q('#roster-skills').replaceChildren(...u.skills.map(skillCard));
  q('#roster-art').src=u.image;q('#roster-art').alt=`Tranh ${u.name}`;q('#roster-ghost').src=portrait(u);
  q('#roster-cast-name').textContent=u.skills[2].name;q('#roster-cast').alt=`Diễn hoạt tuyệt chiêu ${u.skills[2].name} của ${u.name}, sprite gốc`;
  q('#roster-index').textContent=pad(i);
  root.classList.remove('is-swap');void root.offsetWidth;root.classList.add('is-swap');
  syncCast();
  for(const d of [-1,1]){const n=units[(i+d+units.length)%units.length];if(n)new Image().src=n.image;}
  if(focus){const t=[...q('#roster-thumbs').children].find(b=>+b.dataset.i===i);t&&t.focus();}
 }
 function step(n,focus){select((current+n+units.length)%units.length,focus);}
 q('#roster-prev').addEventListener('click',()=>step(-1));
 q('#roster-next').addEventListener('click',()=>step(1));
 for(const g of document.querySelectorAll('.roster-groups button'))g.addEventListener('click',()=>{const gi=+g.dataset.group;if(gi!==group)select(gi*8);});
 q('#roster-cast-toggle').addEventListener('click',()=>{playing=!playing;syncCast();});
 new IntersectionObserver(e=>{visible=e[0].isIntersecting;syncCast();},{threshold:.05}).observe(root);
 document.addEventListener('visibilitychange',syncCast);
 reduce.addEventListener('change',e=>{playing=!e.matches;syncCast();});
 for(const im of [q('#roster-art')])im.addEventListener('animationend',()=>root.classList.remove('is-swap'));
 fetch('characters.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Chưa tải được nhân vật');return r.json();}).then(data=>{units=data;const start=units.findIndex(u=>u.id==='songkiem');select(start<0?0:start);}).catch(()=>{q('#roster-info').replaceChildren(el('p','roster-quote','Chưa tải được bộ nhân vật. Vui lòng tải lại trang.'));});
})();
