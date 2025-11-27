const jwt = require('jsonwebtoken')
const dotenv = require('dotenv')

dotenv.config();

const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers["authorization"];

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Unauthorized: Token missing" });
        }

        const token = authHeader.split(" ")[1];

        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
            if (err) {
                return res.status(401).json({ message: "Invalid or expired token" });
            }

            req.user = decoded; // bisa akses userId melalui req.user.id
            next();
        });

    } catch (error) {
        console.error("JWT Middleware Error:", error);
        return res.status(500).json({ message: "Server error" });
    }
};

module.exports = authMiddleware;
