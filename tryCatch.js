const product = { title: "Лампа", price: 700,  };

try {
    console.log(product.color.length);
} catch(error) {
    console.log("цвет не задан");
}
console.log("конец");

function checkAge(age) {
    if (age < 18 || age > 60) {
        throw new Error ("Возраст вне диапазона");
    }
        return age;
} 

for(const age of [17, 18, 61]){
    try {
    console.log(checkAge(age));
} catch(error) {
    console.log(error.message);
    }
}


