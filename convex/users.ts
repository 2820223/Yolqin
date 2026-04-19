import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";

export const current = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    const user = await ctx.db.get(userId);
    if (!user) return null;

    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    return { ...user, profile };
  },
});

export const ensureProfile = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Please sign in to continue");

    const existing = await ctx.db
      .query("profiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (existing) return existing._id;

    const profileId = await ctx.db.insert("profiles", {
      userId,
      xp: 0,
      level: 1,
    });
    return profileId;
  },
});

export const updateProfile = mutation({
  args: {
    xp: v.optional(v.number()),
    level: v.optional(v.number()),
    path: v.optional(v.string()),
    interests: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Please sign in to continue");

    let profile = await ctx.db
      .query("profiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    // Create profile if it doesn't exist
    if (!profile) {
      const profileId = await ctx.db.insert("profiles", {
        userId,
        xp: 0,
        level: 1,
      });
      profile = await ctx.db.get(profileId);
    }

    if (profile) {
      await ctx.db.patch(profile._id, args);
    }
    return null;
  },
});
