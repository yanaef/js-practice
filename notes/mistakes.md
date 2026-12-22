indexOf не нашел -> -1
includes -> true/false
в reduce первый параметр это копилка, второй параметр то, что считаем .reduce((total,order)=> total + order.sum, 0)
Math.max() на пустом массиве дает  -Infinity

Если нужно сделать функцию, которая проверяется длинну пароля, то нужно проверять password.trim().length, .trim() убирать пробелы в начале и в конце строки

Длину считаю в одном месте и кладу в коробку, которые далее использую
const length = password.trim().length;


