import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Cloudinary URLs look like:
// https://res.cloudinary.com/<cloud>/image/upload/v123456/folder/name.ext
export const getCloudinaryPublicId = (imageUrl) => {
    if (!imageUrl || typeof imageUrl !== "string") {
        return null;
    }

    const cleanUrl = imageUrl.split("?")[0];
    const uploadMarker = "/upload/";
    const uploadIndex = cleanUrl.indexOf(uploadMarker);

    let publicId = uploadIndex !== -1
        ? cleanUrl.slice(uploadIndex + uploadMarker.length)
        : cleanUrl.split("/").pop();

    publicId = publicId.replace(/^v\d+\//, ""); // drop the version segment
    return publicId.replace(/\.[^/.]+$/, "");   // drop the file extension
};

// Deletes the image behind a Cloudinary secure URL. Returns the raw Cloudinary result.
export const deleteFromCloudinary = async (imageUrl) => {
    const publicId = getCloudinaryPublicId(imageUrl);
    if (!publicId) {
        return { result: "not found" };
    }

    return cloudinary.uploader.destroy(publicId);
};

export default deleteFromCloudinary;
