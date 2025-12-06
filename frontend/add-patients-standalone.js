/**
 * Standalone script to add patients to Convex
 * Run: node add-patients-standalone.js
 * 
 * This script runs independently of React
 */

const CONVEX_URL = "https://spotted-lobster-41.convex.cloud";

// Patient data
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
  },
];

async function addPatients() {
  console.log("🚀 Connecting to Convex:", CONVEX_URL);
  console.log("📋 Adding", patients.length, "patients...\n");

  // Note: This requires Convex HTTP client or direct API calls
  // For now, output the data that needs to be sent
  console.log("📝 Patient Data to Send:\n");
  
  for (let i = 0; i < patients.length; i++) {
    const patient = patients[i];
    console.log(`Patient ${i + 1}:`);
    console.log(JSON.stringify(patient, null, 2));
    console.log("\n");
  }

  console.log("✅ Use Convex Dashboard to add these patients:");
  console.log("   1. Go to: https://dashboard.convex.dev");
  console.log("   2. Select deployment: spotted-lobster-41");
  console.log("   3. Go to Functions → patients:create");
  console.log("   4. Paste each patient JSON and run");
}

addPatients().catch(console.error);

