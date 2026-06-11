import express from "express"
import {getallusers} from "../controller/user.controller.js"

const router = express.Router()


router.route("/getall").get(getallusers)



export default router