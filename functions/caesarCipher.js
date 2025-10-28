export default function caesarCipher(str, shiftFactor) {
	let encryptedStr = "";

	for (let char of str) {
		let unicodeValue = char.charCodeAt(0);

		if (char >= "a" && char <= "z") {
			unicodeValue += shiftFactor;
			if (unicodeValue > "z".charCodeAt(0)) {
				unicodeValue -= 26; // wrap around 'z' -> 'a'
			}
		} else if (char >= "A" && char <= "Z") {
			unicodeValue += shiftFactor;
			if (unicodeValue > "Z".charCodeAt(0)) {
				unicodeValue -= 26; // wrap around 'Z' -> 'A'
			}
		}
		encryptedStr += String.fromCharCode(unicodeValue);
	}

	return encryptedStr;
}

// console.log(caesarCipher("hello", 3));
