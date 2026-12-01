const express = require("express");

const app = express();
app.use(express.json());
let students = [];

// ? Create Data
app.post("/students", (req, res) => {
  const student = req.body;
  students.push(student);
  res.status(201).json({
    message: "Student added Successfully",
    data: student,
  });
});

//  ?  Read Data
app.get("/students", (req, res) => {
  res.status(200).json({
    message: "Student List",
    data: students,
  });
});

//  update
app.put("/students/:id", (req, res) => {
  const id = req.params.id;
  const std = students.find(s => s.id == id);
  std.name = req.body.name;
  std.age = req.body.age;

  res.status(200).json({
    message: "Student Update Successfully",
    data: students,
  });
});

//  DELETE STUDENT
app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const student = students.find(s => s.id == id);
  if (!student) {
    return res.status(404).json({
      message: "Student Not Found",
    });
  }
  students = students.filter(s => {
    return s.id != id;
  });

  res.status(200).json({
    message: "student Delete Successfully",
    data: student,
  });
});

app.listen(3000, () => {
  console.log("Server started on port number 3000");
});
