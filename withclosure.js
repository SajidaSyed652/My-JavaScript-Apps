//with closure
const counterres = (() => {
  let counter = 0;
  return function () {
    counter += 1;
    return counter;
  };
})(); //Immediate invoking function expressions(IIFE) or self invoking functions
console.log(counterres());
console.log(counterres());
console.log(counterres());
