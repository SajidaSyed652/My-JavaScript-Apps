const movieInfo = {
  movieTitle: "OG",
  heroName: "Pawan Kalyan",
  director: "Sujeth",
};
//To get specific property
console.log(movieInfo.director);
console.log(movieInfo["heroName"]);
for (let info in movieInfo) {
  console.log(movieInfo[info]);
}
//object.keys
Object.keys(movieInfo).forEach((key) => {
  console.log(key);
});
//ojject.values
Object.values(movieInfo).forEach((value) => {
  console.log(value);
});
//object.entries
Object.entries(movieInfo).forEach((entry) => {
  console.log(entry[0] + " " + entry[1]);
});
//nested objects
//creating array in an objects and sreating inside arrays
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);
//cart object
const cartItems = {
  items: [
    { pId: 1001, pName: "Drone", price: 20000 },
    { pId: 1002, pName: "AC", Price: 30000 },
  ],
  shipAdd: {
    addLine1: "vadlamudi",
    addLine2: "Guntur",
    pincode: 522213,
  },
  userInfo: {
    userId: 123,
    userName: "Sajida",
  },
};
console.log(cartItems.userInfo.userName);
