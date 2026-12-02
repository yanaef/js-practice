const products = [
    {title: "Ноутбук", price: 50000},
    {title: "Мышка", price: 1000},
    {title: "Чехол", price: 500}
];

const order = { id: 5, total: 1000, status: "оплачен" };
const {id, status } = order;
console.log(id, status); 

const { total } = order;
console.log(total * 2);

const { color } = order;
console.log(color);

for (const { title, price } of products){
    console.log(title, price);
}