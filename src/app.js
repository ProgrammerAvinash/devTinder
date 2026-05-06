console.log("hello node");
const express = require("express");

const app = express();

app.use((req, res) => {
  res.send("hello from node");
});

app.listen(3000, () => {
  console.log("la la la ");
});
