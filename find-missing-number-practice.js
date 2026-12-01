((sendstring,recievestring) => {
const sendWrods = sendstring.split(' ');
const reciewdWords = recievestring.split(' ');
const missing = [];
console.log(sendWrods);
console.log(reciewdWords);
for(let i =0; i< sendWrods.length;i++) {
    if(!reciewdWords.includes(sendWrods[i])) {
        missing.push(sendWrods[i]);
    }
}
console.log(missing);

})("I am imran ali", "am ali");
