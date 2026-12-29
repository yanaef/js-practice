import { isPasswordValid, isAgeValid } from './validators.mjs'

function check(name, actual, expected){
    console.log(actual === expected ? "Ok" : "FAIL", name)
}

check("7 символов", isPasswordValid("1234567"), false);
check("8 символов", isPasswordValid("12345678"), true);
check("20 символов", isPasswordValid("1".repeat(20)), true);
check("21 символов", isPasswordValid("3".repeat(21)), false);
check("Пустая строка", isPasswordValid(""), false);
check("Пробелы 8", isPasswordValid("        "), false);


check("Возраст 17 не подходит", isAgeValid(17), false);
check("Возраст 18 подходит", isAgeValid(18), true);
check("Возраст 65 подходит", isAgeValid(65), true);
check("Возраст 66 не подходит", isAgeValid(66), false);
check("0", isAgeValid(0), false);
check("Отрицательный возраст не подходит", isAgeValid(-19), false);