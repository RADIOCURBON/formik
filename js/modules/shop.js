/*
  Магазин: панель слева, вкладки категорий, вертикальный слайдер карточек.
  openShop(cat) экспортируется — им пользуется модуль пробирок (tube.js),
  чтобы открыть магазин сразу на вкладке "Муравьи" по клику на пустую пробирку.
*/
import { catalog, titles } from '../data/shopData.js';
import { openOverlay, closeAll } from './overlay.js';

function renderCards(cat){
  const track = document.getElementById('track');
  track.innerHTML = '';
  catalog[cat].forEach(it => {
    const c = document.createElement('div');
    c.className = 'card';
    c.innerHTML = `
      <div class="icon">${it.icon}</div>
      <div class="info">
        <h4>${it.name}</h4>
        <p>${it.desc}</p>
        <div class="row">
          <span class="price">${it.price} 🪙</span>
          <button class="buy">Купить</button>
        </div>
      </div>`;
    track.appendChild(c);
  });
  document.getElementById('drawerTitle').textContent = titles[cat];
}

function activateCategory(cat){
  document.querySelectorAll('.drawer-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.cat === cat);
  });
  renderCards(cat);
}

export function openShop(cat = 'ants'){
  closeAll();
  activateCategory(cat);
  document.getElementById('shopDrawer').classList.add('open');
  openOverlay();
}

function scrollTrack(dir){
  document.getElementById('track').scrollBy({ top: dir * 160, behavior: 'smooth' });
}

export function initShop(){
  document.getElementById('btnShop').addEventListener('click', () => openShop('ants'));
  document.getElementById('shopClose').addEventListener('click', closeAll);

  // делегирование: один обработчик на всю панель вкладок вместо шести отдельных
  document.getElementById('drawerTabs').addEventListener('click', e => {
    const tab = e.target.closest('.drawer-tab');
    if (!tab) return;
    activateCategory(tab.dataset.cat);
  });

  document.getElementById('prevBtn').addEventListener('click', () => scrollTrack(-1));
  document.getElementById('nextBtn').addEventListener('click', () => scrollTrack(1));
}
