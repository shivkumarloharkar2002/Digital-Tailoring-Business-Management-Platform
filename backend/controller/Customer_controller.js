import Customer from "../models/customer_model.js"

export const Customerregister = async (req, res, next) => {
    const Customer_id = "customerid" + Math.floor((Math.random() * 1000000))
    const { name, order_id, phone, measurement_id, email, address, fabric_id } = req.body

    try {
        const OneD = await Customer.findOne({
            name: name,
            phone: phone
        })

        if (OneD) {
            return res.status(400).json({
                success: false,
                msg: `${name} is already Registerd see on view customer `,
                data: OneD
            })
        }

        const customerdata = await Customer.create({
            Customer_id, name, phone, address, email, measurement_id, order_id, fabric_id
        })

        return res.status(201).json({
            success: true,
            msg: "customer added",
            data: customerdata
        })
    }
    catch (e) {
        next(e)
    }
}

export const AllCustomerdata = async (req, res, next) => {
    try {
        const alldata = await Customer.find().populate("measurement_id").populate("order_id")
        return res.json({
            success: true,
            msg: "All customer Fetched",
            data: alldata
        })
    }
    catch (e) {
        next(e)
    }
}
