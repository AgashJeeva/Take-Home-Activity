const { appointments, doctors } = require('../data/store');
const { v4: uuidv4 } = require('uuid');

const getAllAppointments = (req, res) => {
    res.json(appointments);
};

// Requirement: Write a function to check the doctor’s availability
const checkAvailability = (req, res) => {
    const { doctorName, date } = req.query;

    if (!doctorName || !date) {
        return res.status(400).json({ message: 'Doctor name and date are required' });
    }

    const availability = doctors[doctorName];
    if (!availability) {
        return res.status(404).json({ message: 'Doctor not found' });
    }

    const isAvailable = availability.includes(date);

    // Also check if there's already an appointment at that time (simpler: check date/time combo)
    // For this exercise, we'll just check if the doctor works on that date.

    res.json({
        doctorName,
        date,
        available: isAvailable,
        message: isAvailable ? 'Doctor is available' : 'Doctor is not available on this date'
    });
};

const bookAppointment = (req, res) => {
    const { patientId, date, time, doctorName } = req.body;

    if (!patientId || !date || !time || !doctorName) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    // Check availability first
    const availability = doctors[doctorName];
    if (!availability || !availability.includes(date)) {
        return res.status(400).json({ message: 'Doctor is not available on this date' });
    }

    const newAppointment = {
        id: uuidv4(),
        patientId,
        date,
        time,
        doctorName
    };

    appointments.push(newAppointment);
    res.status(201).json(newAppointment);
};

// Requirement: Write a function to cancel appointment
const cancelAppointment = (req, res) => {
    const { id } = req.params;

    const index = appointments.findIndex(a => a.id === id);
    if (index === -1) {
        return res.status(404).json({ message: 'Appointment not found' });
    }

    appointments.splice(index, 1);
    res.json({ message: 'Appointment cancelled successfully' });
};

module.exports = {
    getAllAppointments,
    checkAvailability,
    bookAppointment,
    cancelAppointment
};
