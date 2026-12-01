const http = require('http')
const server = http.createServer((req , resp)=>{


  resp.write("<h1>Server is start</h1>")
  resp.write("<h2>Server is start</h2>")
  resp.json({
    name:'abcd',
    age:25
  })
  resp.end()
})

server.listen(3000, ()=>{
  console.log('Server start at port 3000')
})