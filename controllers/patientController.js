const { patients } = require('../data/store');
const { v4: uuidv4 } = require('uuid');

const getAllPatients = (req, res) => {
    res.json(patients);
};

const createPatient = (req, res) => {
    const { name, nic, age, address, previousCaseHistory } = req.body;

    if (!name || !nic || !age || !address) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    const newPatient = {
        id: uuidv4(),
        name,
        nic,
        age: parseInt(age),
        address,
        previousCaseHistory: previousCaseHistory || ''
    };

    patients.push(newPatient);
    res.status(201).json(newPatient);
};

const updateAddress = (req, res) => {
    const { id } = req.params;
    const { address } = req.body;

    const patient = patients.find(p => p.id === id);
    if (!patient) {
        return res.status(404).json({ message: 'Patient not found' });
    }

    if (!address) {
        return res.status(400).json({ message: 'Address is required' });
    }

    patient.address = address;
    res.json({ message: 'Address updated successfully', patient });
};

// Requirement: Write a function to update the age automatically every year
const updateAgesAutomatically = () => {
    patients.forEach(patient => {
        patient.age += 1;
    });
    console.log('Automated Task: All patient ages have been incremented by 1.');
};

module.exports = {
    getAllPatients,
    createPatient,
    updateAddress,
    updateAgesAutomatically
};
