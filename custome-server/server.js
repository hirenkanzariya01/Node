const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.write("<H1>Home Page</H1>");
    res.end();
  } else if (req.url === "/about") {
    res.write("<h1>About Page</h1>");
    res.end();
  } else if (req.url === "/contact") {
    res.write("<h1>contact Page</h1>");
    res.end();
  } else {
    res.write("<h1>404 Page not found </h1>");
    res.end();
  }
});

server.listen(3200, ()=>{
  console.log('Server running on port number 3200')
})