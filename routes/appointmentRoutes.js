const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');

router.get('/', appointmentController.getAllAppointments);
router.get('/availability', appointmentController.checkAvailability);
router.post('/', appointmentController.bookAppointment);
router.delete('/:id', appointmentController.cancelAppointment);

module.exports = router;
