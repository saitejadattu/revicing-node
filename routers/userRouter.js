import  express from "express"      
const router = express.Router()
import userRoutes from "../controllers/userController.js"
import auth from "../middlewares.js"

router.get("/", auth.login_required, auth.role_required(["admin"]),userRoutes.getRoute)

router.post("/create", userRoutes.postRoute)

router.post("/login", userRoutes.loginRoute)

export default router