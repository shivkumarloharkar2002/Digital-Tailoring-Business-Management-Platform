import Uploadoncloudinary from "../File_upload/Coudinaryfile.js"
import Readymade from "../models/Readymademodel.js"

// post api
export const AddReadymadeData = async (req, res, next) => {
    try {
        const { title, price, color, cloth_type, pattern, size, des, offer } = req.body
        const img = req.file ? await Uploadoncloudinary(req.file.path) : undefined

        const ReadymadeData = await Readymade.create({
            img,
            title,
            price,
            color,
            cloth_type,
            pattern,
            size,
            des,
            offer
        })

        return res.status(201).json({
            success: true,
            msg: "Data stored successfully",
            data: ReadymadeData
        })
    }
    catch (e) {
        next(e)
    }
}

// get api
export const Getreadymade = async (req, res, next) => {
    try {
        const GetallData = await Readymade.find()
        return res.json({
            success: true,
            msg: "Data fetched successfully",
            data: GetallData
        })
    }
    catch (e) {
        next(e)
    }
}

// delete api
export const DeleteReady = async (req, res, next) => {
    const { id } = req.params
    try {
        const fetch = await Readymade.deleteOne({ _id: id })

        if (fetch.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                msg: "Readymade cloth not found"
            })
        }

        return res.json({
            success: true,
            msg: "Cloth Deleted Successfully",
            data: fetch
        })
    }
    catch (e) {
        next(e)
    }
}

// update api
export const UpdateReady = async (req, res, next) => {
    try {
        const { title, price, color, cloth_type, pattern, size, des, offer, id } = req.body

        const updateFields = {
            title,
            price,
            color,
            cloth_type,
            pattern,
            size,
            des,
            offer
        }

        if (req.file) {
            updateFields.img = await Uploadoncloudinary(req.file.path)
        }

        const update = await Readymade.updateOne({ _id: id }, {
            $set: updateFields
        })

        if (update.matchedCount === 0) {
            return res.status(404).json({
                success: false,
                msg: "Readymade cloth not found"
            })
        }

        return res.json({
            success: true,
            msg: `${cloth_type} is updated`,
            data: update
        })
    }
    catch (e) {
        next(e)
    }
}
