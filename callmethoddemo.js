//call method
const studentinfo = {
  studentdetails: function (age, qualification) {
    return this.fname + " " + this.lname + " " + age + " " + qualification;
  },
};

const student = {
  fname: "Sajida",
  lname: "Syed",
};

console.log(studentinfo.studentdetails.call(student, 20, "B.Tech"));
