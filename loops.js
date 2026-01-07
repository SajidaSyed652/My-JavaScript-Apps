//for loop
for (let i = 1; i <= 10; i++) {
  console.log(i);
}
//while loop
let j = 1;
while (j <= 10) {
  console.log(j);
  j++;
}
//do while loop
let k = 1;
do {
  console.log(k);
  k++;
} while (k <= 10);
//E6 new loops
//for of and for in loops
//these two loops are used to work with iterables(string,array,object)
let pnames = ["RealMe", "LG", "Vivo", "Samsung"];
//for in loop
for (let names in pnames) {
  console.log(pnames[names]);
}
//for of loop
let pname = ["RealMe", "LG", "Vivo", "Samsung"];
for (let name of pname) {
  console.log(name);
}
//for objects
let custinfo = {
  cid: 101,
  cname: "Sajida",
  cadd: "Guntur",
};
for (let info in custinfo) {
  console.log(custinfo[info]);
}
