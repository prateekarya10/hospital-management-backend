import express from 'express';
import {
    createPatient, searchPatients, analytics, getPatientById, updatePatient, deletePatient,
    getPatientAppointments,
    updatePatientVitals,
    getDoctorDashboardStats,
    getTodaysAppointments,
    getPatientsPendingVitals,
    getPharmacistStats,
    updatePatientAppointment,
    getReceptionistStats
} from '../controllers/patientController.js';
import { patientValidation } from '../utils/validators.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Doctor-only endpoints
router.post('/', auth(['doctor']), patientValidation, createPatient);
router.put('/:patientId', auth(['doctor']), updatePatient);
router.get('/dashboard-stats', auth(['doctor']), getDoctorDashboardStats);
router.patch('/:patientId/appointments', auth(['doctor', 'receptionist']), updatePatientAppointment);

// Admin-only endpoints
router.delete('/:patientId', auth(['admin']), deletePatient);
router.get('/analytics', auth(['admin']), analytics);

// Shared endpoints with different access levels
router.get('/search', auth(['doctor', 'pharmacist', 'receptionist', 'admin']), searchPatients);
router.get('/:patientId', auth(['doctor', 'pharmacist', 'receptionist', 'admin']), getPatientById);

// Nurse-specific endpoints
router.patch('/:patientId/vitals', auth(['pharmacist']), updatePatientVitals);
router.get('/pending/vitals', auth(['pharmacist']), getPatientsPendingVitals);
router.get('/pharmacist/stats', auth(['pharmacist']), getPharmacistStats);

// Receptionist-specific endpoints
router.get('/:patientId/appointments', auth(['receptionist', 'doctor', 'admin']), getPatientAppointments);
router.get('/appointments/today', auth(['receptionist',"doctor"]), getTodaysAppointments);
router.get('/receptionist/stats', auth(['receptionist']), getReceptionistStats);



export default router;
