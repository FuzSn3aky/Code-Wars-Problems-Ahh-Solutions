function accum(s) {
  let chars = s.split("");

  for (let i = 0; i < chars.length; i++) {
    let firstChar = chars[i].toUpperCase();
    let repeatedChars = chars[i].toLowerCase().repeat(i);

    chars[i] = firstChar + repeatedChars;
  }
  return chars;
}
console.log(accum("Dino"));
