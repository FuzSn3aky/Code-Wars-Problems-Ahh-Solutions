// GOAL :
// You are going to be given a non-empty string. Your job is to return the middle character(s) of the string.
// If the string's length is odd, return the middle character.
//If the string's length is even, return the middle 2 characters.
let string0 = "Dinolino";
let string = "Dino";
let string2 = "Steyla";
let string3 = "Lucas";
let string4 = "DinolinoL";
function getMiddleChars(string) {
  let len = string.length;
  console.log("string length is:", len);

  const isStringLenEven = len % 2 === 0;

  if (isStringLenEven) {
    return string.substring(len / 2 - 1, len / 2 + 1);
  }

  return string[Math.floor(len / 2)];
}
console.log("FUNCTION RESULT: ", getMiddleChars(string3));
