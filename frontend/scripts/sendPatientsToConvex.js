/**
 * Script to send patient data directly to Convex
 * Run with: node scripts/sendPatientsToConvex.js
 */

import { ConvexHttpClient } from "convex/browser";

const CONVEX_URL = "https://spotted-lobster-41.convex.cloud";
const client = new ConvexHttpClient(CONVEX_URL);

// Sample patient data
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

async function sendPatients() {
  console.log("🚀 Connecting to Convex...");
  console.log("📍 URL:", CONVEX_URL);
  
  try {
    for (const patient of patients) {
      console.log(`\n📝 Sending patient: ${patient.firstName} ${patient.lastName} (${patient.patientId})...`);
      
      const result = await client.mutation("patients:create", patient);
      
      console.log(`✅ Patient ${patient.patientId} added successfully!`);
      console.log(`   ID: ${result}`);
    }
    
    console.log("\n✅ All patients sent successfully!");
    console.log(`\n📊 Total patients sent: ${patients.length}`);
    
    // Verify by querying
    console.log("\n🔍 Verifying data...");
    const allPatients = await client.query("patients:list");
    console.log(`✅ Found ${allPatients.length} patients in database`);
    
  } catch (error) {
    console.error("❌ Error sending patients:", error);
    process.exit(1);
  }
}

sendPatients();

