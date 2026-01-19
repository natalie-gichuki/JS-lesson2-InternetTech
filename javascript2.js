let x2 = 5;
let y2 = "10";
let result3 = x2 + y2;
let result4 = x2 * y2;

console.log("Result of addition (x + y):", result3);
console.log("Result of multiplication (x * y):", result4);

let name1 = "Alice";
let name2 = "Bob";
let fullName = name1 + name2;

let myName = "Natalie";
let myAge = 18;
let canCode2 = true;
let aboutMe = "My name is " + myName + "I am " + myAge + "years old and it is " + canCode2 + " that I can code.";
let aboutMe2 = `My name is ${myName}. I am ${myAge} years old and it is ${canCode2} that I can code.`;

// ----------------------- Browser Console ---------------------------------
let a = null;
typeof a
'object'
null == undefined
//true
5 == "5"
//true
5 === "5"
//false
let x3 = null
let y3
x3 == y3
//true

let no1 = 4 
let no2 = "6"
let result1 = no1 + no2
let result2 = no1 + no2
typeof no1
//'number'
typeof no2
//'string'
let result = no1 + no2

let name = 'Natalie'
let age = 18
let canCode = true
let intro = `My name is ${name}, I am ${age} years old and it is ${canCode} that I can Code.`
undefined
console.log(intro)
// My name is Natalie, I am 18 years old and it is true that I can Cod

let x4 = 5
let y4 = 10
let z = y4 + x4
let w = y4 * x4

console.log(z)
// 15
console.log(w)
// 50

let x5 = 5
let y5 = '5'
x5 == y5
//true
x5 === y5
// false


let x7 = 5
let y7 = true
x7 == y7
// false
x7 === y7
// false


let x = 0
let y = false
x == y
// true
x === y
// false


let arr = ["I am", 12 , true];
typeof(arr[0])
//'string'
typeof(arr[1])
//'number'
typeof(arr[2])
//'boolean'


cars = ['audi', 'BMW', 'Ford'];
//(3) ['audi', 'BMW', 'Ford']
cars[-1] = "Hyundai"
//'Hyundai'
cars
//(3) ['audi', 'BMW', 'Ford', -1: 'Hyundai']
cars[10] = "Honda"
//'Honda'
cars
//(11) ['audi', 'BMW', 'Ford', empty × 7, 'Honda', -1: 'Hyundai']
cars.length
//11
cars[6] = "Mazda"
cars[2] = "Lamborghini"
cars[8] = "Toyota"
cars[5] = "Nissan"

cars
//(11) ['audi', 'BMW', 'Lamborghini', empty × 2, 'Nissan', 'Mazda', empty, 'Toyota', empty, 'Honda', -1: 'Hyundai']
console.log(cars[6])
// Mazda
