(() => {
    let arr = [1, 2, 3, 4, 5];
    let first = -Infinity;
    let second = -Infinity;
    for(let a of arr) {
        if( a > first) {
            second = first;
            first = a;
        } else if( a > second) {
            second = a;
        }
    }
    console.log(second);
})();