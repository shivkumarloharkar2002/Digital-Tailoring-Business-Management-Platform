import ShilaiRate from "../models/Shilai_rate_model.js"

export const Addshilai_rate = async (req, res, next) => {
    try {
        const shilaidata = await ShilaiRate.create(req.body)

        return res.status(201).json({
            success: true,
            msg: "Shilai rate added",
            data: shilaidata
        })
    }
    catch (e) {
        next(e)
    }
}

export const Shilai_rateUpdate = async (req, res, next) => {
    try {
        const { id, cloth_type, rate } = req.body

        const updatedata = await ShilaiRate.updateOne({ _id: id }, {
            $set: {
                cloth_type: cloth_type,
                rate: rate
            }
        })

        if (updatedata.matchedCount === 0) {
            return res.status(404).json({
                success: false,
                msg: "Shilai rate not found"
            })
        }

        return res.json({
            success: true,
            msg: `${cloth_type} rate is updated`,
            data: updatedata
        })
    }
    catch (e) {
        next(e)
    }
}

export const ShilaiRate_delte = async (req, res, next) => {
    const { id } = req.params
    try {
        const deletedata = await ShilaiRate.deleteOne({ _id: id })

        if (deletedata.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                msg: "Shilai rate not found"
            })
        }

        return res.json({
            success: true,
            msg: "Shilai rate deleted",
            data: deletedata
        })
    }
    catch (e) {
        next(e)
    }
}

export const Allshilai_rate = async (req, res, next) => {
    try {
        const Alldata = await ShilaiRate.find()
        return res.json({
            success: true,
            msg: "all shilai rate",
            data: Alldata
        })
    }
    catch (e) {
        next(e)
    }
}

export const Shilai_rate = async (req, res, next) => {
    const { cloth_type } = req.params
    try {
        const stitchRate = await ShilaiRate.findOne({ cloth_type })

        if (!stitchRate) {
            return res.status(404).json({
                success: false,
                msg: "Cloth type not found"
            })
        }

        return res.json({
            success: true,
            msg: `${cloth_type} rate fetched`,
            data: { rate: stitchRate.rate },
            // kept for the existing frontend, which reads response.data.rate
            rate: stitchRate.rate
        })
    }
    catch (e) {
        next(e)
    }
}
