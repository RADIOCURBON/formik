/*
  Все товары магазина — просто массивы объектов.
  Отделены от логики отрисовки: shop.js только читает эти данные.
  Хочешь добавить новый вид муравья или товар — правишь только этот файл.
*/

export const species = [
  { name:'Lasius niger', desc:'Чёрный садовый муравей. Неприхотлив, отлично подходит новичкам.', price:150, icon:'🐜' },
  { name:'Camponotus', desc:'Муравей-древоточец. Крупные рабочие, эффектная колония.', price:320, icon:'🐜' },
  { name:'Messor structor', desc:'Муравей-жнец, собирает семена. Спокойный темп роста.', price:280, icon:'🐜' },
  { name:'Pheidole pallidula', desc:'Вид с солдатами — крупная голова, полиморфизм каст.', price:410, icon:'🐜' },
];

export const feed = [
  { name:'Дрозофилы', desc:'Живой корм для активных колоний.', price:40, icon:'🪰' },
  { name:'Тараканы (мелкие)', desc:'Питательный белковый корм.', price:55, icon:'🪳' },
];

export const syrup = [
  { name:'Сироп базовый', desc:'Углеводная подкормка для рабочих.', price:20, icon:'🍯' },
  { name:'Сироп с витаминами', desc:'Ускоряет развитие расплода.', price:65, icon:'🍯' },
];

export const formicaria = [
  { name:'Гипсовая арена', desc:'Классический формикарий для новой колонии.', price:500, icon:'⬡' },
  { name:'Акриловая секция', desc:'Прозрачные стенки для удобного наблюдения.', price:780, icon:'⬡' },
];

export const deco = [
  { name:'Кора и мох', desc:'Природный декор для арены.', price:90, icon:'🌿' },
  { name:'Мини-грот', desc:'Укрытие для матки.', price:130, icon:'🪨' },
];

export const misc = [
  { name:'Увлажнитель', desc:'Поддерживает влажность в формикарии.', price:220, icon:'💧' },
  { name:'Лупа', desc:'Ускоряет изучение видов в справочнике.', price:60, icon:'🔍' },
];

export const catalog = { ants:species, feed, syrup, formicaria, deco, misc };

export const titles = {
  ants:'Муравьи', feed:'Кормовые культуры', syrup:'Сиропы',
  formicaria:'Формикарии', deco:'Украшения', misc:'Прочее'
};
