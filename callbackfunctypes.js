//callback with Anonymous function
let prices = [20000, 30000, 40000, 50000];
const newPrices = prices.map((val) => {
  return val - 5000;
});
console.log(newPrices);
//callback with named function
function sample() {
  console.log("Hi");
}
function demo(callback) {
  return callback;
}
demo(sample());
