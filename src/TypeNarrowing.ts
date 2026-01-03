import { log } from "node:console"

type myType = string | number

// Type Narrowing using typeof
function example(value:myType):void{
    if(typeof value === 'string'){
       console.log(value.toUpperCase());
    }else{
        console.log(value.toFixed());
        
    }
}
// example("shivam")



// Type Narrowing using the instence of operator 
class Dog{
    bark():void{
        console.log("bhaw bhaw");
    }
}

class Cat {
    meow():void{
        console.log("Meow Meow");  
    }
}

function AnimalSound(animal : Dog | Cat):void{
    if(animal instanceof Dog){
        animal.bark()
    }else{
        animal.meow()
    }
}

const Dogs = new Dog()
const Meow = new Cat()

// AnimalSound(Dogs)
// AnimalSound(Meow)


// type narowing using Intersection

type Employee = {
    id:number,
    name:string
}

type Manager = {
    department:string,
    role:string
}

type ManagerWithEmployeeDetails = Employee & Manager

const manager1:ManagerWithEmployeeDetails = {
    id:133,
    name:"Shivam",
    department:"IT",
    role:"Developer"    
}

console.log(manager1.id);
console.log(manager1.department);
console.log(manager1.role);
console.log(manager1.name);
