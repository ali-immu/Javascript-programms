const input = "dot net java angular";

// 1. Split the string into an array of words
let words = input.split(" ");

// 2. Bring "angular" to the front
const index = words.indexOf("angular");
if (index > -1) {
    const [angularWord] = words.splice(index, 1);
    words.unshift(angularWord);
}

// 3. Capitalize the 3rd letter using replace() and regex
const processedWords = words.map(word => {
    // ^(.{2}) matches the first 2 chars (Group 1)
    // (.) matches the 3rd char (Group 2)
    return word.replace(/^(.{2})(.)/, (match, p1, p2) => p1 + p2.toUpperCase());
});

// 4. Join back into a single string
const result = processedWords.join(" ");
console.log(result); 
// Output: anGular doT neT jaVa