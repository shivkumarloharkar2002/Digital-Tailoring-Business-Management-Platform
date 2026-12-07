import express from "express"
import { AddGalleryData, DeleteGallery, GetGalleryData, UpdateGallery } from "../controller/Gallery_controller.js"
import { upload } from "../File_upload/multerfile.js"
import auth from "../middleware/auth.js"
import { adminOnly } from "../middleware/role.js"
import { validateGalleryCreate, validateGalleryUpdate } from "../middleware/validation.js"

const gallery_routes = express.Router()

gallery_routes.post("/addgallery",auth,adminOnly,upload.single("gallery_img"),validateGalleryCreate,AddGalleryData)

// gallery_routes.post("/addgallery", AddGalleryData)


gallery_routes.get('/getgalleryData',auth,GetGalleryData)

gallery_routes.delete('/deleteGallery/:id',auth,adminOnly,DeleteGallery)


gallery_routes.put('/updateGallery',auth,adminOnly, upload.single("gallery_img"),validateGalleryUpdate,UpdateGallery)


export default gallery_routes
