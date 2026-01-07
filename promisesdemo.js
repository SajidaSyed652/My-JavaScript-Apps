//Promises syntax
const movieRating = new Promise((resolve, reject) => {
  let rating = 3.3;
  if (rating > 4) {
    resolve("Good Movie");
  } else {
    reject("Waste of your time");
  }
});
movieRating
  .then((result) => {
    console.log(result);
  })
  .catch((result) => {
    console.log(result);
  });
