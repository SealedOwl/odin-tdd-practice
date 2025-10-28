import calculator from "../functions/calculator";

test("Calculator basic calculator", () => {
	expect(calculator.add(2, 3)).toBe(5);
	expect(calculator.subtract(2, 3)).toBe(-1);
	expect(calculator.multiply(2, 3)).toBe(6);
	expect(calculator.divide(6, 3)).toBe(2);
	expect(calculator.divide(0, 0)).toBeNaN();
	expect(calculator.divide(2, 0)).toBe(Infinity);
	expect(calculator.divide(-2, 0)).toBe(-Infinity);
	expect(calculator.divide(0, 2)).toBe(0);
	expect(calculator.divide(0, -2)).toBe(-0);
	expect(calculator.divide(10, -2)).toBe(-5);
});
