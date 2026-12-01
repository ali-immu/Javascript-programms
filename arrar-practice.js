((...arr) => {
    const merged = arr.flat(Infinity);
    console.log(merged);
    
})([1,2,3],[4,5,6],[7,,8,9,10,[0,12,14]]);

const reversedArray = () => {
    const arr = [1,2,3,4,5,6];
let left = 0;
let right = arr.length-1;
while(left<right) {
    let temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;
    left++;
right--;
}
console.log("arr is",arr);

}
reversedArray();




const largestarray = () => {
    let arr = [77,2,3,4,5,600,1,0,-1,2222];
    let largest = arr[0];
    for(let i=0;i<=arr.length;i++) {
        if(largest > arr[i]) {
            largest = arr[i];
        }
        if(arr[i] < 0) {
            console.log("Negative numbers hai bhai")
        }
        if(arr[i] >=1000) {
            console.log("hazar se bada hai bhai");
            
        }
    }
    console.log(`Smallest number is : ${largest}`);
    console.log(arr.splice(5,2));
    
}
largestarray();


function frequency() {
    let string="imran ali";
    let freq={};
    for(let fre of string) {
        freq[fre] = (freq[fre] || 0) + 1;
    }
    console.log(freq);
    
}
frequency();