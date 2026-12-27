function check(name, actual, expected){
    console.log(actual === expected ? "Ok" : "FAIL", name)
}

function isPasswordValid(password) {
    const length = password.trim().length;
    return length >= 8 && length <=20 ;
}

check("7 символов", isPasswordValid("1234567"), false);
check("8 символов", isPasswordValid("12345678"), true);
check("20 символов", isPasswordValid("1".repeat(20)), true);
check("21 символов", isPasswordValid("3".repeat(21)), false);
check("Пустая строка", isPasswordValid(""), false);
check("Пробелы 8", isPasswordValid("        "), false);