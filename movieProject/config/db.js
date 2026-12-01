const mongoose = require("mongoose");

 const conn = () =>  mongoose
  .connect("mongodb://localhost:27017/movie")
  .then(() => {
    console.log("DB connected successfully");
  })
  .catch(err => {
    console.log(err);
  });

module.exports = conn
