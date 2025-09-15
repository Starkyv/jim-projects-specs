// @ts-nocheck
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Main users table - stores both PTs and Clients
  users: defineTable({
    // Basic user info
    name: v.string(),
    phoneNumber: v.string(),
    userType: v.union(v.literal("personal_trainer"), v.literal("client")),

    // Authentication
    isPhoneVerified: v.boolean(),
    clerkUserId: v.optional(v.string()), // Clerk user ID for authentication

    // PT-specific fields
    clients: v.optional(v.array(v.id("users"))), // Array of client IDs for PTs

    // Client-specific fields
    personalTrainerId: v.optional(v.id("users")), // Reference to their PT
    hasCompletedQuestionnaire: v.optional(v.boolean()),

    // Metadata
    createdAt: v.number(),
    lastActiveAt: v.number(),
  })
    .index("by_phone", ["phoneNumber"])
    .index("by_user_type", ["userType"])
    .index("by_clerk_user_id", ["clerkUserId"])
    .index("by_personal_trainer", ["personalTrainerId"]),

  // Invitations table - tracks PT invitations to clients
  invitations: defineTable({
    personalTrainerId: v.id("users"),
    clientPhoneNumber: v.string(),
    inviteCode: v.string(), // Unique invite code/link
    status: v.union(
      v.literal("pending"), // Invite sent, not yet used
      v.literal("accepted"), // Client accepted and registered
      v.literal("expired"), // Invite expired
      v.literal("cancelled"), // PT cancelled the invite
    ),
    expiresAt: v.number(),
    acceptedAt: v.optional(v.number()),
    acceptedByUserId: v.optional(v.id("users")), // Who accepted the invite
    createdAt: v.number(),
  })
    .index("by_invite_code", ["inviteCode"])
    .index("by_personal_trainer", ["personalTrainerId"])
    .index("by_client_phone", ["clientPhoneNumber"])
    .index("by_status", ["status"]),

  // Questionnaire responses table
  questionnaireResponses: defineTable({
    userId: v.id("users"),
    personalTrainerId: v.id("users"),
    responses: v.object({
      // Basic health info
      age: v.optional(v.number()),
      height: v.optional(v.number()), // in cm
      weight: v.optional(v.number()), // in kg
      gender: v.optional(
        v.union(
          v.literal("male"),
          v.literal("female"),
          v.literal("other"),
          v.literal("prefer_not_to_say"),
        ),
      ),

      // Fitness goals
      primaryGoal: v.optional(
        v.union(
          v.literal("weight_loss"),
          v.literal("muscle_gain"),
          v.literal("endurance"),
          v.literal("strength"),
          v.literal("general_fitness"),
          v.literal("rehabilitation"),
        ),
      ),

      // Experience level
      fitnessLevel: v.optional(
        v.union(
          v.literal("beginner"),
          v.literal("intermediate"),
          v.literal("advanced"),
        ),
      ),

      // Health conditions
      hasInjuries: v.optional(v.boolean()),
      injuryDetails: v.optional(v.string()),
      hasMedicalConditions: v.optional(v.boolean()),
      medicalConditionDetails: v.optional(v.string()),

      // Workout preferences
      preferredWorkoutDays: v.optional(v.array(v.number())), // 0-6 (Sunday-Saturday)
      preferredWorkoutTime: v.optional(
        v.union(
          v.literal("morning"),
          v.literal("afternoon"),
          v.literal("evening"),
          v.literal("flexible"),
        ),
      ),
      workoutDuration: v.optional(
        v.union(
          v.literal("30_minutes"),
          v.literal("45_minutes"),
          v.literal("60_minutes"),
          v.literal("90_minutes"),
          v.literal("flexible"),
        ),
      ),

      // Equipment access
      hasGymAccess: v.optional(v.boolean()),
      homeEquipment: v.optional(v.array(v.string())),

      // Additional notes
      additionalNotes: v.optional(v.string()),
    }),
    completedAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_personal_trainer", ["personalTrainerId"]),

  // Contact imports table - for PT contact management
  contactImports: defineTable({
    personalTrainerId: v.id("users"),
    contacts: v.array(
      v.object({
        name: v.string(),
        phoneNumber: v.string(),
        isSelected: v.boolean(),
        isInvited: v.boolean(),
      }),
    ),
    importedAt: v.number(),
  }).index("by_personal_trainer", ["personalTrainerId"]),
});
