import express from 'express';
import {
  bookAppointment,
  getAllAppointments,
  getAppointmentById,
  getMyAppointments,
  updateAppointment,
  cancelAppointment,
  getAppointmentStats
} from '../controllers/appointmentController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, authorize('patient'), bookAppointment);
router.get('/', authenticate, authorize('admin', 'doctor'), getAllAppointments);
router.get('/stats', authenticate, authorize('admin'), getAppointmentStats);
router.get('/user/:patientId', authenticate, getMyAppointments);
router.get('/:id', authenticate, getAppointmentById);
router.put('/:id', authenticate, authorize('doctor', 'admin'), updateAppointment);
router.put('/:id/cancel', authenticate, cancelAppointment);

export default router;
