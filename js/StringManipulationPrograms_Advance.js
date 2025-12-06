// Reverse Words: Reverse word order.
let reverseWords = (str) => {
  return str.split(" ").reverse().join(" ");
};

//Frequency Map: Object of char counts.
let getCharFrequency = (str) => {
  let freqMap = {};
  for (let ch of str) {
    freqMap[ch] = (freqMap[ch] || 0) + 1;
  }
  return freqMap;
};

// First Non-Repeating: Find unique char.
let firstNonRepeatingChar = (str) => {
  let charCount = getCharFrequency(str);
  for (let ch of str) {
    if (charCount[ch] === 1) {
      return ch;
    }
  }
  return null;
};

// Most Frequent Char: Find max occurrence.
let mostFrequentChar = (str) => {
  let charCount = getCharFrequency(str);
  let maxCount = 0;
  let maxChar = null;
  for (let ch in charCount) {
    if (charCount[ch] > maxCount) {
      maxCount = charCount[ch];
      maxChar = ch;
    }
  }
  return maxChar;
};
// Least Frequent Char: Find min occurrence.
let leastFrequentChar = (str) => {
  let charCount = getCharFrequency(str);
  let minCount = 0;
  let minChar = null;
  for (let ch in charCount) {
    if (minCount === 0 || charCount[ch] < minCount) {
      minCount = charCount[ch];
      minChar = ch;
    }
  }
  return minChar;
};

//Run Length Encoding: Compress "AAAB" -> "3AB".
let runLengthEncoding = (str) => {
  let encodedStr = "";
  let charCount = getCharFrequency(str);
  for (let ch in charCount) {
    encodedStr += charCount[ch] > 1 ? charCount[ch] + ch : ch;
  }
  return encodedStr;
};

// Decode RLE: Decompress "3AB" -> "AAAB".
let decodeRLE = (encodedStr) => {
  let decodedStr = "";
  let i = 0;
  while (i < encodedStr.length) {
    let countStr = "";

    while (i < encodedStr.length && isDigit(encodedStr[i])) {
      countStr += encodedStr[i];
      i++;
    }
    let count = countStr ? parseInt(countStr) : 1;
    let ch = encodedStr[i];
    decodedStr += ch.repeat(count);
    i++;
  }
  return decodedStr;
};

//Extract Numbers: Get numbers from text.
let extractNumbers = (str) => {
  let digits = "0123456789";
  let numbers = "";
  for (let ch of str) {
    if (digits.includes(ch)) {
      numbers += ch;
    }
  }
  return numbers;
};
//Find all unique substring from string.
let getAllUniqueSubstrings = (str) => {
  let uniqueSubstrings = new Set();
  for (let i = 0; i < str.length; i++) {
    for (let j = i + 1; j <= str.length; j++) {
      uniqueSubstrings.add(str.slice(i, j));
    }
  }
  return Array.from(uniqueSubstrings);
};
// Longest Unique Substring: Find length.
let lengthOfLongestUniqueSubstring = (str) => {
  let uniquieStr = "";
  let maxLength = 0;
  for (let ch of str) {
    if (!uniquieStr.includes(ch)) {
      uniquieStr += ch;
    }
  }
  maxLength = uniquieStr.length;
  return { uniquieStr, maxLength };
};
//console.log(reverseWords("Hello World from JS"));
//console.log(getCharFrequency("hello world"));
//console.log(firstNonRepeatingChar("swiss"));
//console.log(mostFrequentChar("hello world"));
//console.log(leastFrequentChar("hello world"));
//console.log(runLengthEncoding("AAABBBCCDAA"));
//console.log(decodeRLE("3A3B2C1D2A"));
//console.log(extractNumbers("abc123def456"));
//console.log(getAllUniqueSubstrings("abc"));
console.log(lengthOfLongestUniqueSubstring("abcabcbb"));
