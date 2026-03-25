import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  habits: defineTable({
    text: v.string(),
    monday: v.boolean(),
    tuesday: v.boolean(),
    wednesday: v.boolean(),
    thursday: v.boolean(),
    friday: v.boolean(),
    saturday: v.boolean(),
    sunday: v.boolean(),
    userId: v.string(),
  }),
  weekly_history: defineTable({
    text: v.string(),
    weekEnding: v.string(),
    monday: v.boolean(),
    tuesday: v.boolean(),
    wednesday: v.boolean(),
    thursday: v.boolean(),
    friday: v.boolean(),
    saturday: v.boolean(),
    sunday: v.boolean(),
    userId: v.string(),
  }),


});
