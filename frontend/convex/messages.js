import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Query to get all messages
export const list = query({
  args: { sessionId: v.optional(v.string()) },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("messages")
      .withIndex("by_timestamp")
      .order("desc")
      .take(100);
  },
});

// Mutation to add a new message
export const send = mutation({
  args: {
    text: v.string(),
    translatedText: v.optional(v.string()),
    sender: v.union(v.literal("user"), v.literal("bot")),
    language: v.union(v.literal("en"), v.literal("ko")),
  },
  handler: async (ctx, args) => {
    const timestamp = Date.now();
    return await ctx.db.insert("messages", {
      text: args.text,
      translatedText: args.translatedText,
      sender: args.sender,
      language: args.language,
      timestamp,
    });
  },
});

// Mutation to clear messages
export const clear = mutation({
  handler: async (ctx) => {
    const messages = await ctx.db.query("messages").collect();
    await Promise.all(messages.map((msg) => ctx.db.delete(msg._id)));
    return { success: true };
  },
});


