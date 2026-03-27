export interface Exercise {
  id: string
  name: string
  description: string
  image: string
  category: string
  duration: number // minutes
  caloriesBurned: number
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  muscleGroups: string[]
  dietIds: string[]
  instructions: string[]
  sets?: number
  reps?: string
  restTime?: number
}

export interface WorkoutPlan {
  id: string
  name: string
  description: string
  dietIds: string[]
  daysPerWeek: number
  sessions: WorkoutSession[]
}

export interface WorkoutSession {
  day: string
  focus: string
  exercises: string[] // exercise IDs
  totalDuration: number
  totalCalories: number
}

export const exercises: Exercise[] = [
  {
    id: 'burpees',
    name: 'Burpees',
    description: 'Full-body explosive movement combining a squat, push-up, and jump.',
    image: 'https://picsum.photos/seed/burpees/400/300',
    category: 'hiit',
    duration: 1,
    caloriesBurned: 10,
    difficulty: 'Intermediate',
    muscleGroups: ['Full Body', 'Core', 'Chest', 'Legs'],
    dietIds: ['keto', 'paleo'],
    instructions: [
      'Stand with feet shoulder-width apart.',
      'Drop into a squat and place hands on the floor.',
      'Jump or step feet back into a plank position.',
      'Perform a push-up (optional).',
      'Jump feet forward to hands.',
      'Explosively jump up with arms overhead.',
    ],
    sets: 4,
    reps: '10-15',
    restTime: 60,
  },
  {
    id: 'kettlebell-swings',
    name: 'Kettlebell Swings',
    description: 'Hip-hinge explosive movement that builds power and burns significant calories.',
    image: 'https://picsum.photos/seed/kettlebell/400/300',
    category: 'hiit',
    duration: 2,
    caloriesBurned: 20,
    difficulty: 'Intermediate',
    muscleGroups: ['Glutes', 'Hamstrings', 'Core', 'Shoulders'],
    dietIds: ['keto', 'paleo', 'intermittent'],
    instructions: [
      'Stand with feet slightly wider than shoulder-width, kettlebell on floor in front.',
      'Hinge at hips, grasp kettlebell with both hands.',
      'Drive hips back, let kettlebell swing between legs.',
      'Explosively drive hips forward, swinging kettlebell to shoulder height.',
      'Control the swing back down and repeat in a fluid motion.',
    ],
    sets: 4,
    reps: '15-20',
    restTime: 45,
  },
  {
    id: 'deadlift',
    name: 'Barbell Deadlift',
    description: 'The king of compound movements, building total-body strength and muscle.',
    image: 'https://picsum.photos/seed/deadlift/400/300',
    category: 'strength',
    duration: 3,
    caloriesBurned: 15,
    difficulty: 'Advanced',
    muscleGroups: ['Hamstrings', 'Glutes', 'Back', 'Core', 'Traps'],
    dietIds: ['keto', 'paleo', 'intermittent'],
    instructions: [
      'Stand with bar over mid-foot, feet hip-width apart.',
      'Hinge at hips and grip bar just outside legs.',
      'Flatten back, lift chest, and take a deep breath.',
      'Push floor away while keeping bar close to body.',
      'Lock hips and knees at the top.',
      'Reverse the movement to lower bar to floor.',
    ],
    sets: 4,
    reps: '4-6',
    restTime: 180,
  },
  {
    id: 'bench-press',
    name: 'Bench Press',
    description: 'Classic upper-body pushing exercise for chest, shoulder, and tricep development.',
    image: 'https://picsum.photos/seed/bench-press/400/300',
    category: 'strength',
    duration: 3,
    caloriesBurned: 12,
    difficulty: 'Intermediate',
    muscleGroups: ['Chest', 'Triceps', 'Front Deltoids'],
    dietIds: ['keto', 'paleo', 'intermittent'],
    instructions: [
      'Lie on bench with eyes under bar.',
      'Grip bar slightly wider than shoulder width.',
      'Unrack bar and position over lower chest.',
      'Lower bar to touch chest with controlled movement.',
      'Press bar back up to starting position.',
      'Keep core tight and feet flat throughout.',
    ],
    sets: 4,
    reps: '8-10',
    restTime: 120,
  },
  {
    id: 'sun-salutation',
    name: 'Sun Salutation (Surya Namaskar)',
    description: 'A flowing sequence of yoga poses that warms up the entire body and calms the mind.',
    image: 'https://picsum.photos/seed/yoga-pose/400/300',
    category: 'yoga',
    duration: 15,
    caloriesBurned: 80,
    difficulty: 'Beginner',
    muscleGroups: ['Full Body', 'Core', 'Hip Flexors', 'Spine'],
    dietIds: ['vegan', 'mediterranean'],
    instructions: [
      'Stand in Mountain Pose (Tadasana) with feet together.',
      'Inhale and sweep arms overhead (Raised Arms Pose).',
      'Exhale and fold forward (Standing Forward Bend).',
      'Inhale and step right foot back into Low Lunge.',
      'Exhale into Plank Pose, then lower to the floor.',
      'Inhale into Cobra Pose or Upward Dog.',
      'Exhale into Downward Facing Dog for 5 breaths.',
      'Step forward and return to standing. Repeat on other side.',
    ],
  },
  {
    id: 'vinyasa-flow',
    name: 'Vinyasa Flow Yoga',
    description: '30-minute flowing yoga practice linking breath with movement for flexibility and strength.',
    image: 'https://picsum.photos/seed/vinyasa/400/300',
    category: 'yoga',
    duration: 30,
    caloriesBurned: 180,
    difficulty: 'Intermediate',
    muscleGroups: ['Full Body', 'Core', 'Balance', 'Flexibility'],
    dietIds: ['vegan', 'mediterranean'],
    instructions: [
      'Begin in Child\'s Pose for centering.',
      'Flow through Sun Salutations to warm up.',
      'Progress to standing balance poses (Warrior series).',
      'Include backbends and hip openers.',
      'Cool down with forward folds and twists.',
      'End in Savasana for 5 minutes.',
    ],
  },
  {
    id: 'cycling',
    name: 'Steady-State Cycling',
    description: 'Moderate-intensity cycling that burns fat efficiently while improving cardiovascular health.',
    image: 'https://picsum.photos/seed/cycling/400/300',
    category: 'cardio',
    duration: 45,
    caloriesBurned: 400,
    difficulty: 'Beginner',
    muscleGroups: ['Quads', 'Hamstrings', 'Calves', 'Glutes'],
    dietIds: ['vegan', 'intermittent', 'mediterranean'],
    instructions: [
      'Set bike seat height so legs are almost fully extended.',
      'Warm up at easy pace for 5 minutes.',
      'Maintain moderate resistance where you can hold a conversation.',
      'Aim for 60-90 RPM cadence.',
      'Focus on smooth, circular pedal strokes.',
      'Cool down at easy pace for 5 minutes.',
    ],
  },
  {
    id: 'brisk-walking',
    name: 'Brisk Walking',
    description: 'Low-impact, highly effective exercise perfect for daily movement and fat burning.',
    image: 'https://picsum.photos/seed/walking/400/300',
    category: 'walking',
    duration: 45,
    caloriesBurned: 280,
    difficulty: 'Beginner',
    muscleGroups: ['Legs', 'Glutes', 'Core'],
    dietIds: ['mediterranean', 'intermittent'],
    instructions: [
      'Wear comfortable, supportive footwear.',
      'Start at easy pace for 5 minutes to warm up.',
      'Increase to brisk pace (you should feel warm and breathe harder).',
      'Maintain good posture: head up, shoulders back.',
      'Swing arms naturally for momentum.',
      'Aim for 100+ steps per minute for brisk walking.',
    ],
  },
  {
    id: 'swimming',
    name: 'Freestyle Swimming',
    description: 'Full-body low-impact exercise that builds endurance and burns significant calories.',
    image: 'https://picsum.photos/seed/swimming/400/300',
    category: 'swimming',
    duration: 30,
    caloriesBurned: 350,
    difficulty: 'Intermediate',
    muscleGroups: ['Full Body', 'Shoulders', 'Back', 'Core', 'Legs'],
    dietIds: ['mediterranean'],
    instructions: [
      'Start with a 200m easy warm-up.',
      'Practice freestyle stroke: flutter kick, alternating arm strokes.',
      'Rotate body with each stroke to reduce drag.',
      'Breathe every 2-3 strokes by turning head to the side.',
      'Complete sets of 100m with 30-second rest between sets.',
      'Cool down with easy breaststroke.',
    ],
  },
  {
    id: 'squat',
    name: 'Barbell Back Squat',
    description: 'The fundamental lower body movement for building leg strength and muscle mass.',
    image: 'https://picsum.photos/seed/squat/400/300',
    category: 'strength',
    duration: 3,
    caloriesBurned: 14,
    difficulty: 'Intermediate',
    muscleGroups: ['Quads', 'Hamstrings', 'Glutes', 'Core'],
    dietIds: ['keto', 'paleo', 'intermittent'],
    instructions: [
      'Place bar on upper traps, grip just outside shoulder width.',
      'Step out and position feet shoulder-width apart, toes slightly out.',
      'Take a deep breath and brace core.',
      'Squat down by pushing knees out and sitting back.',
      'Descend until thighs are parallel to floor or below.',
      'Drive through heels to return to standing.',
    ],
    sets: 4,
    reps: '6-8',
    restTime: 150,
  },
]

export const workoutPlans: WorkoutPlan[] = [
  {
    id: 'keto-strength',
    name: 'Keto Strength Builder',
    description: 'Compound lifts and HIIT sessions optimized for a ketogenic diet.',
    dietIds: ['keto'],
    daysPerWeek: 4,
    sessions: [
      { day: 'Monday', focus: 'Upper Body', exercises: ['bench-press', 'burpees'], totalDuration: 50, totalCalories: 320 },
      { day: 'Wednesday', focus: 'Lower Body', exercises: ['squat', 'deadlift'], totalDuration: 55, totalCalories: 350 },
      { day: 'Friday', focus: 'HIIT', exercises: ['burpees', 'kettlebell-swings'], totalDuration: 35, totalCalories: 420 },
      { day: 'Saturday', focus: 'Full Body Strength', exercises: ['deadlift', 'squat', 'bench-press'], totalDuration: 70, totalCalories: 410 },
    ],
  },
  {
    id: 'vegan-wellness',
    name: 'Vegan Wellness Flow',
    description: 'Yoga and cardio sessions to complement a plant-based lifestyle.',
    dietIds: ['vegan'],
    daysPerWeek: 5,
    sessions: [
      { day: 'Monday', focus: 'Morning Yoga', exercises: ['sun-salutation', 'vinyasa-flow'], totalDuration: 45, totalCalories: 260 },
      { day: 'Tuesday', focus: 'Cardio', exercises: ['cycling'], totalDuration: 45, totalCalories: 400 },
      { day: 'Thursday', focus: 'Yoga Flow', exercises: ['vinyasa-flow'], totalDuration: 30, totalCalories: 180 },
      { day: 'Friday', focus: 'Cardio', exercises: ['cycling'], totalDuration: 45, totalCalories: 400 },
      { day: 'Sunday', focus: 'Gentle Yoga', exercises: ['sun-salutation'], totalDuration: 15, totalCalories: 80 },
    ],
  },
  {
    id: 'mediterranean-active',
    name: 'Mediterranean Active Lifestyle',
    description: 'Low-impact activities that support the Mediterranean way of life.',
    dietIds: ['mediterranean'],
    daysPerWeek: 5,
    sessions: [
      { day: 'Monday', focus: 'Morning Walk', exercises: ['brisk-walking'], totalDuration: 45, totalCalories: 280 },
      { day: 'Tuesday', focus: 'Swimming', exercises: ['swimming'], totalDuration: 30, totalCalories: 350 },
      { day: 'Wednesday', focus: 'Yoga', exercises: ['vinyasa-flow'], totalDuration: 30, totalCalories: 180 },
      { day: 'Friday', focus: 'Walk & Swim', exercises: ['brisk-walking', 'swimming'], totalDuration: 75, totalCalories: 630 },
      { day: 'Sunday', focus: 'Nature Walk', exercises: ['brisk-walking'], totalDuration: 60, totalCalories: 370 },
    ],
  },
]
