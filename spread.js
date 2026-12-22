const a = [1, 2, 3];
const b = [...a, 4];

console.log(a);
console.log(b);

const c = [...a, ...b];
console.log(c);

const product = { title: "Лампа", price: 700 };
const product2 = { ...product, price: 600 };
console.log(product);
console.log(product2);

const user = { name: "Аня", address: { city: "Москва" } };
const copy = { ...user, address: { ...user.address } };

copy.address.city = "Тула";
console.log(user.address.city);
console.log(copy.address.city);

const cars = [
    {model: "Лада", year: 2015 },
     {model: "Киа", year: 2020 },
];
const safeCopy = cars.map(car => ({...car}));

safeCopy[1].year = 1;
console.log(safeCopy[1].year);
console.log(cars[1].year);

const orders = [
    { id: 1, customer: "Ольга", sum: 1200, paid: true },
    { id: 2, customer: "Иван", sum: 300, paid: false },
    { id: 3, customer: "Мария", sum: 4500, paid: true },
    { id: 4, customer: "Павел", sum: 800, paid: true }
];

const best = orders.reduce((top, order)=> top > order.sum, 0);
console.log(best);

for ( {customer, sum} of orders){
    console.log(customer,":",sum );
}

const newCopy = {...orders[1], paid:true };
console.log(orders[1].paid);
console.log(newCopy.paid);

const found3 = orders.find(order => order.id ===3);
console.log(found3.customer);

const found9 = orders.find(order => order.id ===9);
if(found9){
    console.log(found9.customer);
}else{
    console.log('заказ не найден');
}

function isPasswordValid(password) {
    const length = password.trim().length;
    return length >= 8 && length <=20 ;
}

console.log(isPasswordValid("1234567"));
console.log(isPasswordValid("12345678"));
console.log(isPasswordValid("f".repeat(20)));
console.log(isPasswordValid("f".repeat(21)));
console.log(isPasswordValid(""));
console.log(isPasswordValid("        "));