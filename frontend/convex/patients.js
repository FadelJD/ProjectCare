import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Query to get all patients
export const list = query({
  handler: async (ctx) => {
    return await ctx.db
      .query("patients")
      .order("desc")
      .collect();
  },
});

// Query to get patient by ID
export const getById = query({
  args: { patientId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("patients")
      .withIndex("by_patientId", (q) => q.eq("patientId", args.patientId))
      .first();
  },
});

// Mutation to add a new patient
export const create = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    return await ctx.db.insert("patients", {
      ...args,
      createdAt: now,
      updatedAt: now,
    });
  },
});

// Mutation to update a patient
export const update = mutation({
  args: {
    id: v.id("patients"),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    phone: v.optional(v.string()),
    email: v.optional(v.string()),
    address: v.optional(v.string()),
    diagnosis: v.optional(v.string()),
    status: v.optional(v.union(v.literal("Active"), v.literal("Discharged"), v.literal("Pending"))),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    const now = Date.now();
    await ctx.db.patch(id, {
      ...updates,
      updatedAt: now,
    });
    return { success: true };
  },
});

// Mutation to delete a patient
export const remove = mutation({
  args: { id: v.id("patients") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
    return { success: true };
  },
});

