const { default: mongoose } = require("mongoose");

const ProductSchema = mongoose.Schema({
    name:String,
    price:Number,
    description:String,
    sellingPrice:Number,
    shortDescription:String
})
const product = mongoose.model("product",
    ProductSchema
)
model.exports = product