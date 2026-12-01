(() => {
    const arr = [1, 2, 3, 4, 5, 6];

    arr.splice(3, 0, 7);        // insert 7 after 3
    arr.splice(arr.indexOf(5), 1); // remove 5

    console.log(arr); // [1, 2, 3, 7, 4, 6]
})();