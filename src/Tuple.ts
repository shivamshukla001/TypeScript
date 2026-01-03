import { log } from "node:console"
let mytuple:[string,number,string] = ["hello",42,"NEWS"]
// console.log(mytuple[0]);
// console.log(mytuple[1]);

// Destructering the tuple
let mytuple1:[string,number,string] = ["hello",42,"NEWS"]
let [name,age,work] = mytuple1;
// console.log(name);
// console.log(age);
// console.log(work);


// Enum in Typescript

// enum WheatherApplication{
//     sunny,
//     cloudy,
//     rainy,
//     snowy
// }

// console.log(WheatherApplication[0]);

enum WheatherApplication{
    sunny = "sunny",
    cloudy = "cloudy",
    rainy = "rainy",
    snowy = "snowy"
}

// console.log(WheatherApplication.cloudy);

const currentWhether = WheatherApplication.rainy;
console.log(`today the wheather is very ${currentWhether}`);
