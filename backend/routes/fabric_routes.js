import express from "express";
import { AddFabric, Updatefabric, deletefabric, getallfabric } from "../controller/Fabric_controller.js";

import { upload } from "../File_upload/multerfile.js";
import auth from "../middleware/auth.js";
import { adminOnly } from "../middleware/role.js";
import { validateFabricCreate, validateFabricUpdate } from "../middleware/validation.js";



export const FabricRoutes = express.Router()

FabricRoutes.post("/addfabric",auth,adminOnly,upload.single("imgfile"),validateFabricCreate, AddFabric)
// FabricRoutes.post("/addfabric", AddFabric)

FabricRoutes.get("/getallfabric",auth,getallfabric)


FabricRoutes.delete("/deletefabric/:id",auth,adminOnly,deletefabric)

FabricRoutes.put("/updatefabric",auth,adminOnly,upload.single("imgfile"),validateFabricUpdate,Updatefabric)
