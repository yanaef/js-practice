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