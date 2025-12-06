/**
 * Simple script to add patients - Run in browser console
 * Copy and paste this into browser console when on the React app
 */

const addPatients = async () => {
  // Import Convex (adjust path as needed)
  const { convex } = await import('../src/lib/convex.js');
  const { api } = await import('../convex/_generated/api.js');
  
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

  console.log("🚀 Adding patients to Convex...");
  
  for (const patient of patients) {
    try {
      const result = await convex.mutation(api.patients.create, patient);
      console.log(`✅ Added: ${patient.firstName} ${patient.lastName} (ID: ${result})`);
    } catch (error) {
      console.error(`❌ Error adding ${patient.patientId}:`, error);
    }
  }
  
  // Verify
  const allPatients = await convex.query(api.patients.list);
  console.log(`\n📊 Total patients in database: ${allPatients.length}`);
  console.log("Patients:", allPatients);
};

// Export for use
if (typeof window !== 'undefined') {
  window.addPatients = addPatients;
  console.log("✅ Run: addPatients() in console");
}

