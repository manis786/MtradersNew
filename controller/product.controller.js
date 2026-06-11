import { errorRes, successRes } from "../libs/responseHandler.js"
import express from "express"
import Products from "../models/product.models.js"
const getallProducts = async (req, res) => {
    try {
        const products = await Products.find()
        successRes(res, 200, true, "All Products Fethced", products)
    } catch (error) {
        errorRes(res, 400, false, error.message || "Something went Wrong", null)
    }
}
const createProduct = async (req, res) => {
    try {
        const { porductName, productPrice, productDesc } = req.body
        const addproduct = await Products.create(req.body)
        console.log("Product Added on Database")
        successRes(res, 200, true, "Product Added", addproduct)
    } catch (error) {
        console.log("Something went Wrong during adding Product")
        errorRes(res, 400, false, error.message || "Error Occured")
    }
}
const updateProduct = async (req, res) => {
}
const deleteProduct = async (req, res) => {
}
const getProductbyID = async (req, res) => {
}
export { getProductbyID, deleteProduct, updateProduct, createProduct, getallProducts }