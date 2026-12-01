function findrepeatingelements() {
let arr = [1,2,3,4,5,2,1,5,0,0];
// console.log(arr)
 let result = arr.filter((value,index,array) => {
return array.indexOf(value) !== index;
})
console.log(result)
}
findrepeatingelements();