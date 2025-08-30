/* 
Write a program to calculate factorial of a number using reduce and using for loops


6! = 6*5*4*3*2*1

*/



let n = prompt("enter a number")
let arr = [];
for (let i = 1; i <= n; i++) {
    arr.push(i);

}
let factorial = arr.reduce((a, b) => a * b);
console.log(`The factorial of  ${n} is ${factorial}`);



