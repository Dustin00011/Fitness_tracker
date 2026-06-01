import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const { user } = useAuth();
  const [workouts, setWorkouts] = useState([]);
  const [healthData, setHealthData] = useState(null);
  const [goals, setGoals] = useState(null);
  const [achievements, setAchievements] = useState([]);
  const [foodLogs, setFoodLogs] = useState([]);
  const [calorieGoal, setCalorieGoal] = useState(2000);
  const [waterGoal, setWaterGoal] = useState(3);

  const getStorageKey = (key) => `fitness_${user?.email}_${key}`;

  useEffect(() => {
    if (user) {
      loadUserData();
    }
  }, [user]);

  const loadUserData = () => {
    const workoutsData = localStorage.getItem(getStorageKey('workouts'));
    const healthDataKey = localStorage.getItem(getStorageKey('healthData'));
    const goalsData = localStorage.getItem(getStorageKey('goals'));
    const achievementsData = localStorage.getItem(getStorageKey('achievements'));
    const foodLogsData = localStorage.getItem(getStorageKey('foodLogs'));
    const calorieGoalData = localStorage.getItem(getStorageKey('calorieGoal'));
    const waterGoalData = localStorage.getItem(getStorageKey('waterGoal'));

    if (workoutsData) setWorkouts(JSON.parse(workoutsData));
    if (healthDataKey) setHealthData(JSON.parse(healthDataKey));
    if (goalsData) setGoals(JSON.parse(goalsData));
    if (achievementsData) setAchievements(JSON.parse(achievementsData));
    if (foodLogsData) setFoodLogs(JSON.parse(foodLogsData));
    if (calorieGoalData) setCalorieGoal(JSON.parse(calorieGoalData));
    if (waterGoalData) setWaterGoal(JSON.parse(waterGoalData));
  };

  const addWorkout = (workout) => {
    const newWorkout = {
      ...workout,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    };
    const updated = [...workouts, newWorkout];
    setWorkouts(updated);
    localStorage.setItem(getStorageKey('workouts'), JSON.stringify(updated));
    return newWorkout;
  };

  const updateWorkout = (id, updatedWorkout) => {
    const updated = workouts.map((w) => (w.id === id ? { ...w, ...updatedWorkout } : w));
    setWorkouts(updated);
    localStorage.setItem(getStorageKey('workouts'), JSON.stringify(updated));
  };

  const deleteWorkout = (id) => {
    const updated = workouts.filter((w) => w.id !== id);
    setWorkouts(updated);
    localStorage.setItem(getStorageKey('workouts'), JSON.stringify(updated));
  };

  const updateHealthData = (newData) => {
    const updated = {
      ...healthData,
      ...newData,
      history: [...(healthData?.history || []), { ...newData, date: new Date().toISOString() }],
    };
    setHealthData(updated);
    localStorage.setItem(getStorageKey('healthData'), JSON.stringify(updated));
  };

  const updateGoals = (newGoals) => {
    setGoals(newGoals);
    localStorage.setItem(getStorageKey('goals'), JSON.stringify(newGoals));
  };

  const addAchievement = (achievement) => {
    const updated = [...achievements, { ...achievement, unlockedAt: new Date().toISOString() }];
    setAchievements(updated);
    localStorage.setItem(getStorageKey('achievements'), JSON.stringify(updated));
  };

  // Food & Calorie tracking
  const addFoodLog = (foodLog) => {
    const newLog = {
      ...foodLog,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    };
    const updated = [...foodLogs, newLog];
    setFoodLogs(updated);
    localStorage.setItem(getStorageKey('foodLogs'), JSON.stringify(updated));
    return newLog;
  };

  const deleteFoodLog = (id) => {
    const updated = foodLogs.filter((log) => log.id !== id);
    setFoodLogs(updated);
    localStorage.setItem(getStorageKey('foodLogs'), JSON.stringify(updated));
  };

  const updateFoodLog = (id, updatedLog) => {
    const updated = foodLogs.map((log) =>
      log.id === id ? { ...log, ...updatedLog } : log
    );
    setFoodLogs(updated);
    localStorage.setItem(getStorageKey('foodLogs'), JSON.stringify(updated));
  };

  const getTodayCalories = () => {
    const today = new Date().toDateString();
    return foodLogs
      .filter((log) => new Date(log.date).toDateString() === today)
      .reduce((total, log) => total + log.calories, 0);
  };

  const getTodayFoodLogs = () => {
    const today = new Date().toDateString();
    return foodLogs.filter((log) => new Date(log.date).toDateString() === today);
  };

  const updateCalorieGoal = (newGoal) => {
    setCalorieGoal(newGoal);
    localStorage.setItem(getStorageKey('calorieGoal'), JSON.stringify(newGoal));
  };

  const updateWaterGoal = (newGoal) => {
    setWaterGoal(newGoal);
    localStorage.setItem(getStorageKey('waterGoal'), JSON.stringify(newGoal));
  };

  return (
    <DataContext.Provider
      value={{
        workouts,
        healthData,
        goals,
        achievements,
        foodLogs,
        calorieGoal,
        waterGoal,
        addWorkout,
        updateWorkout,
        deleteWorkout,
        updateHealthData,
        updateGoals,
        addAchievement,
        addFoodLog,
        deleteFoodLog,
        updateFoodLog,
        getTodayCalories,
        getTodayFoodLogs,
        updateCalorieGoal,
        updateWaterGoal,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};
