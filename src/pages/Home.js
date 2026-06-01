import React, { useMemo } from 'react';
import {
  TrendingUp,
  Flame,
  Clock,
  Droplet,
  Zap,
  Target,
  UtensilsCrossed,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import {
  getTotalCalories,
  getTotalDuration,
  getStreak,
  getWorkoutsByDate,
  getCaloriesByDate,
} from '../utils/helpers';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const Home = () => {
  const { workouts, healthData, getTodayCalories, calorieGoal, getTodayFoodLogs } = useData();

  const stats = useMemo(() => {
    const totalCalories = getTotalCalories(workouts);
    const totalDuration = getTotalDuration(workouts);
    const streak = getStreak(workouts);
    const todayWorkouts = workouts.filter(
      (w) => new Date(w.date).toDateString() === new Date().toDateString()
    );
    const todayCaloriesFromFood = getTodayCalories();

    return {
      totalCalories,
      totalDuration,
      streak,
      todayWorkouts: todayWorkouts.length,
      todayCaloriesFromWorkouts: getTotalCalories(todayWorkouts),
      todayCaloriesFromFood,
      water: healthData?.waterIntake || 0,
      weight: healthData?.weight || 0,
    };
  }, [workouts, healthData, getTodayCalories]);

  const weeklyData = useMemo(() => getWorkoutsByDate(workouts, 7), [workouts]);
  const calorieData = useMemo(() => getCaloriesByDate(workouts, 7), [workouts]);

  const caloriePercentage = Math.min((stats.todayCaloriesFromFood / calorieGoal) * 100, 100);
  const remainingCalories = Math.max(calorieGoal - stats.todayCaloriesFromFood, 0);

  const StatCard = ({ icon: Icon, label, value, unit, color }) => (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-1">
            {label}
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {value}
            <span className="text-lg text-gray-500 dark:text-gray-400 ml-1">
              {unit}
            </span>
          </p>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-4 md:p-8 animate-fadeIn">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Dashboard
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Here's your fitness summary for today
        </p>
      </div>

      {/* Calorie & Activity Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={UtensilsCrossed}
          label="Calorie Intake"
          value={stats.todayCaloriesFromFood}
          unit={`/ ${calorieGoal} kcal`}
          color="bg-orange-500"
        />
        <StatCard
          icon={Flame}
          label="Workout Calories"
          value={stats.todayCaloriesFromWorkouts}
          unit="kcal"
          color="bg-red-500"
        />
        <StatCard
          icon={Clock}
          label="Workout Time"
          value={getTotalDuration(
            workouts.filter(
              (w) => new Date(w.date).toDateString() === new Date().toDateString()
            )
          )}
          unit="min"
          color="bg-blue-500"
        />
        <StatCard
          icon={Droplet}
          label="Water Intake"
          value={stats.water}
          unit="L"
          color="bg-cyan-500"
        />
      </div>

      {/* Calorie Progress & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Calorie Progress Bar */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Daily Calorie Goal
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                  Progress
                </span>
                <span className="text-sm font-bold text-gray-900 dark:text-white">
                  {stats.todayCaloriesFromFood} / {calorieGoal} kcal
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                <div
                  className={`h-4 rounded-full transition-all ${
                    caloriePercentage <= 100
                      ? 'bg-gradient-to-r from-green-400 to-green-600'
                      : 'bg-gradient-to-r from-red-400 to-red-600'
                  }`}
                  style={{ width: `${caloriePercentage}%` }}
                />
              </div>
            </div>
            <p className={`text-sm font-medium ${
              caloriePercentage <= 100
                ? 'text-green-600 dark:text-green-400'
                : 'text-red-600 dark:text-red-400'
            }`}>
              {caloriePercentage <= 100
                ? `${remainingCalories} kcal remaining`
                : `${stats.todayCaloriesFromFood - calorieGoal} kcal over goal`}
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-3">
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 shadow-md text-white">
            <p className="text-sm opacity-90 mb-2">Current Streak</p>
            <p className="text-4xl font-bold">{stats.streak} 🔥</p>
          </div>
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 shadow-md text-white">
            <p className="text-sm opacity-90 mb-2">Today's Workouts</p>
            <p className="text-4xl font-bold">{stats.todayWorkouts}</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Weekly Workouts */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Weekly Activity
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: 'none',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#fff' }}
              />
              <Bar dataKey="count" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Calories Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Daily Calories
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={calorieData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: 'none',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#fff' }}
              />
              <Line
                type="monotone"
                dataKey="calories"
                stroke="#f59e0b"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 shadow-md text-white">
          <p className="text-sm opacity-90 mb-2">Today's Status</p>
          <p className="text-3xl font-bold">
            {stats.todayWorkouts > 0 ? '✓ Active' : '○ Rest Day'}
          </p>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 shadow-md text-white">
          <p className="text-sm opacity-90 mb-2">This Week</p>
          <p className="text-3xl font-bold">{weeklyData.reduce((a, d) => a + d.count, 0)} workouts</p>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-xl p-6 shadow-md text-white">
          <p className="text-sm opacity-90 mb-2">Total Progress</p>
          <p className="text-3xl font-bold">{stats.totalCalories} kcal 🔥</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
