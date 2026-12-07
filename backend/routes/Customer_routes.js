import express from "express"
import { AllCustomerdata, Customerregister } from "../controller/Customer_controller.js"
import auth from "../middleware/auth.js"
import { validateCustomerCreate } from "../middleware/validation.js"

export const CustomerRoutes = express.Router()

CustomerRoutes.use(auth)

// http://localhost:5555/api/customerroutes/create
CustomerRoutes.post("/create",validateCustomerCreate,Customerregister)

// http://localhost:5555/api/customerroutes/getcustomer
CustomerRoutes.get("/getcustomer",AllCustomerdata)

// CustomerRoutes.post("/oneD",Onecustomer)