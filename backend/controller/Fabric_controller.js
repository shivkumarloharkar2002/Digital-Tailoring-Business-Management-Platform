import Uploadoncloudinary from "../File_upload/Coudinaryfile.js"
import { deleteFromCloudinary } from "../File_upload/Deletefromcloudinary.js"
import Fabricmodel from "../models/fabric_model.js"

export const AddFabric = async (req, res, next) => {
    try {
        const imgurl = req.file ? await Uploadoncloudinary(req.file.path) : undefined
        const fabric_id = "fabricId" + Math.floor((Math.random() * 10000000))
        const { title, color, price, cloth_type, fabric_type, pattern } = req.body

        const fabricdata = await Fabricmodel.create({
            title,
            color,
            price,
            cloth_type,
            fabric_type,
            pattern,
            "img1": imgurl,
            fabric_id
        })

        return res.status(201).json({
            success: true,
            msg: "fabric added",
            data: fabricdata
        })
    }
    catch (e) {
        next(e)
    }
}

export const getallfabric = async (req, res, next) => {
    try {
        const alldata = await Fabricmodel.find()
        return res.json({
            success: true,
            msg: "all fabric",
            data: alldata
        })
    }
    catch (e) {
        next(e)
    }
}

export const deletefabric = async (req, res, next) => {
    const { id } = req.params
    try {
        const fabric = await Fabricmodel.findById(id)
        if (!fabric) {
            return res.status(404).json({
                success: false,
                msg: "Fabric not found"
            })
        }

        if (fabric.img1) {
            const deleteImage = await deleteFromCloudinary(fabric.img1)

            if (deleteImage.result !== "ok") {
                return res.status(500).json({
                    success: false,
                    msg: "Error deleting image from Cloudinary",
                    data: deleteImage
                })
            }
        }

        const deleteDocument = await Fabricmodel.deleteOne({ _id: id })
        return res.json({
            success: true,
            msg: "Fabric deleted successfully",
            data: deleteDocument
        })
    }
    catch (e) {
        next(e)
    }
}

export const Updatefabric = async (req, res, next) => {
    try {
        const { id, title, color, price, cloth_type, fabric_type, pattern } = req.body

        const updateFields = {
            title,
            price,
            color,
            cloth_type,
            fabric_type,
            pattern
        }

        if (req.file) {
            updateFields.img1 = await Uploadoncloudinary(req.file.path)
        }

        const updated = await Fabricmodel.updateOne({ _id: id }, {
            $set: updateFields
        })

        if (updated.matchedCount === 0) {
            return res.status(404).json({
                success: false,
                msg: "Fabric not found"
            })
        }

        return res.json({
            success: true,
            msg: `${title} is updated`,
            data: updated
        })
    }
    catch (e) {
        next(e)
    }
}
