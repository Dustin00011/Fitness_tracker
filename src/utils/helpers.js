export const calculateBMI = (weight, height) => {
  if (!weight || !height) return 0;
  return Math.round((weight / (height * height)) * 100) / 100;
};

export const getBMICategory = (bmi) => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

export const getBMIColor = (bmi) => {
  if (bmi < 18.5) return 'text-blue-500';
  if (bmi < 25) return 'text-green-500';
  if (bmi < 30) return 'text-yellow-500';
  return 'text-red-500';
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatTime = (date) => {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getStreak = (workouts, category = null) => {
  if (!workouts || workouts.length === 0) return 0;

  const filtered = category
    ? workouts.filter((w) => w.category === category)
    : workouts;

  if (filtered.length === 0) return 0;

  const dates = filtered
    .map((w) => new Date(w.date).toDateString())
    .sort()
    .reverse();

  let streak = 1;
  const today = new Date().toDateString();
  let currentDate = new Date(dates[0]).toDateString();

  if (currentDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (currentDate !== yesterday.toDateString()) {
      return 0;
    }
  }

  for (let i = 1; i < dates.length; i++) {
    const prevDate = new Date(dates[i - 1]);
    const currDate = new Date(dates[i]);
    const diff = (prevDate - currDate) / (1000 * 60 * 60 * 24);

    if (diff === 1) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};

export const getTotalCalories = (workouts) => {
  return workouts.reduce((total, w) => total + (w.calories || 0), 0);
};

export const getTotalDuration = (workouts) => {
  return workouts.reduce((total, w) => total + (w.duration || 0), 0);
};

export const getWorkoutsByDate = (workouts, days = 7) => {
  const data = {};
  const now = new Date();

  for (let i = 0; i < days; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    data[dateStr] = 0;
  }

  workouts.forEach((w) => {
    const dateStr = w.date.split('T')[0];
    if (data.hasOwnProperty(dateStr)) {
      data[dateStr]++;
    }
  });

  return Object.entries(data)
    .reverse()
    .map(([date, count]) => ({ date, count }));
};

export const getCaloriesByDate = (workouts, days = 7) => {
  const data = {};
  const now = new Date();

  for (let i = 0; i < days; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    data[dateStr] = 0;
  }

  workouts.forEach((w) => {
    const dateStr = w.date.split('T')[0];
    if (data.hasOwnProperty(dateStr)) {
      data[dateStr] += w.calories || 0;
    }
  });

  return Object.entries(data)
    .reverse()
    .map(([date, calories]) => ({
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      calories,
    }));
};

export const getWorkoutsByCategory = (workouts) => {
  const data = {};

  workouts.forEach((w) => {
    data[w.category] = (data[w.category] || 0) + 1;
  });

  return Object.entries(data).map(([name, value]) => ({ name, value }));
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};
