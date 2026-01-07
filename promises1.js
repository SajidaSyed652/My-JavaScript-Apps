const randomnum = new Promise((resolve, reject) => {
  let num = Math.floor(Math.random() * 10);
  if (num > 4) {
    resolve("Positive");
  } else {
    reject("Negative");
  }
});
randomnum
  .then((res) => {
    console.log(res);
  })
  .catch((res) => {
    console.log(res);
  });
console.log(Math.floor(Math.random() * 10));
