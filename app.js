import  express from "express"
import cors from "cors"
import userRouter from "./routers/userRouter.js"
import dotenv from "dotenv"
import dbConnection from "./dbconnection.js"
dotenv.config()
dbConnection()
const app = express()
app.use(cors())
app.use(express.json())
const PORT = process.env.PORT

app.use("/user", userRouter)


app.listen(PORT, ()=>console.log("server is runing at port" + " " + PORT))