
// ===
// == 
// !==  тескери иштейт 


// console.log(40 == "40")

// console.log(40 !== 40)

// console.log(20 == "20")

// console.log(20 == "20")


// let = 20 

// if (num = 20) {
//     console.log(true);
// }else {
//     console.log(false);
// }



// let name = "Marles"

// if (name === "Marles") {
//     console.log(true)
// } else {
//     console.log(false); 
// }

// || or
// && and 
// ! also teskery

// let age = 20
// let name = "Bakai"

// if (age === 10 && name === "Bakai") {
//     console.log(true);
// }else if (age === 20 && name === "bak") {
//     console.log("tuura");
// }else if (age === 20 && name === "Bakai") {
//     console.log("malades");

// }else {
//     console.log(false); 
// }


// Понедельник Вторник Среда Четверг Пятница Суббота Воскресенье

// let day = "Воскресенье";

// if (day === "Понедельник") {
//     console.log("Понедельник");
// } else if (day === "Вторник") {
//     console.log("Вторник");   
// } else if (day === "Среда") {
//     console.log("Среда");   
// } else if (day === "Четверг") {
//     console.log("Четверг");   
// } else if (day === "Пятница") {
//     console.log("Пятница");   
// } else if (day === "Суббота") {
//     console.log("Суббота");   
// }else if (day === "Воскресенье") {
//    console.log("Воскресенье");   
// }



// > < >= <=
// n % 2 === 0
// n % 2 !== 0

// let = i = "it";

// switch (i) {
//     case "it":
//         document.writeln("bakai")
//         break;
//     case b:
//         document.writeln(i)
//         break;
//     default:
//         console.log(false)
//         break;
// }

//! ternarnyi operator 

// let age = 18

// let res = age === 18 ? "18 age" : "error"
// console.log(res);




// Создай переменную userName = "Алия".
// Выведи в консоль значение и тип данных (typeof).

let userName = "Alya"
console.log(userName);
console.log(typeof userName);


// // Создай переменную age = 19.
// // Выведи тип данных.

let age = 19
console.log(typeof age);


// // Создай переменную isStudent = true.
// // Выведи значение жана тип данных.

let isStudent = true
console.log(isStudent);
console.log(typeof isStudent);


// // Создай переменную car = null.
// // Выведи тип данных жана түшүндүр, эмне үчүн object чыгат.

let car = null
console.log(typeof car);

// Создай переменную city;
// Выведи тип данных (typeof city).

let city;
console.log(typeof city);



// Создай переменную age = 18.
// Если age >= 18, выведи "Совершеннолетний", иначе "Несовершеннолетний".

let ageN = 18

if (ageN >= 18) {
    console.log("Совершеннолетний");
}else {
    console.log("Несовершеннолетний");
}

//  Задача 2. Проверка пароля
// Создай переменную password = "1234".
// Если пароль равен "1234", выведи "Доступ разрешён", иначе "Неверный пароль".

let password = "1234"

if (password === "1234") {
    console.log("Доступ разрешён");
}else {
    console.log("Неверный пароль");
}

// Задача 4. Положительное число
// Создай number = -5.
// Если число положительное — "Положительное", если отрицательное — "Отрицательное", "Ноль".

let number = -5

if (number > 0) {
    console.log("Положительное");   
} else if (number < 0) {
    console.log("Отрицательное");   
} else {
    console.log("Ноль");
    
}

//  Задача 5. Проверка температуры
// Создай temp = 30.
// Если больше 25 — "Жарко", если меньше 10 — "Холодно", иначе "Нормально".

let temp = 30

if (temp > 25) {
    console.log("Жарко");    
} else if (temp < 10) {
    console.log("Холодно");   
} else {
    console.log("Нормально");    
}

// Задача 7. Проверка логина
// Создай login = "admin".
// Если логин "admin", выведи "Добро пожаловать!", иначе "Нет доступа".

let login = "admin"

if (login === "admin") {
    console.log("Добро пожаловать!");  
}else {
    console.log("Нет доступа");    
}

// Задача 10. Сравнение двух чисел

// Создай a = 10, b = 20.
// Если a > b — "a больше",
// если b > a — "b больше",
// иначе "Равны".


let a = 10
let b = 20

if (a > b) {
    console.log("a больше");   
} else if (b > a) {
    console.log("b больше");  
} else {
    console.log( "Равны");   
}



//todo Задание 3
// Создайте переменную number с числовым значением.

// Напишите код, который проверяет является ли содержимое number равным 23, и выводит в консоль:

// Верно
// если же number не равен 23 выведите в консоль:

// Неверно

let numberN = 23

if (numberN === 23) {
    console.log("Верно"); 
} else {
    console.log("Неверно"); 
}

//todo Задание 5
// Создайте переменную number с числовым значением.
// Если number больше нуля и меньше 5-ти выведите в консоль:

// Верно
// иначе выведите:

// Неверно

let numberM = 4

if (numberM > 0 && numberM < 5) {
    console.log("Верно");
} else {
    console.log("Неверно");   
}


// Задание 11
// Создайте переменные userName и password.

// Проверьте хранится ли в переменной userName значение "ivan", а в переменной password значение 333.

// Если значения верные, вывести в консоль:

// "Добро пожаловать"
// в противном случае:

// Пользователь не найден

let userNamem = "ivan"
let password2 = 333

if (userNamem === "ivan" && password2 === 333) {
    console.log("Добро пожаловать");  
} else {
    console.log("Пользователь не найден");   
}


// Создайте переменную num с числом. Выведите квадрат этого числа.
// Например:

// let num = 5
// Вывод:

// 25

let num = 5
console.log(num ** 2);


// Создайте 2 переменные str1 и str2 со строками. Склейте значение этих двух
// переменных и выведите на экран значение
// Например:

// let str1 = 'Hello';
// let str2 = 'Mirbek';
// Вывод:

// "Hello, Mirbek!"

let str1 = "Hello"
let str2 = "Mirbek"

let result = str1 + ',' + str2 + '!'
console.log(result);


// Создайте переменную userName и присвойте ей значение "Kubat"
// Создайте переменную userLastName и присвойте ей значение "Abdrahmanov"
// Выведите в консоль:

// "Kubat Abdrahmanov"

let userName2 = "Kubat"
let userLastName = "Abdrahmanov"

console.log(userName2 + " " + userLastName);

// Создайте 4 переменных num1, num2, num3, num4 и присвойте им числовые значения
// Затем посчитайте среднее значение этих чисел и выведите в консоль
// Например:

// let num1 = 10
// let num2 = 15
// let num3 = 9
// let num4 = 13
// Вывод:

// 11.75

let num1 = 10
let num2 = 15
let num3 = 9
let num4 = 13

let average = (num1 + num2 + num3 + num4) / 4
console.log(average);

// Создайте переменную userName и присвойте ей значение null
// Выведите тип данных этой переменной

let userName3 = null
console.log(typeof userName3);


// Создайте две переменные, в первой будет строковый тип данных и
// назовите её myStr, а во второй числовой и назовите её myNum,
// затем сложите эти две переменные.

// Пример ввода:

// let myStr = '10'
// let myNum = 10
// Пример вывода в консоль:

// 20

let myStr = '10'
let myNum = 10

let result2 = Number(myStr) + myNum

console.log(result2);


// Создайте две переменные firstWord, secondWord с типом данных строка.
// Сложите длинну строк двух переменных и выведите в консоль сумму.

// Пример ввода:

// let firstWord = 'Hello'
// let secondWord = 'World'
// длина строки 'Hello' - 5, длина строки 'World' также 5
// Пример вывода в консоль:

// 10

let firstWord = 'Hello'
let secondWord = 'World'

let totalLength = firstWord.length + secondWord.length
console.log(totalLength);
