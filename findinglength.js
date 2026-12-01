async function stringtest() {
let name = "imran Ali IS AEIOU";
const vowels = [];
try {
await console.log(name.charAt(3));
console.log(name.match(/[^aeiou]/gi).length);
} catch(e) {
    await console.log(e, "Index not found")
}

for(let i = 0 ; i<=name.length;i++) {
    if(name[i] === 'aeiou' || name[i] === 'AEIOU') {
        vowels.push(name[i]);
    }
}
let len = vowels.length;
console.log(`The vowels in string is ${len}`);
}
stringtest();