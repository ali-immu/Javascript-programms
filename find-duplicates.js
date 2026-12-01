const arr = [1, 2, 3, 4, 5, 5, 3, 1];
function findduplicates(arr){
    const seen = new Set();
    const duplicates = new Set();
    for(const a of arr) {
        if(seen.has(a)) {
            duplicates.add(a);
        } else {
            seen.add(a);
        }
    }
    // arr = [1,2,3,4,5,5,3,1];
    return [...duplicates];
    // return [...seen];
}
console.log(findduplicates([1,2,3,4,5,3,10,12,10]));

