import React, { useMemo, useState } from 'react';
import { Download, TrendingUp } from 'lucide-react';
import { useData } from '../context/DataContext';
import {
  getTotalCalories,
  getTotalDuration,
  getCaloriesByDate,
  getWorkoutsByDate,
  getWorkoutsByCategory,
} from '../utils/helpers';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import jsPDF from 'jspdf';
import Papa from 'papaparse';

const Analytics = () => {
  const { workouts } = useData();
  const [timeRange, setTimeRange] = useState(30);

  const calorieData = useMemo(
    () => getCaloriesByDate(workouts, timeRange),
    [workouts, timeRange]
  );

  const workoutData = useMemo(
    () => getWorkoutsByDate(workouts, timeRange),
    [workouts, timeRange]
  );

  const categoryData = useMemo(
    () => getWorkoutsByCategory(workouts),
    [workouts]
  );

  const stats = useMemo(() => {
    const filtered = workouts.filter((w) => {
      const date = new Date(w.date);
      const daysAgo = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24));
      return daysAgo <= timeRange;
    });

    return {
      totalWorkouts: filtered.length,
      totalCalories: getTotalCalories(filtered),
      totalDuration: getTotalDuration(filtered),
      avgCalories: filtered.length > 0 ? Math.round(getTotalCalories(filtered) / filtered.length) : 0,
      avgDuration: filtered.length > 0 ? Math.round(getTotalDuration(filtered) / filtered.length) : 0,
    };
  }, [workouts, timeRange]);

  const COLORS = ['#0ea5e9', '#f59e0b', '#10b981', '#f87171', '#8b5cf6', '#ec4899'];

  const exportPDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    doc.setFontSize(16);
    doc.text('Fitness Tracker Report', pageWidth / 2, 20, { align: 'center' });

    doc.setFontSize(12);
    doc.text(`Report Period: Last ${timeRange} days`, 20, 35);

    doc.setFontSize(11);
    let yPosition = 50;

    doc.text('Summary Statistics', 20, yPosition);
    yPosition += 10;

    const statsText = [
      `Total Workouts: ${stats.totalWorkouts}`,
      `Total Calories Burned: ${stats.totalCalories} kcal`,
      `Total Duration: ${(stats.totalDuration / 60).toFixed(1)} hours`,
      `Average Calories per Workout: ${stats.avgCalories} kcal`,
      `Average Duration per Workout: ${stats.avgDuration} minutes`,
    ];

    statsText.forEach((text) => {
      doc.text(text, 20, yPosition);
      yPosition += 8;
    });

    if (categoryData.length > 0) {
      yPosition += 10;
      doc.text('Workouts by Category:', 20, yPosition);
      yPosition += 8;

      categoryData.forEach((cat) => {
        doc.text(`${cat.name}: ${cat.value} workouts`, 25, yPosition);
        yPosition += 6;
      });
    }

    doc.save('fitness-report.pdf');
  };

  const exportCSV = () => {
    const csvData = workouts.map((w) => ({
      Date: new Date(w.date).toLocaleDateString(),
      Time: new Date(w.date).toLocaleTimeString(),
      Category: w.category,
      Duration: w.duration,
      Calories: w.calories,
      Notes: w.notes,
    }));

    const csv = Papa.unparse(csvData);
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    element.setAttribute('download', 'fitness-data.csv');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="p-4 md:p-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Analytics
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Detailed insights into your fitness data
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(parseInt(e.target.value))}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value={7}>Last 7 days</option>
            <option value={30}>Last 30 days</option>
            <option value={90}>Last 90 days</option>
            <option value={365}>Last Year</option>
          </select>
          <button
            onClick={exportPDF}
            className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            <Download className="w-5 h-5" />
            PDF
          </button>
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            <Download className="w-5 h-5" />
            CSV
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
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
            Total Hours
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {(stats.totalDuration / 60).toFixed(1)}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
            Avg Calories
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {stats.avgCalories}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
            Avg Duration
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {stats.avgDuration}m
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Calories Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Calories Trend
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

        {/* Workout Count */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Workout Frequency
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={workoutData}>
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
      </div>

      {/* Category Distribution */}
      {categoryData.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Workouts by Category
          </h3>
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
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
      )}
    </div>
  );
};

export default Analytics;
