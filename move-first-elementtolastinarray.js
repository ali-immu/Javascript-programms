(() => {
    const arr = [12,3,4,5,6,7,8,9,10]
    let k = 3;
    const sliced = arr.slice(k).concat(arr.slice(0,k));
    console.log(sliced);
    
})();