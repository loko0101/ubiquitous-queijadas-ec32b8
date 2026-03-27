import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Dumbbell, Clock, Flame, Filter } from 'lucide-react'
import { exercises, workoutPlans } from '@/data/exercises'
import { useUserProfile } from '@/hooks/useUserProfile'

export const Route = createFileRoute('/exercises')({
  component: ExercisesPage,
})

const categories = [
  { id: 'all', label: 'All', emoji: '💪' },
  { id: 'hiit', label: 'HIIT', emoji: '🔥' },
  { id: 'strength', label: 'Strength', emoji: '🏋️' },
  { id: 'yoga', label: 'Yoga', emoji: '🧘' },
  { id: 'cardio', label: 'Cardio', emoji: '🚴' },
  { id: 'walking', label: 'Walking', emoji: '🚶' },
  { id: 'swimming', label: 'Swimming', emoji: '🏊' },
]

const difficultyColors = {
  Beginner: 'bg-emerald-100 text-emerald-700',
  Intermediate: 'bg-amber-100 text-amber-700',
  Advanced: 'bg-red-100 text-red-700',
}

function ExercisesPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [expandedExercise, setExpandedExercise] = useState<string | null>(null)
  const { profile } = useUserProfile()

  const filtered = exercises.filter(
    (e) => activeCategory === 'all' || e.category === activeCategory,
  )

  const activeWorkout = workoutPlans.find((w) =>
    profile.selectedDiet ? w.dietIds.includes(profile.selectedDiet) : false,
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Dumbbell className="w-8 h-8 text-violet-500" />
          Exercises & Workouts
        </h1>
        <p className="text-gray-500 mt-2">
          Exercise plans tailored to complement your diet and fitness goals.
        </p>
      </div>

      {/* Recommended workout plan */}
      {activeWorkout && (
        <div className="bg-violet-50 border border-violet-100 rounded-2xl p-6 mb-8">
          <h2 className="font-semibold text-violet-900 text-lg mb-1">{activeWorkout.name}</h2>
          <p className="text-violet-700 text-sm mb-4">{activeWorkout.description}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {activeWorkout.sessions.map((session) => (
              <div key={session.day} className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-xs font-semibold text-violet-600 mb-1">{session.day}</div>
                <div className="text-sm font-medium text-gray-800">{session.focus}</div>
                <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                  <span className="flex items-center gap-0.5">
                    <Clock className="w-3 h-3" /> {session.totalDuration}m
                  </span>
                  <span className="flex items-center gap-0.5">
                    <Flame className="w-3 h-3 text-orange-400" /> {session.totalCalories}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeCategory === cat.id
                ? 'bg-violet-500 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-violet-300'
            }`}
          >
            {cat.emoji} {cat.label}
          </button>
        ))}
      </div>

      {/* Exercise grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((exercise) => {
          const isExpanded = expandedExercise === exercise.id
          return (
            <div
              key={exercise.id}
              className="bg-white rounded-2xl shadow-sm overflow-hidden"
            >
              <div className="relative h-48">
                <img
                  src={exercise.image}
                  alt={exercise.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute top-3 right-3">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${difficultyColors[exercise.difficulty]}`}>
                    {exercise.difficulty}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="font-semibold text-base">{exercise.name}</h3>
                  <div className="flex items-center gap-3 mt-1 text-xs text-white/80">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {exercise.duration}m
                    </span>
                    <span className="flex items-center gap-1">
                      <Flame className="w-3 h-3" />
                      ~{exercise.caloriesBurned * exercise.duration} kcal
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <p className="text-sm text-gray-600 mb-3">{exercise.description}</p>

                {/* Muscle groups */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {exercise.muscleGroups.map((m) => (
                    <span key={m} className="text-xs bg-violet-50 text-violet-600 px-2 py-0.5 rounded-full">
                      {m}
                    </span>
                  ))}
                </div>

                {/* Sets/reps if available */}
                {exercise.sets && (
                  <div className="flex gap-4 text-sm text-gray-600 mb-3">
                    <span><span className="font-semibold">{exercise.sets}</span> sets</span>
                    <span><span className="font-semibold">{exercise.reps}</span> reps</span>
                    {exercise.restTime && (
                      <span><span className="font-semibold">{exercise.restTime}s</span> rest</span>
                    )}
                  </div>
                )}

                <button
                  onClick={() => setExpandedExercise(isExpanded ? null : exercise.id)}
                  className="w-full text-sm text-violet-600 font-medium py-1.5 border border-violet-200 rounded-lg hover:bg-violet-50 transition-colors"
                >
                  {isExpanded ? 'Hide Instructions ↑' : 'Show Instructions ↓'}
                </button>

                {isExpanded && (
                  <ol className="mt-4 space-y-2">
                    {exercise.instructions.map((step, i) => (
                      <li key={i} className="flex gap-2.5 text-sm text-gray-700">
                        <span className="w-5 h-5 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
