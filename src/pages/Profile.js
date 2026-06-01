import React, { useState } from 'react';
import { User, Mail, Target, Award, Calendar, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { getTotalCalories, getTotalDuration, getStreak } from '../utils/helpers';

const Profile = () => {
  const { user } = useAuth();
  const { workouts, achievements } = useData();
  const [goals, setGoals] = useState({
    dailyCalories: 2000,
    weeklyWorkouts: 5,
    dailySteps: 10000,
  });
  const [isEditing, setIsEditing] = useState(false);

  const stats = {
    totalWorkouts: workouts.length,
    totalCalories: getTotalCalories(workouts),
    totalDuration: getTotalDuration(workouts),
    currentStreak: getStreak(workouts),
  };

  const badges = [
    {
      id: 1,
      name: 'First Workout',
      description: 'Complete your first workout',
      icon: '🏃',
      unlocked: stats.totalWorkouts >= 1,
    },
    {
      id: 2,
      name: 'Week Warrior',
      description: 'Complete 7 workouts in a week',
      icon: '⚡',
      unlocked: stats.totalWorkouts >= 7,
    },
    {
      id: 3,
      name: 'Calorie Champion',
      description: 'Burn 10,000 calories',
      icon: '🔥',
      unlocked: stats.totalCalories >= 10000,
    },
    {
      id: 4,
      name: 'Consistency King',
      description: 'Maintain 14-day streak',
      icon: '👑',
      unlocked: stats.currentStreak >= 14,
    },
    {
      id: 5,
      name: 'Duration Dominator',
      description: 'Complete 100 hours of workouts',
      icon: '⏱️',
      unlocked: stats.totalDuration >= 6000,
    },
    {
      id: 6,
      name: 'Fit & Fabulous',
      description: 'Reach 50 workouts',
      icon: '💪',
      unlocked: stats.totalWorkouts >= 50,
    },
  ];

  return (
    <div className="p-4 md:p-8 animate-fadeIn">
      {/* Header */}
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Profile
      </h2>

      {/* Profile Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-md mb-8">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
          <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-4xl font-bold text-white">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {user?.name}
            </h3>
            <div className="space-y-2 text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                <span>{user?.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>Member since 2024</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
            Total Workouts
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {stats.totalWorkouts}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
            Total Calories
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {stats.totalCalories}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
            Total Duration
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {(stats.totalDuration / 60).toFixed(1)}h
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
            Current Streak
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {stats.currentStreak} 🔥
          </p>
        </div>
      </div>

      {/* Goals Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md mb-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Target className="w-6 h-6 text-blue-500" />
            Your Goals
          </h3>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="px-4 py-2 text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-lg transition-colors"
          >
            {isEditing ? 'Done' : 'Edit'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {isEditing ? (
            <>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Daily Calories Goal
                </label>
                <input
                  type="number"
                  value={goals.dailyCalories}
                  onChange={(e) =>
                    setGoals({ ...goals, dailyCalories: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Weekly Workouts
                </label>
                <input
                  type="number"
                  value={goals.weeklyWorkouts}
                  onChange={(e) =>
                    setGoals({ ...goals, weeklyWorkouts: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Daily Steps
                </label>
                <input
                  type="number"
                  value={goals.dailySteps}
                  onChange={(e) =>
                    setGoals({ ...goals, dailySteps: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
                  Daily Calories
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {goals.dailyCalories}
                </p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
                  Weekly Workouts
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {goals.weeklyWorkouts}
                </p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
                  Daily Steps
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {goals.dailySteps}
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Achievements/Badges */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-6">
          <Award className="w-6 h-6 text-yellow-500" />
          Achievements
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`text-center p-4 rounded-lg transition-all ${
                badge.unlocked
                  ? 'bg-yellow-100 dark:bg-yellow-900 border-2 border-yellow-400 dark:border-yellow-600'
                  : 'bg-gray-100 dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 opacity-50'
              }`}
            >
              <p className="text-3xl mb-2">{badge.icon}</p>
              <p className="text-sm font-bold text-gray-900 dark:text-white">
                {badge.name}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
