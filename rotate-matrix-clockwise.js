function rotateMatrixPure(matrix) {
    const n = matrix.length;
    // Create a new empty n x n matrix
    const rotated = Array.from({ length: n }, () => Array(n));

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            rotated[j][n - 1 - i] = matrix[i][j];
        }
    }

    return rotated;
}
// --- Example Usage ---
const originalMatrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

console.log("Original Matrix:");
console.table(originalMatrix);

const rotatedMatrix = rotateMatrixPure(originalMatrix);

console.log("Rotated 90 Degrees Clockwise:");
console.table(rotatedMatrix);