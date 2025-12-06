# Quick Add Patients to Convex

## ✅ Bootstrap Icons Fixed
- Installed: `bootstrap-icons` package
- **Restart React app** to resolve import error

## 🚀 Add Patients (No React Involved)

### Easiest Method: Convex Dashboard

1. **Open Dashboard**: https://dashboard.convex.dev
2. **Select**: `spotted-lobster-41` deployment
3. **Navigate**: Functions → `patients:create`
4. **Copy & Paste** each patient JSON below and click "Run"

---

### Patient 1: John Smith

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

### Patient 2: Sarah Johnson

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

---

## ✅ What's Ready

- ✅ Patients table schema created
- ✅ CRUD functions ready (`patients:create`, `patients:list`, etc.)
- ✅ Convex connected: `https://spotted-lobster-41.convex.cloud`
- ✅ Sample data prepared

## 🔍 Verify

After adding, check:
- Dashboard → Data → `patients` table
- Should see 2 patient records

## 📝 Files Created

- `frontend/convex/schema.js` - Added patients table
- `frontend/convex/patients.js` - Patient functions
- Sample data ready in multiple formats

