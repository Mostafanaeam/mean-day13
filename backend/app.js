const express = require("express")
const { default: mongoose } = require("mongoose")
const app = express()
const mongo = require(mongoose)
const ProductRouter = require("./routes/product")
const port = 4000

app.use(express.json())
app.use("/product",ProductRouter)

mongo.conect("mongodb://localhost:27017/",{
    dbName:"ntiStore"
})
console.log("connect succesfully mongodb")
app.listen(post,()=>{
    console.log("server is running".post)
})