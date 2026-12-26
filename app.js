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
const games={
  "phu": {
    "image": "game-phu",
    "label": "Một mùa giải 20 tuần",
    "title": "Tuần này gặp ai?",
    "text": "Từ sân phủ Long Vân, bạn xem lịch đấu, kiểm tra ngân quỹ và chọn việc cần làm trước khi gặp đối thủ tiếp theo.",
    "alt": "Võ phủ trong bản thử Giang Sơn"
  },
  "cho": {
    "image": "game-cho",
    "label": "Chợ đấu sĩ",
    "title": "Ký ngay hay chờ?",
    "text": "Một tay cung giỏi có thể cứu trận tới. Nhưng sau khoản bạc ký người, bạn còn phải trả lương mỗi tuần. Hãy nhìn cả tuổi lẫn thiên phú trước khi chọn.",
    "alt": "Chiêu mộ trong bản thử Giang Sơn"
  },
  "doi-hinh": {
    "image": "game-doi-hinh",
    "label": "16 binh chủng Đại Việt",
    "title": "Ai giữ tuyến sau?",
    "text": "Chọn năm đấu sĩ, đặt họ vào ba tuyến rồi giao lệnh riêng. Nếu đối thủ thường xuyên áp sát Cung Thủ, bạn sẽ cử ai ở lại bảo vệ?",
    "alt": "Đội hình trong bản thử Giang Sơn"
  },
  "tran": {
    "image": "game-tran",
    "label": "Trận tự động 5 đấu 5",
    "title": "Đọc thế trận",
    "text": "Khi trống vang, cả đội tự giao đấu. Nhấn Tab để đổi tốc độ giữa ×1 và ×2. Hãy nhìn xem ai bị hạ đầu tiên để tìm chỗ cần đổi ở trận sau.",
    "alt": "Giao đấu trong bản thử Giang Sơn"
  },
  "the": {
    "image": "game-the",
    "label": "96 nhánh Tuyệt Học",
    "title": "Cùng nghề, khác chiêu",
    "text": "Cung Thủ có thể chọn Vạn Tiễn Quy Tâm để dồn sát thương vào một mục tiêu, hoặc Hỏa Vũ Phủ Thành để đốt cả vùng. Nếu đối thủ tản ra, bạn chọn chiêu nào?",
    "alt": "Tuyệt Học trong bản thử Giang Sơn"
  },
  "phan-xu": {
    "image": "game-phan-xu",
    "label": "Chuyện trong phủ",
    "title": "Bạn đứng về phía ai?",
    "text": "Hai đấu sĩ có công với phủ lại bất hòa. Bạn nghe từng người kể rồi phân xử. Quyết định ấy có thể khiến một người viết thư từ biệt.",
    "alt": "Phân xử trong bản thử Giang Sơn"
  },
  "cho-go": {
    "image": "game-cho-go",
    "label": "Tuần 14",
    "title": "Còn bao nhiêu bạc?",
    "text": "Chợ Gò mở vào tuần 14. Xem món nào đáng mua cho chặng cuối mùa và kiểm tra chỗ trống trong kho trước khi xuống tiền.",
    "alt": "Chợ Gò trong bản thử Giang Sơn"
  },
  "giai": {
    "image": "game-giai",
    "label": "Làng → Huyện → Trấn",
    "title": "Đường tới Quốc tuyển",
    "text": "Tám phủ cùng bậc đấu vòng tròn. Cuối mùa còn có Cúp loại trực tiếp. Vượt qua bậc Trấn để giành quyền đại diện Đại Việt.",
    "alt": "Giải đấu trong bản thử Giang Sơn"
  }
};
const tabs=[...document.querySelectorAll('[data-game]')];
function selectGame(t){for(const b of tabs){const on=b===t;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;}const g=games[t.dataset.game];$('#game-img').src=`assets/${g.image}.webp?v=2612b`;$('#game-img').alt=g.alt;$('#game-label').textContent=g.label;$('#game-title').innerText=g.title;$('#game-text').textContent=g.text;$('#game-panel').setAttribute('aria-labelledby',t.id);}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>selectGame(t));t.addEventListener('keydown',e=>{let j;if(e.key==='ArrowRight')j=(i+1)%tabs.length;if(e.key==='ArrowLeft')j=(i+tabs.length-1)%tabs.length;if(e.key==='Home')j=0;if(e.key==='End')j=tabs.length-1;if(j!==undefined){e.preventDefault();tabs[j].focus();selectGame(tabs[j]);}});});
function renderGallery(){const root=$('#gallery');root.replaceChildren();const rows=content.gallery.filter(x=>activeFilter==='all'||x.category===activeFilter);if(!rows.length){root.append(node('p','empty-state','Hình ảnh đang được cập nhật.'));return;}for(const x of rows){const b=node('button','gallery-item');const im=node('img');im.src=safeURL(x.src);im.alt=x.title;im.loading='lazy';b.append(im,node('h3','',x.title),node('span','',x.note));b.addEventListener('click',()=>{$('#lightbox-image').src=safeURL(x.src);$('#lightbox-image').alt=x.title;$('#image-caption').textContent=`${x.title} · ${x.note}`;showDialog($('#image-dialog'));});root.append(b);}}
const dateText=s=>{const d=new Date(s+'T12:00:00');return Number.isNaN(+d)?'':new Intl.DateTimeFormat('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric'}).format(d);};
function renderNews(){const root=$('#news');root.replaceChildren();for(const x of [...content.news].sort((a,b)=>b.date.localeCompare(a.date))){const b=node('button','news-card');if(x.image){const im=node('img');im.src=safeURL(x.image);im.alt=x.title;im.loading='lazy';b.append(im);}b.append(node('span','news-meta',`${dateText(x.date)} · ${x.tag}`),node('h3','',x.title),node('p','',x.excerpt),node('span','read-more','Đọc nhật ký'));b.addEventListener('click',()=>{$('#article-date').textContent=`${dateText(x.date)} · ${x.tag}`;$('#article-title').textContent=x.title;$('#article-image').hidden=!x.image;if(x.image){$('#article-image').src=safeURL(x.image);$('#article-image').alt=x.title;}$('#article-body').replaceChildren(...x.body.split(/\n\s*\n/).map(t=>node('p','',t)));showDialog($('#news-dialog'));});root.append(b);}if(!content.news.length)root.append(node('p','empty-state','Nhật ký phát triển sẽ sớm được cập nhật.'));}
for(const b of document.querySelectorAll('[data-filter]'))b.addEventListener('click',()=>{activeFilter=b.dataset.filter;for(const t of document.querySelectorAll('[data-filter]'))t.setAttribute('aria-pressed',String(t===b));renderGallery();});
$('#hero-trailer').addEventListener('click',()=>{const v=$('#main-video');v.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});v.play().catch(()=>v.focus());});
fetch('content.json?v=vo-dai-60',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('content');return r.json();}).then(c=>{content=c;if($('#main-video').src!==safeURL(c.trailer.src))$('#main-video').src=safeURL(c.trailer.src);$('#main-video').poster=safeURL(c.trailer.poster);$('#trailer-title').textContent=c.trailer.title;renderGallery();renderNews();const slot=$('#facebook-slot');if(c.facebook&&/^https:\/\/(www\.)?(facebook\.com|fb\.com)\//i.test(c.facebook)){const a=node('a','btn red','Theo dõi trên Facebook');a.href=c.facebook;a.target='_blank';a.rel='noopener noreferrer';slot.append(a);}else{const p=node('span','facebook-pending','Facebook');p.append(node('small','','Sắp cập nhật'));slot.append(p);}}).catch(()=>{for(const id of ['#gallery','#news'])$(id).append(node('p','empty-state','Chưa tải được nội dung. Vui lòng tải lại trang.'));});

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

selectGame(tabs[0]);
document.querySelector('#zoom-game').addEventListener('click',()=>{
  $('#lightbox-image').src=$('#game-img').src;
  $('#lightbox-image').alt=$('#game-img').alt;
  $('#image-caption').textContent=$('#game-img').alt;
  showDialog($('#image-dialog'));
});

for(const btn of document.querySelectorAll('.detail-zoom')){
  btn.addEventListener('click',()=>{
    const img=btn.querySelector('img');
    $('#lightbox-image').src=img.src;
    $('#lightbox-image').alt=img.alt;
    $('#image-caption').textContent=img.alt;
    showDialog($('#image-dialog'));
  });
}
