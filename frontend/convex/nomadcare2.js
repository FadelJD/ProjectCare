import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Query to get all nomadcare2 messages
export const list = query({
  handler: async (ctx) => {
    return await ctx.db
      .query("nomadcare2")
      .withIndex("by_timestamp")
      .order("desc")
      .take(100);
  },
});

// Mutation to add a new message to nomadcare2
export const send = mutation({
  args: {
    text: v.string(),
    translatedText: v.optional(v.string()),
    sender: v.union(v.literal("user"), v.literal("bot")),
    language: v.union(v.literal("en"), v.literal("ko")),
    timestamp: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const timestamp = args.timestamp || Date.now();
    const createdAt = Date.now();
    return await ctx.db.insert("nomadcare2", {
      text: args.text,
      translatedText: args.translatedText,
      sender: args.sender,
      language: args.language,
      timestamp,
      createdAt,
    });
  },
});
