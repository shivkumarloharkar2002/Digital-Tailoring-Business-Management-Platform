import express from 'express';
import mongoose from 'mongoose';
import cors from "cors"
import UserRoutes from './routes/user_routes.js';
import Database from './Database/database.js';
import Allrouters from './Router/router.js';
import multer from 'multer';
import auth from './middleware/auth.js';


import cron from "node-cron"

const app = express()
app.use(express.json())
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));





import dotenv from 'dotenv'
import Customer from './models/customer_model.js';
dotenv.config()

app.listen(process.env.PORT, () => {
    Database()
    console.log(`${process.env.PORT} is connected`)

})

app.get("/", (req, res) => {
    res.send("hiii")
})

// app.use("/user",UserRoutes)

app.use("/api", Allrouters)


//middleware
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        return cb(null, "./uploads/")
    },
    filename: function (req, file, cb) {
        return cb(null, `${Date.now()}-${file.originalname}`)
    }
})
// Define the model
const ItemSchema = new mongoose.Schema({
    name: String,
    image: String
});

const Item = mongoose.model('Item', ItemSchema);

const upload = multer({ storage: storage })

app.post("/upload", auth, upload.single("impfile"), async (req, res, next) => {
    try {
        const name = req.body
        const image = req.file;

        const profile = await Item.create({ name, image })
        res.json({
            success: true,
            data: profile
        })

    }
    catch (e) {
        next(e)
    }
})

// cron.schedule("* * * * *", async () => {
//     try {
//         const alldata = await Customer.find().populate("measurement_id").populate("order_id")
//         console.log(alldata)

//     }
//     catch (e) {
//         console.log(e)
//     }

// })

// Central error handler (must stay last)
app.use((err, req, res, next) => {
    console.log(err)

    if (res.headersSent) {
        return next(err)
    }

    let status = err.status || err.statusCode || 500
    let msg = err.message || "Internal server error"

    if (err instanceof multer.MulterError) {
        status = 400
        if (err.code === "LIMIT_FILE_SIZE") {
            msg = "Image is too large. Maximum size is 5MB"
        }
    }

    res.status(status).json({
        success: false,
        msg
    })
})
