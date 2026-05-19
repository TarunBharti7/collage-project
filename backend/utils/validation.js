// Validation middleware for input sanitization and validation
import { body, validationResult } from 'express-validator';

// Middleware to check validation results
export const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            error: "Validation failed", 
            details: errors.array().map(err => ({ field: err.param, message: err.msg }))
        });
    }
    next();
};

// User registration validation
export const validateUserRegistration = [
    body('name')
        .trim()
        .notEmpty().withMessage('Name is required')
        .isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
    body('email')
        .trim()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Invalid email format'),
    body('password')
        .notEmpty().withMessage('Password is required')
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('phone_num')
        .optional()
        .trim()
        .matches(/^[0-9]{10}$/).withMessage('Phone number must be 10 digits'),
    body('address')
        .optional()
        .trim()
        .isLength({ max: 255 }).withMessage('Address too long'),
    body('pincode')
        .optional()
        .matches(/^[0-9]{6}$/).withMessage('Pincode must be 6 digits'),
    handleValidationErrors
];

// User login validation
export const validateUserLogin = [
    body('email')
        .trim()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Invalid email format'),
    body('password')
        .notEmpty().withMessage('Password is required'),
    handleValidationErrors
];

// Product validation
export const validateProduct = [
    body('name')
        .trim()
        .notEmpty().withMessage('Product name is required')
        .isLength({ min: 3 }).withMessage('Product name must be at least 3 characters'),
    body('price')
        .notEmpty().withMessage('Price is required')
        .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('description')
        .optional()
        .trim()
        .isLength({ max: 1000 }).withMessage('Description too long'),
    body('category')
        .trim()
        .notEmpty().withMessage('Category is required'),
    handleValidationErrors
];

// Order validation
export const validateOrder = [
    body('user_id')
        .notEmpty().withMessage('User ID is required')
        .isInt().withMessage('Invalid user ID'),
    body('total_price')
        .notEmpty().withMessage('Total price is required')
        .isFloat({ min: 0 }).withMessage('Total price must be positive'),
    body('address')
        .trim()
        .notEmpty().withMessage('Address is required'),
    handleValidationErrors
];
