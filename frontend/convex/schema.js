import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  messages: defineTable({
    text: v.string(),
    translatedText: v.optional(v.string()),
    sender: v.union(v.literal("user"), v.literal("bot")),
    language: v.union(v.literal("en"), v.literal("ko")),
    timestamp: v.number(),
  }).index("by_timestamp", ["timestamp"]),
  
  chatSessions: defineTable({
    userId: v.optional(v.string()),
    title: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_user", ["userId"]),
  
  patients: defineTable({
    patientId: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    dateOfBirth: v.string(),
    gender: v.union(v.literal("Male"), v.literal("Female"), v.literal("Other")),
    phone: v.optional(v.string()),
    email: v.optional(v.string()),
    address: v.optional(v.string()),
    medicalRecordNumber: v.string(),
    admissionDate: v.string(),
    diagnosis: v.string(),
    status: v.union(v.literal("Active"), v.literal("Discharged"), v.literal("Pending")),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_patientId", ["patientId"])
    .index("by_medicalRecordNumber", ["medicalRecordNumber"]),
  
  nomadcare1: defineTable({
    text: v.string(),
    translatedText: v.optional(v.string()),
    sender: v.union(v.literal("user"), v.literal("bot")),
    language: v.union(v.literal("en"), v.literal("ko")),
    timestamp: v.number(),
    createdAt: v.number(),
  }).index("by_timestamp", ["timestamp"]),
  
  nomadcare2: defineTable({
    text: v.string(),
    translatedText: v.optional(v.string()),
    sender: v.union(v.literal("user"), v.literal("bot")),
    language: v.union(v.literal("en"), v.literal("ko")),
    timestamp: v.number(),
    createdAt: v.number(),
  }).index("by_timestamp", ["timestamp"]),
});


