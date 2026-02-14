import jwt from "jsonwebtoken"
const login_required = async (req, res, next)=>{
    if(!req.headers.authorization) return res.status(401).json({"error":"token requied"})
    const token = req.headers.authorization.split(" ")[1] 
    try{
        await jwt.verify(token, "QWERTY", (err, details)=>{
            if (err) return res.status(401).json({"err": err.message})
            req.userInfo = details
            next()
        })
    }catch(err){
        return res.status(400).json({"err":err.message})
    }
}

const role_required= (roles)=>{
    return (req, res, next)=>{
        if(!roles.includes(req.userInfo.role)) return res.status(401).json({"err":"unauthorized"})
        next()
    }
}

export default {login_required, role_required}