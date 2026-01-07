//ES6 plus features
//How to define multi line strings
//with backtick
let desc = `The college has great environment with nice interior 
and architecture. They have great faculty with a lot of experience. 
Amazing education experirence`;
console.log(desc);
//string interpolation
let firstName = "Sajida";
let lastName = "Syed";
console.log(`${firstName} ${lastName}`);
//Array destructing
const pName = ["Realme", "LG", "Vivo"];
let [brand1, brand2, brand3] = pName;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//Object destructing
const movieInfo = {
  MovieName: "Bahubali",
  Director: "Rajamouli",
  Year: "2015",
};
let { MovieName, Director, Year } = movieInfo;
console.log(MovieName);
console.log(Director);
console.log(Year);
