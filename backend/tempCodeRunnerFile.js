require('dotenv').config()
const express=require('express')
const app=express()
require('./conn/conn.js')

const user=require("./routes/user")
const port=process.env.PORT
app.use(express.json());

//routes
app.use("/api/v1",user)


app.listen(port,()=>console.log(`server running on ${port}`))