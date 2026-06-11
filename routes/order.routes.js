import express from "express"

const router = express.Router()

router.route("/get").get(getallProducts)
router.route("/add").post(createProduct)


export default router
