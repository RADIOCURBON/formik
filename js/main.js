/*
  main.js — единственный файл, который знает про все модули сразу.
  Каждый модуль сам вешает свои обработчики через init-функцию.
  Порядок вызова здесь не важен, кроме initOverlay (лучше первым).
*/
import { initOverlay } from './modules/overlay.js';
import { initHexGrid } from './modules/hexGrid.js';
import { initShop } from './modules/shop.js';
import { initTube } from './modules/tube.js';
import { initModals } from './modules/modal.js';

document.addEventListener('DOMContentLoaded', () => {
  initOverlay();
  initHexGrid();
  initShop();
  initTube();
  initModals();
});
