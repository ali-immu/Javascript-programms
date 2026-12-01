(() => {
    // let number = prompt("Enter the number to find fibbanocci number");
    let number = 10;
    let parsedNumber = parseInt(number,10);
    let fib1 = 0;
    let fib2 = 1;
    let series = [fib1,fib2];

    for(let i =2 ;i<=parsedNumber;i++) {
        fib3 = fib1 + fib2;
        series.push(fib3);
        fib1 = fib2;
        fib2 = fib3;

    }
    console.log(series);
})();