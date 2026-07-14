const auth = (req, res, next) => {

    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    if (token === "admin123") {
        req.user = {
            role: "admin"
        };
    } else {
        req.user = {
            role: "user"
        };
    }

    next();
};

export default auth;