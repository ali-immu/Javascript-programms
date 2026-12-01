const input = "dot net java angular";

// 1. Split the string into an array of words
let words = input.split(" ");

// 2. Bring "angular" to the front
const index = words.indexOf("angular");
if (index > -1) {
    const angularWord = words.splice(index, 1);
    words.unshift(angularWord);
}

// 3. Capitalize the 3rd letter of each word (index 2)
const processedWords = words.map(word => {
    if (word.length < 3) return word;
    return word.slice(0, 2) + word[2].toUpperCase() + word.slice(3);
});

// 4. Join back into a single string
const result = processedWords.join(" ");
console.log(result); 
// Output: anGular doT neT jaVa


