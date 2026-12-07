import express from "express"
import { Deleteemployee, Getallusers, Updateuser, UserLogin, Userregister } from "../controller/User_controller.js"
import { upload } from "../File_upload/multerfile.js"
import auth from "../middleware/auth.js"
import { adminOnly } from "../middleware/role.js"
import { validateUserCreate, validateUserUpdate } from "../middleware/validation.js"
const UserRoutes = express.Router()

//  http://localhost:5555/api/userroutes/create
UserRoutes.post("/create", auth, adminOnly, upload.single("img"), validateUserCreate, Userregister)

//  http://localhost:5555/api/userroutes/login
UserRoutes.post("/login", UserLogin)

// http://localhost:5555/api/userroutes/updateuser
UserRoutes.put("/updateuser", auth, adminOnly, upload.single("img"), validateUserUpdate, Updateuser)

// http://localhost:5555/api/userroutes/getallusers
UserRoutes.get("/getallusers", auth, Getallusers)

// http://localhost:5555/api/userroutes/deleteuser/66c71964eaa7f9474c490fff
UserRoutes.delete("/deleteuser/:id", auth, adminOnly, Deleteemployee)

export default UserRoutes
