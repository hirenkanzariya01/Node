const express = require('express')
const app = express()
const connectDB = require('./config/db.js')
const blogRoutes = require('./routes/blogRoutes.js')

connectDB()
app.use(express.json());
app.use("/api/blogs", blogRoutes);

app.listen(5000, ()=>{console.log('Mongodb connected successfully')})