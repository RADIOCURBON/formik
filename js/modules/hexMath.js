/*
  Вся логика "какая ячейка где находится" вынесена сюда отдельно от отрисовки.
  Это чистые функции: на входе координаты, на выходе координаты или пиксели.
  Ничего не трогают в DOM — поэтому их легко переиспользовать и тестировать.
*/

export const SIZE = 60;                       // "радиус" одного шестиугольника
export const HW = SIZE * 2;                   // ширина шестиугольника в px
export const HH = Math.sqrt(3) * SIZE;        // высота шестиугольника в px

// 6 направлений к соседям в осевых координатах (flat-top гексагоны)
export const DIRS = [[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]];

export function key(q, r){
  return `${q},${r}`;
}

export function parseKey(k){
  return k.split(',').map(Number);
}

// Переводит осевые координаты (q,r) в пиксельные (x,y) относительно центра поля
export function axialToPx(q, r){
  const x = SIZE * 1.5 * q;
  const y = SIZE * Math.sqrt(3) * (r + q / 2);
  return { x, y };
}

export function neighbors(q, r){
  return DIRS.map(([dq, dr]) => [q + dq, r + dr]);
}
