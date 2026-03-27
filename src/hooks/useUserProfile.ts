import { useState, useEffect } from 'react'

export interface UserProfile {
  name: string
  age: number
  weight: number // kg
  height: number // cm
  gender: 'male' | 'female' | 'other'
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'
  goal: 'lose' | 'maintain' | 'gain'
  selectedDiet: string
  restrictions: string[]
  targetCalories: number
  profileComplete: boolean
}

const defaultProfile: UserProfile = {
  name: '',
  age: 30,
  weight: 70,
  height: 170,
  gender: 'other',
  activityLevel: 'moderate',
  goal: 'maintain',
  selectedDiet: '',
  restrictions: [],
  targetCalories: 2000,
  profileComplete: false,
}

function calculateTDEE(profile: UserProfile): number {
  // Mifflin-St Jeor equation
  let bmr: number
  if (profile.gender === 'male') {
    bmr = 10 * profile.weight + 6.25 * profile.height - 5 * profile.age + 5
  } else {
    bmr = 10 * profile.weight + 6.25 * profile.height - 5 * profile.age - 161
  }

  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  }

  const tdee = bmr * multipliers[profile.activityLevel]

  if (profile.goal === 'lose') return Math.round(tdee - 500)
  if (profile.goal === 'gain') return Math.round(tdee + 300)
  return Math.round(tdee)
}

export function useUserProfile() {
  const [profile, setProfile] = useState<UserProfile>(() => {
    if (typeof window === 'undefined') return defaultProfile
    const saved = localStorage.getItem('nutri_profile')
    return saved ? JSON.parse(saved) : defaultProfile
  })

  useEffect(() => {
    localStorage.setItem('nutri_profile', JSON.stringify(profile))
  }, [profile])

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile((prev) => {
      const updated = { ...prev, ...updates }
      updated.targetCalories = calculateTDEE(updated)
      return updated
    })
  }

  const completeProfile = () => {
    setProfile((prev) => ({ ...prev, profileComplete: true }))
  }

  const resetProfile = () => {
    setProfile(defaultProfile)
    localStorage.removeItem('nutri_profile')
  }

  return { profile, updateProfile, completeProfile, resetProfile }
}
