const api = {
  list: () => fetch('/api/videos').then(r => r.json()),
  get: id => fetch(`/api/videos/${id}`).then(r => r.json()),
  create: data => fetch('/api/videos', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).then(r => r.json())
};

const feed = document.getElementById('feed');
const upnextEl = document.getElementById('upnext');
const search = document.getElementById('search');
const tpl = document.getElementById('video-card-template');

function createCard(v) {
  const node = tpl.content.cloneNode(true);
  const card = node.querySelector('.video-card');
  card.querySelector('.title').textContent = v.title;
  card.querySelector('.sub').textContent = `${v.views} views • ${new Date(v.createdAt).toLocaleDateString()}`;
  const thumb = card.querySelector('.thumb');
  // if thumbnail provided, use it as background
  if (v.thumbnail) thumb.style.backgroundImage = `url(${v.thumbnail})`; else thumb.textContent = '▶';
  card.addEventListener('click', () => openPlayer(v));
  return node;
}

function renderFeed(videos) {
  feed.innerHTML = '';
  videos.forEach(v => {
    const card = createCard(v);
    feed.appendChild(card);
  });
}

function renderUpNext(videos) {
  upnextEl.innerHTML = '';
  videos.slice(0,6).forEach(v => {
    const div = document.createElement('div');
    div.className = 'mini';
    div.innerHTML = `<div class="thumb"></div><div><div class="title">${escapeHtml(v.title)}</div><div class="sub">${v.views} views</div></div>`;
    div.addEventListener('click', () => openPlayer(v));
    upnextEl.appendChild(div);
  });
}

function escapeHtml(s){return (s||'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

function openPlayer(v){
  // open in new tab for now (to keep UI simple) — can implement overlay/player later
  window.open(v.url, '_blank');
}

let lastQ = '';
let debounceTimer;
search.addEventListener('input', (e)=>{
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(()=>{ load(e.target.value); }, 250);
});

async function load(q){
  const videos = await api.list();
  const filtered = q ? videos.filter(v=>v.title.toLowerCase().includes(q.toLowerCase())) : videos;
  renderFeed(filtered);
  renderUpNext(filtered);
}

// initial load
load();

// expose helper to console for adding videos quickly
window.addVideo = async (title, url, description='') => {
  return api.create({title, url, description}).then(()=>load());
};

