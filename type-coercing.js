console.log([] == []); // return false
// console.log([] === []); // This condition will always return 'false' since JavaScript compares objects by reference, not value.
// console.log({} === {}); // This condition will always return 'false' since JavaScript compares objects by reference, not value.
console.log({} == {}); // return false
console.log(0.1+0.2 === 0.3); // return false
console.log(0.1+0.2 == 0.3); // return false
console.log(1 === 1); // return true because it type is number and value is also same
console.log(1 == 1); // this also return true because it compare only values not type
console.log(typeof(null)) // returns object
console.log(typeof(undefined)); // return undefined
console.log(4 + true); // return 5 because true is coerced to 1
console.log(4 + false); // returns 4 because false will be coerced to 0
console.log(4 + 4 + "imran"); // return 8imran
console.log("ali" + 4 + 4);//return ali44
console.log(4 + "4"); //return 44
console.log(4 + 4); // return 8
console.log(4 - "-2"); //return 6 because 4-(-2) = 4 + 2 = 6
console.log("5"-"2"); // return 3 convert string to number
console.log("10" * "2"); //return 20
console.log("8" / "2"); return 4
console.log(NaN == NaN); // false because NaN is not equal to anything, including itself
console.log(NaN === NaN); // false because NaN is not equal to anything, including itself

const set = new Set();
const set2 = new Set();
set.add(NaN);
set2.add(NaN);
console.log(set === set2);
set.add(NaN);
set.add(NaN);
console.log(set.has(NaN)); // true because Set considers NaN to be the same as NaN
console.log(set.size); // 1
console.log(set + set2); // NaN because Set is not a number, so the + operator will coerce it to NaN














