//collection of key and value pair
obj1 = {
    "name":"hari",
    "age": 27,
    "gender": "male",
    "is_Nepali": true,
    greet: function(){
      console.log("hello shahil");//yakchoti revise
    }
}
 console.log(obj1)
 console.log(obj1.name)
 obj1.greet()
//it is mutuable
obj1.name="sita";
console.log(obj1.name)

//array
array1=["shahil","anil","sita","rita"]
console.log(array1[2])
//length=no of elements
//index ranges from 0 t0 length-1
//i < array1.length
//methods->push,pop,shift,unshift
//push->add new element at last
array1.push("hari");
//pop->remove element at first
//unshift->add element at first
arr2=[5,6,8,65,43,4]
console.log(arr2.sort());
//for each,map,filter,reduce,some,every
//foreach->fro each element in array
arr3=arr2.sort()//compile garerw herna parcha la

arr3.forEach(ABC =>{//ABC ko thau ma j lekhda ni huncha
  console.log(ABC)
}
)
//map->for
let values= arr3.map(element=>element*2)//calculate and give entirely new array
console.log(values);
//filter-> new array with filtered element
let valueseven= arr3.filter(element=>element % 2==0)
console.log(valueseven);
//reduce->single value from array
let sum=arr3.reduce((acc,element)=>acc+element,0)
console.log(sum);
//set->collection of unique element
set1=new Set();//gives unique element
console.log(set1);
//remove value
set1.delete();
console.log(set1)
//yautaclass ma yauta matra constructor huncha
//OOP-> object oriented programming 
//Programming Paradigms-> real life example of programming
//1. class-> blue print for object
   //-properties
   //-methods
   //-constructor
//2.object->instance of class
class Home{
  room = "12"
  House_name = "harihouse"

  constructor(){
    console.log("this is constructor runs automatically");
  }

  greet(){//function greet() lekhi rakhna pardaina
    console.log("hello shishir " + this.room);
  }
}
house1 = new Home();//like int c1=car()
console.log(house1.room);
console.log(house1.House_name);
house1.greet();
//
class Person {
  constructor(name, age) {
    this.name = name;//this.name means person.name
    this.age = age;
  }

  greet() {
    console.log(`Hello, my name is ${this.name}`);
  }
}

const person1 = new Person("Shahil", 22);//while passing argument it is passed to constructor
person1.greet(); // Output: Hello, my name is Shahil


