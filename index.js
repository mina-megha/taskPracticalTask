require("dotenv").config();
var express = require("express");
var path = require("path");

let routes = require("./routes/index");

var app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/api", routes);
app.use("/test", (req, res) => {
  res.send({ message: "OK" });
});

const connect = require("./models/index");
const PORT = process.env.PORT || 8000;
app.listen(PORT, console.log(`server running on port ${PORT}`));
