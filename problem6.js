let example = "What are you, a communist?";

let exampleEasier = "This";

let vowels = ["a", "e", "i", "o", "u"];

function disemvowel(str) {
  let splittedStr = str.split("");

  return splittedStr
    .filter((part) => !vowels.includes(part.toLowerCase()))
    .join("");
}

console.log(disemvowel(example));
