// core module
// const http = require("http");

//local module
const apprequest = require("./app");

// external module
const express = require("express");
const app = express();


app.get( "/", (req, res, next) => {
  console.log("first middleware", req.url, req.method);
  next();
});

app.post( "/submit-detalis",(req, res, next) => {
  console.log("second middleware", req.url, req.method);
  res.send(' <p> welcome to gautam pages</p>')

});

app.use( "/", (req, res, next) => {
  console.log("first middleware", req.url, req.method);
   res.send(' <p>came from another middleware</p>')
});

// const server = http.createServer(app);

const port = 3000;
app.listen(port, () => {
  console.log(`running server on address  http://localhost:${port}`);
});
