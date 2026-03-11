import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

const protect = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ msg: "Not Authorized" });
    }

    const token = authHeader.split(' ')[1]?.trim();

    if (!token || token === 'null' || token === 'undefined' || token.split('.').length !== 3) {
        return res.status(401).json({ msg: "Invalid token" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id).select('-password');

        if (!req.user) {
            return res.status(401).json({ msg: "User not found" });
        }

        return next();
    } catch (error) {
        console.log("verification failed", error.message);
        return res.status(401).json({ msg: "Not Authorized" });
    }
};
export default protect;
