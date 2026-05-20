"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorize = exports.protect = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const CustomError_1 = require("../utils/CustomError");
const User_1 = __importDefault(require("../models/User"));
const protect = async (req, _res, next) => {
    let token;
    if (req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
            const user = await User_1.default.findById(decoded.id).select('-password');
            if (!user) {
                return next(new CustomError_1.CustomError('Not authorized to access this route', 401));
            }
            req.user = user;
            next();
        }
        catch (error) {
            return next(new CustomError_1.CustomError('Not authorized to access this route', 401));
        }
    }
    if (!token) {
        return next(new CustomError_1.CustomError('Not authorized, no token', 401));
    }
};
exports.protect = protect;
const authorize = (...roles) => {
    return (req, _res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return next(new CustomError_1.CustomError(`User role ${req.user?.role} is not authorized to access this route`, 403));
        }
        next();
    };
};
exports.authorize = authorize;
