console.log("hello shahil");
//1.let -> value can be changed
//other wise const.
let num1 = 10
num1 = num1 + 20
console.log(num1)
let a=10
a++
console.log(a)    
const m = 20
const n = 30
const p ="20"
console.log(m > n)
console.log(m < n)
console.log(m == p)//output true nai dincha because it only checks value not data type
//but if we use
console.log(m===p)
//error handeling
//syntax for error handeling
try {
    console.log(a)
} catch (error) {
    console.log(error)
}
finally{//always execute error huda ni error na huda ni

}
//custom error handeling
const num = 10
const num2 = 0

try {
    if(num2==0)
    {

    }
} catch (error) {
    
}
//JSON 
var student={
    name:"shahil",
    age:23
}
//changing object to JSON//backend or server dont understand so we need to convert   javascript to json format
//syntax
const jsondata = JSON.stringify(user)
console.log(jsondata);

//changing json to object...syntax..if server gives data in JSON format but js dont understand JSON format so we need to change json to java
 const parseJsondata =  JSON.parse(jsondata)
 console.log(parseJsondata);
//querry selector
//const go  = document.querySelector('# ') ..yesma chai we need to specify # for id & dot for class like wise.....
//for innerHTML =<p>loren dkjbaueo efobqlfbe fe </p>heading vitra paragraph bascha