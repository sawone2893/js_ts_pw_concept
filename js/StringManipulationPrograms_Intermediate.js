//Reverse String: Reverse "hello" to "olleh".
let reverseString = (str) => {
  revStr = "";
  for (let i = str.length - 1; i >= 0; i--) {
    revStr += str[i];
  }
  return revStr;
};

//Palindrome Check: Reads same forward/back.
let isPalindrome = (str) => {
  return reverseString(str) === str;
};

//Count Vowels: Count a, e, i, o, u.
let countVowel = (str) => {
  let count = 0;
  for (let ch of str) {
    if ("aeiou".includes(ch)) {
      count++;
    }
  }
  return count;
};

let countConsonant = (str) => {
  let count = 0;
  for (let ch of str) {
    if (!"aeiou".includes(ch)) {
      count++;
    }
  }
  return count;
};

//Capitalize First: Capitalize first letter.
let capitalizeFirstLeter = (str) => {
  return str[0].toUpperCase() + str.slice(1);
};

//Title Case: Capitalize every word.
let titleCase = (str) => {
  let titleCaseStr = "";
  for (let word of str.split(" ")) {
    titleCaseStr += capitalizeFirstLeter(word) + " ";
  }

  return titleCaseStr;
};

//Swap Case: Swap upper to lower & vice versa.
let swapCase = (str) => {
  //let swapCaseStr = "";
  // for (let ch of str) {
  //   if (ch >= "a" && ch <= "z") {
  //     swapCaseStr += ch.toUpperCase();
  //   } else if (ch >= "A" && ch <= "Z") {
  //     swapCaseStr += ch.toLowerCase();
  //   }
  // }
  // return str.split('').map((ch) => {
  //   if (ch >= "a" && ch <= "z") {
  //     return ch.toUpperCase();
  //   } else if (ch >= "A" && ch <= "Z") {
  //     return ch.toLowerCase();
  //   }
  // }).join('');

  return str
    .split("")
    .map((ch) => {
      if (ch === ch.toLowerCase()) {
        return ch.toUpperCase();
      } else if (ch === ch.toUpperCase()) {
        return ch.toLowerCase();
      }
    })
    .join("");
  //return swapCaseStr;
};

//Remove Numbers: Strip digits from string.
let removeDigit = (str) => {
  return str
    .split("")
    .map((ch) => {
      if (!(ch >= "0" && ch <= "9")) {
        return ch;
      }
    })
    .join("");
};

//Remove Symbols: Strip non-alphanumeric.
let removeSymbols = (str) => {
  return str
    .split("")
    .map((ch) => {
      if (
        (ch >= "0" && ch <= "9") ||
        (ch >= "a" && ch <= "z") ||
        (ch >= "A" && ch <= "Z")
      ) {
        return ch;
      }
    })
    .join("");
};

//Mask Credit Card: Show only last 4 digits.
let maskCreditCard = (last4Digit) => {
  return last4Digit.padStart(16, "*");
};

//Extract Initials: "John Doe" -> "J.D.".
let extractInitials = (str) => {
  return (
    str
      .split(" ")
      .map((word) => word[0])
      .join(".") + "."
  );
};

//Word Count: Count words in sentence.
let countWords = (str) => {
  return str.split(" ").length;
};

//Snake to Camel: snake_case to camelCase.
let snakeTocamelCase = (str) => {
  return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
};

//Camel to Snake: camelCase to snake_case.
let camelToSnake = (str) => {
  return str
    .replace(/([A-Z])/g, "_$1") // Add underscore before uppercase letters
    .toLowerCase(); // Convert everything to lowercase
};

//Remove Duplicates: Remove duplicate chars.
let removeDuplicateChar = (str) => {
  // uniqueChars=[];
  // for(let ch of str){
  //   if(!uniqueChars.includes(ch)){
  //     uniqueChars.push(ch);
  //   }
  // }

  // return uniqueChars.join('');
  return [...new Set(str)].join("");
};

//Find Longest Word: Return longest word.
let getLongestWord = (str) => {
  longWord = str[0];
  for (let i = 1; i < str.length; i++) {
    if (str[i].length > longWord.length) {
      longWord = str[i];
    }
  }
  return longWord;
};

//Find Shortest Word: Return shortest word.
let getShortestWord = (str) => {
  shortWord = str[0];
  for (let i = 1; i < str.length; i++) {
    if (str[i].length < shortWord.length) {
      shortWord = str[i];
    }
  }
  return shortWord;
};

//Count Occurrences: Count specific char.
let getSpecificCharOccurrences = (str,s_ch) => {
let count=0;
  for (let ch of str) {
    if(ch===s_ch){
      count++;
    }
  }

  return count;
};

//Is Anagram: Check if chars match.
let isAnagram = (str1, str2) => {
if(str1.length!==str2.length){
    return false
}
if(str1.split('').sort().join('')===str2.split('').sort().join('')){
    return true;}
};

//ASCII Value: Get code of char at index.
let getASCIIValue = (str, index) => {
  return str.charCodeAt(index);
}

//From ASCII: Create char from code.
let getCharFromASCII = (code) => {
  return String.fromCharCode(code);
}

//Pangram Check: Contains every letter a-z.
let isPangram = (str) => {
  let lowerStr = str.toLowerCase();
  for(let ch='a';ch<='z';ch++){
    if(!lowerStr.includes(ch)){
        return false;
    }
  }
  return true;
}

//Sort String: Sort characters alphabetically.
let sortString = (str) => {
  return str.split('').sort().join('');
};

//console.log(reverseString("shabbir"));
//console.log(isPalindrome("shabbir"));
//console.log(`Vowel count: ${countVowel("india")}`);
// console.log(`Consonant count: ${countConsonant("india")}`);
//console.log(`Capitalize first letter ${capitalizeFirstLeter("india")}`);
//console.log(`Title case String: ${titleCase("india is great cuntry")}`);
// console.log(`Swap case String: ${swapCase("inDIA")}`);
//console.log(`String without numbers: ${removeDigit("sh2jh28j")}`);
//console.log(`String without Symbols: ${removeSymbols("s^*&^*&^*&&h2jh28j")}`);
//console.log(`Mask Credit Card: ${maskCreditCard("5611")}`);
//console.log(`Extract Initials: ${extractInitials("Shabbir Rayeen")}`);
//console.log(`Words Count: ${countWords("india is great")}`);
//console.log(snakeTocamelCase("case_file_in_to"));
//console.log(camelToSnake("caseFileInTo"));
//console.log(`after duplicate remove: ${removeDuplicateChar("shabbirrrr")}`);
//console.log(`Longest Word: ${getLongestWord(["India","Country","Go","Strawberry"])}`);
// console.log(`Shortest Word: ${getShortestWord(["India", "Country", "Go", "Strawberry"])}`);
//console.log(getSpecificCharOccurrences("aaabbbcccce",'a'));
//console.log(isAnagram("elisten","silente"));
//console.log(`ASCII Value: ${getASCIIValue("shabbir",3)}`);
//console.log(`Character from ASCII: ${getCharFromASCII(97)}`);
//console.log(`Pangram Check: ${isPangram("The quick brown fox jumps over the")}`);
//console.log(`Sorted String: ${sortString("shabbir")}`);
