import multer from "multer"

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "uploads/")
    },
    filename: function (req, file, cb) {
      cb(null,`${Date.now()}-${file.originalname}`) //file name

      // cb(null, file.fieldname+"_"+Date.now()+path.extname(file.originalname)) //file name

    }
  })

// Only images are accepted, and the file must not exceed 5MB
const fileFilter = (req, file, cb) => {
  if (file.mimetype && file.mimetype.startsWith("image/")) {
    return cb(null, true)
  }

  const error = new Error("Only image files are allowed")
  error.status = 400
  return cb(error)
}

export const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
    files: 1
  }
})
