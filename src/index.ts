import { log } from "console";
import { stripTypeScriptTypes } from "module";


const full_name: string = "Shivam";
const full_name2:string = "Mishra";
// console.log("Hello,", full_name);

let myname = "john";
// console.log(myname);

let tech = "Typescript"
// tech = 12; 
// console.log(tech);

let favNumber = 12;
// favNumber = true;
// console.log(favNumber);


// Any type
let color: any = 'red'
let clor:any = "blue"
clor = 34;
console.log(clor);


color = true
color = 12
// log(color)

// Function parameter annotation
function addOne(num: number) {
    return num + 1
}
const result = addOne(12)
// console.log(result);


// Arrow function annotation
const data = (num1: number, num2: number) => { return num1 * num2 }
// console.log(data(2,10));

// Default parameter
function greet(person: string = "Anonymous") {
    console.log(`Hello ${person}`);
}
// greet()
// greet("Shivam")

// Return Annotation
function multi(num: number): number {
    return num * num
}

// console.log(multi(2));


// Void in Typescript

function printMessage(message: string): void {
    console.log(`this is going ${message}`);
}

// printMessage("to be my first message")


// never keyword

function throwError(msg: string): never {
    throw new Error(msg)
}

// throwError("Trying never keword")


// Array  types
let myNumber = [1, 2, 3, "Shivam"]
// console.log(myNumber);

let nums: number[] = [1, 2, 3, 4, 5]
// console.log(nums);

// console.log(nums[1]);


// nums.map( (n)=>(
//     console.log(n)
// ) )

const itesm: string[] = []
itesm.push("Shivam")
itesm.push("BOb")
itesm.push("john")
itesm.pop()
// console.log(itesm);


let heros: Array<string> = ["spiderman", "batman", "ironman", "thor"]
// console.log(heros);


// object in TypeScript
const person: { firstname: string; lastname: string; age: number } = {
    firstname: "Shivam",
    lastname: "Mishra",
    age: 22
}

// console.log(person);
// console.log(person.firstname);

function printuser(): { firstname: string; lastname: string; age: number } {
    return {
        firstname: "Shivam",
        lastname: "Mishra",
        age: 22
    }
}
// console.log(printuser().lastname);

const printuser2 = (): { firstname: string; lastname: string; age: number } => {
    return {
        firstname: "Shivam",
        lastname: "Mishra",
        age: 22
    }
}
// console.log(printuser2().firstname);


// Type alias
type user = {
    firstname: string;
    lastname:string;
    age:number;
}
const person1:user = {
    firstname:"Shivam",
    lastname:"Mishra",
    age:22
}
// console.log(person1.age);

const person2 = (user:user)=>{
    return `mY NAME is ${user.firstname} ${user.lastname} and my age is ${user.age}`
}
const res = person2({firstname:"Alex", lastname:"Mishra", age:22})
// console.log(res);



function printuser3(): user{
    return{
        firstname:"Shivam",
        lastname:"Mishra",
        age:22
    }
}

// console.log(printuser3().firstname);


// OPtional properties

type User1 = {
    firstname:string;
    age:number;
    Location?:string;
}

const person4:User1 = {
    firstname:"Shivam",
    age:22,
    // Location:"Usa"
}

// console.log(`Name:${person4.firstname}, Age:${person4.age}, Location:${person4.Location}`);



// readonly property
type User2 = {
    readonly firstname:string;
    readonly age:number;
    Location?:string;
}

const data2:User2={
    firstname:"Shivam",
    age:22,
    Location:"Usa"
}

// data2.age = 23;

// console.log(`Name:${data2.firstname}, Age:${data2.age}, Location:${data2.Location}`);


// intersection types
type Admin = {
    name:string,
    role:string
}
type Employee = {
    id:number,
    salary:number
}

type Worker = Admin & Employee;

const worker:Worker = {
    name:"Shivam",
    role:"Admin",
    id:1,
    salary:100000
}

// console.log(worker.role);


// Union

type ID = number | string;

type UserDetails = {
    first:string,
    last:string,
    age:number
}

type Admindetails = {
    role:string,
    email:string
}
type adminUser = UserDetails | Admindetails

const oneuser:adminUser = {
    // first:"Shivam",
    // last:"Mishra",
    // age:22
    role:"Admin",
    email:"VfV9o@example.com"
}

// console.log(oneuser.role);

type login = {
    email:string,
    password:string
}

type register = {
    username:string,
    discord:string,
    linkedin:string
}

type auth = login | register;

const authuser:auth = {
    // email:"VfV9o@example.com",
    // password:"123456"
    username:"Shivam",
    discord:"shivam",
    linkedin:"shivam"
}   

// console.log(authuser.discord);

const items:(string  | number)[] = [ 1,2,3,4,5,"Shivam"]
console.log(items);


