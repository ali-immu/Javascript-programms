function sockMerchantMultiple(...arrays) {
    // Combine all arrays into one using the spread operator
    const allSocks = [...arrays.flat(Infinity)]; // or [].concat(...arrays)
    
    const colors = new Set();
    let pairs = 0;

    for (const sock of allSocks) {
        if (colors.has(sock)) {
            pairs++;
            colors.delete(sock);
        } else {
            colors.add(sock);
        }
    }

    return pairs;
}

// Example usage with multiple arrays:
const drawer1 = [10, 20, 20, 10];
const drawer2 = [30, 10, 20, 30];
const drawer3 = [10, 20, 30, 50];

console.log(sockMerchantMultiple(drawer1, drawer2, drawer3)); 
// Combines them all into: [10, 20, 20, 10, 30, 10, 20, 30, 10, 20, 30] and calculates total pairs