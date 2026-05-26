const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: "No header found"
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decode = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        req.user = decode;

        next();
    } catch (err) {
        console.log(err);
        return res.status(401).json({
            message: "Invalid token"
        });
    }
};

module.exports = verifyToken;
