import express from "express"
import { AddReadymadeData, DeleteReady, Getreadymade, UpdateReady } from "../controller/Readymade_controller.js"
import { upload } from "../File_upload/multerfile.js"
import auth from "../middleware/auth.js"
import { adminOnly } from "../middleware/role.js"
import { validateReadymadeCreate, validateReadymadeUpdate } from "../middleware/validation.js"

const readymade_routes = express.Router()

readymade_routes.post("/addreadymade", auth, adminOnly, upload.single("readymade_img"), validateReadymadeCreate, AddReadymadeData)

readymade_routes.get('/getreadymadedata', auth, Getreadymade)

readymade_routes.delete('/deletereadymade/:id', auth, adminOnly, DeleteReady)

readymade_routes.put('/updatereadymade', auth, adminOnly, upload.single("readymade_img"), validateReadymadeUpdate, UpdateReady)

export default readymade_routes
