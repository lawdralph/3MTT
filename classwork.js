
function greet(name, timeOfDay){
        console.log(`hey, ${name}! Good ${timeOfDay}.`);
    }
greet('John', 'morning');

const area = (length, breadth) =>{
    return length * breadth;
}
console.log(area(5, 10));

function evenOrOdd(number){
    if(number %2 ===0){
        return `${number} is an even number.`;
    } else {
        return `${number} is an odd number.`;
    }
}
console.log(evenOrOdd(5));
console.log(evenOrOdd(6));  

function sayHello(name){
    return `Hello, ${name}!`;
}
console.log(sayHello('John'));