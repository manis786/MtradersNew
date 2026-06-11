import mongoose from "mongoose"
const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true,
        unique: true
    },
    userEmail: {
        type: String,
        required: true,
        unique: true
    },
    userPass: {
        type: String,
        required: true,

    },

},{timestamps:true})

const Users = mongoose.model("Users",userSchema)
export default Users