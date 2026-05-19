import jwt from "jsonwebtoken";

export const verifyUser = (req, res, next) => {
    const token = req.cookies.token;
    
    if (!token) {
        return res.status(401).json({ 
            status: "Error",
            error: "You are not authenticated. Please login." 
        });
    }
    
    // ✅ Use consistent secret key with fallback
    const secretKey = process.env.JWT_SECRET_KEY || "default-user-secret-key";
    
    jwt.verify(token, secretKey, (err, decoded) => {
        if (err) {
            console.error("Token verification error:", err.name);
            
            if (err.name === 'TokenExpiredError') {
                return res.status(401).json({ 
                    status: "Error",
                    error: "Token has expired. Please login again." 
                });
            }
            
            if (err.name === 'JsonWebTokenError') {
                return res.status(401).json({ 
                    status: "Error",
                    error: "Invalid token. Please login again." 
                });
            }
            
            return res.status(401).json({ 
                status: "Error",
                error: "Token verification failed." 
            });
        }
        
        // ✅ Set user info in request
        req.email = decoded.email;
        req.user_id = decoded.user_id;  // Also pass user_id
        
        next();
    });
};