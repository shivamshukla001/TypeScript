function addOne(num:number):void{
    console.log(num+num);
}

// addOne(4);


const ArrowFunc = (num:number, num2:number)=>{
    return num+num2;
}
// console.log(ArrowFunc(2,3));

// Default parameter
function greeting(value:string = "Anonymous"):void{
    console.log(`hello ${value}`);
    
}

greeting(
    "Yooooo"
);