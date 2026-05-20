"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMe = exports.login = exports.register = void 0;
const User_1 = __importDefault(require("../models/User"));
const jwt_1 = require("../utils/jwt");
const CustomError_1 = require("../utils/CustomError");
const register = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;
        const userExists = await User_1.default.findOne({ email });
        if (userExists) {
            return next(new CustomError_1.CustomError('User already exists', 400));
        }
        const user = await User_1.default.create({
            name,
            email,
            password,
            role: role || 'Sales User',
        });
        if (user) {
            res.status(201).json({
                success: true,
                data: {
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    token: (0, jwt_1.generateToken)(user._id.toString()),
                },
            });
        }
        else {
            return next(new CustomError_1.CustomError('Invalid user data', 400));
        }
    }
    catch (error) {
        next(error);
    }
};
exports.register = register;
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await User_1.default.findOne({ email }).select('+password');
        if (user && (await user.matchPassword(password))) {
            res.status(200).json({
                success: true,
                data: {
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    token: (0, jwt_1.generateToken)(user._id.toString()),
                },
            });
        }
        else {
            return next(new CustomError_1.CustomError('Invalid email or password', 401));
        }
    }
    catch (error) {
        next(error);
    }
};
exports.login = login;
const getMe = async (req, res, next) => {
    try {
        const user = await User_1.default.findById(req.user?.id);
        if (!user) {
            return next(new CustomError_1.CustomError('User not found', 404));
        }
        res.status(200).json({
            success: true,
            data: user,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getMe = getMe;
