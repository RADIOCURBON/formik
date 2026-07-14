/*
  Отвечает за: хранение состояния поля (какие секции построены)
  и превращение этого состояния в DOM-элементы на экране.
*/
import { SIZE, HW, HH, key, parseKey, axialToPx, neighbors } from './hexMath.js';
import { species } from '../data/shopData.js';
import { updateStats } from './stats.js';

// Состояние: множество занятых координат. Центр — всегда '0,0'.
let filled = new Set([key(0, 0)]);

function getSlots(){
  const slots = new Set();
  filled.forEach(k => {
    const [q, r] = parseKey(k);
    neighbors(q, r).forEach(([nq, nr]) => {
      const nk = key(nq, nr);
      if (!filled.has(nk)) slots.add(nk);
    });
  });
  return slots;
}

function addHex(q, r){
  filled.add(key(q, r));
  render();
}

function createHexEl(q, r, className){
  const { x, y } = axialToPx(q, r);
  const el = document.createElement('div');
  el.className = className;
  el.style.left = `calc(50% + ${x}px)`;
  el.style.top = `calc(50% + ${y}px)`;
  return el;
}

function addWanderingAnts(container, count){
  for (let i = 0; i < count; i++){
    const a = document.createElement('div');
    a.className = 'ant';
    a.style.left = (30 + Math.random() * 40) + '%';
    a.style.top = (30 + Math.random() * 40) + '%';
    a.style.animationDelay = (Math.random() * 3) + 's';
    container.appendChild(a);
  }
}

function render(){
  const field = document.getElementById('hexfield');
  field.innerHTML = '';
  const slots = getSlots();

  filled.forEach(k => {
    const [q, r] = parseKey(k);
    const isCore = k === '0,0';
    const el = createHexEl(q, r, 'hex filled' + (isCore ? ' core' : ''));
    addWanderingAnts(el, isCore ? 4 : 2);

    const lbl = document.createElement('div');
    lbl.className = 'hex-label';
    lbl.textContent = isCore ? 'СЕКЦИЯ 1' : 'СЕКЦИЯ';
    el.appendChild(lbl);

    field.appendChild(el);
  });

  slots.forEach(k => {
    const [q, r] = parseKey(k);
    const el = createHexEl(q, r, 'hex slot');
    el.innerHTML = '<span class="plus">+</span>';
    el.onclick = () => addHex(q, r);
    field.appendChild(el);
  });

  // счётчик видов пока условно равен числу видов муравьёв в каталоге —
  // в будущем тут будет "количество РЕАЛЬНО изученных" видов
  updateStats(species.length);
}

export function initHexGrid(){
  document.documentElement.style.setProperty('--hw', HW + 'px');
  document.documentElement.style.setProperty('--hh', HH + 'px');
  render();
}
