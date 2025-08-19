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

//$ is used to take input parameter and we use batrix ``
function printDetail(name){
  console.log(`hello ${name}`);
}
printDetail("shahil")
printDetail("aahil")

//return
function printNames(){
  return "shsahil";
}
console.log(printNames())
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
console.log(printNam({age:22,name:"shahil"}));


//3.default parameter...we pass value on the parameter itself
function printNam(name,age = 22){
  return `hello ${name} and ${age}`;
}
console.log(printNam("shahil"))
//4.rest parameter..we use ...on the parameter on rest parameter
function restprintDetail(...name){
  console.log(`hello ${name}`);
}
console.log(restprintDetail("shashil","anil","ram"))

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
  console.log(callBack(name));
}
callBack(great)
callBack(great)
