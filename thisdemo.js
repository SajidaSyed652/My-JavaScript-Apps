//this keyword importance
const empinfo = {
  fname: "Sajida",
  lname: "Syed",
  fullname: function () {
    return this.fname + " " + this.lname;
  },
};
console.log(empinfo.fullname());
