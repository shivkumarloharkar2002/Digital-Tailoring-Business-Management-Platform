import Uploadoncloudinary from "../File_upload/Coudinaryfile.js"
import NewGalleryModel from "../models/NewGalleryModel.js"

export const AddGalleryData = async (req, res, next) => {
    try {
        const { title, price, Color, cloth_type, pattern, size, description } = req.body
        const img = req.file ? await Uploadoncloudinary(req.file.path) : undefined

        const GalleryData = await NewGalleryModel.create({
            img,
            title,
            price,
            Color,
            cloth_type,
            pattern,
            size,
            description
        })

        return res.status(201).json({
            success: true,
            msg: "Gallery Data Added Successfully",
            data: GalleryData
        })
    }
    catch (e) {
        next(e)
    }
}

// get api
export const GetGalleryData = async (req, res, next) => {
    try {
        const GetAllData = await NewGalleryModel.find()
        return res.json({
            success: true,
            msg: "All Gallery Data Fetched Successfully",
            data: GetAllData
        })
    }
    catch (e) {
        next(e)
    }
}

// delete api
export const DeleteGallery = async (req, res, next) => {
    const { id } = req.params
    try {
        const fetch = await NewGalleryModel.deleteOne({ _id: id })

        if (fetch.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                msg: "Gallery Data not found"
            })
        }

        return res.json({
            success: true,
            msg: "Gallery Data Deleted Successfully",
            data: fetch
        })
    }
    catch (e) {
        next(e)
    }
}

// update api
export const UpdateGallery = async (req, res, next) => {
    try {
        const { id, title, price, Color, cloth_type, pattern, size, description } = req.body

        const updateFields = {
            title,
            price,
            Color,
            cloth_type,
            pattern,
            size,
            description
        }

        if (req.file) {
            updateFields.img = await Uploadoncloudinary(req.file.path)
        }

        const update = await NewGalleryModel.updateOne({ _id: id }, {
            $set: updateFields
        })

        if (update.matchedCount === 0) {
            return res.status(404).json({
                success: false,
                msg: "Gallery Data not found"
            })
        }

        return res.json({
            success: true,
            msg: `${title} is updated`,
            data: update
        })
    }
    catch (e) {
        next(e)
    }
}
