"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteLead = exports.updateLead = exports.createLead = exports.getLead = exports.getLeads = void 0;
const Lead_1 = __importDefault(require("../models/Lead"));
const CustomError_1 = require("../utils/CustomError");
const getLeads = async (req, res, next) => {
    try {
        const { page = '1', limit = '10', search, status, source, sortBy } = req.query;
        const query = {};
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } },
            ];
        }
        if (status)
            query.status = status;
        if (source)
            query.source = source;
        const sortOptions = {};
        if (sortBy) {
            const [field, order] = sortBy.split(':');
            sortOptions[field] = order === 'desc' ? -1 : 1;
        }
        else {
            sortOptions.createdAt = -1; // default sort
        }
        const pageNumber = parseInt(page, 10);
        const limitNumber = parseInt(limit, 10);
        const skip = (pageNumber - 1) * limitNumber;
        const leads = await Lead_1.default.find(query)
            .sort(sortOptions)
            .skip(skip)
            .limit(limitNumber)
            .populate('assignedTo', 'name email');
        const total = await Lead_1.default.countDocuments(query);
        res.status(200).json({
            success: true,
            count: leads.length,
            total,
            totalPages: Math.ceil(total / limitNumber),
            currentPage: pageNumber,
            data: leads,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getLeads = getLeads;
const getLead = async (req, res, next) => {
    try {
        const lead = await Lead_1.default.findById(req.params.id).populate('assignedTo', 'name email');
        if (!lead) {
            return next(new CustomError_1.CustomError('Lead not found', 404));
        }
        res.status(200).json({ success: true, data: lead });
    }
    catch (error) {
        next(error);
    }
};
exports.getLead = getLead;
const createLead = async (req, res, next) => {
    try {
        const lead = await Lead_1.default.create({
            ...req.body,
            assignedTo: req.user?.id,
        });
        res.status(201).json({ success: true, data: lead });
    }
    catch (error) {
        next(error);
    }
};
exports.createLead = createLead;
const updateLead = async (req, res, next) => {
    try {
        let lead = await Lead_1.default.findById(req.params.id);
        if (!lead) {
            return next(new CustomError_1.CustomError('Lead not found', 404));
        }
        lead = await Lead_1.default.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        res.status(200).json({ success: true, data: lead });
    }
    catch (error) {
        next(error);
    }
};
exports.updateLead = updateLead;
const deleteLead = async (req, res, next) => {
    try {
        const lead = await Lead_1.default.findById(req.params.id);
        if (!lead) {
            return next(new CustomError_1.CustomError('Lead not found', 404));
        }
        await lead.deleteOne();
        res.status(200).json({ success: true, data: {} });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteLead = deleteLead;
