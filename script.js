function strVowel(word) {
  const vowel = "aeiou";
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    if (vowel.includes(word[i])) {
      count++;
    }
  }
  return count;
}

console.log(strVowel("Biology"));

function strConst(word) {
  const vowel = "aeiou";
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    if (!vowel.includes(word[i])) {
      count++;
    }
  }
  return count;
}

console.log(strConst("Geography"));

function firstVowel(word) {
  const vowel = "aeiou";
  for (let i = 0; i < word.length; i++) {
    if (vowel.includes(word[i])) {
      return word[i];
    }
  }
}

console.log(firstVowel("technique"));

function isUpperCase(word) {
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    const upperC = word[i];
    if (upperC >= "A" && upperC <= "Z") {
      count++;
    }
  }
  return count;
}

console.log(isUpperCase("CommuniSm"));
