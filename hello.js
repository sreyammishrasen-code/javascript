// console.log("Hello World")
// let StudentAge=12;
// let StudentMark=96;
// let StudentName="Sreyam";
// console.log(StudentAge, StudentMark, StudentName)
// const country = "usa" // console.log(country) 

// // studentName tostalMarks - camel case 
//  // student_name - snake case 
//  //  StudentName - pascal case 

//  //Data types in javascript - tells about what kind of data a 
//  // variable stores 
//  // primitives - Number, String, Boolean, Null, Undefined, Symbol

//  // Number let count = 25; 
//  //  boolean - stores true or false let isStudent = true;
//  //  undefined - a variable that has been declared but not 
//  // assigned a value let customerAge; customerAge = 30; console.log(customerAge)
//  //  undefined 
//  //  null - empty value let data = null; data = "something" console.log(data)
//  //   non-primitives - Object, Array, Function 
//  //  object - stores key-value pairs let student = { name: "john", 
// //  // name is a key and john is a value age: 20, city: "new york", isStudent: true } console.log(student) console.log(student.name)
// //  // let objectName = {
// //  // key1: "value", 
// //  // key2: 39, 
// //  // key3: function() {} 
// //  // } 
// //  // Array let fruits = ["apple", "banana", "mango"] console.log(fruits) let arr = [1, "true", true, null] console.log(arr)
// //  let arr = ["apple", 1, false]

// // console.log(arr[0], arr[1])

// // // operators
// // // + - * / %

// // let a=12;
// // let b=50;
// // console.log(a+b, a-b, a*b, a/b, a%b)
// // console.log("Star12321312313")

// // //3/15/26
// // // console.log("hello world")

// // // variables in javascript - is a container to store data
// // // 3ways to declare a variable in javascript 
// // // 1. var
// // // 2. let - value can change, recommended to use
// // // 3. const - value cannot change

// // // var name = "alex" 
// // // console.log(name)

// // // let age = 25
// // // let city = "new york"
// // // console.log(age)
// // // console.log(city)
// // // age = 30
// // // console.log(age)

// // // const country = "usa"
// // // console.log(country)
// // // country = "canada" 
// // // console.log(country) 

// // // rules to declare a variable

// // // 1age = 24 // cannot start with a number
// // // let class

// // // age 
// // // studentName totalMarks - camel case
// // // student_name - snake case
// // // StudentName - pascal case

// // // Data types in javascript - tells about what kind of data a variable stores

// // // primitives - Number, String, Boolean, Null, Undefined, Symbol

// // // Number 
// // let count = 25;

// // // boolean - stores true or false
// // let isStudent = true;

// // // undefined - a variable that has been declared but not assigned a value
// // let customerAge;
// // customerAge = 30;
// // // console.log(customerAge) // undefined

// // // null - empty value
// // let data = null;
// // data = "something"
// // // console.log(data) // null

// // // non-primitives - Object, Array, Function

// // // object - stores key-value pairs

// // let student = {
// //     name: "john", // name is a key and john is a value
// //     age: 20,
// //     city: "new york",
// //     isStudent: true
// // }
// // // console.log(student)
// // // console.log(student.name)

// // // let objectName = {
// // //     key1: "value",
// // //     key2: 39,
// // //     key3: function() {}
// // // }

// // // Array
// // let fruits = ["apple", "banana", "mango"]
// // // console.log(fruits)

// // let arr = [1, "true", true, null]
// // // console.log(arr)

// // // comparsion operators

// // // == -> checks the value only
// // let a = 5;
// // let b = '5';

// // // console.log(a == b)

// // // === -> checks the value as well as the data type
// // // console.log(a === b)

// // // != -> checks if two values are not equal
// // // console.log(a != b)

// // // !== -> checks if two values are not equal or not of the same data type
// // // console.log(a !== b)

// // // > < >= <=
// // a = 10;
// // b = 20;

// // // console.log(a > b) // false
// // // console.log(a < b) // true
// // // console.log(a >= b) // false
// // // console.log(a <= b) // true

// // // logical operators 
// // // && - both conditions true
// // let x = 10;
// // // console.log(x > 7 && x > 20)

// // // || - any condition true 
// // // console.log(x > 7 || x > 20)

// // // Assignment operators 
// // // =
// // x += 5; // x = x + 5
// // // console.log(x)

// // let p = 16;
// // let q = 19;

// // // console.log(p >= 16 && q <= 19 || p == q)
// // // conditional statements

// // // if if-else else

// // let age = 40;

// // if (age > 40) {
// //     console.log("true");
// // } else if (age < 40) {
// //     console.log("hi");
// // } else {
// //     console.log("false");
// // }

// // // marks variable
// // // marks >= 90 print A
// // // marks >= 80 print B
// // // otherwise print C

// // let marks=9

// // if(marks>=90)
// // {0
// //     console.log("a")
// // }

// // else if(marks>=80)
// // {
// //     console.log("b")
// // }

// // else
// // {
// //     console.log("c")
// // }

// // // switch case
// // // to handle multiple conditions

// // let day = 4;

// // switch(day) {
// //     case 1:
// //         console.log("monday")
// //         break;

// //     case 2: 
// //         console.log("tuesday")
// //         break;
    
// //     default:
// //         console.log("other day")
// // }


// // let even=4

// // if(even%2==0)
// // {
// //     console.log("Even")
// // }
// // else
// // { 
// //     console.log("Odd")
// // }

// // // loops in js 
// // // for loop

// // for (let i = 0; i < 5; i++) {
// //     console.log(i);
// // }
// // // 0 1 2 3 4 

// // // while
// // let i = 0;
// // while (i <= 5) {
// //     console.log(i); // 0 1 2 3 4 5
// //     i++; // i = i + 1
// // }

// // // do while
// // let j = 0;
// // do {
// //    console.log(j); // 0 1 2 3 4
// //    j++;
// // }
// // while (j < 5)

// // // for of loop
// // let num = [10, 30, 20, 50, 20]; // 5 
// // let fruits = ["apple", "banana", "mango"];

// // for (let n of num) {
// //     console.log(n); 
// // }

// // for (let fruit of fruits) {
// //     console.log(fruit); 
// // }

// // for (let i = 0; i < num.length; i++) {
// //     console.log(num[i]);
// // }

// // // fruits.forEach(() => {

// // // })

// // // break and continue
// // for (let i = 0; i < 7; i++) {
// //     if (i == 5) {
// //         break;
// //     }

// //     console.log(i); // 0 1 2 3 4  
// // }

// // for (let i = 0; i < 5; i++) {
// //     if (i == 2) {
// //         continue;
// //     }

// //     console.log(i); // 0 1 3 4 
// // }

// // // code to calculate sum of first n natural numbers. let n = 5

// // // functions 

// // let n = 10;
// // if (n % 2 == 0) {
// //     console.log("even");
// // } else {
// //     console.log("odd");
// // }   

// // // function function_name (parameters) {
// // //     // code to be executed
// // // }

// // // sum of two numbers
// // // a and b

// // function sum(a, b) {
// //     return a + b;
// // }

// // let result = sum(10, 30);
// // console.log(result)

// // console.log(sum(5, 15))

// // // function to check if a number is even or odd
// // function checkEvenOdd(num)
// //  {
// //     if (num % 2 == 0)
// //          {
// //         return "even";
// //     } else 
// //         {
// //         return "odd";
// //     }
// // }

// // console.log(checkEvenOdd(10))
// // console.log(checkEvenOdd(7))

// //  // function expression
// // const greet = function (name = "guest") {
// //     console.log("hello " + name);
// // }

// // // const greet = (name) => console.log("hello " + name);

// // greet("shreyam");
// // greet();

// // // function greet(name) {
// // //     console.log("hello " + name);
// // // }

// // // greet("shreyam");

// // // arrow function () => {}
// // const add = (a, b) => {
// //     return a + b;
// // }

// // // const add = (a, b) => a + b;

// // // const add = function(a, b) {
// // //     return a + b;
// // // }

// // add(2, 4);

// // // function scope
// // let y = 10;
// // function test() {
// //     let z = 10;
// //     console.log(z, y); 
// // }

// // test();
// // console.log(y); // 10
// // // console.log(z); // error - z is not defined

// // // nested function

// // function outer() {
// //     console.log("outer function");

// //     function inner() {
// //         console.log("inner function");
// //     }

// //     inner();
// // }

// // outer();

// // // hw
// // // 1. function to check the largest of three numbers
// // // 2. function that will take an array of numbers and return the sum of all the numbers in the array
// // function sumArray(arr) 
// // {
// //     let sum = 0;

// //     for (let i = 0; i < arr.length; i++) 
// //     {
// //         sum = sum + arr[i];
// //     }

// //     return sum;
// // }

// // console.log(sumArray([10, 20, 30, 40]));
// // // 3. function which will take a string and return the number of vowels in the string
// // function countVowels(str) 
// // {
// //     let count = 0;
// //     str =str.toLowerCase()
// //     for (let i = 0; i < str.length; i++) 
// //     {
        
// //         if (
// //             str[i] == "a" || str[i] == "e" || str[i] == "i" ||
// //             str[i] == "o" || str[i] == "u" )
// //             { 
// //             count++;
// //             }
        
// //     }

// //     return count;
// // }

// // console.log(countVowels("Sreyam"));
// // // let name = prompt("enter your name");
// // // console.log("hi " + name);

// // // callback functions
// // // a function that is passed as an argument to another function


// // // function greet(name, callback) {
// // //     console.log("hello" + name)
// // //     callback(); // callback is acting as a function here and it's being called inside the greet function
// // // }

// // // function sayHi() {
// // //     console.log("---hi")
// // // }

// // // function sayBye() {
// // //     console.log("bye")
// // // }

// // // greet("shreyam", sayBye)

// // // function add(a, b) {
// // //     return a + b;
// // // }

// // // add(2, 4)

// // // (
// // //     function() {
// // //         console.log("this is an IIFE");
// // //     }
// // // )() // IIFE - Immediately Invoked Function Expression

// // (
// //     function(a, b) {
// //         console.log(a + b);
// //     }
// // )(2, 4)



// // function calculate(a, b, callback)
// //  {
// //     let result = a + b;   
// //      console.log("Result: " + result);
// //     callback();

// // }

// // function sayDone() {
// //     console.log("calculation finished");
// // }

// // function sayBye() {
// //     console.log("bye");
// // }

// // calculate(10, 5,         sayDone);
// // calculate(20, 3, sayBye);



// // function add(a, b) {
// //     return a + b
// // }

// // function multiply(a, b) {
// //     return a * b
// // }

// // function display(result) {
// //     console.log("The result is: " + result);
// // }

// // // calculate(3, 17, add, display)
// // // calculate(3, 17, multiply, display)

// // // arrays
// // let nums = [1, 2, 3, 4, 5]; // []

// // // push - adds an element to the end of the array
// // nums.push(6);

// // console.log(nums) // [1, 2, 3, 4, 5, 6]

// // // pop - removes the last element from the array
// // nums.pop();

// // console.log(nums) // [1, 2, 3, 4, 5]

// // // shift - removes the first element from the array
// // nums.shift();

// // console.log(nums) // [2, 3, 4, 5]

// // // includes - checks if an element is present in the array
// // console.log(nums.includes(3)) // true
// // console.log(nums.includes(10)) // false

// // // indexOf - returns the index of the first occurrence of an element in the array, or -1 if it is not present
// // console.log(nums.indexOf(6)) // -1
// // console.log(nums.indexOf(3)) // 1

// // // join - joins all elements of the array into a string
// // console.log(nums.join("join")) // "2, 3, 4, 5"

// // // slice - returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included)

// // nums = [1, 2, 3, 4, 5]
// // console.log(nums.slice(1, 4)) // [2, 3, 4]

// // map - creates a new array populated with the results of calling a provided function on every element in the calling array
// // let result = nums.map((n) => {
// //     return n * n;
// // })

// // let result = nums.map(n => n + 2);

// // console.log(result) // [3, 4, 5, 6, 7]

// // // filter - creates a new array with all elements that pass the test implemented by the provided function
// // let even = result.filter((n) => 
   
// //     {
// //     return n % 2 != 0;
// // })

// // let even = result.filter(n => n % 2 != 0);
// // console.log(even) // [3, 5, 7]

// let str="Hello World"
// console.log(str.split(""))
//  let arr=str.split("")
// console.log(arr.reverse().join(""))

// // Strings in JS
// // string - text data 
// let name = "shreyam";

// // length - returns the length of the string
// console.log(name.length) // 7

// console.log(name[0]) // s

// // toUpperCase - converts the string to uppercase
// console.log(name.toUpperCase()) // SHREYAM

// name = "ShreYAm"
// console.log(name);

// // toLowerCase - converts the string to lowercase
// console.log(name.toLowerCase()); // shreyam

// //let str = "   hello   ";
// // trim - removes whitespace from both ends of the string
// console.log(str.trim()) // "hello"

// // slice - extracts a section of a string and returns it as a new string
// let str1 = "javascript";
// console.log(str1.slice(0, 4)) // "java"

// // replace - replaces a specified value with another value in a string
// let str2 = "hello world";
// console.log(str2.replace("world", "universe")); // "hello universe"

// console.log(str2) // "hello world"

// // include - checks if a string contains a specified value
// console.log(str2.includes("world")) // true
// console.log(str2.includes("universe")) // false 

// //string -> array
// //split - splits a string into an array of substrings based on a specified separator
// let str3 = "abc" // ["a", "b", "c"]
// console.log(str3.split("")) // ["a", "b", "c"]

// // "111-222-333" -> "111 222 333"
// let str4 = "111-222-333"
// console.log(str4.split("-").join(" ")) // "111 222 333"

// // charAt - returns the character at a specified index in a string
// let str5 = "hello";
// console.log(str5.charAt(3)) // "l"

// // concat - concatenates two or more strings and returns a new string
// let s1 = "hello";
// let s2 = "world";
// console.log(s1.concat(" ", s2)) // "hello world"

// // template literals - allows embedded expressions and multi-line strings
// let name1 = "shreyam";
// //console.log(hi ${name1}!) // "hi shreyam!"

// // str = "hello world" reverse the string -> "dlrow olleh"

// // reverse in array 
// let arr1 = [1, 2, 3, 4, 5];
// console.log(arr1.reverse()) // [5, 4, 3, 2, 1]

// // hw
// 1. write one function that will count number of words in a string "hello world" -> 2

function countWords(str) 
{
   return str.split(" ").length

    // let count = 1; 

  
    // for (let i = 0; i < str.length; i++) 
    // {

       
    //     if (str[i] == " ")
    //      {
    //         count++;  
    //     }
    // }

    // return count;
}
console.log(countWords("hello world")); 


// 2. write one function that will check if a string is a palindrome "madam" -> true, "hello" -> false
[1:20 PM, 4/4/2026] Zinni Mishra: // Strings in JS
// string - text data 
let name = "shreyam";

// length - returns the length of the string
console.log(name.length) // 7

console.log(name[0]) // s

// toUpperCase - converts the string to uppercase
console.log(name.toUpperCase()) // SHREYAM

name = "ShreYAm"
console.log(name);

// toLowerCase - converts the string to lowercase
console.log(name.toLowerCase()); // shreyam

let str = "   hello   ";
// trim - removes whitespace from both ends of the string
console.log(str.trim()) // "hello"

// slice - extracts a section of a string and returns it as a new string
let str1 = "javascript";
console.log(str1.slice(0, 4)) // "java"

// replace - replaces a specified value with another value in a string
let str2 = "hello world";
console.log(str2.repl…
[1:47 PM, 4/5/2026] Zinni Mishra: // objects in js

let student = { 
    name: "john", // key - value pair
    age: 20,
    grade: "A"
}

console.log(student) // {name: "john", age: 20, grade: "A"}
console.log(student.name) // "john"

// object.key -> value 
// object[key] -> value
console.log(student["age"]) // 20

// modifying the value of a key in the object
student.age = 25;
console.log(student) // {name: "john", age: 25, grade: "A"}

// adding a new key-value pair to the object
student.city = "new york";
student["country"] = "usa";
console.log(student) // {name: "john", age: 25, grade: "A", city: "new york", country: "usa"}

delete student.country;
delete student["grade"];
console.log(student) // {name: "john", age: 25, city: "new york"}

// nested objects

let student1 = {
    name: "shreyam",
    marks: [90, 80, 85],
    address: {
        city: "new york",
        country: "usa"
    }4 
}

console.log(student1.address.city) // "new york"
console.log(student1.marks[1]) // 80

//Object.keys() - returns an array of a given object's own enumerable property names
console.log(Object.keys(student1)) // ["name", "marks", "address"]

//Object.values() - returns an array of a given object's own enumerable property values
console.log(Object.values(student1)) // ["shreyam", [90, 80, 85], {city: "new york", country: "usa"}]

// loop through an object
for (let key in student1) {
    console.log(key, student1[key]);
}

// object destructuring - allows us to unpack values from objects into distinct variables
let person = {
    name: "alice",
    age: 30,
    city: "london"
}

let {name, age, city} = person;
console.log(name) // "alice"
console.log(age) // 30
console.log(city) // "london"

// spread operator - allows us to spread the elements of an iterable (like an array or object) into a new array or object
let obj1 = {a: 1, b: 2};
let obj2 = {...obj1, c: 3}; // {a: 1, b: 2, c: 3}
console.log(obj2) // {a: 1, b: 2, c: 3}

// student system 
// array of student objects, each object should have name, age, grade, and ADDRESS properties. 3 STUDENTS
// run a loop to print the name, GRADE and CITY of each student in the array. // ADDRESS => city, country

let student = 
[
    {
        name: "john",
        age: 20,
        grade: "A",
        address: { city: "new york", country: "usa" }
    },
    {
        name: "alice",
        age: 22,
        grade: "B",
        address: { city: "london", country: "uk" }
    },
    {
        name: "bob",
        age: 19,
        grade: "A",
        address: { city: "paris", country: "france" }
    }
]

// loop and print name, grade, city
for (let key in students) 
{
    console.log(key, studentS[key]);
}