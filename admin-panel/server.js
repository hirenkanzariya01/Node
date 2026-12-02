// const express = require('express')
// const CookieParser = require('cookie-parser')

// const app = express()
// app.use(express.json())
// app.use(CookieParser())

// app.get('/',(req , resp)=>{
//       resp.send('Admin panel api runnig')
// })

// app.get('/cheack-cookie',(req , resp)=>{
//   console.log(req.cookies);
//   resp.json({
//     message:'Cookie Cheacked',
//     cookies:req.cookies
//   })
// })

// app.get('/set-cookie',(req , resp)=>{
//   resp.cookie('AdminToken', 'abcd 123');
//       resp.send("Cookie Created Successfully");
// })

// app.get('/get-cookie', (req, res) => {
//     const token = req.cookies.AdminToken;
//     res.json({
//         token: token
//     });
// });

// app.get('/logout', (req, res) => {
//     res.clearCookie('AdminToken');
//     res.send("Logout Successfully");

// });

// app.listen(5000, ()=>{
//   console.log('server running on port number 5000')
// })

const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const adminroute = require('./routes/adminRoutes.js')

dotenv.config();
const app = express();
app.use(express.json());
app.use(cookieParser());
connectDB();

app.use('/api/admin', adminroute)

app.get("/", (req, res) => {
  res.send("Admin Panel Backend Running");
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});
