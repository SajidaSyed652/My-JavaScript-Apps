//Arrays in JS
let pnames = ["RealMe", "LG", "Samsung", "Vivo"]; //literal syntax
let price = new Array(20000, 30000, 50000, 40000); //object syntax
for (let name of pnames) {
  console.log(name);
}
//for each method
let names = pnames.forEach((vals) => {
  console.log(vals);
});
//To add
//push() , unshift() , splice()
pnames.push("OnePlus");
console.log(pnames);
pnames.unshift("Oppo");
console.log(pnames);
pnames.splice(2, 0, "Nokia", "Poco");
console.log(pnames);
//Replace
pnames[2] = "Apple";
console.log(pnames);
//Delete
//pop() , shift() , delete operator
pnames.pop();
console.log(pnames);
pnames.shift();
console.log(pnames);
//delete pnames[2];
//console.log(pnames);
//To find length
console.log(pnames.length);
//To get portion of array values
//slice
console.log(pnames.slice(2, 4));
console.log(pnames.slice(-4, -2));
//sort
console.log(pnames.sort());
//Reverse
console.log(pnames.reverse());
console.log(price.sort());
console.log(price.reverse());
//Array new methods(ES6+)
//reduce()
let sum = price.reduce((total, val) => {
  return total + val;
});
console.log(sum);
const offerprice = price.map((value) => {
  return value - 5000;
});
console.log(offerprice);
//to concat arrays
const pnames1 = ["Iphone", "Nokia"];
console.log(pnames.concat(pnames1));
//spread opertor
let productNames = [...pnames, ...pnames1];
console.log(productNames);
//We need to explore remaining methods
