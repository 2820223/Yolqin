import { defineSchema, defineTable } from "convex/server";
import { authTables } from "@convex-dev/auth/server";
import { v } from "convex/values";

export default defineSchema({
  ...authTables,
  profiles: defineTable({
    userId: v.id("users"),
    xp: v.number(),
    level: v.number(),
    path: v.optional(v.string()), // 'Dasturchi', 'Dizayner', 'Tadbirkor'
    interests: v.optional(v.string()),
  }).index("by_user", ["userId"]),
});
