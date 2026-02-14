import  User from "../models/userModel.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
const userRoutes = {
    getRoute: async (req, res)=>{
    const users = await User.find({},{"__v": 0, "_id": 0, password: 0})
    // console.log(req.userInfo)
    res.status(200).json({"msg":users})
}, postRoute : async (req, res)=>{
    const { name,password} = (req.body)
    const isUser = await User.findOne({"name": name})
    if(isUser){
        return res.status(400).json({"err":"user name already exists"})
    }
    const hashed =await bcrypt.hash(password, 10)
    const user = new User({...req.body,password:hashed})
    user.save()
    res.status(201).json({"msg":"created"})
}, loginRoute: async (req, res)=>{
    const {name, password} = req.body
    const isUser = await User.findOne({"name": name})
    if(!isUser){
        return res.status(404).json({"err":"user not fpund"})
    }
    if(!await bcrypt.compare(password, isUser.password)) return res.status(400).json({"err":"invalid password"})
    const token = jwt.sign({"name": isUser.name, "role":isUser.role}, "QWERTY")
    res.status(200).json({"msg":"login success", token})
}
}


export default userRoutes