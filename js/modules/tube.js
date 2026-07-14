/*
  Панель "Пробирочные муравьи": список купленных, но ещё не заселённых видов
  + пустая пробирка с "+", которая ведёт в магазин на вкладку "Муравьи".
*/
import { tubes } from '../data/tubeData.js';
import { openOverlay, closeAll } from './overlay.js';
import { openShop } from './shop.js';

function render(){
  const list = document.getElementById('tubeList');
  list.innerHTML = '';

  tubes.forEach(t => {
    const el = document.createElement('div');
    el.className = 'tube-card';
    el.innerHTML = `
      <div class="tube-icon">${t.icon}</div>
      <div class="tube-name">${t.name}</div>
      <div class="tube-count">×${t.count}</div>`;
    list.appendChild(el);
  });

  // пустая пробирка — клик открывает магазин сразу на разделе "Муравьи"
  const add = document.createElement('div');
  add.className = 'tube-add';
  add.innerHTML = `<span class="plus">+</span><span class="label">Купить новый вид</span>`;
  add.onclick = () => openShop('ants');
  list.appendChild(add);
}

export function openTube(){
  closeAll();
  render();
  document.getElementById('tubeDrawer').classList.add('open');
  openOverlay();
}

export function initTube(){
  document.getElementById('btnTube').addEventListener('click', openTube);
  document.getElementById('tubeClose').addEventListener('click', closeAll);
}
