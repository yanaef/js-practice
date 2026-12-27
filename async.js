function makeCoffee() { // в данной функции создаю Promise, а  именно сделать coffee
    return new Promise ((resolve) => 
        setTimeout(() => {
            resolve('Кофе готов');
        }, 3000));
};

async function orderCoffee() {
    console.log("Заказываю кофе");
    const result = await makeCoffee();
    console.log(result);
    console.log('Пью кофе');
}

orderCoffee()

function getUser() {
    return  new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                name: "Алексей",
                age:25,
                city: "Amsterdam"
            }), 2000 }
        )}
    )
}

async function showUser() {
    const user = await getUser();
    console.log(user);
}

showUser()

function getProducts() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { name: "iPhone", price: 1000 },
                { name: "MacBook", price: 2000 },
                { name: "iPad", price: 800 }
            ]);
        }, 2000);
    });
}


async function showProducts() {
        try {
            const products = await getProducts();
            for(const product of products ){
            console.log(product.name, "-" ,product.price);
        }
    } catch(error) {
        console.log("Ошибка:", error)
        }
}

showProducts()


function loginUser(username, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(username === "admin" && password ==="12345") {
                resolve ({
                    username: "admin",
                    message: "Добро пожаловать!"
                })
            } else {
                reject (new Error ('Неверный пароль'))
            }
        }, 2000);

    })
}

async function login() {
    try {
        const success = await loginUser("admin", "123456");
        console.log(success);
    } catch(error){
        console.log(error.stack);
    }
}

login();

async function getUser(){
    try{
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await response.json();
if(response.ok){
    for(const user of users){
        console.log(user.name);
            } 
        } 
    }
catch(error){
    console.log(error.message);
    }
}

getUser()

function wait(ms, text) {
    return new Promise((resolve) => {
        setTimeout(() => resolve(text), ms);
    })
}

async function breakfast(){
    console.log("начинаю");
    const order = await wait(1000, "кофе");
    console.log(order);
    const order2 = await wait(500, "тост");
    console.log(order2);
    console.log("Завтрак готов");
}

breakfast();

async function showUser() {
    try{
    const response = await fetch("https://takogo-saita-net.invalid/users/1");
    console.log(response.status)
    if (!response.ok) {
        throw new Error(`Ошибка запроса: ${response.status}`);
    }
    const user = await response.json();
    console.log(user.name, user.email, user.address.city);
    } catch (error){
    console.log(error);
    }
}

showUser();