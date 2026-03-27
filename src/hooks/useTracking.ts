import { useState, useEffect } from 'react'

export interface FoodEntry {
  id: string
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  meal: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  timestamp: number
}

export interface DayLog {
  date: string // YYYY-MM-DD
  entries: FoodEntry[]
}

export interface WeightEntry {
  date: string
  weight: number
}

function todayKey(): string {
  return new Date().toISOString().split('T')[0]
}

export function useTracking() {
  const [logs, setLogs] = useState<Record<string, DayLog>>(() => {
    if (typeof window === 'undefined') return {}
    const saved = localStorage.getItem('nutri_logs')
    return saved ? JSON.parse(saved) : {}
  })

  const [weightLog, setWeightLog] = useState<WeightEntry[]>(() => {
    if (typeof window === 'undefined') return []
    const saved = localStorage.getItem('nutri_weight')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('nutri_logs', JSON.stringify(logs))
  }, [logs])

  useEffect(() => {
    localStorage.setItem('nutri_weight', JSON.stringify(weightLog))
  }, [weightLog])

  const addEntry = (entry: Omit<FoodEntry, 'id' | 'timestamp'>) => {
    const today = todayKey()
    const newEntry: FoodEntry = {
      ...entry,
      id: `${Date.now()}-${Math.random()}`,
      timestamp: Date.now(),
    }
    setLogs((prev) => ({
      ...prev,
      [today]: {
        date: today,
        entries: [...(prev[today]?.entries ?? []), newEntry],
      },
    }))
  }

  const removeEntry = (entryId: string) => {
    const today = todayKey()
    setLogs((prev) => ({
      ...prev,
      [today]: {
        ...prev[today],
        entries: (prev[today]?.entries ?? []).filter((e) => e.id !== entryId),
      },
    }))
  }

  const addWeightEntry = (weight: number) => {
    const today = todayKey()
    setWeightLog((prev) => {
      const filtered = prev.filter((e) => e.date !== today)
      return [...filtered, { date: today, weight }].sort((a, b) =>
        a.date.localeCompare(b.date),
      )
    })
  }

  const getTodayLog = (): DayLog => {
    return logs[todayKey()] ?? { date: todayKey(), entries: [] }
  }

  const getTodayTotals = () => {
    const entries = getTodayLog().entries
    return entries.reduce(
      (acc, e) => ({
        calories: acc.calories + e.calories,
        protein: acc.protein + e.protein,
        carbs: acc.carbs + e.carbs,
        fat: acc.fat + e.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 },
    )
  }

  const getLast7DaysCalories = (): { date: string; calories: number }[] => {
    const result = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const key = d.toISOString().split('T')[0]
      const dayLog = logs[key]
      const calories = dayLog
        ? dayLog.entries.reduce((sum, e) => sum + e.calories, 0)
        : 0
      result.push({ date: key, calories })
    }
    return result
  }

  return {
    logs,
    weightLog,
    addEntry,
    removeEntry,
    addWeightEntry,
    getTodayLog,
    getTodayTotals,
    getLast7DaysCalories,
  }
}
