const personInfo = () => {
  setTimeout(() => {
    console.log("Info");
    let pid = [1001, 1002, 1003];
    console.log(pid);
    setTimeout(
      (rollno) => {
        const data = {
          name: "Sajida",
          qualification: "B.tech",
        };
        console.log(
          `studentName ${data.name} qualification is ${data.qualification} and id is ${rollno}`
        );
      },
      2000,
      pid[1]
    );
  }, 2000);
};
personInfo();
