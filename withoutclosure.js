//without closure
let counter = 1; //global scope
const counterres = () => {
  let counter = 0; //local scope and has first priority
  counter += 1;
  return counter;
};
console.log(counterres());
console.log(counterres());
console.log(counterres());
