import express from 'express';
import {
  getAllPatients,
  getPatientById,
  updatePatientProfile,
  getPatientStats
} from '../controllers/patientController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, authorize('admin', 'doctor'), getAllPatients);
router.get('/stats', authenticate, authorize('admin'), getPatientStats);
router.get('/:id', authenticate, getPatientById);
router.put('/profile', authenticate, authorize('patient'), updatePatientProfile);

export default router;
