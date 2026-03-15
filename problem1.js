// SQUARE INDIVIDUAL DIGIT FOR EXAMPLE 765  = 493625 cause 7-squared = 49 6-squared = 36 and 5-squared = 25

let number = 765;

function squareDigits(num) {
  let s = num.toString().split("");
  let result = "";
  for (let i = 0; i < s.length; i++) {
    result += s[i] ** 2;
  }
  return Number(result);
}

console.log(squareDigits(number));
