function generateSeries(a) {
    const result = [];
    for (let i = 0; i < a; i++) {
        result.push(2 * i + 1);
    }
    return result.join(', ');
}

// Example usage:
const a = 4; // You can change this value for different inputs
console.log(generateSeries(a)); // Output: 1,