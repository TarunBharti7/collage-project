// Error handling middleware
export const errorHandler = (err, req, res, next) => {
    console.error('Error:', err);
    
    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';
    
    res.status(status).json({
        error: message,
        status,
        timestamp: new Date().toISOString(),
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
};

// Not found middleware
export const notFoundHandler = (req, res) => {
    res.status(404).json({
        error: 'Route not found',
        status: 404,
        path: req.path,
        method: req.method
    });
};

// Custom API Error class
export class APIError extends Error {
    constructor(message, status = 500) {
        super(message);
        this.status = status;
    }
}
