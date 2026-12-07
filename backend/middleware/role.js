// Restricts a route to the given roles. Must run after the auth middleware.
export const requireRole = (...roles) => (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            msg: "Not authorized"
        });
    }

    if (!roles.includes(req.user.role)) {
        return res.status(403).json({
            success: false,
            msg: "Admin access required"
        });
    }

    next();
};

export const adminOnly = requireRole("admin");
