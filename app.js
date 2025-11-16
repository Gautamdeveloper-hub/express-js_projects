const fs = require("fs");

const apprequest = (req, res) => {
  console.log(req.url, req.method);

  fs.writeFileSync("gautam.tex", " gautam is good ");

  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write(`
    <html>
    <head>
    <title>Gautam coding</title>
       </head>
          <body>
          <h1> Enter your details:</h1>
          <form action="/submit-detalis" method="POST">
         <input type="text" name="user" placeholder="Enter your name" />
       <br>
        <label for="male">Male</label>
       <input type="radio" id="male" name="gender" value="male" />
      <label for="female">Female</label>
      <input type="radio" id="female" name="gender" value="female" />
      <br><br>
      <button type="submit">Submit</button>
         </form>
       </body>
     </html>
      
      `);
     return res.end();
  }
};

module.exports = apprequest;
