function validateCode(code) {
    code = code.trim();

    if (code.length !== 8) {
        return "Invalid Format";
    }

    const course = code.slice(0, 2);
    if ((course !== "JS" && course !== "CS") || code[2] !== "-" || code[6] !== "-") {
        return "Invalid Format";
    }

    const serial = code.slice(3, 6);
    if (serial === "000") {
        return "Invalid Format";
    }

    if (code[3] < "0" || code[3] > "9" ||
        code[4] < "0" || code[4] > "9" ||
        code[5] < "0" || code[5] > "9" ||
        code[7] < "0" || code[7] > "9") {
        return "Invalid Format";
    }

    const expectedDigit = (Number(code[3]) + Number(code[4]) * 2 + Number(code[5]) * 3) % 10;
    if (Number(code[7]) !== expectedDigit) {
        return "Invalid Check Digit";
    }

    return "Valid";
}

console.log(validateCode("JS-482-6"));
console.log(validateCode(" CS-123-4 "));
console.log(validateCode("JS-007-1"));
console.log(validateCode("JS-482-9"));
console.log(validateCode("IT-482-6"));
console.log(validateCode("JS-000-0"));
console.log(validateCode("JS-4A2-6"));
console.log(validateCode("JS482-6"));
console.log(validateCode("js-482-6"));
console.log(validateCode("JS-482-X"));
