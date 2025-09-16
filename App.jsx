import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Heart, Activity, Brain, Target, Trophy, Calendar, Clock, Utensils, Dumbbell, Sparkles } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('welcome')
  const [userProfile, setUserProfile] = useState(null)
  const [workoutPlan, setWorkoutPlan] = useState(null)
  const [mealPlan, setMealPlan] = useState(null)
  const [progressData, setProgressData] = useState([])

  // Sample data for demonstration
  const sampleProgressData = [
    { week: 'Week 1', workouts: 3, calories: 1800 },
    { week: 'Week 2', workouts: 4, calories: 1750 },
    { week: 'Week 3', workouts: 5, calories: 1700 },
    { week: 'Week 4', workouts: 4, calories: 1650 },
  ]

  useEffect(() => {
    // Load user data from localStorage
    const savedProfile = localStorage.getItem('wellnessProfile')
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile))
      setCurrentView('dashboard')
      setProgressData(sampleProgressData)
    }
  }, [])

  const saveProfile = (profile) => {
    localStorage.setItem('wellnessProfile', JSON.stringify(profile))
    setUserProfile(profile)
    generatePersonalizedPlans(profile)
    setCurrentView('dashboard')
    setProgressData(sampleProgressData)
  }

  const generatePersonalizedPlans = (profile) => {
    // AI-powered plan generation (simulated)
    const workoutPlan = {
      name: `${profile.goals.primary} Focused Program`,
      duration: '30 minutes',
      exercises: [
        { name: 'Warm-up Cardio', duration: '5 min', type: 'cardio' },
        { name: 'Strength Training', duration: '20 min', type: 'strength' },
        { name: 'Cool-down Stretch', duration: '5 min', type: 'flexibility' }
      ],
      difficulty: profile.fitnessLevel,
      equipment: profile.equipment || ['bodyweight']
    }

    const mealPlan = {
      breakfast: { name: 'Protein Smoothie Bowl', calories: 350, protein: '25g' },
      lunch: { name: 'Quinoa Power Salad', calories: 450, protein: '20g' },
      dinner: { name: 'Grilled Salmon & Vegetables', calories: 500, protein: '35g' },
      snack: { name: 'Greek Yogurt with Berries', calories: 150, protein: '15g' }
    }

    setWorkoutPlan(workoutPlan)
    setMealPlan(mealPlan)
  }

  const WelcomeScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold">WellnessAI Coach</CardTitle>
          <CardDescription>Your Personal AI Health & Wellness Companion</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              Get personalized workout plans, meal suggestions, and wellness guidance powered by AI.
            </p>
          </div>
          <Button 
            onClick={() => setCurrentView('onboarding')} 
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
          >
            Get Started
          </Button>
          <Button 
            variant="outline" 
            onClick={() => setCurrentView('demo')} 
            className="w-full"
          >
            View Demo
          </Button>
        </CardContent>
      </Card>
    </div>
  )

  const OnboardingScreen = () => {
    const [formData, setFormData] = useState({
      name: '',
      age: '',
      gender: '',
      height: '',
      weight: '',
      fitnessLevel: '',
      goals: { primary: '', secondary: [] },
      equipment: [],
      dietaryRestrictions: [],
      timeAvailable: ''
    })

    const handleSubmit = (e) => {
      e.preventDefault()
      saveProfile(formData)
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Let's Personalize Your Experience</CardTitle>
              <CardDescription>Tell us about yourself to get AI-powered recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      value={formData.age}
                      onChange={(e) => setFormData({...formData, age: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="gender">Gender</Label>
                    <Select onValueChange={(value) => setFormData({...formData, gender: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="height">Height (cm)</Label>
                    <Input
                      id="height"
                      type="number"
                      value={formData.height}
                      onChange={(e) => setFormData({...formData, height: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      value={formData.weight}
                      onChange={(e) => setFormData({...formData, weight: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="fitnessLevel">Current Fitness Level</Label>
                  <Select onValueChange={(value) => setFormData({...formData, fitnessLevel: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select fitness level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="primaryGoal">Primary Goal</Label>
                  <Select onValueChange={(value) => setFormData({...formData, goals: {...formData.goals, primary: value}})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select primary goal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weight-loss">Weight Loss</SelectItem>
                      <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
                      <SelectItem value="endurance">Improve Endurance</SelectItem>
                      <SelectItem value="strength">Build Strength</SelectItem>
                      <SelectItem value="wellness">General Wellness</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="timeAvailable">Time Available for Workouts</Label>
                  <Select onValueChange={(value) => setFormData({...formData, timeAvailable: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select time available" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15-30">15-30 minutes</SelectItem>
                      <SelectItem value="30-45">30-45 minutes</SelectItem>
                      <SelectItem value="45-60">45-60 minutes</SelectItem>
                      <SelectItem value="60+">60+ minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700">
                  Create My AI Coach
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const Dashboard = () => (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-xl font-semibold">WellnessAI Coach</h1>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary">Premium</Badge>
              <Button variant="outline" size="sm" onClick={() => {
                localStorage.removeItem('wellnessProfile')
                setUserProfile(null)
                setCurrentView('welcome')
              }}>
                Reset
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Message */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Welcome back, {userProfile?.name}!</h2>
          <p className="text-gray-600">Here's your personalized wellness plan for today.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Activity className="h-8 w-8 text-blue-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Workouts This Week</p>
                  <p className="text-2xl font-bold text-gray-900">4</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Target className="h-8 w-8 text-green-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Goal Progress</p>
                  <p className="text-2xl font-bold text-gray-900">78%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Heart className="h-8 w-8 text-red-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Avg Heart Rate</p>
                  <p className="text-2xl font-bold text-gray-900">142 bpm</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Trophy className="h-8 w-8 text-yellow-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Streak</p>
                  <p className="text-2xl font-bold text-gray-900">12 days</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="today" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="today">Today's Plan</TabsTrigger>
            <TabsTrigger value="workouts">Workouts</TabsTrigger>
            <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
          </TabsList>

          <TabsContent value="today" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Today's Workout */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Dumbbell className="w-5 h-5 mr-2" />
                    Today's Workout
                  </CardTitle>
                  <CardDescription>AI-generated based on your goals</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {workoutPlan && (
                    <>
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold">{workoutPlan.name}</h3>
                        <Badge>{workoutPlan.difficulty}</Badge>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="w-4 h-4 mr-1" />
                        {workoutPlan.duration}
                      </div>
                      <div className="space-y-2">
                        {workoutPlan.exercises.map((exercise, index) => (
                          <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                            <span className="font-medium">{exercise.name}</span>
                            <span className="text-sm text-gray-600">{exercise.duration}</span>
                          </div>
                        ))}
                      </div>
                      <Button className="w-full">Start Workout</Button>
                    </>
                  )}
                </CardContent>
              </Card>

              {/* Today's Meals */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Utensils className="w-5 h-5 mr-2" />
                    Today's Meals
                  </CardTitle>
                  <CardDescription>Personalized nutrition plan</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mealPlan && (
                    <>
                      {Object.entries(mealPlan).map(([mealType, meal]) => (
                        <div key={mealType} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                          <div>
                            <p className="font-medium capitalize">{mealType}</p>
                            <p className="text-sm text-gray-600">{meal.name}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium">{meal.calories} cal</p>
                            <p className="text-xs text-gray-600">{meal.protein} protein</p>
                          </div>
                        </div>
                      ))}
                      <Button variant="outline" className="w-full">View Recipes</Button>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* AI Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Brain className="w-5 h-5 mr-2" />
                  AI Insights & Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <p className="text-sm"><strong>Workout Tip:</strong> Based on your progress, consider increasing your strength training intensity by 10% this week.</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-500">
                    <p className="text-sm"><strong>Nutrition Insight:</strong> You're consistently meeting your protein goals! Try adding more fiber-rich foods for better digestion.</p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                    <p className="text-sm"><strong>Wellness Reminder:</strong> Your stress levels seem elevated. Consider trying the 5-minute breathing exercise in the mindfulness section.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="workouts">
            <Card>
              <CardHeader>
                <CardTitle>Workout Library</CardTitle>
                <CardDescription>AI-curated workouts based on your preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {['Full Body Strength', 'Cardio Blast', 'Flexibility Flow', 'Core Power', 'HIIT Challenge', 'Recovery Stretch'].map((workout, index) => (
                    <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-2">{workout}</h3>
                        <div className="flex justify-between text-sm text-gray-600 mb-3">
                          <span>30 min</span>
                          <span>Intermediate</span>
                        </div>
                        <Button size="sm" className="w-full">Start Workout</Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="nutrition">
            <Card>
              <CardHeader>
                <CardTitle>Nutrition Dashboard</CardTitle>
                <CardDescription>Track your daily nutrition and get AI recommendations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-4">Today's Macros</h3>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Protein</span>
                          <span className="text-sm">95g / 120g</span>
                        </div>
                        <Progress value={79} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Carbs</span>
                          <span className="text-sm">180g / 200g</span>
                        </div>
                        <Progress value={90} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Fat</span>
                          <span className="text-sm">65g / 70g</span>
                        </div>
                        <Progress value={93} className="h-2" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-4">Meal Suggestions</h3>
                    <div className="space-y-2">
                      {['Grilled Chicken Salad', 'Quinoa Buddha Bowl', 'Salmon & Sweet Potato', 'Greek Yogurt Parfait'].map((meal, index) => (
                        <div key={index} className="p-2 bg-gray-50 rounded flex justify-between items-center">
                          <span className="text-sm">{meal}</span>
                          <Button size="sm" variant="outline">Add</Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="progress">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Progress Overview</CardTitle>
                  <CardDescription>Track your fitness journey over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={progressData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="week" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="workouts" stroke="#3b82f6" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Weekly Achievements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-yellow-50 rounded-lg">
                      <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                      <h3 className="font-semibold">Consistency Champion</h3>
                      <p className="text-sm text-gray-600">Completed all workouts this week</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <Target className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                      <h3 className="font-semibold">Goal Crusher</h3>
                      <p className="text-sm text-gray-600">Exceeded weekly calorie target</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <Heart className="w-8 h-8 text-green-500 mx-auto mb-2" />
                      <h3 className="font-semibold">Wellness Warrior</h3>
                      <p className="text-sm text-gray-600">Maintained healthy habits</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )

  const DemoScreen = () => (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">WellnessAI Coach Demo</CardTitle>
            <CardDescription>Experience the power of AI-driven health and wellness coaching</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3">Key Features</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center"><Activity className="w-4 h-4 mr-2 text-blue-500" /> Personalized workout plans</li>
                  <li className="flex items-center"><Utensils className="w-4 h-4 mr-2 text-green-500" /> AI-generated meal suggestions</li>
                  <li className="flex items-center"><Brain className="w-4 h-4 mr-2 text-purple-500" /> Smart progress tracking</li>
                  <li className="flex items-center"><Target className="w-4 h-4 mr-2 text-red-500" /> Goal-oriented coaching</li>
                  <li className="flex items-center"><Heart className="w-4 h-4 mr-2 text-pink-500" /> Wellness insights</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Subscription Plans</h3>
                <div className="space-y-3">
                  <div className="p-3 border rounded-lg">
                    <h4 className="font-medium">Free</h4>
                    <p className="text-sm text-gray-600">Basic workouts and tracking</p>
                    <p className="font-bold">$0/month</p>
                  </div>
                  <div className="p-3 border-2 border-blue-500 rounded-lg bg-blue-50">
                    <h4 className="font-medium">Premium</h4>
                    <p className="text-sm text-gray-600">AI coaching and unlimited content</p>
                    <p className="font-bold">$9.99/month</p>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <h4 className="font-medium">Pro</h4>
                    <p className="text-sm text-gray-600">Personal AI coach and consultations</p>
                    <p className="font-bold">$19.99/month</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex space-x-4">
              <Button onClick={() => setCurrentView('onboarding')} className="flex-1">
                Try It Now
              </Button>
              <Button variant="outline" onClick={() => setCurrentView('welcome')} className="flex-1">
                Back to Home
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  // Render appropriate screen based on current view
  if (currentView === 'welcome') return <WelcomeScreen />
  if (currentView === 'onboarding') return <OnboardingScreen />
  if (currentView === 'demo') return <DemoScreen />
  if (currentView === 'dashboard' && userProfile) return <Dashboard />

  return <WelcomeScreen />
}

export default App

