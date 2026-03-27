import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { User, Save, RotateCcw } from 'lucide-react'
import { useUserProfile } from '@/hooks/useUserProfile'
import { diets } from '@/data/diets'

export const Route = createFileRoute('/profile')({
  component: ProfilePage,
})

const activityLabels = {
  sedentary: 'Sedentary (little or no exercise)',
  light: 'Lightly Active (1-3 days/week)',
  moderate: 'Moderately Active (3-5 days/week)',
  active: 'Very Active (6-7 days/week)',
  very_active: 'Extra Active (twice/day)',
}

const goalLabels = {
  lose: '🔻 Lose Weight (–500 kcal/day)',
  maintain: '⚖️ Maintain Weight',
  gain: '📈 Gain Muscle (+300 kcal/day)',
}

const restrictionOptions = [
  'Gluten-free',
  'Lactose-free',
  'Nut-free',
  'Soy-free',
  'Egg-free',
  'Shellfish-free',
  'Halal',
  'Kosher',
]

function ProfilePage() {
  const { profile, updateProfile, completeProfile, resetProfile } = useUserProfile()
  const navigate = useNavigate()
  const [saved, setSaved] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    completeProfile()
    setSaved(true)
    setTimeout(() => {
      setSaved(false)
      navigate({ to: '/' })
    }, 1500)
  }

  const toggleRestriction = (r: string) => {
    const current = profile.restrictions
    updateProfile({
      restrictions: current.includes(r) ? current.filter((x) => x !== r) : [...current, r],
    })
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <User className="w-8 h-8 text-emerald-500" />
          My Profile
        </h1>
        <p className="text-gray-500 mt-2">
          Set up your personal details to get a customized nutrition plan.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Personal Info */}
        <Section title="Personal Information">
          <div>
            <Label>Name</Label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => updateProfile({ name: e.target.value })}
              placeholder="Your name"
              className={inputClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Age</Label>
              <input
                type="number"
                min="10"
                max="100"
                value={profile.age}
                onChange={(e) => updateProfile({ age: Number(e.target.value) })}
                className={inputClass}
              />
            </div>
            <div>
              <Label>Gender</Label>
              <select
                value={profile.gender}
                onChange={(e) => updateProfile({ gender: e.target.value as typeof profile.gender })}
                className={inputClass}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other / Prefer not to say</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Weight (kg)</Label>
              <input
                type="number"
                min="30"
                max="300"
                step="0.5"
                value={profile.weight}
                onChange={(e) => updateProfile({ weight: Number(e.target.value) })}
                className={inputClass}
              />
            </div>
            <div>
              <Label>Height (cm)</Label>
              <input
                type="number"
                min="100"
                max="250"
                value={profile.height}
                onChange={(e) => updateProfile({ height: Number(e.target.value) })}
                className={inputClass}
              />
            </div>
          </div>
        </Section>

        {/* Goals */}
        <Section title="Goals & Activity">
          <div>
            <Label>Activity Level</Label>
            <select
              value={profile.activityLevel}
              onChange={(e) => updateProfile({ activityLevel: e.target.value as typeof profile.activityLevel })}
              className={inputClass}
            >
              {Object.entries(activityLabels).map(([v, l]) => (
                <option key={v} value={v}>{l}</option>
              ))}
            </select>
          </div>
          <div>
            <Label>Goal</Label>
            <div className="space-y-2">
              {Object.entries(goalLabels).map(([value, label]) => (
                <label
                  key={value}
                  className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                    profile.goal === value
                      ? 'border-emerald-500 bg-emerald-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="goal"
                    value={value}
                    checked={profile.goal === value}
                    onChange={() => updateProfile({ goal: value as typeof profile.goal })}
                    className="accent-emerald-500"
                  />
                  <span className="text-sm font-medium text-gray-700">{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-emerald-50 rounded-lg p-4">
            <div className="text-sm text-emerald-700 font-medium">Estimated Daily Calorie Target</div>
            <div className="text-3xl font-bold text-emerald-600 mt-1">
              {profile.targetCalories} <span className="text-base font-normal">kcal/day</span>
            </div>
            <div className="text-xs text-emerald-600 mt-1">
              Calculated using the Mifflin-St Jeor equation.
            </div>
          </div>
        </Section>

        {/* Diet Plan */}
        <Section title="Preferred Diet Plan">
          <div className="grid grid-cols-1 gap-3">
            {diets.map((diet) => (
              <label
                key={diet.id}
                className={`flex items-center gap-4 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                  profile.selectedDiet === diet.id
                    ? `border-current ${diet.textColor} ${diet.bgColor}`
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="diet"
                  value={diet.id}
                  checked={profile.selectedDiet === diet.id}
                  onChange={() => updateProfile({ selectedDiet: diet.id })}
                  className="accent-emerald-500"
                />
                <span className="text-xl">{diet.emoji}</span>
                <div className="flex-1">
                  <div className="font-medium text-gray-900 text-sm">{diet.name}</div>
                  <div className="text-xs text-gray-500 line-clamp-1">{diet.description}</div>
                </div>
                <div className="text-xs text-gray-400">{diet.targetCalories} kcal</div>
              </label>
            ))}
            <label className="flex items-center gap-4 p-3 rounded-xl border-2 cursor-pointer border-gray-200 hover:border-gray-300">
              <input
                type="radio"
                name="diet"
                value=""
                checked={profile.selectedDiet === ''}
                onChange={() => updateProfile({ selectedDiet: '' })}
                className="accent-emerald-500"
              />
              <span className="text-xl">🍽️</span>
              <div className="font-medium text-gray-900 text-sm">No specific diet</div>
            </label>
          </div>
        </Section>

        {/* Dietary Restrictions */}
        <Section title="Dietary Restrictions & Allergies">
          <div className="flex flex-wrap gap-2">
            {restrictionOptions.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => toggleRestriction(r)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors border ${
                  profile.restrictions.includes(r)
                    ? 'bg-red-100 border-red-300 text-red-700'
                    : 'bg-white border-gray-200 text-gray-600 hover:border-red-200'
                }`}
              >
                {profile.restrictions.includes(r) ? '✓ ' : ''}{r}
              </button>
            ))}
          </div>
        </Section>

        {/* Save */}
        <div className="flex gap-3">
          <button
            type="submit"
            className={`flex-1 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
              saved
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-500 hover:bg-emerald-600 text-white'
            }`}
          >
            <Save className="w-4 h-4" />
            {saved ? 'Profile Saved! Redirecting...' : 'Save Profile'}
          </button>
          <button
            type="button"
            onClick={() => {
              if (confirm('Reset all profile data?')) resetProfile()
            }}
            className="px-4 py-3 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  )
}

const inputClass =
  'w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300 bg-white'

function Label({ children }: { children: React.ReactNode }) {
  return <label className="block text-xs font-medium text-gray-500 mb-1.5">{children}</label>
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="font-semibold text-gray-900 mb-5 text-lg">{title}</h2>
      <div className="space-y-4">{children}</div>
    </div>
  )
}
