/*
  Отвечает только за верхнюю панель со статистикой.
  Другие модули просто вызывают updateStats(), не зная, как она считается.
*/

// Заглушки данных игрока — в реальной игре будут приходить с сервера / из сохранения
const player = {
  money: 2400,
  ants: 12,
  topRank: 128,
};

export function updateStats(speciesCount){
  document.getElementById('moneyCount').textContent = player.money.toLocaleString('ru-RU');
  document.getElementById('antCount').textContent = player.ants;
  document.getElementById('speciesCount').textContent = speciesCount;
  document.getElementById('topRank').textContent = '#' + player.topRank;

  const lvl = Math.max(1, Math.floor(Math.sqrt(player.ants) + speciesCount * 1.5));
  document.getElementById('lvl').textContent = lvl;
}
