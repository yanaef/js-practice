const a = [1, 2, 3];
const b = [... a, 4];

console.log(a);
console.log(b);

const c = [...a, ...b];
console.log(c);

const product = { title: "Лампа", price: 700 };
const product2 = {...product, price: 600};
console.log(product);
console.log(product2);

