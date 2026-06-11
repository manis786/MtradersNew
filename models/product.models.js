import mongoose from "mongoose"
const productShcema = new mongoose.Schema({
    prodcutName: {
        type: String,
        required: true
    },
    prodcutPrice:{
        type: String,
        required:true
    },
    productDesc:{
        type: String,
        required:true
    }
    },{timestamps:true})

    const Products = mongoose.model("Products",productShcema)
    export default Products 