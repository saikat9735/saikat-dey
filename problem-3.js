function generateOddSeries(a) {
    const result = [];
    // If a is odd, generate a odd numbers; if even, generate (a-1) odd numbers
    const count = a % 2 === 0 ? a - 1 : a;
    for (let i = 0; i < count; i++) {
        result.push(2 * i + 1);
    }
    return result.join(', ');
}

// Example usage:
console.log(generateOddSeries(1)); // Output: 1
console.log(generateOddSeries(2)); // Output: 1
console.log(generateOddSeries(3)); // Output: 1, 3, 5
console.log(generateOddSeries(4)); // Output: 1, 3, 5
console.log(generateOddSeries(5)); // Output: 1, 3, 5, 7, 9
console.log(generateOddSeries(6)); // Output: 1, 3, 5,