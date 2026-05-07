import express from 'express';
import {
  getAllDoctors,
  getDoctorById,
  updateDoctorProfile,
  getDoctorStats
} from '../controllers/doctorController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllDoctors);
router.get('/stats', authenticate, authorize('admin'), getDoctorStats);
router.get('/:id', getDoctorById);
router.put('/profile', authenticate, authorize('doctor'), updateDoctorProfile);

export default router;
