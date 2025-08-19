age = prompt("enter your age");
if(age>=18){
    console.log("you are eligible to vote");
}
else{
    console.log("you arenot eligible to vote");
}
//question 2
day = new Date()
dday = day.getDay()
switch(dday){
  case 0:
    console.log("today is sunday")
    break;
  case 1:
    console.log("today is monday")
    break;
  case 2:
    console.log("today is tuesday")
    break;
  case 3:
    console.log("today is wednesday")
    break;
  case 4:
    console.log("today is thrusday")
    break;
  case 5:
    console.log("today is friday")
    break;
  case 6:
    console.log("today is saturday")
    break;
  case 7:
    console.log("none of the above")
}
//q3
season=new Date();
seasons=season.getMonth();
switch(seasons){
    case 0:
        console.log("it is spring season");
        break;
    case 1:
        console.log("it is summer season");
        break;
    case 2:
        console.log("it is automn season");
        break;
    case 3:
        console.log("it is winter season");
    }
//for loop
//for(initilization;condition;increment or decrement)
//2.while loop
//initalized
//while(condition){
//body
//inc/dec
//}
//3.do while
//do{
//body
//inc/dec
//}while(condition)
for(let i =0;i<=10;i++){
    console.log("for loop",i)
}
