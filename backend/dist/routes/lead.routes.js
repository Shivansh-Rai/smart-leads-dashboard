"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const lead_controller_1 = require("../controllers/lead.controller");
const auth_1 = require("../middleware/auth");
const validate_1 = require("../middleware/validate");
const lead_schema_1 = require("../schemas/lead.schema");
const router = express_1.default.Router();
// Apply protection to all lead routes
router.use(auth_1.protect);
router
    .route('/')
    .get(lead_controller_1.getLeads)
    .post((0, validate_1.validate)(lead_schema_1.createLeadSchema), lead_controller_1.createLead);
router
    .route('/:id')
    .get(lead_controller_1.getLead)
    .put((0, validate_1.validate)(lead_schema_1.updateLeadSchema), lead_controller_1.updateLead)
    .delete((0, auth_1.authorize)('Admin'), lead_controller_1.deleteLead);
exports.default = router;
