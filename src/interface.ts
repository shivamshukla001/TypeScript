import { log } from "node:console";

// interface Person {
//     firstname:string;
//     lastname:string;
//     age:number
// }

// const newPerson:Person = {
//     firstname:"Shivam",
//     lastname:"shukla",
//     age:22
// }

// console.log(newPerson.firstname);

interface MathOperations {
    (a: number, b: number): number;
}

const add: MathOperations = (a, b) => a + b;
const subtract: MathOperations = (a, b) => a - b;
// console.log(add(10,11));
// console.log(subtract(11,10));

interface movies {
    readonly name: string,
    rating: number,
    genra: string
}

const movie: movies = {
    name: "Avengers",
    rating: 4.5,
    genra: "Action"
}
// movie.name = "someother";
// console.log(movie);

interface Person {
    firstname: string,
    lastname: string,
    age: number,
    sayhello(): void
}

function Greet(person: Person) {
    console.log(`hii ${person.firstname} ${person.lastname}`);
    person.sayhello();
}

const John: Person = {
    firstname: "John",
    lastname: "Doe",
    age: 30,
    sayhello: () => console.log("hello by John")
}

const Shivam: Person = {
    firstname: "Shivam",
    lastname: "shukla",
    age: 22,
    sayhello: () => console.log("hello by Shivam")
}

// Greet(John)
// Greet(Shivam)

interface song {
    songname: string,
    singername: string
    performanceinfo(songname: string, singername: string): string
}

const song1:song = {
    songname: "",
    singername: "",
    performanceinfo(songname, singername) {
        return `${songname} by ${singername}`
    }
}
console.log(song1.performanceinfo("Natural", "Snap Dragon"));
