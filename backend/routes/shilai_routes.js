import express from "express"
import { Addshilai_rate, Allshilai_rate, ShilaiRate_delte, Shilai_rate, Shilai_rateUpdate } from "../controller/Shilai_rate_controller.js"
import auth from "../middleware/auth.js"
import { adminOnly } from "../middleware/role.js"
import { validateShilaiRateCreate, validateShilaiRateUpdate } from "../middleware/validation.js"

export const shilai_rateRoutes= express.Router()

//http://localhost:5555/api/shialiroutes/addshilairate
shilai_rateRoutes.post("/addshilairate",auth,adminOnly,validateShilaiRateCreate,Addshilai_rate)

//http://localhost:5555/api/shialiroutes/updateshilairate
shilai_rateRoutes.put("/updateshilairate",auth,adminOnly,validateShilaiRateUpdate,Shilai_rateUpdate)

shilai_rateRoutes.get("/allrates",auth,Allshilai_rate)

// http://localhost:5555/api/shialiroutes/shilairate/safari
shilai_rateRoutes.get("/shilairate/:cloth_type",auth,Shilai_rate)

shilai_rateRoutes.delete("/deleterate/:id",auth,adminOnly,ShilaiRate_delte)
