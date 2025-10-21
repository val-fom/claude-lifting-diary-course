"use client"

import { useState } from "react"
import { format } from "date-fns"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Mock workout data for UI demonstration
const mockWorkouts = [
  {
    id: 1,
    name: "Morning Upper Body",
    exercises: 5,
    duration: "45 min",
    completedAt: "09:30 AM"
  },
  {
    id: 2,
    name: "Evening Legs",
    exercises: 6,
    duration: "60 min",
    completedAt: "06:00 PM"
  }
]

export default function DashboardPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">Workout Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar Section */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Select Date</CardTitle>
              <CardDescription>Choose a date to view workouts</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border"
              />
            </CardContent>
          </Card>
        </div>

        {/* Workouts List Section */}
        <div className="lg:col-span-2">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold mb-2">
              Workouts for {selectedDate ? format(selectedDate, "do MMM yyyy") : "Select a date"}
            </h2>
            <p className="text-muted-foreground">
              {mockWorkouts.length} {mockWorkouts.length === 1 ? "workout" : "workouts"} logged
            </p>
          </div>

          <div className="space-y-4">
            {mockWorkouts.length > 0 ? (
              mockWorkouts.map((workout) => (
                <Card key={workout.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{workout.name}</CardTitle>
                        <CardDescription>
                          Completed at {workout.completedAt}
                        </CardDescription>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {workout.duration}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-medium">{workout.exercises} exercises</span>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">
                    No workouts logged for this date
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
