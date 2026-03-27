import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'
import {
  CheckCircle2,
  XCircle,
  ChefHat,
  Dumbbell,
  Flame,
  ArrowLeft,
} from 'lucide-react'
import { diets } from '@/data/diets'
import { exercises } from '@/data/exercises'
import { useUserProfile } from '@/hooks/useUserProfile'

ChartJS.register(ArcElement, Tooltip, Legend)

export const Route = createFileRoute('/diets/$dietId')({
  component: DietDetailPage,
})

function DietDetailPage() {
  const { dietId } = Route.useParams()
  const [mounted, setMounted] = useState(false)
  const { profile, updateProfile } = useUserProfile()

  useEffect(() => setMounted(true), [])

  const diet = diets.find((d) => d.id === dietId)
  if (!diet) throw notFound()

  const isActive = profile.selectedDiet === diet.id
  const linkedExercises = exercises.filter((e) => diet.linkedExercises.includes(e.category))

  const macroChartData = {
    labels: ['Protein', 'Fat', 'Carbs'],
    datasets: [
      {
        data: [diet.macros.protein, diet.macros.fat, diet.macros.carbs],
        backgroundColor: ['rgba(16,185,129,0.85)', 'rgba(245,158,11,0.85)', 'rgba(59,130,246,0.85)'],
        borderWidth: 0,
      },
    ],
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back */}
      <Link
        to="/diets"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Diets
      </Link>

      {/* Hero */}
      <div className="relative rounded-2xl overflow-hidden mb-8 h-64 md:h-80">
        <img
          src={diet.image}
          alt={diet.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-6 left-6 text-white">
          <div className="text-5xl mb-2">{diet.emoji}</div>
          <h1 className="text-4xl font-bold">{diet.name} Diet</h1>
          <p className="text-white/80 mt-1 max-w-xl">{diet.description}</p>
        </div>
        <button
          onClick={() => updateProfile({ selectedDiet: isActive ? '' : diet.id })}
          className={`absolute top-6 right-6 px-4 py-2 rounded-full font-medium text-sm transition-all ${
            isActive
              ? 'bg-white text-emerald-700 border-2 border-emerald-500'
              : 'bg-emerald-500 text-white hover:bg-emerald-600'
          }`}
        >
          {isActive ? '✓ Active Plan' : 'Set as My Plan'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Description + benefits */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">About This Diet</h2>
            <p className="text-gray-600 leading-relaxed">{diet.longDescription}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl shadow-sm p-5">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Benefits
              </h3>
              <ul className="space-y-2">
                {diet.benefits.map((b) => (
                  <li key={b} className="text-sm text-gray-600 flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5">✓</span> {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-5">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-400" /> Restrictions
              </h3>
              <ul className="space-y-2">
                {diet.restrictions.map((r) => (
                  <li key={r} className="text-sm text-gray-600 flex items-start gap-2">
                    <span className="text-red-400 mt-0.5">✕</span> {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Macro chart + stats */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Macro Split</h3>
            {mounted && (
              <div className="max-w-[200px] mx-auto">
                <Doughnut
                  data={macroChartData}
                  options={{ plugins: { legend: { position: 'bottom' } }, cutout: '60%' }}
                />
              </div>
            )}
            <div className="mt-4 space-y-2">
              {(['protein', 'fat', 'carbs'] as const).map((m) => (
                <div key={m} className="flex justify-between text-sm">
                  <span className="text-gray-500 capitalize">{m}</span>
                  <span className="font-semibold">{diet.macros[m]}%</span>
                </div>
              ))}
              <div className="flex justify-between text-sm border-t pt-2">
                <span className="text-gray-500">Target Calories</span>
                <span className="font-semibold">{diet.targetCalories} kcal</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Meal Plan */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-5 flex items-center gap-2">
          <ChefHat className="w-6 h-6 text-emerald-500" /> Sample Weekly Meal Plan
        </h2>
        <div className="space-y-6">
          {diet.weekPlan.map((day) => (
            <div key={day.day}>
              <h3 className="font-semibold text-gray-700 mb-3 text-sm uppercase tracking-wide">
                {day.day}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {(['breakfast', 'lunch', 'dinner', 'snack'] as const).map((mealType) => {
                  const meal = day.meals[mealType]
                  return (
                    <div
                      key={mealType}
                      className={`rounded-lg p-3 ${diet.bgColor}`}
                    >
                      <div className={`text-xs font-semibold uppercase ${diet.textColor} mb-1`}>
                        {mealType}
                      </div>
                      <div className="text-sm font-medium text-gray-800 leading-tight">
                        {meal.recipeId ? (
                          <Link
                            to="/recipes/$recipeId"
                            params={{ recipeId: meal.recipeId }}
                            className="hover:underline"
                          >
                            {meal.name}
                          </Link>
                        ) : (
                          meal.name
                        )}
                      </div>
                      <div className="flex items-center gap-1 mt-2">
                        <Flame className="w-3 h-3 text-orange-400" />
                        <span className="text-xs text-gray-500">{meal.calories} kcal</span>
                      </div>
                      <div className="text-xs text-gray-400 mt-0.5">
                        P:{meal.protein}g C:{meal.carbs}g F:{meal.fat}g
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Linked Exercises */}
      {linkedExercises.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-5 flex items-center gap-2">
            <Dumbbell className="w-6 h-6 text-violet-500" /> Recommended Exercises
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {linkedExercises.slice(0, 3).map((ex) => (
              <Link
                key={ex.id}
                to="/exercises"
                className="flex gap-3 p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <img
                  src={ex.image}
                  alt={ex.name}
                  className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                />
                <div>
                  <div className="font-medium text-gray-900 text-sm">{ex.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{ex.difficulty}</div>
                  <div className="text-xs text-gray-500">{ex.caloriesBurned * 10} kcal/session</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
