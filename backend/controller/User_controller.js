import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import Uploadoncloudinary from "../File_upload/Coudinaryfile.js"
import { deleteFromCloudinary } from "../File_upload/Deletefromcloudinary.js"
import Usermodel from "../models/usermodel.js"

const signToken = (user) => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not configured on the server")
    }
    return jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    )
}

// Never send the password hash back to the client
const withoutPassword = (user) => {
    const userObject = user.toObject ? user.toObject() : { ...user }
    delete userObject.password
    return userObject
}

export const Userregister = async (req, res) => {
    try {
        const { username, phone, email, password, role } = req.body

        if (!username || !phone || !email || !role || !password) {
            return res.status(400).json({
                success: false,
                msg: "Please fill all fields"
            })
        }

        const existingUser = await Usermodel.findOne({ email })
        if (existingUser) {
            return res.status(400).json({
                success: false,
                msg: "A user with this email already exists"
            })
        }

        const imgurl = req.file ? await Uploadoncloudinary(req.file.path) : undefined
        const user_id = "id" + Math.floor((Math.random() * 1000000))
        const hashedPassword = await bcrypt.hash(password, 10)

        const userdata = await Usermodel.create({
            user_id,
            username,
            email,
            phone,
            password: hashedPassword,
            role,
            img: imgurl
        })

        return res.status(201).json({
            success: true,
            msg: "user added",
            data: withoutPassword(userdata)
        })
    }
    catch (e) {
        console.log(e)
        if (e.code === 11000) {
            return res.status(400).json({
                success: false,
                msg: "Email or phone number is already registered"
            })
        }
        return res.status(500).json({
            success: false,
            msg: e.message || "Failed to register user"
        })
    }
}

export const UserLogin = async (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            msg: "Please fill credentials"
        })
    }

    try {
        const userlogin = await Usermodel.findOne({ email })

        if (!userlogin) {
            return res.status(400).json({
                success: false,
                msg: "Invalid email or password"
            })
        }

        const isPasswordValid = await bcrypt.compare(password, userlogin.password)
        if (!isPasswordValid) {
            return res.status(400).json({
                success: false,
                msg: "Invalid email or password"
            })
        }

        const token = signToken(userlogin)

        return res.status(200).json({
            success: true,
            token,
            data: {
                id: userlogin._id,
                name: userlogin.username,
                role: userlogin.role
            },
            msg: `${email} loged successfully`
        })
    }
    catch (e) {
        console.log(e)
        return res.status(500).json({
            success: false,
            msg: e.message || "Login failed"
        })
    }
}

export const Updateuser = async (req, res) => {
    const { username, phone, email, password, user_id, role } = req.body

    try {
        const updateFields = {
            username,
            email,
            phone,
            role
        }

        if (password) {
            updateFields.password = await bcrypt.hash(password, 10)
        }

        if (req.file) {
            updateFields.img = await Uploadoncloudinary(req.file.path)
        }

        const updateuser = await Usermodel.updateOne({ user_id: user_id }, {
            $set: updateFields
        })

        if (updateuser.matchedCount === 0) {
            return res.status(404).json({
                success: false,
                msg: "User not found"
            })
        }

        return res.json({
            success: true,
            data: updateuser,
            msg: `${username} is updated`
        })
    }
    catch (e) {
        console.log(e)
        if (e.code === 11000) {
            return res.status(400).json({
                success: false,
                msg: "Email or phone number is already registered"
            })
        }
        return res.status(500).json({
            success: false,
            msg: e.message || "Failed to update user"
        })
    }
}

export const Getallusers = async (req, res) => {
    try {
        const alldata = await Usermodel.find().select("-password")
        return res.json({
            success: true,
            msg: "All user Fetched",
            data: alldata
        })
    }
    catch (e) {
        console.log(e)
        return res.status(500).json({
            success: false,
            msg: e.message || "Failed to fetch users"
        })
    }
}

// http://localhost:5555/api/userroutes/deleteuser/:id
export const Deleteemployee = async (req, res) => {
    const { id } = req.params
    try {
        const user = await Usermodel.findById(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                msg: "User not found"
            });
        }

        if (user.img) {
            const deleteImage = await deleteFromCloudinary(user.img);

            // Check if the image was successfully deleted
            if (deleteImage.result !== 'ok') {
                return res.status(500).json({
                    success: false,
                    msg: "Error deleting image from Cloudinary",
                    data: deleteImage
                });
            }
        }

        // Delete the document from MongoDB
        const deleteuser = await Usermodel.deleteOne({ _id: id });
        return res.json({
            success: true,
            data: deleteuser,
            msg: "user deleted successfully"
        });
    }
    catch (e) {
        console.log(e)
        return res.status(500).json({
            success: false,
            msg: e.message || "Failed to delete user"
        })
    }
}
