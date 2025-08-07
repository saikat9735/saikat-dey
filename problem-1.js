class Calculator {
    constructor(a, b, operation) {
        this.a = Number(a);
        this.b = Number(b);
        this.operation = operation;
    }

    calculate() {
        switch (this.operation) {
            case 'add':
                return this.a + this.b;
            case 'subtract':
                return this.a - this.b;
            case 'multiply':
                return this.a * this.b;
            case 'divide':
                if (this.b === 0) {
                    throw new Error("Division by zero is not allowed.");
                }
                return this.a / this.b;
            default:
                throw new Error("Invalid operation type.");
        }
    }
}

// Example usage:
const calc1 = new Calculator(10.5, 2.5, 'add');
console.log(calc1.calculate()); // Output: 13

const calc2 = new Calculator(10.5, 2.5, 'divide');
console.log(calc2.calculate()); // Output: