function toCapitalise(str) {
let result = "";
let firstCapitalise = true;

for(let i = 0 ; i<= str.length;i++) {
    let char = str[i];
    if(char === '_') {
        result += " ";
        firstCapitalise = true;
    } else if(firstCapitalise) {
        result+=char.toUpperCase();
        firstCapitalise = false;
    } else {
        result+=char;
    }
}
return result;
}
let res = toCapitalise(this_is_snake_text);
console.log(res);