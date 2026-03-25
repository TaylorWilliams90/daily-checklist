import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// 1. Fetch current habits for the UI
export const get = query({
  handler: async (ctx) => {
    return await ctx.db.query("habits").collect();
  },
});

// 2. Add a new habit (Initializes all days to false)
export const add = mutation({
  args: { text: v.string() },
  handler: async (ctx, args) => {
    await ctx.db.insert("habits", {
      text: args.text,
      monday: false,
      tuesday: false,
      wednesday: false,
      thursday: false,
      friday: false,
      saturday: false,
      sunday: false,
      userId: "user_1", 
    });
  },
});

// 3. Toggle a specific day's checkbox
export const toggleDay = mutation({
  args: { 
    id: v.id("habits"), 
    day: v.string(), 
    completed: v.boolean() 
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { [args.day]: args.completed });
  },
});

// 4. Archive and Reset (The Weekly Refresh)
export const archive_week = mutation({
  args: {}, 
  handler: async (ctx) => {
    // A. Grab every habit currently in the "habits" table
    const habits = await ctx.db.query("habits").collect();
    
    // B. Calculate the "Week Ending" date (Most recent Sunday)
    const now = new Date();
    const lastSunday = new Date(now);
    lastSunday.setDate(now.getDate() - (now.getDay() || 7));
    const weekEndingLabel = lastSunday.toISOString().split('T')[0];

    // C. The Loop: Process each habit one by one
    for (const habit of habits) {
      // 1. Snapshot: Copy current state to the history table
      await ctx.db.insert("weekly_history", {
        text: habit.text,
        monday: habit.monday,
        tuesday: habit.tuesday,
        wednesday: habit.wednesday,
        thursday: habit.thursday,
        friday: habit.friday,
        saturday: habit.saturday,
        sunday: habit.sunday,
        userId: habit.userId,
        weekEnding: weekEndingLabel,
      });

      // 2. Reset: Flip the "Live" habit back to all false for the new week
      await ctx.db.patch(habit._id, {
        monday: false,
        tuesday: false,
        wednesday: false,
        thursday: false,
        friday: false,
        saturday: false,
        sunday: false,
      });
    }
  },
});

// 5. Remove a habit entirely
export const remove = mutation({
  args: { id: v.id("habits") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

export const getHistory = query({
  handler: async (ctx) => {
    // Fetches all past weeks, ordered by the weekEnding date
    return await ctx.db.query("weekly_history")
      .order("desc")
      .take(10); // Look at the last 10 weeks
  },
});