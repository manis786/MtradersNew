import express from "express"
import connectDB from "./config/connectDB.js"
import config from "./config/config.js"
import productRoutes from "./routes/product.routes.js"
import authroutes from "./routes/auth.routes.js"
const app = express()
app.use(express.json())

await connectDB()

// API Products

app.use("/products",productRoutes)

// API Users

app.use("/auth",authroutes)

app.listen(config.PORT ,()=>{
    console.log(`Server Is UP and Running on PORT : ${config.PORT}`)
})