require('dotenv').config()
const express=require('express')
const app=express()
const cors=require("cors")
require('./conn/conn.js')

const user=require("./routes/user")
const Books=require("./routes/book")
const fav=require("./routes/favourite")
const cart=require("./routes/cart")
const order=require("./routes/order")
const port=process.env.PORT
app.use(cors())
app.use(express.json());

//routes
app.use("/api/v1",user)
app.use("/api/v1/",Books)
app.use("/api/v1",fav)
app.use("/api/v1",cart)
app.use("/api/v1",order)


app.listen(port,()=>console.log(`server running on ${port}`))