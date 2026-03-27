import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { Clock, Flame, Users, ChefHat, ArrowLeft } from 'lucide-react'
import { recipes } from '@/data/recipes'
import { diets } from '@/data/diets'

export const Route = createFileRoute('/recipes/$recipeId')({
  component: RecipeDetailPage,
})

const difficultyColors = {
  Easy: 'bg-emerald-100 text-emerald-700',
  Medium: 'bg-amber-100 text-amber-700',
  Hard: 'bg-red-100 text-red-700',
}

function RecipeDetailPage() {
  const { recipeId } = Route.useParams()
  const recipe = recipes.find((r) => r.id === recipeId)
  if (!recipe) throw notFound()

  const linkedDiets = diets.filter((d) => recipe.dietIds.includes(d.id))

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/recipes"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Recipes
      </Link>

      {/* Hero image */}
      <div className="relative rounded-2xl overflow-hidden h-64 md:h-80 mb-8">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="text-3xl font-bold">{recipe.name}</h1>
          <p className="text-white/80 mt-1">{recipe.description}</p>
        </div>
        <div className="absolute top-4 right-4">
          <span className={`text-sm font-medium px-3 py-1 rounded-full ${difficultyColors[recipe.difficulty]}`}>
            {recipe.difficulty}
          </span>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <Stat icon={Clock} label="Prep Time" value={`${recipe.prepTime} min`} />
        <Stat icon={ChefHat} label="Cook Time" value={`${recipe.cookTime} min`} />
        <Stat icon={Users} label="Servings" value={recipe.servings.toString()} />
        <Stat icon={Flame} label="Calories" value={`${recipe.calories} kcal`} />
      </div>

      {/* Macros */}
      <div className="bg-white rounded-xl shadow-sm p-5 mb-8">
        <h2 className="font-semibold text-gray-900 mb-4">Nutritional Info (per serving)</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Calories', value: recipe.calories, unit: 'kcal', color: 'text-orange-500' },
            { label: 'Protein', value: recipe.protein, unit: 'g', color: 'text-emerald-500' },
            { label: 'Carbs', value: recipe.carbs, unit: 'g', color: 'text-blue-500' },
            { label: 'Fat', value: recipe.fat, unit: 'g', color: 'text-amber-500' },
          ].map((n) => (
            <div key={n.label} className="text-center p-3 bg-gray-50 rounded-lg">
              <div className={`text-2xl font-bold ${n.color}`}>
                {n.value}
                <span className="text-sm font-normal ml-0.5">{n.unit}</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">{n.label}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 text-sm text-gray-500">
          Fiber: <span className="font-medium">{recipe.fiber}g</span>
        </div>
      </div>

      {/* Diet tags */}
      <div className="flex flex-wrap gap-2 mb-8">
        {linkedDiets.map((diet) => (
          <Link
            key={diet.id}
            to="/diets/$dietId"
            params={{ dietId: diet.id }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${diet.bgColor} ${diet.textColor}`}
          >
            <span>{diet.emoji}</span>
            {diet.name}
          </Link>
        ))}
        {recipe.tags.map((tag) => (
          <span key={tag} className="px-3 py-1.5 rounded-full text-sm bg-gray-100 text-gray-600">
            {tag}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Ingredients */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Ingredients</h2>
          <ul className="space-y-2.5">
            {recipe.ingredients.map((ing, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                {ing}
              </li>
            ))}
          </ul>
        </div>

        {/* Instructions */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Instructions</h2>
          <ol className="space-y-4">
            {recipe.instructions.map((step, i) => (
              <li key={i} className="flex gap-3 text-sm">
                <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-gray-700 leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType
  label: string
  value: string
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
      <div className="p-2 bg-emerald-50 rounded-lg">
        <Icon className="w-4 h-4 text-emerald-600" />
      </div>
      <div>
        <div className="text-xs text-gray-500">{label}</div>
        <div className="font-semibold text-gray-900 text-sm">{value}</div>
      </div>
    </div>
  )
}
