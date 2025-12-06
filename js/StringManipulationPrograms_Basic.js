str = "Hello World Hello Hello";
// String Length: Return the length of a string.
console.log(str.length);
// Uppercase: Convert string to uppercase.
console.log(str.toUpperCase());
// To Lowercase: Convert string to lowercase.
console.log(str.toLowerCase());
//First Character: Return the first char.
console.log(str[0]);
console.log(str.at(0));
//Last Character: Return the last char.
console.log(str.at(-1));
//Char at Index: Return char at index n.
n = 6;
console.log(str.charAt(n));
//Concatenation: Join using + operator.
s1 = "Hi";
s2 = "Hello";
console.log(s1 + " " + s2);
//Interpolation: Join using template literals.
console.log(`${s1} ${s2}`);
// Trim Whitespace: Remove space from both ends.
str_space = "    India   ";
console.log(str_space.trim());
//Trim Start: Remove space from start.
console.log(str_space.trimStart());
//Trim End: Remove space from end.
console.log(str_space.trimEnd());
//Repeat String: Repeat string n times.
console.log(s1.repeat(n));
//Replace Substring: Replace first occurrence.
console.log(str.replace("Hello", "Hi"));
//Replace All: Replace all occurrences.
console.log(str.replaceAll("Hello", "Hi"));
//Check Contains: Check if string includes word.
console.log(str.includes("Hello"));
//Check Start: Check if starts with word.
console.log(str.startsWith("Hello"));
//Check End: Check if ends with word.
console.log(str.endsWith("Hello"));
//Index Of: Find index of first char occurrence.
console.log(str.indexOf("Hello"));
//Last Index Of: Find index of last occurrence.
console.log(str.lastIndexOf("Hello"));
//Slice String: Extract part from index A to B.
console.log(str.slice(2, 6));
//Substring: Extract part using .substring().
console.log(str.substring(2, 6));
//Split to Array: Split sentence into words.
sentence = "I love India";
console.log(sentence.split(" "));
//Split by Char: Split string by delimiter.
console.log(s2.split(""));
//Type Check: Check if variable is string.
console.log(typeof s1);
//Empty Check: Check if empty or whitespace.
emp = "";
console.log(emp.length == 0);