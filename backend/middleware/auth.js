import jwt from "jsonwebtoken";
import Usermodel from "../models/usermodel.js";

// Verifies the Bearer token and attaches the matching user (without password) to req.user
const auth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization || "";
        const [scheme, token] = authHeader.split(" ");

        if (scheme !== "Bearer" || !token) {
            return res.status(401).json({
                success: false,
                msg: "Not authorized, token missing"
            });
        }

        if (!process.env.JWT_SECRET) {
            return res.status(500).json({
                success: false,
                msg: "JWT_SECRET is not configured on the server"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await Usermodel.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({
                success: false,
                msg: "Not authorized, user no longer exists"
            });
        }

        req.user = user;
        next();
    } catch (e) {
        return res.status(401).json({
            success: false,
            msg: "Not authorized, token is invalid or expired"
        });
    }
};

export default auth;
