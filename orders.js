const orders = [
  { id: 1, customer: "Ольга", sum: 1200, paid: true },
  { id: 2, customer: "Иван", sum: 300, paid: false },
  { id: 3, customer: "Мария", sum: 4500, paid: true },
  { id: 4, customer: "Павел", sum: 800, paid: true },
];

const customers = orders
  .filter((order) => order.sum > 1000 && order.paid === true)
  .map((order) => order.customer);
console.log(customers);

const paidTotal = orders
.filter(order => order.paid === true)
.reduce((total,order)=> total + order.sum, 0);
console.log(paidTotal);

orders.push({ id: 5, customer: "Ян", sum: 9000, paid: false });

const maxSum = Math.max(...orders.map(order => order.sum));
console.log(maxSum);

const maxSum2 = orders.reduce((total, order)=> Math.max(total, order.sum), 0);
console.log(maxSum2);

Math.max(...[])
