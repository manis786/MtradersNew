import express from "express"
import products from "../models/product.models.js"
import {createProduct, getallProducts} from "../controller/product.controller.js"

const router = express.Router()

router.route("/get").get(getallProducts)
router.route("/add").post(createProduct)


export default router