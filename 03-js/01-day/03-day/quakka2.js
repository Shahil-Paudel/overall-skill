//condition
//1.if condition
//2.switch case
//3.ternary operator
//if
age = prompt("enter your age");
if(age = 18){
  console.log("you can drive");
}

//else
  if(age < 18){
    console.log("you cannot drive");
  }
else{
  console.log("you can drive from else");

}
//else if
grade=prompt("enter your grade");
if(grade>=80){
  console.log("you got a ")
}
//multiple if the
else{
  console.log("you didnt attempt");
}
//else if
grade=prompt("entr your grade");
if(grade >=80){
  console.log("you got a")
}
else if(grade>=60 && grade<=79){
  console.log("you got b")
}
else if(grade<40){
  console.log("you got f")
}
else{
  console.log("you didnit attempt")
}
//switch
dayss = new Date()
dday = dayss.getDay()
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

//arrays
daysss= ["sunday","minday"]
console.log(daysss[dday]);

