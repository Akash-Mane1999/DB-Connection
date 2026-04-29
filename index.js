const express = require("express");
const app = express();

// view engine
app.set("view engine", "ejs");

// middleware
app.use(express.urlencoded({ extended: true }));

// DB connection
require("./config/db");

// model
const User = require("./model/userSchema");

const PORT = 3000;
const HOST = "127.0.0.1";

// Home route
app.get("/", (req, res) => {
  res.render("signup.ejs");
});


// 🔹 CREATE
app.post("/saveform", async (req, res) => {
  try {
    const result = new User(req.body);
    await result.save();

    res.redirect("/userdata");
  } catch (err) {
    console.log(err);
    res.send("Internal Server Error");
  }
});


// 🔹 READ
app.get("/userdata", async (req, res) => {
  try {
    const result = await User.find();

    res.render("userdata.ejs", { data: result });
  } catch (err) {
    console.log(err);
    res.send("Internal Server Error");
  }
});


// 404 route
app.use((req, res) => {
  res.send("404 Not Found");
});


// start server
app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});