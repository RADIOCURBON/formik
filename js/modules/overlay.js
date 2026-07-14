/*
  Единая точка входа для "открыть затемнение" / "закрыть всё".
  Магазин, пробирки и модальное окно используют эти функции,
  чтобы никогда не показываться одновременно по ошибке.
*/

export function openOverlay(){
  document.getElementById('overlay').classList.add('open');
}

export function closeAll(){
  document.getElementById('shopDrawer').classList.remove('open');
  document.getElementById('tubeDrawer').classList.remove('open');
  document.getElementById('modal').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
}

export function initOverlay(){
  // клик по затемнению закрывает всё, что открыто
  document.getElementById('overlay').addEventListener('click', closeAll);
}
