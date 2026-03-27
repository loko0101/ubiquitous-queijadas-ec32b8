import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Bar, Doughnut, Line } from 'react-chartjs-2'
import { Target, Flame, Zap, TrendingUp, ChefHat, Salad, Dumbbell, ArrowRight } from 'lucide-react'
import { useUserProfile } from '@/hooks/useUserProfile'
import { useTracking } from '@/hooks/useTracking'
import { diets } from '@/data/diets'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
)

export const Route = createFileRoute('/')({
  component: Dashboard,
})

function Dashboard() {
  const [mounted, setMounted] = useState(false)
  const { profile } = useUserProfile()
  const { getTodayTotals, getLast7DaysCalories, weightLog } = useTracking()

  useEffect(() => setMounted(true), [])

  const totals = getTodayTotals()
  const calorieGoal = profile.targetCalories || 2000
  const caloriePercent = Math.min(100, Math.round((totals.calories / calorieGoal) * 100))
  const last7 = getLast7DaysCalories()

  const selectedDiet = diets.find((d) => d.id === profile.selectedDiet)

  const macroData = {
    labels: ['Protein', 'Carbs', 'Fat'],
    datasets: [
      {
        data: [totals.protein || 1, totals.carbs || 1, totals.fat || 1],
        backgroundColor: ['rgba(16,185,129,0.85)', 'rgba(59,130,246,0.85)', 'rgba(245,158,11,0.85)'],
        borderWidth: 0,
      },
    ],
  }

  const calorieChartData = {
    labels: last7.map((d) =>
      new Date(d.date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short' }),
    ),
    datasets: [
      {
        label: 'Calories',
        data: last7.map((d) => d.calories),
        borderColor: 'rgb(16,185,129)',
        backgroundColor: 'rgba(16,185,129,0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(16,185,129)',
      },
      {
        label: 'Goal',
        data: last7.map(() => calorieGoal),
        borderColor: 'rgba(239,68,68,0.5)',
        borderDash: [6, 4],
        pointRadius: 0,
        fill: false,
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
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          {profile.name ? `Welcome back, ${profile.name}! 👋` : 'Welcome to NutriPlan 🥗'}
        </h1>
        <p className="text-gray-500 mt-1">
          {profile.profileComplete
            ? "Here's your nutrition overview for today."
            : 'Complete your profile to get personalized recommendations.'}
        </p>
        {!profile.profileComplete && (
          <Link
            to="/profile"
            className="inline-flex items-center gap-2 mt-3 px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors"
          >
            Set Up Profile <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Calories Today"
          value={`${totals.calories} kcal`}
          sub={`Goal: ${calorieGoal} kcal`}
          icon={Flame}
          color="bg-orange-500"
          percent={caloriePercent}
        />
        <StatCard
          label="Protein"
          value={`${totals.protein}g`}
          sub="Today"
          icon={Zap}
          color="bg-emerald-500"
        />
        <StatCard
          label="Carbs"
          value={`${totals.carbs}g`}
          sub="Today"
          icon={Target}
          color="bg-blue-500"
        />
        <StatCard
          label="Fat"
          value={`${totals.fat}g`}
          sub="Today"
          icon={TrendingUp}
          color="bg-amber-500"
        />
      </div>

      {/* Charts */}
      {mounted && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Calorie line chart */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Calorie Intake – Last 7 Days</h2>
            <Line
              data={calorieChartData}
              options={{
                responsive: true,
                plugins: { legend: { position: 'bottom' } },
                scales: { y: { beginAtZero: true } },
              }}
            />
          </div>

          {/* Macro donut */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Today's Macros</h2>
            <div className="max-w-[220px] mx-auto">
              <Doughnut
                data={macroData}
                options={{
                  responsive: true,
                  plugins: { legend: { position: 'bottom' } },
                  cutout: '65%',
                }}
              />
            </div>
            <div className="mt-4 space-y-1 text-sm text-center text-gray-600">
              <div>Protein: <span className="font-semibold text-emerald-600">{totals.protein}g</span></div>
              <div>Carbs: <span className="font-semibold text-blue-600">{totals.carbs}g</span></div>
              <div>Fat: <span className="font-semibold text-amber-600">{totals.fat}g</span></div>
            </div>
          </div>
        </div>
      )}

      {/* Weight chart */}
      {mounted && weightChartData && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Weight Progress</h2>
          <Line
            data={weightChartData}
            options={{
              responsive: true,
              plugins: { legend: { display: false } },
              scales: { y: { beginAtZero: false } },
            }}
          />
        </div>
      )}

      {/* Quick links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <QuickLink
          to="/tracking"
          icon={Flame}
          title="Log Food"
          description="Track your meals and calories for today."
          color="bg-orange-50 text-orange-600"
        />
        <QuickLink
          to="/diets"
          icon={Salad}
          title="Explore Diets"
          description="Browse keto, vegan, mediterranean and more."
          color="bg-emerald-50 text-emerald-600"
        />
        <QuickLink
          to="/exercises"
          icon={Dumbbell}
          title="Workout Plans"
          description="View exercises matched to your diet plan."
          color="bg-violet-50 text-violet-600"
        />
      </div>

      {/* Active diet plan */}
      {selectedDiet && (
        <div className={`mt-8 rounded-xl p-6 ${selectedDiet.bgColor} border border-current/10`}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-gray-900">
              {selectedDiet.emoji} Your Active Plan: {selectedDiet.name}
            </h2>
            <Link to="/diets/$dietId" params={{ dietId: selectedDiet.id }} className={`text-sm font-medium ${selectedDiet.textColor} hover:underline`}>
              View Plan →
            </Link>
          </div>
          <p className="text-gray-600 text-sm mb-4">{selectedDiet.description}</p>
          <div className="flex gap-4">
            {(['protein', 'fat', 'carbs'] as const).map((macro) => (
              <div key={macro} className="text-center">
                <div className="text-2xl font-bold text-gray-900">{selectedDiet.macros[macro]}%</div>
                <div className="text-xs text-gray-500 capitalize">{macro}</div>
              </div>
            ))}
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{selectedDiet.targetCalories}</div>
              <div className="text-xs text-gray-500">kcal/day</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  color,
  percent,
}: {
  label: string
  value: string
  sub: string
  icon: React.ElementType
  color: string
  percent?: number
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-gray-500">{label}</span>
        <div className={`${color} p-2 rounded-lg`}>
          <Icon className="w-4 h-4 text-white" />
        </div>
      </div>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
      <div className="text-xs text-gray-400 mt-1">{sub}</div>
      {percent !== undefined && (
        <div className="mt-3">
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-orange-400 rounded-full transition-all"
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="text-xs text-gray-400 mt-1">{percent}% of goal</div>
        </div>
      )}
    </div>
  )
}

function QuickLink({
  to,
  icon: Icon,
  title,
  description,
  color,
}: {
  to: string
  icon: React.ElementType
  title: string
  description: string
  color: string
}) {
  return (
    <Link
      to={to as '/'}
      className="bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition-shadow group"
    >
      <div className={`inline-flex p-3 rounded-xl ${color} mb-3`}>
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">
        {title}
      </h3>
      <p className="text-sm text-gray-500 mt-1">{description}</p>
    </Link>
  )
}
