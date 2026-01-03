import { log } from "node:console";

const full_name:string = "shivam";
// console.log(full_name);

const age:number = 32;
// console.log(age);

const available:boolean = false;
// console.log(available);

let tech:string = "Javascrip"
// tech = "Typescript"
tech = "Typescript"
// console.log(tech);

let color:any = 'red';
// color = 'blue'
color = 21;
// console.log(color);

let username:any = "shivam"
username = 21
// console.log(username)

// Function in typescript

function add(x:number,y:number):number{
    return x + y
    
}
// console.log( add(1,2))
// console.log(add(1,4));

function subtract(a:number, b:number){
    console.log(a-b);
}
// subtract(2,5)

const multiply = (a:number,b:number):number=>{
    return a*b;
}

// console.log(multiply(1,2));

// Default parameter

function greet(username:string = "Joye"){
    console.log(`Hello ${username}`);
}
// greet()

const greeti = (username:string = "Alex")=>{
    console.log(`Hello ${username}`);
}
// greeti("Mishra")

// Void In typescript

function dehradun(x:string):void{
    console.log(`Welcome ${x}`); 
}
// dehradun("shivam")

const newcity = (x:string):void=>{
    console.log(`welcome to ${x}`);
}

// newcity("New Delhi")

// never keyword

function error(msg:string):never{
    throw new Error(msg)
}
// error("This is going to be new error for never keyword")

// Array in typescript

let data = [1,2,3,4,"yooo"]
// console.log(data);


let number:number[] = [1,2,3,4,5]

let names:string[] = ["shivam","bob","john"]
// console.log(names);

// {names.map( (e)=>{
//     console.log(e);   
// } )}

let heros:string[] = ["spiderman","batman","ironman","thor"]
// console.log(heros);
// {heros.map( (e)=>{
//     console.log(e);
// })}

let items:string[] = [];
items.push("shivam")
items.push("bob")
items.push("john")
// items.pop()
// console.log(items);
// items.pop()
// console.log(items);

let heroin: Array<string>= ["alkaa","priyanka","depeka","mishra"]
// console.log(heroin);
// {heroin.map( (e)=>{
//     console.log(e);
// } )}

const person:{name:string, age:number} = {
    name:"shivam",
    age:21
}
// console.log(person.name);

const details:{name:string,age:number,email:string,password:string,role:string} = {
    name:"shivam",
    age:21,
    email:"VfV9o@example.com",
    password:"123456",
    role:"Admin",
}

// console.log(details.role);
// console.log(details.password)


function userDetails():{name:string,age:number} {
    return {
        name:"shiva,",
        age:21
    }
}
// console.log(userDetails().age);

function CardDetails():{name:string,age:number,email:string,password:string,role:string} {
    return {
        name:"shivam",
        age:21,
        email:"VfV9o@example.com",
        password:"123456",
        role:"Admin",
    }
}
// console.log(CardDetails());
// console.log(CardDetails().email);

const Pancar = ():{name:string,age:number,email:string,password:string,role:string}=>{
    return {
        name:"shivam",
        age:21,
        email:"VfV9o@example.com",
        password:"123456",
        role:"Admin",
    }
}
// console.log(Pancar());
// console.log(Pancar().password);



