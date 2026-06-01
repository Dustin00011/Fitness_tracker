import React, { useState, useMemo } from 'react';
import {
  Plus,
  Trash2,
  Edit2,
  TrendingDown,
  UtensilsCrossed,
  Target,
  Settings,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { useToast } from '../utils/useToast';
import { MEAL_TYPES } from '../data/foods';
import { formatDate, formatTime } from '../utils/helpers';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';

const CalorieTracker = () => {
  const { foodLogs, calorieGoal, addFoodLog, deleteFoodLog, updateFoodLog, getTodayCalories, getTodayFoodLogs, updateCalorieGoal } = useData();
  const { addToast } = useToast();

  const [showModal, setShowModal] = useState(false);
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newGoal, setNewGoal] = useState(calorieGoal);
  const [filterMeal, setFilterMeal] = useState('All');

  const [formData, setFormData] = useState({
    foodName: '',
    calories: '',
    mealType: 'Breakfast',
  });

  const todayCalories = getTodayCalories();
  const todayLogs = getTodayFoodLogs();

  const mealBreakdown = useMemo(() => {
    const breakdown = {};
    MEAL_TYPES.forEach((meal) => {
      breakdown[meal] = todayLogs
        .filter((log) => log.mealType === meal)
        .reduce((total, log) => total + (log.calories || 0), 0);
    });
    return Object.entries(breakdown).map(([name, value]) => ({ name, value }));
  }, [todayLogs]);

  const caloriePercentage = Math.min((todayCalories / calorieGoal) * 100, 100);
  const remainingCalories = Math.max(calorieGoal - todayCalories, 0);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.foodName.trim() || !formData.calories) {
      addToast('Please fill all fields', 'error');
      return;
    }

    if (isNaN(parseFloat(formData.calories)) || parseFloat(formData.calories) <= 0) {
      addToast('Calories must be a valid number greater than 0', 'error');
      return;
    }

    const log = {
      foodName: formData.foodName.trim(),
      calories: parseFloat(formData.calories),
      mealType: formData.mealType,
    };

    if (editingId) {
      updateFoodLog(editingId, log);
      addToast('Food log updated', 'success');
      setEditingId(null);
    } else {
      addFoodLog(log);
      addToast('Food logged successfully', 'success');
    }

    setFormData({
      foodName: '',
      calories: '',
      mealType: 'Breakfast',
    });
    setShowModal(false);
  };

  const handleEdit = (log) => {
    setFormData({
      foodName: log.foodName,
      calories: log.calories,
      mealType: log.mealType,
    });
    setEditingId(log.id);
    setShowModal(true);
  };

  const handleDeleteLog = (id) => {
    if (window.confirm('Delete this food log?')) {
      deleteFoodLog(id);
      addToast('Food log deleted', 'success');
    }
  };

  const handleUpdateGoal = () => {
    if (isNaN(parseInt(newGoal)) || parseInt(newGoal) <= 0) {
      addToast('Goal must be a valid number greater than 0', 'error');
      return;
    }
    updateCalorieGoal(parseInt(newGoal));
    addToast('Calorie goal updated', 'success');
    setShowGoalModal(false);
  };

  const getMealColor = (meal) => {
    const colors = {
      Breakfast: '#f59e0b',
      Lunch: '#10b981',
      Dinner: '#ef4444',
      Snacks: '#8b5cf6',
    };
    return colors[meal] || '#6b7280';
  };

  const filteredLogs = filterMeal === 'All' ? todayLogs : todayLogs.filter((log) => log.mealType === filterMeal);

  return (
    <div className="p-4 md:p-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Calorie Tracker
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Log your meals and track daily intake
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowGoalModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
          >
            <Settings className="w-5 h-5" />
            Goal: {calorieGoal}
          </button>
          <button
            onClick={() => {
              setFormData({
                foodName: '',
                calories: '',
                mealType: 'Breakfast',
              });
              setEditingId(null);
              setShowModal(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Log Food
          </button>
        </div>
      </div>

      {/* Daily Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Calorie Progress */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              Today's Intake
            </h3>
            <UtensilsCrossed className="w-6 h-6 text-orange-500" />
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                  Progress
                </span>
                <span className="text-sm font-bold text-gray-900 dark:text-white">
                  {todayCalories} / {calorieGoal} kcal
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all ${
                    caloriePercentage <= 100
                      ? 'bg-gradient-to-r from-green-400 to-green-600'
                      : 'bg-gradient-to-r from-red-400 to-red-600'
                  }`}
                  style={{ width: `${caloriePercentage}%` }}
                />
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {caloriePercentage <= 100
                ? `${remainingCalories} kcal remaining`
                : `${todayCalories - calorieGoal} kcal over goal`}
            </p>
          </div>
        </div>

        {/* Remaining */}
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 shadow-md text-white">
          <p className="text-sm opacity-90 mb-2">Remaining Calories</p>
          <p className="text-4xl font-bold mb-4">
            {remainingCalories > 0 ? remainingCalories : 0}
          </p>
          <p className="text-sm opacity-90">
            {caloriePercentage.toFixed(0)}% of goal
          </p>
        </div>

        {/* Target */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 shadow-md text-white">
          <p className="text-sm opacity-90 mb-2">Daily Goal</p>
          <p className="text-4xl font-bold mb-4">{calorieGoal}</p>
          <p className="text-sm opacity-90">kcal</p>
        </div>
      </div>

      {/* Meal Breakdown */}
      {mealBreakdown.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Pie Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              Meal Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={mealBreakdown.filter((item) => item.value > 0)}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}kcal`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {mealBreakdown.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={getMealColor(entry.name)}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: 'none',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Meal Breakdown Cards */}
          <div className="space-y-3">
            {mealBreakdown.map((meal) => (
              <div
                key={meal.name}
                className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: getMealColor(meal.name) }}
                    />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {meal.name}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {todayLogs.filter((log) => log.mealType === meal.name).length} items
                      </p>
                    </div>
                  </div>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {meal.value} kcal
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Food Logs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md mb-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Today's Meals
          </h3>
          <select
            value={filterMeal}
            onChange={(e) => setFilterMeal(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="All">All Meals</option>
            {MEAL_TYPES.map((meal) => (
              <option key={meal} value={meal}>
                {meal}
              </option>
            ))}
          </select>
        </div>

        {filteredLogs.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-400 text-center py-8">
            No food logs yet. Start by adding your first meal!
          </p>
        ) : (
          <div className="space-y-3">
            {filteredLogs
              .sort((a, b) => new Date(b.date) - new Date(a.date))
              .map((log) => (
                <div
                  key={log.id}
                  className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                        style={{ backgroundColor: getMealColor(log.mealType) }}
                      >
                        {log.mealType}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {formatTime(log.date)}
                      </span>
                    </div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {log.foodName}
                    </p>
                  </div>
                  <div className="text-right mr-4">
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      {log.calories.toFixed(0)}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">kcal</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(log)}
                      className="p-2 text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-lg transition-colors"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDeleteLog(log.id)}
                      className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Food Log Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 w-full max-w-md animate-fadeIn">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {editingId ? 'Edit Food Log' : 'Log Food'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Meal Type
                </label>
                <select
                  value={formData.mealType}
                  onChange={(e) =>
                    setFormData({ ...formData, mealType: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  {MEAL_TYPES.map((meal) => (
                    <option key={meal} value={meal}>
                      {meal}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Food Item Name
                </label>
                <input
                  type="text"
                  value={formData.foodName}
                  onChange={(e) =>
                    setFormData({ ...formData, foodName: e.target.value })
                  }
                  placeholder="e.g., Paneer Curry, Pizza, Apple"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Calories
                </label>
                <input
                  type="number"
                  value={formData.calories}
                  onChange={(e) =>
                    setFormData({ ...formData, calories: e.target.value })
                  }
                  placeholder="e.g., 250"
                  min="0"
                  step="0.1"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              {formData.calories && (
                <div className="p-4 bg-blue-100 dark:bg-blue-900 border border-blue-300 dark:border-blue-700 rounded-lg">
                  <p className="text-sm text-blue-800 dark:text-blue-200 mb-2">
                    Calorie Value
                  </p>
                  <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                    {parseFloat(formData.calories).toFixed(0)} kcal
                  </p>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-semibold"
                >
                  {editingId ? 'Update' : 'Log Food'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingId(null);
                  }}
                  className="flex-1 px-4 py-2 bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-400 dark:hover:bg-gray-600 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Goal Modal */}
      {showGoalModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 w-full max-w-md animate-fadeIn">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Set Calorie Goal
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Daily Calorie Target
                </label>
                <input
                  type="number"
                  value={newGoal}
                  onChange={(e) => setNewGoal(e.target.value)}
                  min="0"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                  Typical values: 1500-2500 kcal depending on your goals
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleUpdateGoal}
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-semibold"
                >
                  Update Goal
                </button>
                <button
                  onClick={() => setShowGoalModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-400 dark:hover:bg-gray-600 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalorieTracker;
