import mongoose from "mongoose"

const dbConnection = () => {
    mongoose.connect("mongodb+srv://saitejaboda4_db_user:xLfMq62SxorGIA8Z@cluster0.b1gtxju.mongodb.net/user")
    .then(()=>console.log("mongodb connected"))
    .catch((err)=>console.log(err))
}

export default dbConnection