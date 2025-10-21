import "dotenv/config";
import { db } from "../lib/db";
import { exercises, workouts, workoutExercises, sets } from "../lib/db/schema";

const USER_ID = "user_34Ne59796MRXoiSk0qK0THHY1OM";

async function seed() {
  console.log("🌱 Seeding database...");

  try {
    // 1. Insert exercises
    console.log("📝 Inserting exercises...");
    const insertedExercises = await db
      .insert(exercises)
      .values([
        { name: "Bench Press" },
        { name: "Squat" },
        { name: "Deadlift" },
        { name: "Overhead Press" },
        { name: "Barbell Row" },
        { name: "Pull-ups" },
        { name: "Dumbbell Curls" },
      ])
      .returning();

    console.log(`✅ Inserted ${insertedExercises.length} exercises`);

    // 2. Insert workouts
    console.log("🏋️ Inserting workouts...");
    const insertedWorkouts = await db
      .insert(workouts)
      .values([
        {
          userId: USER_ID,
          name: "Push Day",
          startedAt: new Date("2025-01-15T10:00:00"),
          completedAt: new Date("2025-01-15T11:15:00"),
        },
        {
          userId: USER_ID,
          name: "Leg Day",
          startedAt: new Date("2025-01-17T14:30:00"),
          completedAt: new Date("2025-01-17T15:45:00"),
        },
        {
          userId: USER_ID,
          name: "Pull Day",
          startedAt: new Date("2025-01-19T09:00:00"),
          completedAt: new Date("2025-01-19T10:30:00"),
        },
      ])
      .returning();

    console.log(`✅ Inserted ${insertedWorkouts.length} workouts`);

    // 3. Insert workout exercises
    console.log("💪 Linking exercises to workouts...");
    const insertedWorkoutExercises = await db
      .insert(workoutExercises)
      .values([
        // Push Day - Bench Press, Overhead Press
        {
          workoutId: insertedWorkouts[0].id,
          exerciseId: insertedExercises[0].id, // Bench Press
          order: 1,
        },
        {
          workoutId: insertedWorkouts[0].id,
          exerciseId: insertedExercises[3].id, // Overhead Press
          order: 2,
        },
        // Leg Day - Squat, Deadlift
        {
          workoutId: insertedWorkouts[1].id,
          exerciseId: insertedExercises[1].id, // Squat
          order: 1,
        },
        {
          workoutId: insertedWorkouts[1].id,
          exerciseId: insertedExercises[2].id, // Deadlift
          order: 2,
        },
        // Pull Day - Barbell Row, Pull-ups, Dumbbell Curls
        {
          workoutId: insertedWorkouts[2].id,
          exerciseId: insertedExercises[4].id, // Barbell Row
          order: 1,
        },
        {
          workoutId: insertedWorkouts[2].id,
          exerciseId: insertedExercises[5].id, // Pull-ups
          order: 2,
        },
        {
          workoutId: insertedWorkouts[2].id,
          exerciseId: insertedExercises[6].id, // Dumbbell Curls
          order: 3,
        },
      ])
      .returning();

    console.log(`✅ Inserted ${insertedWorkoutExercises.length} workout exercises`);

    // 4. Insert sets
    console.log("🔢 Inserting sets...");
    const insertedSets = await db
      .insert(sets)
      .values([
        // Push Day - Bench Press (workout_exercise 0)
        {
          workoutExerciseId: insertedWorkoutExercises[0].id,
          setNumber: 1,
          reps: 10,
          weight: "135.0",
        },
        {
          workoutExerciseId: insertedWorkoutExercises[0].id,
          setNumber: 2,
          reps: 8,
          weight: "155.0",
        },
        {
          workoutExerciseId: insertedWorkoutExercises[0].id,
          setNumber: 3,
          reps: 6,
          weight: "165.0",
        },
        // Push Day - Overhead Press (workout_exercise 1)
        {
          workoutExerciseId: insertedWorkoutExercises[1].id,
          setNumber: 1,
          reps: 10,
          weight: "75.0",
        },
        {
          workoutExerciseId: insertedWorkoutExercises[1].id,
          setNumber: 2,
          reps: 8,
          weight: "85.0",
        },
        {
          workoutExerciseId: insertedWorkoutExercises[1].id,
          setNumber: 3,
          reps: 6,
          weight: "95.0",
        },
        // Leg Day - Squat (workout_exercise 2)
        {
          workoutExerciseId: insertedWorkoutExercises[2].id,
          setNumber: 1,
          reps: 10,
          weight: "185.0",
        },
        {
          workoutExerciseId: insertedWorkoutExercises[2].id,
          setNumber: 2,
          reps: 8,
          weight: "205.0",
        },
        {
          workoutExerciseId: insertedWorkoutExercises[2].id,
          setNumber: 3,
          reps: 6,
          weight: "225.0",
        },
        {
          workoutExerciseId: insertedWorkoutExercises[2].id,
          setNumber: 4,
          reps: 6,
          weight: "225.0",
        },
        // Leg Day - Deadlift (workout_exercise 3)
        {
          workoutExerciseId: insertedWorkoutExercises[3].id,
          setNumber: 1,
          reps: 8,
          weight: "225.0",
        },
        {
          workoutExerciseId: insertedWorkoutExercises[3].id,
          setNumber: 2,
          reps: 6,
          weight: "275.0",
        },
        {
          workoutExerciseId: insertedWorkoutExercises[3].id,
          setNumber: 3,
          reps: 4,
          weight: "315.0",
        },
        // Pull Day - Barbell Row (workout_exercise 4)
        {
          workoutExerciseId: insertedWorkoutExercises[4].id,
          setNumber: 1,
          reps: 10,
          weight: "135.0",
        },
        {
          workoutExerciseId: insertedWorkoutExercises[4].id,
          setNumber: 2,
          reps: 8,
          weight: "155.0",
        },
        {
          workoutExerciseId: insertedWorkoutExercises[4].id,
          setNumber: 3,
          reps: 8,
          weight: "155.0",
        },
        // Pull Day - Pull-ups (workout_exercise 5)
        {
          workoutExerciseId: insertedWorkoutExercises[5].id,
          setNumber: 1,
          reps: 10,
          weight: "0",
        },
        {
          workoutExerciseId: insertedWorkoutExercises[5].id,
          setNumber: 2,
          reps: 8,
          weight: "0",
        },
        {
          workoutExerciseId: insertedWorkoutExercises[5].id,
          setNumber: 3,
          reps: 6,
          weight: "0",
        },
        // Pull Day - Dumbbell Curls (workout_exercise 6)
        {
          workoutExerciseId: insertedWorkoutExercises[6].id,
          setNumber: 1,
          reps: 12,
          weight: "30.0",
        },
        {
          workoutExerciseId: insertedWorkoutExercises[6].id,
          setNumber: 2,
          reps: 10,
          weight: "35.0",
        },
        {
          workoutExerciseId: insertedWorkoutExercises[6].id,
          setNumber: 3,
          reps: 8,
          weight: "35.0",
        },
      ])
      .returning();

    console.log(`✅ Inserted ${insertedSets.length} sets`);

    console.log("\n✨ Seeding completed successfully!");
    console.log(`\nSummary:`);
    console.log(`- ${insertedExercises.length} exercises`);
    console.log(`- ${insertedWorkouts.length} workouts`);
    console.log(`- ${insertedWorkoutExercises.length} workout exercises`);
    console.log(`- ${insertedSets.length} sets`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seed();
