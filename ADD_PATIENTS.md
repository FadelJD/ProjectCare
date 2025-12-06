# Add Patients to Convex

## Method 1: Using Convex Dashboard (Easiest)

1. Go to: https://dashboard.convex.dev
2. Select deployment: `spotted-lobster-41`
3. Go to "Functions" tab
4. Run the `patients:create` mutation with the following data:

### Patient 1:
```json
{
  "patientId": "PAT-001",
  "firstName": "John",
  "lastName": "Smith",
  "dateOfBirth": "1985-03-15",
  "gender": "Male",
  "phone": "+1-555-0101",
  "email": "john.smith@email.com",
  "address": "123 Main Street, City, State 12345",
  "medicalRecordNumber": "MRN-2024-001",
  "admissionDate": "2024-01-15",
  "diagnosis": "Hypertension, Type 2 Diabetes",
  "status": "Active"
}
```

### Patient 2:
```json
{
  "patientId": "PAT-002",
  "firstName": "Sarah",
  "lastName": "Johnson",
  "dateOfBirth": "1990-07-22",
  "gender": "Female",
  "phone": "+1-555-0102",
  "email": "sarah.johnson@email.com",
  "address": "456 Oak Avenue, City, State 12346",
  "medicalRecordNumber": "MRN-2024-002",
  "admissionDate": "2024-01-20",
  "diagnosis": "Asthma, Seasonal Allergies",
  "status": "Active"
}
```

## Method 2: Using Browser Console

Open browser console on your React app and run:

```javascript
// Make sure Convex is connected
import { convex } from './src/lib/convex.js';
import { api } from './convex/_generated/api.js';

const patients = [
  {
    patientId: "PAT-001",
    firstName: "John",
    lastName: "Smith",
    dateOfBirth: "1985-03-15",
    gender: "Male",
    phone: "+1-555-0101",
    email: "john.smith@email.com",
    address: "123 Main Street, City, State 12345",
    medicalRecordNumber: "MRN-2024-001",
    admissionDate: "2024-01-15",
    diagnosis: "Hypertension, Type 2 Diabetes",
    status: "Active",
  },
  {
    patientId: "PAT-002",
    firstName: "Sarah",
    lastName: "Johnson",
    dateOfBirth: "1990-07-22",
    gender: "Female",
    phone: "+1-555-0102",
    email: "sarah.johnson@email.com",
    address: "456 Oak Avenue, City, State 12346",
    medicalRecordNumber: "MRN-2024-002",
    admissionDate: "2024-01-20",
    diagnosis: "Asthma, Seasonal Allergies",
    status: "Active",
  }
];

// Add patients
for (const patient of patients) {
  await convex.mutation(api.patients.create, patient);
  console.log(`Added: ${patient.firstName} ${patient.lastName}`);
}
```

## Method 3: Direct HTTP Request

Use curl or Postman to send POST requests to:
`https://spotted-lobster-41.convex.site/api/mutation/patients:create`

With authentication header and JSON body.

