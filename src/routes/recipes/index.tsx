import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { ChefHat, Clock, Flame, Search } from 'lucide-react'
import { recipes } from '@/data/recipes'
import { diets } from '@/data/diets'

export const Route = createFileRoute('/recipes/')({
  component: RecipesPage,
})

const dietFilters = [{ id: 'all', name: 'All', emoji: '🍽️' }, ...diets.map((d) => ({ id: d.id, name: d.name, emoji: d.emoji }))]

const difficultyColors = {
  Easy: 'bg-emerald-100 text-emerald-700',
  Medium: 'bg-amber-100 text-amber-700',
  Hard: 'bg-red-100 text-red-700',
}

function RecipesPage() {
  const [activeDiet, setActiveDiet] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = recipes.filter((r) => {
    const matchesDiet = activeDiet === 'all' || r.dietIds.includes(activeDiet)
    const matchesSearch =
      search === '' ||
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
    return matchesDiet && matchesSearch
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <ChefHat className="w-8 h-8 text-emerald-500" />
          Recipes
        </h1>
        <p className="text-gray-500 mt-2">
          Healthy recipes with step-by-step instructions and full nutritional info.
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search recipes or tags..."
          className="w-full max-w-md pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
        />
      </div>

      {/* Diet filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {dietFilters.map((f) => (
          <button
            key={f.id}
            onClick={() => setActiveDiet(f.id)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeDiet === f.id
                ? 'bg-emerald-500 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-emerald-300'
            }`}
          >
            {f.emoji} {f.name}
          </button>
        ))}
      </div>

      {/* Recipe grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <ChefHat className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No recipes found. Try a different filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((recipe) => (
            <Link
              key={recipe.id}
              to="/recipes/$recipeId"
              params={{ recipeId: recipe.id }}
              className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-all group"
            >
              <div className="relative h-44 overflow-hidden bg-gray-200">
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${difficultyColors[recipe.difficulty]}`}>
                    {recipe.difficulty}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors mb-1 line-clamp-1">
                  {recipe.name}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-2 mb-3">{recipe.description}</p>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {recipe.prepTime + recipe.cookTime}m
                  </span>
                  <span className="flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-orange-400" />
                    {recipe.calories} kcal
                  </span>
                </div>
                <div className="flex flex-wrap gap-1 mt-3">
                  {recipe.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
