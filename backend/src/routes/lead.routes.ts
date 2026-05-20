import express from 'express';
import {
  getLeads,
  getLead,
  createLead,
  updateLead,
  deleteLead,
} from '../controllers/lead.controller';
import { protect, authorize } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { createLeadSchema, updateLeadSchema } from '../schemas/lead.schema';

const router = express.Router();

// Apply protection to all lead routes
router.use(protect);

router
  .route('/')
  .get(getLeads)
  .post(validate(createLeadSchema), createLead);

router
  .route('/:id')
  .get(getLead)
  .put(validate(updateLeadSchema), updateLead)
  .delete(authorize('Admin'), deleteLead);

export default router;
