console.log("hello world")
//function is a block of code 
//function functionName(parameters){
//body
//}
//function call
//functionName(arguement)
function printName(){
  console.log("hello shahil")
}
printName()
//batrix``

//$ is used to print any int or string with in a string and we use batrix ``
function printDetail(name){
  console.log(`hello ${name}`);
}
printDetail("shahil")
printDetail("aahil")

//return
function printNames(){
  return "shsahil";
}
console.log(printNames())//return valu lai print garna tw paryo tw haina 
//
function printNam(name,age){
  return `hello ${name} and ${age}`;
}
console.log(printNam("shahil",22));


//basic function and parameter type
//1.function with no parameter and no reture
//1.function with  parameter and no reture
//1.function with no parameter and  reture
//1.function with  parameter and  reture

//parameter type in function
//1.positional parameter...
//2.named parameter..not {}should be given on parameter and functioncall in named parameter
function printNam({name,age}){
  return `hello ${name} and ${age}`;
}
console.log(printNam({age:22,name:"shahil"}));//just like default parameter


//3.default parameter...we pass value on the parameter itself
function printNam(name,age = 22){
  return `hello ${name} and ${age}`;
}
console.log(printNam("shahil"))
//4.rest parameter..we use ...on the parameter on rest parameter
function restprintDetail(...name){
  console.log(`hello ${name}`);
}
restprintDetail("shashil","anil","ram")

//anomeous function ->function without name
ab= function(){
  console.log("no function hai")
}
ab()//this is function call in anomous function
//arrow function
arrowab=() =>{
 console.log("no function name")
}
arrowab()
//
arrowab=(haveab) =>{
 console.log("no function name="+haveab)
}
arrowab("yes")

//recursion function

//call back function
function great(name){
  return `hello by ${name}`
}
function callBack(callBack){
  name="shahil"
  console.log(callBack(name));//we wrote console to print return value of the call back function
}
callBack(great)
callBack(great)


function doSomething(callback) {
  console.log("Doing something...");
  callback(); // Call the function passed as an argument
}

function sayHello() {
  console.log("Hello!");
}
doSomething(sayHello);

//another example of call back function
function greet(name, callback) {
  console.log("Hi " + name);
  callback(); // calling the callback..call back ko thau ma saygood bye cha anni bujni
}

function sayBye() {
  console.log("Goodbye!");
}

greet("Shahil", sayBye);
//array//in array we can store mix data type like int,float,char,string any etc.
setTimeout(() => {
  console.log("Executed after 1 second");
}, 1000);

//
let numbers = [1, 2, 3];
let doubled = numbers.map(num => num * 2);//just for understanding map use garayau vane numbers==num..lets say a kind of syntax
console.log(doubled); // [2, 4, 6]

//
function greetUser(callback) {
  console.log("Hi!");
  callback(); // call the passed function
}

greetUser(() => {
  console.log("This is a callback function.");
});
//try pratcising settime inside the function and outside the function    


