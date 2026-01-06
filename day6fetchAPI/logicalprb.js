function countWords(sentence) {
  const words = sentence.split(" ");
  const result = {};

  for (let word of words) {
    result[word] = (result[word] || 0) + 1;
  }

  return result;
}

const text = "react makes ui simple and react is powerful";
console.log(countWords(text));
