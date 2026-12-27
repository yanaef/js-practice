// reverseString(str): возвращает строку наоборот, через цикл for;
function reverseString(str) {
    let result = "";
    for(let i = str.length - 1; i >=0; i--){
        result = result + str[i];
    } 
return result;
}

console.log(reverseString("hello"));
console.log(reverseString(""));

//countEven(numbers): сколько в массиве чётных чисел;
function countEven(numbers) {
    let count = 0;
    for( let i = 0; i < numbers.length; i++){
        if(numbers[i]%2===0){
            count = count + 1;
        }
    }
    return count;
}

console.log (countEven([1,2,4,6,7]));

function countEven2(numbers) {
    let count = 0;
    for(const number of numbers){
        if(number%2===0){
            count = count + 1;
        }
    }
    return count;
}

console.log(countEven2([2,8,20,12]))
console.log(countEven2([]))


//findMax(numbers): самое большое число через цикл, без Math.max.
function findMax(numbers) {
    let maxNumber = -Infinity;
    for(const number of numbers) {
        if (number > maxNumber) {
            maxNumber = number;
        }
    }
    return maxNumber;
}

console.log(findMax([1,3,5]));
console.log(findMax([-5, -2]));
console.log(findMax([]));

function countVowels(str){
    let count = 0
    for(let i = 0; i < str.length; i++) {
        if('aeiou'.includes(str[i].toLowerCase())){
            count++;
        }      
    }
    return count;
}

console.log(countVowels('banana'));
console.log(countVowels('sky'));
console.log(countVowels(''));

function longestWord(words) {
    let maxLetters = "";
    for(const word of words){
        if(word.length > maxLetters.length){
            maxLetters = word;
        }
    } 
    return maxLetters;
}

console.log(longestWord(["кот", "жираф", "ёж"]));
console.log(longestWord([]));