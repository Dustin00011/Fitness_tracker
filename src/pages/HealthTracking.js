import React, { useState } from 'react';
import { Plus, TrendingDown, Activity, Settings } from 'lucide-react';
import { useData } from '../context/DataContext';
import { calculateBMI, getBMICategory, getBMIColor, formatDate } from '../utils/helpers';
import { useToast } from '../utils/useToast';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const HealthTracking = () => {
  const { healthData, updateHealthData, waterGoal, updateWaterGoal } = useData();
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState('weight');
  const [showModal, setShowModal] = useState(false);
  const [showWaterGoalModal, setShowWaterGoalModal] = useState(false);
  const [newWaterGoal, setNewWaterGoal] = useState(waterGoal);
  const [formData, setFormData] = useState({
    weight: '',
    height: '',
    waterIntake: '',
    sleep: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (activeTab === 'weight' && (!formData.weight || !formData.height)) {
      addToast('Please fill all fields', 'error');
      return;
    }

    const data = {};
    if (activeTab === 'weight') {
      data.weight = parseFloat(formData.weight);
      data.height = parseFloat(formData.height);
    } else if (activeTab === 'water') {
      data.waterIntake = parseFloat(formData.waterIntake);
    } else if (activeTab === 'sleep') {
      data.sleep = parseFloat(formData.sleep);
    }

    updateHealthData(data);
    addToast(`${activeTab === 'weight' ? 'Weight' : activeTab === 'water' ? 'Water' : 'Sleep'} updated!`, 'success');
    setShowModal(false);
    setFormData({ weight: '', height: '', waterIntake: '', sleep: '' });
  };

  const handleUpdateWaterGoal = () => {
    if (isNaN(parseFloat(newWaterGoal)) || parseFloat(newWaterGoal) <= 0) {
      addToast('Water goal must be a valid number greater than 0', 'error');
      return;
    }
    updateWaterGoal(parseFloat(newWaterGoal));
    addToast('Water goal updated', 'success');
    setShowWaterGoalModal(false);
  };

  const bmi = calculateBMI(
    healthData?.weight || 0,
    (healthData?.height || 0) / 100
  );

  const StatDisplay = ({ label, value, unit, icon: Icon, color }) => (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
      <div className="flex items-center justify-between mb-4">
        <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
          {label}
        </p>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <p className="text-3xl font-bold text-gray-900 dark:text-white">
        {value}
        <span className="text-lg text-gray-500 dark:text-gray-400 ml-2">
          {unit}
        </span>
      </p>
    </div>
  );

  return (
    <div className="p-4 md:p-8 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Health Tracking
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Monitor your health metrics
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Update
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 border-b border-gray-300 dark:border-gray-700">
        {['weight', 'water', 'sleep'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
              activeTab === tab
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'weight' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatDisplay
              label="Current Weight"
              value={healthData?.weight || '0'}
              unit="kg"
              icon={TrendingDown}
              color="bg-blue-500"
            />
            <StatDisplay
              label="Height"
              value={healthData?.height || '0'}
              unit="cm"
              icon={Activity}
              color="bg-purple-500"
            />
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-4">
                BMI Status
              </p>
              <p className={`text-3xl font-bold ${getBMIColor(bmi)}`}>
                {bmi.toFixed(1)}
              </p>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
                {getBMICategory(bmi)}
              </p>
            </div>
          </div>

          {healthData?.history && healthData.history.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                Weight Progress
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart
                  data={healthData.history
                    .filter((h) => h.weight)
                    .slice(-30)}
                >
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
                    dataKey="weight"
                    stroke="#3b82f6"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}

      {activeTab === 'water' && (
        <div className="space-y-6">
          <StatDisplay
            label="Today's Water Intake"
            value={healthData?.waterIntake || '0'}
            unit="L"
            icon={Activity}
            color="bg-cyan-500"
          />
          <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl p-6 text-white shadow-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Daily Goal</h3>
              <button
                onClick={() => setShowWaterGoalModal(true)}
                className="px-3 py-1 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg text-sm font-semibold transition-colors"
              >
                <Settings className="w-4 h-4 inline mr-1" />
                Edit
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm opacity-90 mb-2">
                  Current: {healthData?.waterIntake || 0}L / {waterGoal}L
                </p>
                <div className="w-full bg-white bg-opacity-20 rounded-full h-3">
                  <div
                    className="bg-white rounded-full h-3 transition-all"
                    style={{
                      width: `${Math.min(
                        ((healthData?.waterIntake || 0) / waterGoal) * 100,
                        100
                      )}%`,
                    }}
                  />
                </div>
              </div>
              <p className="text-sm opacity-90">
                {waterGoal - (healthData?.waterIntake || 0) > 0
                  ? `${(waterGoal - (healthData?.waterIntake || 0)).toFixed(1)}L to go!`
                  : 'Goal reached! 🎉'}
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'sleep' && (
        <div className="space-y-6">
          <StatDisplay
            label="Last Night's Sleep"
            value={healthData?.sleep || '0'}
            unit="hrs"
            icon={Activity}
            color="bg-indigo-500"
          />
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl p-6 text-white shadow-md">
            <h3 className="text-lg font-bold mb-4">Sleep Quality</h3>
            <p className="text-sm opacity-90 mb-4">
              Recommended: 7-9 hours per night
            </p>
            <div className="space-y-2">
              {healthData?.sleep ? (
                <>
                  {healthData.sleep < 6 && (
                    <p className="text-sm">⚠️ Consider getting more sleep</p>
                  )}
                  {healthData.sleep >= 6 && healthData.sleep < 7 && (
                    <p className="text-sm">👍 Good, try to get more</p>
                  )}
                  {healthData.sleep >= 7 && healthData.sleep <= 9 && (
                    <p className="text-sm">✨ Excellent sleep! 🌟</p>
                  )}
                  {healthData.sleep > 9 && (
                    <p className="text-sm">💤 Well rested!</p>
                  )}
                </>
              ) : (
                <p className="text-sm">Add your sleep data to track quality</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 w-full max-w-md animate-fadeIn">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Update {activeTab === 'weight' ? 'Weight' : activeTab === 'water' ? 'Water Intake' : 'Sleep'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {activeTab === 'weight' && (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Weight (kg)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={formData.weight}
                      onChange={(e) =>
                        setFormData({ ...formData, weight: e.target.value })
                      }
                      placeholder="70"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Height (cm)
                    </label>
                    <input
                      type="number"
                      value={formData.height}
                      onChange={(e) =>
                        setFormData({ ...formData, height: e.target.value })
                      }
                      placeholder="175"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </>
              )}

              {activeTab === 'water' && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Water Intake (Liters)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={formData.waterIntake}
                    onChange={(e) =>
                      setFormData({ ...formData, waterIntake: e.target.value })
                    }
                    placeholder="2.5"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              )}

              {activeTab === 'sleep' && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Sleep Duration (Hours)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={formData.sleep}
                    onChange={(e) =>
                      setFormData({ ...formData, sleep: e.target.value })
                    }
                    placeholder="8"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-semibold"
                >
                  Update
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-400 dark:hover:bg-gray-600 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Water Goal Modal */}
      {showWaterGoalModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 w-full max-w-md animate-fadeIn">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Set Water Intake Goal
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Daily Water Goal (Liters)
                </label>
                <input
                  type="number"
                  value={newWaterGoal}
                  onChange={(e) => setNewWaterGoal(e.target.value)}
                  min="0.1"
                  step="0.1"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                  Recommended: 2-4 liters per day
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleUpdateWaterGoal}
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-semibold"
                >
                  Update Goal
                </button>
                <button
                  onClick={() => setShowWaterGoalModal(false)}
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

export default HealthTracking;
