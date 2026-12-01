function factorialbigint(n) {
    const bigN = BigInt(n);
    if ( bigN < 0n) {
        console.log("Factorial of negative number is not possible");
    } else if (bigN === 0n || bigN === 1n) {
        return BigInt(1);
    } else {
        let result = BigInt(1);
        for (let i = 2n; i <=bigN;i++) {
            result*=BigInt(i);
        }
        return result;
    }
}
console.log(factorialbigint(100));
console.log(factorialbigint(0));
console.log(factorialbigint(1));
console.log(factorialbigint(-9));

