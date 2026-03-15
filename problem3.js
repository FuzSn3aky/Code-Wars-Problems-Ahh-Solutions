let busStops = [
  [10, 0],
  [3, 5],
  [5, 8],
];
let busStops1 = [
  [3, 0],
  [9, 1],
  [4, 10],
  [12, 2],
  [6, 1],
  [7, 10],
];

let busStops2 = [[0, 0]];

//INDEX 0 IS PPL GETTING IN bus
// INDEX 1 IS PPL GETTING OFF BUS

function getPplInBusSolution2(busStops_array) {
  let result = 0;
  for (let i = 0; i < busStops_array.length; i++) {
    result += busStops_array[i][0] - busStops_array[i][1];
  }
  return result;
}

console.log(getPplInBusSolution2(busStops2));
