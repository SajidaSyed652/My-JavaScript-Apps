//Asyncawait
const movieRating = () => {
  return new Promise((resolve, reject) => {
    let rating = 4.5;
    if (rating > 4) {
      resolve("Good Movie");
    } else {
      reject("Not good Movie");
    }
  });
};
const result = async () => {
  try {
    const data = await movieRating();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};
result();
