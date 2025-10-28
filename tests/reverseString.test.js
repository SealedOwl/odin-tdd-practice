import reverseString from "../functions/reverseString";

test("Reverse a given string", () => {
	expect(reverseString("abcd")).toBe("dcba");
	expect(reverseString("car")).toBe("rac");
});
