import captalize from "../functions/capitalize";

test("Capitalize first letter of given string", () => {
	expect(captalize("abcd")).toBe("Abcd");
	expect(captalize("")).toBe("");
	expect(captalize("capitalize")).toBe("Capitalize");
});
