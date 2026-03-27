import { createFileRoute, Link } from '@tanstack/react-router'
import { diets } from '@/data/diets'
import { Salad } from 'lucide-react'

export const Route = createFileRoute('/diets/')({
  component: DietsPage,
})

function DietsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Salad className="w-8 h-8 text-emerald-500" />
          Diet Plans
        </h1>
        <p className="text-gray-500 mt-2">
          Explore scientifically-backed diet plans with detailed meal plans, macros, and recipes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {diets.map((diet) => (
          <Link
            key={diet.id}
            to="/diets/$dietId"
            params={{ dietId: diet.id }}
            className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-all group"
          >
            <div className="relative h-48 overflow-hidden bg-gray-200">
              <img
                src={diet.image}
                alt={diet.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <span className="text-3xl mr-2">{diet.emoji}</span>
                <span className="text-xl font-bold">{diet.name}</span>
              </div>
            </div>

            <div className="p-5">
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{diet.description}</p>

              {/* Macros bar */}
              <div className="mb-4">
                <div className="flex text-xs text-gray-500 justify-between mb-1">
                  <span>Protein {diet.macros.protein}%</span>
                  <span>Fat {diet.macros.fat}%</span>
                  <span>Carbs {diet.macros.carbs}%</span>
                </div>
                <div className="flex h-2 rounded-full overflow-hidden gap-0.5">
                  <div
                    className="bg-emerald-400"
                    style={{ width: `${diet.macros.protein}%` }}
                  />
                  <div
                    className="bg-amber-400"
                    style={{ width: `${diet.macros.fat}%` }}
                  />
                  <div
                    className="bg-blue-400"
                    style={{ width: `${diet.macros.carbs}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  ~{diet.targetCalories} kcal/day
                </span>
                <span
                  className={`text-sm font-medium ${diet.textColor} flex items-center gap-1`}
                >
                  View Plan →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
