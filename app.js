'use strict';
const $ = s => document.querySelector(s);
const node = (tag, cls, text) => {const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
let content,activeFilter='all';
const safeURL=value=>{try{const u=new URL(value,location.href);return ['https:','http:'].includes(u.protocol)?u.href:'';}catch{return '';}};
function showDialog(dialog){dialog.showModal();}
for(const d of document.querySelectorAll('dialog')){d.querySelector('.dialog-close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close();}});}
$('.menu-toggle').addEventListener('click',()=>{const open=$('#nav').classList.toggle('open');$('.menu-toggle').setAttribute('aria-expanded',String(open));});
$('#nav').addEventListener('click',e=>{if(e.target.closest('a')){$('#nav').classList.remove('open');$('.menu-toggle').setAttribute('aria-expanded','false');}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#nav').classList.remove('open');$('.menu-toggle').setAttribute('aria-expanded','false');}});
const games={phu:{image:'phu',label:'MỘT NƠI ĐỂ TRỞ VỀ',title:'Dựng nền móng.\nNuôi chí đường dài.',text:'Cân đối ngân khố, chăm lo đấu sĩ và phát triển cơ sở. Mái phủ lớn lên cùng những người đã chọn ở lại với bạn.',alt:'Mockup mỹ thuật màn Phủ'},'doi-hinh':{image:'doi-hinh',label:'THẾ TRẬN NẰM TRONG TAY BẠN',title:'Đúng người.\nĐúng vị trí.',text:'Chọn năm đấu sĩ, sắp xếp vị trí và chuẩn bị chiến thuật. Khi tiếng trống vang lên, đội hình tự động giao đấu; sự chuẩn bị trước trận sẽ lên tiếng.',alt:'Mockup mỹ thuật màn Đội hình'},cho:{image:'cho',label:'NHÌN RA TÀI NĂNG',title:'Có người giữ sới.\nCó người giữ đội.',text:'Chiêu mộ những đấu sĩ có sở trường riêng, cân nhắc tiềm năng và khả năng phối hợp. Đào tạo, truyền nghề để thế hệ sau tiếp nối người đi trước.',alt:'Mockup mỹ thuật màn Chợ chiêu mộ'}};
const tabs=[...document.querySelectorAll('[data-game]')];
function selectGame(t){for(const b of tabs){const on=b===t;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;}const g=games[t.dataset.game];$('#game-img').src=`assets/${g.image}.webp`;$('#game-img').alt=g.alt;$('#game-label').textContent=g.label;$('#game-title').innerText=g.title;$('#game-text').textContent=g.text;$('#game-panel').setAttribute('aria-labelledby',t.id);}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>selectGame(t));t.addEventListener('keydown',e=>{let j;if(e.key==='ArrowRight')j=(i+1)%tabs.length;if(e.key==='ArrowLeft')j=(i+tabs.length-1)%tabs.length;if(e.key==='Home')j=0;if(e.key==='End')j=tabs.length-1;if(j!==undefined){e.preventDefault();tabs[j].focus();selectGame(tabs[j]);}});});
function renderGallery(){const root=$('#gallery');root.replaceChildren();const rows=content.gallery.filter(x=>activeFilter==='all'||x.category===activeFilter);if(!rows.length){root.append(node('p','empty-state','Hình ảnh đang được cập nhật.'));return;}for(const x of rows){const b=node('button','gallery-item');const im=node('img');im.src=safeURL(x.src);im.alt=x.title;im.loading='lazy';b.append(im,node('h3','',x.title),node('span','',x.note));b.addEventListener('click',()=>{$('#lightbox-image').src=safeURL(x.src);$('#lightbox-image').alt=x.title;$('#image-caption').textContent=`${x.title} · ${x.note}`;showDialog($('#image-dialog'));});root.append(b);}}
const dateText=s=>{const d=new Date(s+'T12:00:00');return Number.isNaN(+d)?'':new Intl.DateTimeFormat('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric'}).format(d);};
function renderNews(){const root=$('#news');root.replaceChildren();for(const x of [...content.news].sort((a,b)=>b.date.localeCompare(a.date))){const b=node('button','news-card');if(x.image){const im=node('img');im.src=safeURL(x.image);im.alt=x.title;im.loading='lazy';b.append(im);}b.append(node('span','news-meta',`${dateText(x.date)} · ${x.tag}`),node('h3','',x.title),node('p','',x.excerpt),node('span','read-more','Đọc nhật ký'));b.addEventListener('click',()=>{$('#article-date').textContent=`${dateText(x.date)} · ${x.tag}`;$('#article-title').textContent=x.title;$('#article-image').hidden=!x.image;if(x.image){$('#article-image').src=safeURL(x.image);$('#article-image').alt=x.title;}$('#article-body').replaceChildren(...x.body.split(/\n\s*\n/).map(t=>node('p','',t)));showDialog($('#news-dialog'));});root.append(b);}if(!content.news.length)root.append(node('p','empty-state','Nhật ký phát triển sẽ sớm được cập nhật.'));}
for(const b of document.querySelectorAll('[data-filter]'))b.addEventListener('click',()=>{activeFilter=b.dataset.filter;for(const t of document.querySelectorAll('[data-filter]'))t.setAttribute('aria-pressed',String(t===b));renderGallery();});
$('#hero-trailer').addEventListener('click',()=>{const v=$('#main-video');v.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});v.play().catch(()=>v.focus());});
fetch('content.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('content');return r.json();}).then(c=>{content=c;$('#main-video').src=safeURL(c.trailer.src);$('#main-video').poster=safeURL(c.trailer.poster);$('#trailer-title').textContent=c.trailer.title;renderGallery();renderNews();const slot=$('#facebook-slot');if(c.facebook&&/^https:\/\/(www\.)?(facebook\.com|fb\.com)\//i.test(c.facebook)){const a=node('a','btn red','Theo dõi trên Facebook');a.href=c.facebook;a.target='_blank';a.rel='noopener noreferrer';slot.append(a);}else{const p=node('span','facebook-pending','Facebook');p.append(node('small','','Sắp cập nhật'));slot.append(p);}}).catch(()=>{for(const id of ['#gallery','#news'])$(id).append(node('p','empty-state','Chưa tải được nội dung. Vui lòng tải lại trang.'));});

const trailers = document.querySelectorAll('#main-video, #turn-video');
trailers.forEach(video => video.addEventListener('play', () => {
  for (const other of trailers) if (other !== video) other.pause();
}));

for (const button of document.querySelectorAll('.road-art button:first-child')) {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    $('#lightbox-image').src = image.src;
    $('#lightbox-image').alt = image.alt;
    $('#image-caption').textContent = image.alt;
    showDialog($('#image-dialog'));
  });
}
$('#play-turn').addEventListener('click', () => {
  showDialog($('#turn-dialog'));
  $('#turn-video').play().catch(() => $('#turn-video').focus());
});
$('#turn-dialog').addEventListener('close', () => $('#turn-video').pause());

const music = $('#site-music');
const musicButton = $('#music-toggle');
music.volume = 0.6;
let musicEnabled = false;
let waitingForGesture = true;
try { waitingForGesture = localStorage.getItem('gs-music') !== 'off'; } catch {}
function syncMusic() {
  musicButton.setAttribute('aria-pressed', String(musicEnabled));
  musicButton.title = (musicEnabled ? 'Tắt' : 'Bật') + ' nhạc nền · Máu và nước mắt — MyoMouse';
  if (!musicEnabled || document.hidden || [...trailers].some(v => !v.paused && !v.ended)) {
    music.pause();
  } else if (music.paused) {
    music.play().catch(error => {
      if (error.name === 'AbortError' || !music.paused) return;
      musicEnabled = false;
      waitingForGesture = error.name === 'NotAllowedError';
      syncMusic();
    });
  }
}
musicButton.addEventListener('click', () => {
  waitingForGesture = false;
  musicEnabled = !musicEnabled;
  try { localStorage.setItem('gs-music', musicEnabled ? 'on' : 'off'); } catch {}
  syncMusic();
});
function startMusic(event) {
  if (!waitingForGesture || !event.isTrusted || musicButton.contains(event.target)) return;
  waitingForGesture = false;
  musicEnabled = true;
  syncMusic();
}
document.addEventListener('click', startMusic);
document.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') startMusic(event);
});
for (const video of trailers) {
  for (const type of ['play', 'pause', 'ended']) video.addEventListener(type, syncMusic);
}
document.addEventListener('visibilitychange', syncMusic);
window.addEventListener('pagehide', () => music.pause());
window.addEventListener('pageshow', syncMusic);
