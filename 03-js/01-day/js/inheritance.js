//inheritance, encapsulation ,polymorphism,Abstraction
//the process of inheriting attributes and methods from one class to another
class parent{
  constructor(lastname){
    this.lastname = lastname
  }
  greet(){
  console.log("helo"+this.lastname);
}
}
class child extends(parent){
  constructor(firstname,lastname){
    super(lastname);//super keyword
    this.firstname=firstname;
  }
  greetinfo(){
    console.log("hello"+this.firstname+""+this.lastname);
  }
}
ram=new child("ram","khanal")
ram.greet()
ram.greetinfo()

//private,public and protected
class Hidding{
  //protected -> _name
  constructor(name){
    this._name = name;
  }
  get name(){
    return this._name;
  }
  set name(name){
    this._name = name;//try without giving underscore
  }
}
ones= new Hidding("shahil");
console.log(ones.name);
ones.name = "jasan";
console.log(ones.name);

class Hidding1{
  #name
  constructor(name){
    this.#name = name;
  }
  get name(){//name ko thau ma names lekhni
    return this.#name;
  }
  set name(name){
    this.#name = name;
  }
}
ones1=new Hidding1("shahil");
console.log(ones1.name);
ones1.name="jason";
console.log(ones1.name);
//node import.js on terminal
//destructuring -> arrays and objects
let arr1 =[1,2,3,4]
let [arr2,arr3,arr4,arr5]=arr1;
console.log(arr2);
console.log(arr3);
console.log(arr4);
console.log(arr5);
let obj1 ={
  "name":"shahil",
  "age":22,
  "ismale":true

}
let{name,age,ismale}=obj1;
console.log(name);
console.log(age);
console.log(ismale);
//..spread
arr6=[5,6,7]
console.log([...arr1,...arr6]);






