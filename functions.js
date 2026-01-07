//functions in js
function showMessage() {
  console.log("Hi");
}
showMessage();
//function with parameters
function sumOfNumbers(a, b) {
  console.log("Sum is:" + (a + b));
}
sumOfNumbers(10, 20);
//function with return value
function mulResult(a, b) {
  return a * b;
}
const res = mulResult(10, 20);
console.log("Result is:" + res);
//ES6 new function
//Arrow Function
const first = () => {
  console.log("Arrow Function Demo");
};
first();
//Arrow function with parameters
const addNumbers = (a, b) => {
  console.log("Sum is:" + (a + b));
};
addNumbers(10, 20);
//Arrow Function in a simple way(if it has one statement)
const addNumber1 = (a, b) => a + b;
console.log(addNumber1(10, 20));
//Arrow Function with return value
const mulNums = (a, b) => {
  return a * b;
};
result = mulNums(10, 20);
console.log(result);
//in a simple way
const mulNum1 = (a, b) => a * b;
const res1 = mulNum1(10, 20);
console.log(res1);
//Rest parameter
const demo = (a, b, ...c) => {
  console.log(a);
  console.log(b);
  console.log(c);
};
demo(10, 20, 30, 40, 50, 60, 70);
//Default parameters
const addNums = (a, b = 10) => {
  console.log("Sum is:" + (a + b));
};
addNums(30);
