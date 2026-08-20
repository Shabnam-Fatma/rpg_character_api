const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());

const home = require("./routes/home");
const characters = require("./routes/characters");

mongoose
  .connect("mongodb://127.0.0.1:27017/rpgDB")
  .then(() => {
    console.log("Mongoose connected");
    app.listen(3001, () => {
      console.log("Server is live...");
    });
  })
  .catch((err) => {
    console.log("Connection failed", err);
  });

app.use("/", home);
app.use("/characters", characters);
