import Measurement from "../models/Measurementmodel.js";

export const addShirtMeasurement = async (req, res, next) => {
  try {
    const { category, collar, height, sleeve, chest, waist, sholder } = req.body;

    const measureData = await Measurement.create({
      category,
      collar,
      height,
      sleeve,
      chest,
      waist,
      sholder,
    });

    return res.status(201).json({
      success: true,
      msg: "measurement add",
      data: measureData,
    });
  } catch (error) {
    next(error);
  }
};

export const addPantMeasurement = async (req, res, next) => {
  try {
    const {
      category,
      pantheight,
      pantwaist,
      panthibs,
      pantabdomen,
      pantthigh,
      pantknee,
      pantcalf,
      pantinstep,
    } = req.body;

    const measureData = await Measurement.create({
      category,
      pantheight,
      pantwaist,
      panthibs,
      pantabdomen,
      pantthigh,
      pantknee,
      pantcalf,
      pantinstep,
    });

    return res.status(201).json({
      success: true,
      msg: "measurement add",
      data: measureData,
    });
  } catch (error) {
    next(error);
  }
};

export const addSafariMeasurement = async (req, res, next) => {
  try {
    const {
      category,
      safaricollar,
      safarichest,
      safarishirtwaist,
      safarisleeve,
      safarisholder,
      safaritrouserwaist,
      safaritrouserhip,
      safaritrouserthigh,
    } = req.body;

    const measureData = await Measurement.create({
      category,
      safaricollar,
      safarichest,
      safarishirtwaist,
      safarisleeve,
      safarisholder,
      safaritrouserwaist,
      safaritrouserhip,
      safaritrouserthigh,
    });

    return res.status(201).json({
      success: true,
      msg: "measurement add",
      data: measureData,
    });
  } catch (error) {
    next(error);
  }
};

// get all
export const GetMeasurementDatas = async (req, res, next) => {
  try {
    const GetAllData = await Measurement.find();
    return res.json({
      success: true,
      msg: "All Measurement Data Fetched Successfully",
      data: GetAllData,
    });
  } catch (error) {
    next(error);
  }
};

// get one
export const GetMeasurementData = async (req, res, next) => {
  try {
    const { _id } = req.params;
    const oneData = await Measurement.findOne({ _id: _id });

    return res.json({
      success: true,
      msg: "Find data successfully...",
      data: oneData,
    });
  } catch (error) {
    next(error);
  }
};
