//bind method
const empinfo = {
  empid: 2001,
  empname: "Sajida",
  empdetails: function () {
    return this.empid + " " + this.empname;
  },
};

const employee = {
  empid: 2002,
  empname: "Dhanusha",
};
let res = empinfo.empdetails.bind(employee);
console.log(res());
