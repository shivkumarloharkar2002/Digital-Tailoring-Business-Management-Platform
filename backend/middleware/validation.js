import validator from "validator";

const CLOTH_TYPES = ["shirt", "pant", "kurta", "payjama", "safari"];
const READYMADE_CLOTH_TYPES = ["shirt", "pant", "kurta", "pyjama", "safari"];
const PATTERNS = ["solid", "checks", "strips", "prints"];
const SIZES = ["S", "M", "L", "XL", "XXL"];
const ORDER_STATUS = ["pending", "working", "complete"];
const MEASUREMENT_NUMBER_FIELDS = [
    "collar", "height", "sleeve", "chest", "waist", "sholder",
    "pantheight", "pantwaist", "panthibs", "pantabdomen", "pantthigh", "pantknee", "pantcalf", "pantinstep",
    "safaricollar", "safarichest", "safarishirtwaist", "safarisleeve", "safarisholder",
    "safaritrouserwaist", "safaritrouserhip", "safaritrouserthigh"
];

const isEmpty = (value) => value === undefined || value === null || String(value).trim() === "";
const isFilled = (value) => !isEmpty(value);
const isNumber = (value) => isFilled(value) && validator.isFloat(String(value));
const isPositiveNumber = (value) => isNumber(value) && Number(value) > 0;
const isPercent = (value) => isNumber(value) && Number(value) >= 0 && Number(value) <= 100;
const isMongoId = (value) => isFilled(value) && validator.isMongoId(String(value));
const isPhone = (value) => /^\d{9,12}$/.test(String(value));
const isIn = (value, list) => list.includes(value);

const fail = (res, msg) => res.status(400).json({ success: false, msg });

export const validateUserCreate = (req, res, next) => {
    const { username, phone, email, password, role } = req.body;

    if (!isFilled(username) || !isFilled(phone) || !isFilled(email) || !isFilled(password) || !isFilled(role)) {
        return fail(res, "Please fill all fields");
    }
    if (!validator.isEmail(String(email))) {
        return fail(res, "Please provide a valid email");
    }
    if (!isPhone(phone)) {
        return fail(res, "Phone number must be 9 to 12 digits");
    }
    if (!validator.isLength(String(password), { min: 8 })) {
        return fail(res, "Password must be at least 8 characters");
    }
    if (!isIn(role, ["employee", "admin"])) {
        return fail(res, "Role must be either employee or admin");
    }

    next();
};

export const validateUserUpdate = (req, res, next) => {
    const { username, phone, email, password, role, user_id } = req.body;

    if (!isFilled(user_id)) {
        return fail(res, "user_id is required");
    }
    if (!isFilled(username) || !isFilled(phone) || !isFilled(email) || !isFilled(role)) {
        return fail(res, "Please fill all fields");
    }
    if (!validator.isEmail(String(email))) {
        return fail(res, "Please provide a valid email");
    }
    if (!isPhone(phone)) {
        return fail(res, "Phone number must be 9 to 12 digits");
    }
    if (isFilled(password) && !validator.isLength(String(password), { min: 8 })) {
        return fail(res, "Password must be at least 8 characters");
    }
    if (!isIn(role, ["employee", "admin"])) {
        return fail(res, "Role must be either employee or admin");
    }

    next();
};

export const validateCustomerCreate = (req, res, next) => {
    const { name, phone, email } = req.body;

    if (!isFilled(name)) {
        return fail(res, "Customer name is required");
    }
    if (!isFilled(phone)) {
        return fail(res, "Customer phone is required");
    }
    if (!isPhone(phone)) {
        return fail(res, "Phone number must be 9 to 12 digits");
    }
    if (isFilled(email) && !validator.isEmail(String(email))) {
        return fail(res, "Please provide a valid email");
    }

    next();
};

export const validateOrderCreate = (req, res, next) => {
    const { customer_id, measurement_id, user_id, quantity, discount, cgstRate, sgstRate, cloth_type, status } = req.body;

    if (!isMongoId(customer_id)) {
        return fail(res, "A valid customer_id is required");
    }
    if (isFilled(measurement_id) && !isMongoId(measurement_id)) {
        return fail(res, "measurement_id must be a valid id");
    }
    if (isFilled(user_id) && !isMongoId(user_id)) {
        return fail(res, "user_id must be a valid id");
    }
    if (!isFilled(req.body.fabric_type)) {
        return fail(res, "fabric_type is required");
    }
    if (!isNumber(quantity) || !Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
        return fail(res, "quantity must be a positive integer");
    }
    if (isFilled(discount) && !isPercent(discount)) {
        return fail(res, "discount must be between 0 and 100");
    }
    if (isFilled(cgstRate) && !isPercent(cgstRate)) {
        return fail(res, "cgstRate must be between 0 and 100");
    }
    if (isFilled(sgstRate) && !isPercent(sgstRate)) {
        return fail(res, "sgstRate must be between 0 and 100");
    }
    if (isFilled(cloth_type) && !isIn(cloth_type, CLOTH_TYPES)) {
        return fail(res, "Invalid cloth_type");
    }
    if (isFilled(status) && !isIn(status, ORDER_STATUS)) {
        return fail(res, "Invalid order status");
    }

    next();
};

export const validateOrderUpdate = (req, res, next) => {
    const { id, status } = req.body;

    if (!isMongoId(id)) {
        return fail(res, "A valid order id is required");
    }
    if (!isIn(status, ORDER_STATUS)) {
        return fail(res, "Status must be pending, working or complete");
    }

    next();
};

export const validateMeasurement = (req, res, next) => {
    const { category } = req.body;

    if (isFilled(category) && !isIn(category, CLOTH_TYPES)) {
        return fail(res, "Invalid measurement category");
    }
    for (const field of MEASUREMENT_NUMBER_FIELDS) {
        if (isFilled(req.body[field]) && !isNumber(req.body[field])) {
            return fail(res, `${field} must be a number`);
        }
    }

    next();
};

const validateFabricBody = (req, res) => {
    const { title, color, price, cloth_type, fabric_type, pattern } = req.body;

    if (!isFilled(title) || !isFilled(color) || !isFilled(fabric_type)) {
        return "title, color and fabric_type are required";
    }
    if (!isPositiveNumber(price)) {
        return "price must be a positive number";
    }
    if (!isIn(cloth_type, CLOTH_TYPES)) {
        return "Invalid cloth_type";
    }
    if (!isIn(pattern, PATTERNS)) {
        return "Invalid pattern";
    }

    return null;
};

export const validateFabricCreate = (req, res, next) => {
    const error = validateFabricBody(req, res);
    if (error) {
        return fail(res, error);
    }
    next();
};

export const validateFabricUpdate = (req, res, next) => {
    if (!isMongoId(req.body.id)) {
        return fail(res, "A valid fabric id is required");
    }
    const error = validateFabricBody(req, res);
    if (error) {
        return fail(res, error);
    }
    next();
};

const validateReadymadeBody = (req, res) => {
    const { title, price, color, cloth_type, pattern, size } = req.body;

    if (!isFilled(title) || !isFilled(color)) {
        return "title and color are required";
    }
    if (!isPositiveNumber(price)) {
        return "price must be a positive number";
    }
    if (!isIn(cloth_type, READYMADE_CLOTH_TYPES)) {
        return "Invalid cloth_type";
    }
    if (!isIn(pattern, PATTERNS)) {
        return "Invalid pattern";
    }
    if (!isIn(size, SIZES)) {
        return "Invalid size";
    }

    return null;
};

export const validateReadymadeCreate = (req, res, next) => {
    const error = validateReadymadeBody(req, res);
    if (error) {
        return fail(res, error);
    }
    next();
};

export const validateReadymadeUpdate = (req, res, next) => {
    if (!isMongoId(req.body.id)) {
        return fail(res, "A valid readymade id is required");
    }
    const error = validateReadymadeBody(req, res);
    if (error) {
        return fail(res, error);
    }
    next();
};

const validateGalleryBody = (req, res) => {
    const { title, price, Color, cloth_type, pattern, size } = req.body;

    if (!isFilled(title) || !isFilled(Color)) {
        return "title and Color are required";
    }
    if (!isPositiveNumber(price)) {
        return "price must be a positive number";
    }
    if (!isIn(cloth_type, READYMADE_CLOTH_TYPES)) {
        return "Invalid cloth_type";
    }
    if (!isIn(pattern, PATTERNS)) {
        return "Invalid pattern";
    }
    if (!isIn(size, SIZES)) {
        return "Invalid size";
    }

    return null;
};

export const validateGalleryCreate = (req, res, next) => {
    const error = validateGalleryBody(req, res);
    if (error) {
        return fail(res, error);
    }
    next();
};

export const validateGalleryUpdate = (req, res, next) => {
    if (!isMongoId(req.body.id)) {
        return fail(res, "A valid gallery id is required");
    }
    const error = validateGalleryBody(req, res);
    if (error) {
        return fail(res, error);
    }
    next();
};

export const validateShilaiRateCreate = (req, res, next) => {
    const { cloth_type, rate } = req.body;

    if (!isIn(cloth_type, CLOTH_TYPES)) {
        return fail(res, "Invalid cloth_type");
    }
    if (!isPositiveNumber(rate)) {
        return fail(res, "rate must be a positive number");
    }

    next();
};

export const validateShilaiRateUpdate = (req, res, next) => {
    if (!isMongoId(req.body.id)) {
        return fail(res, "A valid rate id is required");
    }
    const { cloth_type, rate } = req.body;

    if (!isIn(cloth_type, CLOTH_TYPES)) {
        return fail(res, "Invalid cloth_type");
    }
    if (!isPositiveNumber(rate)) {
        return fail(res, "rate must be a positive number");
    }

    next();
};
