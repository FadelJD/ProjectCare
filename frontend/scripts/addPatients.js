/**
 * Add patients to Convex using Convex CLI
 * Run this after: npx convex dev
 * Then use: node scripts/addPatients.js
 */

import { ConvexHttpClient } from "convex/browser";

const CONVEX_URL = "https://spotted-lobster-41.convex.cloud";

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
  const client = new ConvexHttpClient(CONVEX_URL);
  
  console.log("Adding patients to Convex...");
  
  for (const patient of patients) {
    try {
      const result = await client.mutation("patients:create", patient);
      console.log(`✅ Added: ${patient.firstName} ${patient.lastName} (${result})`);
    } catch (error) {
      console.error(`❌ Error adding ${patient.patientId}:`, error.message);
    }
  }
  
  // Verify
  const allPatients = await client.query("patients:list");
  console.log(`\n📊 Total patients in database: ${allPatients.length}`);
}

addPatients().catch(console.error);

