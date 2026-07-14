/*
  Общее модальное окно по центру экрана, используется для двух разделов:
  "Справочник видов" (просто список описаний) и "Настройки"
  (звук, ссылки на помощь, смена аккаунта).
*/
import { species } from '../data/shopData.js';
import { openOverlay, closeAll } from './overlay.js';

function guideBody(){
  return species.map(s => `
    <div class="guide-item">
      <h4>${s.name}</h4>
      <p>${s.desc}</p>
    </div>
  `).join('');
}

function settingsBody(){
  return `
    <div class="settings-block">
      <div class="title">Звук</div>
      <div class="volume-row">
        <input type="range" id="volumeSlider" min="0" max="100" value="70">
        <span class="volume-value" id="volumeValue">70%</span>
      </div>
    </div>

    <div class="settings-block">
      <div class="title">Нужна помощь?</div>
      <div class="social-links">
        <a class="social-btn" href="#" target="_blank" rel="noopener">Группа ВКонтакте</a>
        <a class="social-btn" href="#" target="_blank" rel="noopener">Группа MAX</a>
      </div>
    </div>

    <div class="settings-block">
      <div class="title">Аккаунт</div>
      <div class="account-row">
        <span>Текущий аккаунт: Гость</span>
        <button class="account-btn" id="switchAccountBtn">Сменить аккаунт</button>
      </div>
    </div>
  `;
}

const registry = {
  guide:    { title: 'Справочник видов', body: guideBody },
  settings: { title: 'Настройки',        body: settingsBody },
};

function wireDynamicControls(key){
  if (key !== 'settings') return;

  const slider = document.getElementById('volumeSlider');
  const value = document.getElementById('volumeValue');
  slider.addEventListener('input', () => {
    value.textContent = slider.value + '%';
  });

  document.getElementById('switchAccountBtn').addEventListener('click', () => {
    // здесь в будущем будет реальный переход к выбору/входу в аккаунт
    alert('Тут будет переключение аккаунта');
  });
}

export function openModal(key){
  closeAll();
  const entry = registry[key];
  document.getElementById('modalTitle').textContent = entry.title;
  document.getElementById('modalBody').innerHTML = entry.body();
  document.getElementById('modal').classList.add('open');
  openOverlay();
  wireDynamicControls(key);
}

export function initModals(){
  document.getElementById('btnGuide').addEventListener('click', () => openModal('guide'));
  document.getElementById('btnSettings').addEventListener('click', () => openModal('settings'));
  document.getElementById('modalClose').addEventListener('click', closeAll);
}
