import jwt from "jsonwebtoken";



export const verifyAdmin = (req, res, next) => {
    try {
        const token = req.cookies.token;
        
        if (!token) {
            return res.status(401).json({ Error: "You are not authenticated" });
        }

        jwt.verify(token, process.env.JWT_ADMIN_SECRET_KEY, (err, decoded) => {
            if (err) {
                console.error("Token verification error:", err);
                return res.status(403).json({ Error: "Token is not correct" });
            }

            req.email = decoded.email;
            next();
        });
    } catch (error) {
        console.error("Authentication error:", error);
        return res.status(500).json({ Error: "Internal server error" });
    }
};
