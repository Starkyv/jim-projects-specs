// @ts-nocheck
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Exercise library - pre-built and custom exercises
  exercises: defineTable({
    name: v.string(),
    description: v.optional(v.string()),
    instructions: v.optional(v.string()),
    primaryMuscleGroup: v.union(
      v.literal("chest"),
      v.literal("back"),
      v.literal("shoulders"),
      v.literal("biceps"),
      v.literal("triceps"),
      v.literal("abs"),
      v.literal("legs"),
      v.literal("glutes"),
      v.literal("calves"),
      v.literal("cardio"),
      v.literal("full_body"),
    ),
    secondaryMuscleGroups: v.optional(v.array(v.string())),
    equipmentType: v.union(
      v.literal("bodyweight"),
      v.literal("dumbbell"),
      v.literal("barbell"),
      v.literal("cable"),
      v.literal("machine"),
      v.literal("kettlebell"),
      v.literal("resistance_band"),
      v.literal("other"),
    ),
    difficultyLevel: v.union(
      v.literal("beginner"),
      v.literal("intermediate"),
      v.literal("advanced"),
    ),
    isCustom: v.boolean(),
    createdBy: v.optional(v.id("users")),
    mediaUrls: v.optional(v.array(v.string())),
    createdAt: v.number(),
  })
    .index("by_muscle_group", ["primaryMuscleGroup"])
    .index("by_equipment", ["equipmentType"])
    .index("by_difficulty", ["difficultyLevel"])
    .index("by_creator", ["createdBy"])
    .index("by_custom", ["isCustom"]),

  // Workout templates - reusable workout structures
  workoutTemplates: defineTable({
    name: v.string(),
    description: v.optional(v.string()),
    personalTrainerId: v.id("users"),
    isPublic: v.boolean(),
    tags: v.optional(v.array(v.string())),
    estimatedDuration: v.optional(v.number()),
    difficultyLevel: v.optional(
      v.union(
        v.literal("beginner"),
        v.literal("intermediate"),
        v.literal("advanced"),
      ),
    ),
    usageCount: v.number(),
    createdAt: v.number(),
    lastUsedAt: v.optional(v.number()),
    // Store entire workout structure as JSON for efficiency
    workoutStructure: v.object({
      days: v.array(
        v.object({
          dayOfWeek: v.number(), // 0-6 (Sunday-Saturday)
          dayName: v.optional(v.string()),
          exercises: v.array(
            v.object({
              exerciseId: v.id("exercises"),
              order: v.number(),
              sets: v.number(),
              reps: v.union(v.number(), v.string()),
              restTime: v.optional(v.number()),
              weight: v.optional(v.string()),
              notes: v.optional(v.string()),
              equipment: v.optional(v.string()),
            }),
          ),
        }),
      ),
    }),
  })
    .index("by_personal_trainer", ["personalTrainerId"])
    .index("by_public", ["isPublic"])
    .index("by_difficulty", ["difficultyLevel"])
    .index("by_usage", ["usageCount"]),

  // Active client workouts - current workout assigned to a client
  // This stores the entire workout structure as JSON for efficiency
  clientWorkouts: defineTable({
    clientId: v.id("users"),
    personalTrainerId: v.id("users"),
    name: v.string(),
    description: v.optional(v.string()),
    templateId: v.optional(v.id("workoutTemplates")), // if created from template
    isActive: v.boolean(), // true if this is the client's current workout
    assignedAt: v.number(),
    assignedBy: v.id("users"), // PT who assigned it
    lastModifiedAt: v.number(), // when workout was last modified
    lastModifiedBy: v.id("users"), // PT who last modified it
    personalMessage: v.optional(v.string()), // message from PT when assigning
    estimatedDuration: v.optional(v.number()),
    difficultyLevel: v.optional(
      v.union(
        v.literal("beginner"),
        v.literal("intermediate"),
        v.literal("advanced"),
      ),
    ),
    version: v.number(), // increment for major changes, same for minor edits
    changeType: v.optional(
      v.union(
        v.literal("minor_edit"), // small changes like sets/reps
        v.literal("major_change"), // significant routine changes
        v.literal("new_assignment"), // completely new workout
      ),
    ),
    // Store entire workout structure as JSON for efficiency
    workoutStructure: v.object({
      days: v.array(
        v.object({
          dayOfWeek: v.number(), // 0-6 (Sunday-Saturday)
          dayName: v.optional(v.string()),
          exercises: v.array(
            v.object({
              exerciseId: v.id("exercises"),
              order: v.number(),
              sets: v.number(),
              reps: v.union(v.number(), v.string()),
              restTime: v.optional(v.number()),
              weight: v.optional(v.string()),
              notes: v.optional(v.string()),
              equipment: v.optional(v.string()),
            }),
          ),
        }),
      ),
    }),
  })
    .index("by_client", ["clientId"])
    .index("by_personal_trainer", ["personalTrainerId"])
    .index("by_active", ["isActive"])
    .index("by_template", ["templateId"])
    .index("by_version", ["version"]),

  // Workout history - tracks when clients followed specific workouts
  // This stores a snapshot of what was actually done on a specific date
  workoutHistory: defineTable({
    clientId: v.id("users"),
    personalTrainerId: v.id("users"),
    workoutId: v.id("clientWorkouts"),
    workoutName: v.string(), // snapshot of workout name at time of execution
    date: v.string(), // YYYY-MM-DD format for easy querying
    dayOfWeek: v.number(), // 0-6
    dayName: v.optional(v.string()),
    // Snapshot of the workout structure at the time it was followed
    workoutSnapshot: v.object({
      days: v.array(
        v.object({
          dayOfWeek: v.number(),
          dayName: v.optional(v.string()),
          exercises: v.array(
            v.object({
              exerciseId: v.id("exercises"),
              exerciseName: v.string(), // snapshot of exercise name
              order: v.number(),
              sets: v.number(),
              reps: v.union(v.number(), v.string()),
              restTime: v.optional(v.number()),
              weight: v.optional(v.string()),
              notes: v.optional(v.string()),
              equipment: v.optional(v.string()),
              completed: v.boolean(), // whether client completed this exercise
            }),
          ),
        }),
      ),
    }),
    totalDuration: v.optional(v.number()), // actual time taken in minutes
    completedAt: v.optional(v.number()), // timestamp when workout was completed
    status: v.union(
      v.literal("scheduled"),
      v.literal("in_progress"),
      v.literal("completed"),
      v.literal("skipped"),
    ),
    clientNotes: v.optional(v.string()), // notes from client about the workout
    ptNotes: v.optional(v.string()), // notes from PT about the workout
  })
    .index("by_client", ["clientId"])
    .index("by_personal_trainer", ["personalTrainerId"])
    .index("by_workout", ["workoutId"])
    .index("by_date", ["date"])
    .index("by_status", ["status"])
    .index("by_client_date", ["clientId", "date"]),

  // Workout change log - tracks all modifications to client workouts
  workoutChangeLog: defineTable({
    clientId: v.id("users"),
    personalTrainerId: v.id("users"),
    workoutId: v.id("clientWorkouts"),
    changeType: v.union(
      v.literal("minor_edit"), // small changes like sets/reps
      v.literal("major_change"), // significant routine changes
      v.literal("new_assignment"), // completely new workout
      v.literal("exercise_added"),
      v.literal("exercise_removed"),
      v.literal("exercise_modified"),
      v.literal("day_added"),
      v.literal("day_removed"),
    ),
    description: v.string(), // human-readable description of the change
    changes: v.object({
      // Before and after values for tracking what changed
      before: v.optional(v.any()),
      after: v.optional(v.any()),
      specificChanges: v.optional(v.array(v.string())), // e.g., ["sets: 3->4", "reps: 8->10"]
    }),
    modifiedAt: v.number(),
    modifiedBy: v.id("users"),
    version: v.number(), // workout version after this change
  })
    .index("by_client", ["clientId"])
    .index("by_workout", ["workoutId"])
    .index("by_personal_trainer", ["personalTrainerId"])
    .index("by_change_type", ["changeType"])
    .index("by_modified_at", ["modifiedAt"]),

  // Exercise performance tracking - tracks client's performance on specific exercises
  exercisePerformance: defineTable({
    clientId: v.id("users"),
    personalTrainerId: v.id("users"),
    exerciseId: v.id("exercises"),
    workoutHistoryId: v.id("workoutHistory"),
    date: v.string(), // YYYY-MM-DD
    sets: v.array(
      v.object({
        setNumber: v.number(),
        reps: v.number(),
        weight: v.optional(v.string()),
        restTime: v.optional(v.number()),
        completed: v.boolean(),
        notes: v.optional(v.string()),
      }),
    ),
    personalRecord: v.optional(v.boolean()), // true if this was a PR
    difficulty: v.optional(
      v.union(
        v.literal("too_easy"),
        v.literal("just_right"),
        v.literal("challenging"),
        v.literal("too_hard"),
      ),
    ),
  })
    .index("by_client", ["clientId"])
    .index("by_exercise", ["exerciseId"])
    .index("by_date", ["date"])
    .index("by_workout_history", ["workoutHistoryId"])
    .index("by_client_exercise", ["clientId", "exerciseId"]),
});
