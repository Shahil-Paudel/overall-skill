console.log("h1");
function getData(){
    return new Promise((resolve,reject)=>{
        setTimeout(() =>{
        resolve("Data is ready");
        },2000);
    });
}
getData().then ((data)=>{
    console.log(data);
})
console.log("bye");
//Asyc and await
getData = async() => {
    try{
        let data = await fetch("https://.....");
        data= await data.json();
        console.log(data);
    }catch(e){
        console.log(e.message);
    }
}
getData();



