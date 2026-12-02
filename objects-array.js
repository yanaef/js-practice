const products = [
    {title: "Ноутбук", price: 50000},
    {title: "Мышка", price: 1000},
    {title: "Чехол", price: 500}
];

// Выведите название второго товара (должна быть Мышка) по номеру.
console.log(products[1].title);

// Через for...of выведите название и цену каждого товара.
for(const product of products){
    console.log(product.title, product.price);
}

// Через for...of посчитайте сумму всех цен. Должно получиться 51500.
let total = 0;
for(const product of products){
   total = total + product.price;
}
console.log(total);

const totalPrice = products.reduce((sum, product) => sum + product.price, 0);
console.log(totalPrice);

// Через filter оставьте товары дороже 700 и выведите их количество.
console.log(products.filter(product => product.price > 700).length);

const titles = products.map(product => product.title);
console.log(titles);

const prices = products.map(product => product.price);
console.log(prices);

const result = products
    .filter(product => product.price > 500)
    .map(product => product.title);

console.log(result);

products.push({title: "Кабель", price: 600});
console.log(products);

products.push({title: "Товар700", price: 700});
products.push({title: "Товар701", price: 701});

const result2 = products
    .filter(product => product.price > 700)
    .map(product => product.title);
   
console.log(result2);

const numbers = [3, 7, 10, 5];
const totalSum = numbers.reduce((sum, number)=> sum + number, 0);
console.log(totalSum);

const maxPrice = products.reduce((max, product) => Math.max(max, product.price), 0)
console.log(maxPrice);