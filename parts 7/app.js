const http =require("http");
const logical = require("./logical");


const server =http.createServer((req,res)=>{
  console.log(req.url ,req.method)
  logical();
});


server.listen(3000, ()=>{
  console.log(`Server running on address http://localhost:3000`)
});