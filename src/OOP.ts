import { log } from "node:console";

class Person{
    name: string;
    age:number;
    constructor(name:string, age:number){
        this.name = name;
        this.age = age;
    }
}

const person = new Person("Shivam", 22);
console.log(person);
