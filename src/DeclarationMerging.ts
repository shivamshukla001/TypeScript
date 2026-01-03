interface Car {
    brand:string;
    start():void;
}

interface Car {
    model:string;
    stop():void;
}

const Mycar :Car = {
    brand:"Toyota",
    model:"Corolla",
    start: () => console.log("car started"),
    stop: () => console.log("car stopped")
}
console.log(Mycar.brand);
Mycar.start();