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

//Получите: а) названия книг в наличии; б) книгу дешевле 10; в) сумму всех цен через reduce.
const books = [
  { title: "Дюна", price: 15, inStock: true },
  { title: "Эмма", price: 9, inStock: false },
  { title: "Идиот", price: 12, inStock: true },
];

const booksInStock = books.filter(book => book.inStock === true).map(book => book.title);
console.log(booksInStock);

const cheapBook = books.find(book => book.price < 10);
console.log(cheapBook);

const totalPrice = books.reduce((total, book) => book.price + total, 0);
console.log(totalPrice);

function isAgeValid(age) {
    return age >= 18 && age <= 65;
}
check("Возраст 17 не подходит", isAgeValid(17), false);
check("Возраст 18 подходит", isAgeValid(18), true);
check("Возраст 65 подходит", isAgeValid(65), true);
check("Возраст 66 не подходит", isAgeValid(66), false);
check("0", isAgeValid(0), false);
check("Отрицательный возраст не подходит", isAgeValid(-19), false);