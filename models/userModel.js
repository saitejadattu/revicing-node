import  mongoose from "mongoose"

const userSchema = mongoose.Schema({
    name: {
        type: String, 
        unique: true,
        null: false
    },
    password: {
        type: String,
        null: false, 
        default: "teja"
    },
    role: {
        type: String, 
        enum: ["user", "admin", "seller"], 
        default: "user"
    }
})

const User = mongoose.model("User", userSchema)


export default User