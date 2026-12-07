import mongoose from "mongoose"
import Order from "../models/Orde_model.js"
import Customer from "../models/customer_model.js"
import Usermodel from "../models/usermodel.js"
import BillNumber from "../models/Bill_number_model.js"
import Fabricmodel from "../models/fabric_model.js"
import ShilaiRate from "../models/Shilai_rate_model.js"

const round2 = (value) => Math.round((value + Number.EPSILON) * 100) / 100

export const CreateOrder = async (req, res) => {
    const { name, customer_id, user_id, measurement_id, status, fabric_type, targetDate, fabric_size, phone } = req.body

    if (!customer_id) {
        return res.status(400).json({
            success: false,
            msg: "customer_id is required"
        })
    }

    // Pricing inputs only. Client-sent amounts (actualprice, discounted_price,
    // cgstprice, sgstprice, total) are ignored and recomputed below.
    const quantity = Number(req.body.quantity)
    const discount = req.body.discount === undefined ? 0 : Number(req.body.discount)
    const cgstRate = req.body.cgstRate === undefined ? 9 : Number(req.body.cgstRate)
    const sgstRate = req.body.sgstRate === undefined ? 9 : Number(req.body.sgstRate)

    if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
            success: false,
            msg: "quantity must be a positive integer"
        })
    }

    if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
        return res.status(400).json({
            success: false,
            msg: "discount must be between 0 and 100"
        })
    }

    if (!Number.isFinite(cgstRate) || cgstRate < 0 || cgstRate > 100) {
        return res.status(400).json({
            success: false,
            msg: "cgstRate must be between 0 and 100"
        })
    }

    if (!Number.isFinite(sgstRate) || sgstRate < 0 || sgstRate > 100) {
        return res.status(400).json({
            success: false,
            msg: "sgstRate must be between 0 and 100"
        })
    }

    const Morder_id = new mongoose.Types.ObjectId()
    const transaction_id = "UTR24kwlewj"

    let session

    try {
        // Recompute every amount from the fabric price and stitching rate stored in the DB
        const fabric = (fabric_type && await Fabricmodel.findOne({ title: fabric_type, cloth_type: req.body.cloth_type }))
            || (fabric_type && await Fabricmodel.findOne({ title: fabric_type }))

        if (!fabric) {
            return res.status(400).json({
                success: false,
                msg: "Fabric not found for this order"
            })
        }

        const stitchingRate = await ShilaiRate.findOne({ cloth_type: fabric.cloth_type })
        if (!stitchingRate) {
            return res.status(400).json({
                success: false,
                msg: `Stitching rate is not configured for ${fabric.cloth_type}`
            })
        }

        const cloth_type = fabric.cloth_type
        const fabric_price = round2(fabric.price)
        const cloth_stich = round2(stitchingRate.rate)

        const actualprice = round2((fabric_price + cloth_stich) * quantity)
        const discounted_price = round2(actualprice - (actualprice * discount) / 100)
        const cgstprice = round2((discounted_price * cgstRate) / 100)
        const sgstprice = round2((discounted_price * sgstRate) / 100)
        const total = round2(discounted_price + cgstprice + sgstprice)

        session = await mongoose.startSession()

        let orderdata
        let customerhistory
        let bill_Number

        await session.withTransaction(async () => {
            // Atomically reserve the next bill number
            const billNumberDoc = await BillNumber.findOneAndUpdate(
                {},
                { $inc: { currentBillNumber: 1 } },
                { upsert: true, new: true, session }
            )
            bill_Number = billNumberDoc.currentBillNumber

            const createdOrders = await Order.create([{
                billNumber: bill_Number,
                order_id: Morder_id,
                customer_id,
                user_id,
                discount,
                measurement_id,
                cloth_type,
                status: status || "pending",
                fabric_price,
                cloth_stich,
                quantity,
                actualprice,
                discounted_price,
                cgstRate,
                cgstprice,
                sgstRate,
                sgstprice,
                transaction_id,
                total,
                targetDate,
                fabric_size
            }], { session })
            orderdata = createdOrders[0]

            customerhistory = await Customer.findByIdAndUpdate(customer_id, {
                $push: {
                    measurement_id: measurement_id,
                    order_id: orderdata._id
                }
            }, { new: true, session })

            if (!customerhistory) {
                // Abort the transaction so the order is rolled back too
                throw new Error("Customer not found")
            }
        })

        const smsContent = `
        Dear ${name},
    
        Thank you for your order! Here are the details:
    
        Order Number: ${bill_Number}
        Date of Order: ${orderdata.createdAt}
        Item Description: ${cloth_type}, ${fabric_type}
        Quantity: ${quantity}
        Total Price: ${total}
    
        If you have any questions, feel free to contact us.998890000`;

        // Send SMS using 2Factor API (No authentication token here as per the request)
        // axios.post('https://2factor.in/API/R1/', new URLSearchParams({
        //     module: 'TRANS_SMS',            // SMS type
        //     apikey: '7e825d24-XXXX-XXXX-XXXX-0200cd93604211',  // your API key here
        //     to: `91${phone}`,               // recipient's phone number
        //     from: 'SENDERID',               // DLT approved sender ID
        //     msg: smsContent                 // message content
        // }))

        return res.status(201).json({
            success: true,
            msg: "ordered",
            data: orderdata
        })
    }
    catch (e) {
        console.log(e)
        return res.status(500).json({
            success: false,
            msg: e.message || "Failed to create order"
        })
    }
    finally {
        if (session) {
            await session.endSession()
        }
    }
}

export const Getorderdata = async (req, res) => {
    try {
        const allorderdata = await Order.find()
            .populate("user_id")
            .populate("customer_id")
            .populate("measurement_id")
        res.json({
            success: true,
            msg: "order fetched",
            data: allorderdata
        })

    }
    catch (e) {
        console.log(e)
        return res.status(500).json({ success: false, msg: e.message || "Failed to fetch orders" })
    }
}

export const Updateorder = async (req, res) => {
    const { id, status, title, color, price, cloth_type, fabric_type, pattern } = req.body

    try {
        const updateorder = await Order.updateOne({ _id: id }, {
            $set: {
                "status": status
            }
        })
        res.json({
            success: true,
            data: updateorder,
            msg: `order status "${status}" is updated`
        })
    }
    catch (e) {
        console.log(e)
        return res.status(500).json({ success: false, msg: e.message || "Failed to update order" })
    }

}

export const Deleteorder = async (req, res) => {
    try {
        const { id } = req.params;
        const orderdelete = await Order.deleteOne({ _id: id })
        return res.json({
            success: true,
            msg: "Order deleted Successfully",
            data: orderdelete
        })
    }
    catch (e) {
        console.log("Delete", e)
        return res.status(500).json({ success: false, msg: e.message || "Failed to delete order" })
    }
}
