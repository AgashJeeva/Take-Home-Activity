const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const cron = require('node-cron');
const patientRoutes = require('./routes/patientRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const { updateAgesAutomatically } = require('./controllers/patientController');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api/patients', patientRoutes);
app.use('/api/appointments', appointmentRoutes);

// Root route
app.get('/', (req, res) => {
    res.send('Patient Management System API is running.');
});

// CRON JOB: Update age automatically every year
// Syntax: '0 0 1 1 *' -> At 00:00 on day-of-month 1 in January.
// For demonstration/testing, we can set it to run more frequently or just show the logic.
// Requirement: "Update the age automatically every year"
cron.schedule('0 0 1 1 *', () => {
    updateAgesAutomatically();
});

// Optional: A more frequent job for demonstration (every minute) - commented out
// cron.schedule('* * * * *', () => {
//   console.log('Running per-minute demo age update...');
//   updateAgesAutomatically();
// });

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Cron job scheduled: Patient ages will be updated on Jan 1st every year.');
});
