import express from "express"
import { CreateOrder, Deleteorder, Getorderdata, Updateorder } from "../controller/Order_controller.js"
import auth from "../middleware/auth.js"
import { validateOrderCreate, validateOrderUpdate } from "../middleware/validation.js"

export const OrderRoutes= express.Router()

OrderRoutes.use(auth)

// http://localhost:5555/api/orderroutes/addorder
OrderRoutes.post("/addorder",validateOrderCreate,CreateOrder)

// http://localhost:5555/api/orderroutes/getallorder
OrderRoutes.get("/getallorder",Getorderdata)


// http://localhost:5555/api/orderroutes/updateorderstatus
OrderRoutes.put("/updateorderstatus",validateOrderUpdate,Updateorder)


// http://localhost:5555/api/orderroutes/deleteorder/id
OrderRoutes.delete("/deleteorder/:id",Deleteorder)
