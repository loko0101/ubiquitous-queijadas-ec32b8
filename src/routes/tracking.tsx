import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Bar, Line } from 'react-chartjs-2'
import { Plus, Trash2, BarChart3, Scale } from 'lucide-react'
import { useTracking, type FoodEntry } from '@/hooks/useTracking'
import { useUserProfile } from '@/hooks/useUserProfile'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler,
)

export const Route = createFileRoute('/tracking')({
  component: TrackingPage,
})

type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack'

const mealEmojis: Record<MealType, string> = {
  breakfast: '🌅',
  lunch: '☀️',
  dinner: '🌙',
  snack: '🍎',
}

const initialForm = {
  name: '',
  calories: '',
  protein: '',
  carbs: '',
  fat: '',
  meal: 'breakfast' as MealType,
}

function TrackingPage() {
  const [mounted, setMounted] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [weight, setWeight] = useState('')
  const { addEntry, removeEntry, getTodayLog, getTodayTotals, getLast7DaysCalories, addWeightEntry, weightLog } =
    useTracking()
  const { profile } = useUserProfile()

  useEffect(() => setMounted(true), [])

  const calorieGoal = profile.targetCalories || 2000
  const todayLog = getTodayLog()
  const totals = getTodayTotals()
  const remaining = calorieGoal - totals.calories
  const last7 = getLast7DaysCalories()

  const grouped: Record<MealType, FoodEntry[]> = {
    breakfast: [],
    lunch: [],
    dinner: [],
    snack: [],
  }
  todayLog.entries.forEach((e) => grouped[e.meal].push(e))

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.calories) return
    addEntry({
      name: form.name,
      calories: Number(form.calories),
      protein: Number(form.protein) || 0,
      carbs: Number(form.carbs) || 0,
      fat: Number(form.fat) || 0,
      meal: form.meal,
    })
    setForm(initialForm)
  }

  const handleWeightLog = (e: React.FormEvent) => {
    e.preventDefault()
    if (!weight) return
    addWeightEntry(Number(weight))
    setWeight('')
  }

  const calorieBarData = {
    labels: last7.map((d) =>
      new Date(d.date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short' }),
    ),
    datasets: [
      {
        label: 'Calories',
        data: last7.map((d) => d.calories),
        backgroundColor: last7.map((d) => (d.calories > calorieGoal ? 'rgba(239,68,68,0.7)' : 'rgba(16,185,129,0.7)')),
        borderRadius: 6,
      },
    ],
  }

  const weightChartData = weightLog.length > 1
    ? {
        labels: weightLog.slice(-14).map((e) =>
          new Date(e.date + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        ),
        datasets: [
          {
            label: 'Weight (kg)',
            data: weightLog.slice(-14).map((e) => e.weight),
            borderColor: 'rgb(139,92,246)',
            backgroundColor: 'rgba(139,92,246,0.1)',
            fill: true,
            tension: 0.4,
            pointBackgroundColor: 'rgb(139,92,246)',
          },
        ],
      }
    : null

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-emerald-500" />
          Food Tracking
        </h1>
        <p className="text-gray-500 mt-1">Log your meals and monitor your daily nutrition.</p>
      </div>

      {/* Calorie summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Goal', value: calorieGoal, color: 'text-gray-700' },
          { label: 'Consumed', value: totals.calories, color: 'text-emerald-600' },
          { label: 'Remaining', value: remaining, color: remaining < 0 ? 'text-red-500' : 'text-blue-600' },
          { label: 'Burned (est)', value: 0, color: 'text-orange-500' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl shadow-sm p-5 text-center">
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-gray-500 mt-1">{s.label} kcal</div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="bg-white rounded-xl shadow-sm p-5 mb-8">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Daily Progress</span>
          <span>{totals.calories} / {calorieGoal} kcal</span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${totals.calories > calorieGoal ? 'bg-red-400' : 'bg-emerald-400'}`}
            style={{ width: `${Math.min(100, (totals.calories / calorieGoal) * 100)}%` }}
          />
        </div>
        <div className="grid grid-cols-3 gap-4 mt-4 text-center text-sm">
          <div>
            <div className="font-semibold text-emerald-600">{totals.protein}g</div>
            <div className="text-xs text-gray-400">Protein</div>
          </div>
          <div>
            <div className="font-semibold text-blue-600">{totals.carbs}g</div>
            <div className="text-xs text-gray-400">Carbs</div>
          </div>
          <div>
            <div className="font-semibold text-amber-600">{totals.fat}g</div>
            <div className="text-xs text-gray-400">Fat</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Add food form */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5 text-emerald-500" /> Log Food
          </h2>
          <form onSubmit={handleAdd} className="space-y-3">
            <div>
              <label className="text-xs text-gray-500 block mb-1">Meal</label>
              <select
                value={form.meal}
                onChange={(e) => setForm((f) => ({ ...f, meal: e.target.value as MealType }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
              >
                {(['breakfast', 'lunch', 'dinner', 'snack'] as const).map((m) => (
                  <option key={m} value={m}>
                    {mealEmojis[m]} {m.charAt(0).toUpperCase() + m.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Food Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="e.g. Grilled Chicken"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-gray-500 block mb-1">Calories *</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={form.calories}
                  onChange={(e) => setForm((f) => ({ ...f, calories: e.target.value }))}
                  placeholder="kcal"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">Protein (g)</label>
                <input
                  type="number"
                  min="0"
                  value={form.protein}
                  onChange={(e) => setForm((f) => ({ ...f, protein: e.target.value }))}
                  placeholder="g"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">Carbs (g)</label>
                <input
                  type="number"
                  min="0"
                  value={form.carbs}
                  onChange={(e) => setForm((f) => ({ ...f, carbs: e.target.value }))}
                  placeholder="g"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">Fat (g)</label>
                <input
                  type="number"
                  min="0"
                  value={form.fat}
                  onChange={(e) => setForm((f) => ({ ...f, fat: e.target.value }))}
                  placeholder="g"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors"
            >
              Add Entry
            </button>
          </form>

          {/* Weight log */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <Scale className="w-4 h-4 text-violet-500" /> Log Weight
            </h3>
            <form onSubmit={handleWeightLog} className="flex gap-2">
              <input
                type="number"
                step="0.1"
                min="0"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="kg"
                className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-violet-500 text-white rounded-lg text-sm font-medium hover:bg-violet-600 transition-colors"
              >
                Log
              </button>
            </form>
          </div>
        </div>

        {/* Today's food log */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Today's Food Log</h2>
          {todayLog.entries.length === 0 ? (
            <div className="text-center py-10 text-gray-400 text-sm">
              No entries yet. Start logging your meals!
            </div>
          ) : (
            <div className="space-y-5">
              {(['breakfast', 'lunch', 'dinner', 'snack'] as const).map((mealType) => {
                const mealEntries = grouped[mealType]
                if (mealEntries.length === 0) return null
                const mealCals = mealEntries.reduce((s, e) => s + e.calories, 0)
                return (
                  <div key={mealType}>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-medium text-gray-700 capitalize">
                        {mealEmojis[mealType]} {mealType}
                      </h3>
                      <span className="text-xs text-gray-400">{mealCals} kcal</span>
                    </div>
                    <div className="space-y-1.5">
                      {mealEntries.map((entry) => (
                        <div
                          key={entry.id}
                          className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg"
                        >
                          <div>
                            <div className="text-sm font-medium text-gray-800">{entry.name}</div>
                            <div className="text-xs text-gray-400">
                              {entry.calories} kcal · P:{entry.protein}g C:{entry.carbs}g F:{entry.fat}g
                            </div>
                          </div>
                          <button
                            onClick={() => removeEntry(entry.id)}
                            className="p-1 text-gray-300 hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Charts */}
      {mounted && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Calorie Intake – Last 7 Days</h2>
            <Bar
              data={calorieBarData}
              options={{
                responsive: true,
                plugins: {
                  legend: { display: false },
                  tooltip: {
                    callbacks: {
                      afterLabel: () => `Goal: ${calorieGoal} kcal`,
                    },
                  },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0,0,0,0.05)' },
                  },
                },
              }}
            />
          </div>

          {weightChartData ? (
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="font-semibold text-gray-900 mb-4">Weight Progress</h2>
              <Line
                data={weightChartData}
                options={{
                  responsive: true,
                  plugins: { legend: { display: false } },
                  scales: { y: { beginAtZero: false } },
                }}
              />
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col items-center justify-center text-center text-gray-400">
              <Scale className="w-10 h-10 mb-3 opacity-30" />
              <p className="text-sm">Log your weight over multiple days to see your progress chart.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
