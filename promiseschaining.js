//Promises chaining
const cleanRoom = () => {
  return new Promise((resolve, reject) => {
    resolve("Room is cleaned");
  });
};
const removeGarbage = (message) => {
  return new Promise((resolve, reject) => {
    resolve(message + "Garbage removed");
  });
};
const winIceCream = (message) => {
  return new Promise((resolve, reject) => {
    resolve(message + "Ice cream won");
  });
};
/*
cleanRoom()
  .then((result) => {
    return removeGarbage(result + " => ");
  })
  .then((result) => {
    return winIceCream(result + " => ");
  })
  .then((result) => {
    console.log("Finished: " + result);
  })
  .catch((error) => {
    console.log("Error:" + error);
  });
*/
//Execute all promises at a time
Promise.all([
  cleanRoom(),
  removeGarbage("start: "),
  winIceCream("start: "),
]).then((meessage) => {
  console.log("All tasks completed");
});
