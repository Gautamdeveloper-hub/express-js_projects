const express = require("express");
const app = express();

app.use((req, res, next) => {
  console.log(" first middleware", req.url, req.method);
  next();
});
app.use((req, res, next) => {
  console.log("second middleware", req.url, req.method);
  next();
});

// app.use("",(req ,res, next)=>{
//   console.log("third middleware", req.url, req.method)
//   res.send(' <p> welcome to gautam coding </p>')

// });

app.get("/", (req, res, next) => {
  console.log("handling /get", req.url, req.method);
  res.send(" <p> welcome to gautam coding </p>");
});

app.get("/contact-us", (req, res, next) => {
  console.log("handling /contact-us", req.url, req.method);
  res.send(` 
    <p> please give your contact detalis </p>
    <form action="contact-us" method="POST">
    <input  type="text" name="name" placeholder="Enter your name " />
    <br> <br>
    <input  type="text" name="email" placeholder="Enter your email " />
    <button>Submit</button>
    </form>
    
    `);

});

app.post("/contact-us",(req,res,next)=>{
  console.log("handling /contact-us / Post", req.url, req.method);
 res.send("<p> we will contact you shortly</p>")
})



const port = 3001;
app.listen(port, () => {
  console.log(`running server on http://localhost:${port}`);
});
