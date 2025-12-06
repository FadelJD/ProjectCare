# Instructions to Send Patients to Convex

## ✅ Bootstrap Icons Fixed
- Package installed: `bootstrap-icons`
- Import error resolved
- Restart React app to see changes

## 📋 Patient Data Ready

Two patient records are ready to be sent:

### Patient 1: John Smith
- Patient ID: PAT-001
- Medical Record: MRN-2024-001
- Diagnosis: Hypertension, Type 2 Diabetes
- Status: Active

### Patient 2: Sarah Johnson  
- Patient ID: PAT-002
- Medical Record: MRN-2024-002
- Diagnosis: Asthma, Seasonal Allergies
- Status: Active

## 🚀 How to Send (Choose One Method)

### Method 1: Convex Dashboard (Recommended)
1. Go to: https://dashboard.convex.dev
2. Select: `spotted-lobster-41` deployment
3. Click "Functions" → "patients:create"
4. Paste patient JSON and click "Run"
5. Repeat for second patient

### Method 2: Browser Console
1. Open your React app: http://localhost:5173
2. Open browser console (F12)
3. Copy and paste this code:

```javascript
// Make sure Convex client is available
const { convex } = await import('./src/lib/convex.js');
const { api } = await import('./convex/_generated/api.js');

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

for (const patient of patients) {
  await convex.mutation(api.patients.create, patient);
  console.log(`✅ Added: ${patient.firstName} ${patient.lastName}`);
}
```

### Method 3: Create a Test Page
Create a temporary page that runs on mount to add patients.

## ✅ What's Been Created

1. **Schema**: `frontend/convex/schema.js` - Patients table defined
2. **Functions**: `frontend/convex/patients.js` - CRUD operations
3. **Sample Data**: Ready in scripts folder
4. **Connection**: Convex URL configured

## 🔍 Verify After Adding

Check Convex Dashboard → Data → `patients` table to see the records.

