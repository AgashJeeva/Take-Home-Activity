// Simple in-memory data store
let patients = [
  {
    id: '1',
    name: 'John Doe',
    nic: '199012345678',
    age: 34,
    address: '123 Main St, Colombo',
    previousCaseHistory: 'None'
  },
  {
    id: '2',
    name: 'Jane Smith',
    nic: '199587654321',
    age: 29,
    address: '456 Park Ave, Kandy',
    previousCaseHistory: 'Hypertension'
  }
];

let appointments = [
  {
    id: '101',
    patientId: '1',
    date: '2026-03-01',
    time: '10:00 AM',
    doctorName: 'Dr. Perera'
  }
];

// Doctor availability (simple map for demonstration)
let doctors = {
  'Dr. Perera': ['2026-03-01', '2026-03-02'],
  'Dr. Silva': ['2026-03-01', '2026-03-03']
};

module.exports = { patients, appointments, doctors };
