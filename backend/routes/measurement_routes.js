import express from "express";
import {
  addShirtMeasurement,
  addPantMeasurement,
  //   addKurtaMeasurement,
  //   addPayjamaMeasurement,
  addSafariMeasurement,
  GetMeasurementDatas,
  GetMeasurementData,
} from "./../controller/Measurement_controller.js";
import auth from "../middleware/auth.js";
import { validateMeasurement } from "../middleware/validation.js";

const MeasurementRoutes = express.Router();

MeasurementRoutes.use(auth);

//  http://localhost:5555/api/measurementroutes/shirt
MeasurementRoutes.post("/shirt", validateMeasurement, addShirtMeasurement);

//  http://localhost:5555/api/measurementroutes/pant
MeasurementRoutes.post("/pant", validateMeasurement, addPantMeasurement);

// //  http://localhost:5555/api/measurementroutes/kurta
// MeasurementRoutes.post("/kurta", addKurtaMeasurement);

// //  http://localhost:5555/api/measurementroutes/payjama
// MeasurementRoutes.post("/payjama", addPayjamaMeasurement);

//  http://localhost:5555/api/measurementroutes/safari
MeasurementRoutes.post("/safari", validateMeasurement, addSafariMeasurement);

//  http://localhost:5555/api/measurementroutes/gets
MeasurementRoutes.post("/gets", GetMeasurementDatas);

//  http://localhost:5555/api/measurementroutes/get/id
MeasurementRoutes.post("/get", GetMeasurementData);

export default MeasurementRoutes;
