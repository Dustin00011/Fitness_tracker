# 💪 FitTracker - Modern Fitness Tracking Application

A comprehensive, full-featured fitness tracker built with React and Tailwind CSS. All data is stored locally using browser's LocalStorage, with no backend required.

## ✨ Features

### 🔐 Authentication System
- User registration with email validation
- Secure login with credentials stored in LocalStorage
- Session management with persistent login
- Password strength validation (minimum 6 characters)

### 📊 Dashboard
- Personalized welcome section
- Daily fitness summary with key metrics
- **NEW:** Integrated calorie tracking progress
- Stats cards showing:
  - Calories intake today
  - Calories burned from workouts
  - Workout duration
  - Water intake tracking
  - Current streak
  - Total calories & duration
- Interactive charts:
  - Weekly activity bar chart
  - Daily calories line chart
  - Quick status indicators

### 🍽️ **NEW: Personalized Calorie & Activity Tracking**
- **Food Database** (50+ foods):
  - Common Indian foods (Paneer, Rice, Dal, Biryani, etc.)
  - International foods (Pizza, Burger, Pasta, etc.)
  - Proteins, Vegetables, Fruits, Dairy, Snacks
  - Easy search functionality
- **Meal Logging**:
  - Log foods by meal type (Breakfast, Lunch, Dinner, Snacks)
  - Track quantity/servings
  - Real-time calorie calculations
  - Edit and delete food logs
- **Progress Tracking**:
  - Custom daily calorie goals
  - Color-coded progress bars (green/red)
  - Pie charts for meal distribution
  - Remaining calories display
  - Meal breakdown cards
- **Data Persistence**:
  - All food logs saved per account
  - Calorie goals maintained across sessions
  - Data survives logout/login cycles
  - Never resets (permanent storage)

### 🏋️ Workout Tracker
- Add, edit, and delete workouts
- Multiple workout categories:
  - Cardio
  - Strength Training
  - Yoga
  - Stretching
  - Sports
  - Custom categories
- Track:
  - Duration (minutes)
  - Calories burned
  - Workout notes
  - Date and time
- Search and filter workouts
- Workout history with sorting

### ❤️ Health Tracking
- **Weight Management**
  - Track weight and height
  - Automatic BMI calculation
  - Weight progress charts
  - BMI status categories
- **Water Intake**
  - Daily water tracking
  - Visual progress to 3L goal
  - Hydration reminders
- **Sleep Tracking**
  - Sleep duration logging
  - Sleep quality assessment
  - Sleep recommendations

### 🎨 UI/UX Features
- **Dark & Light Mode**
  - System preference detection
  - Manual theme toggle
  - Smooth transitions
- **Responsive Design**
  - Mobile-first approach
  - Tablet optimization
  - Desktop experience
- **Modern Components**
  - Smooth animations
  - Card-based layouts
  - Interactive charts
  - Toast notifications
- **Accessibility**
  - Semantic HTML
  - ARIA labels
  - Keyboard navigation

### 📈 Analytics & Insights
- Customizable time ranges (7, 30, 90, 365 days)
- Multiple chart types:
  - Calories trend (line chart)
  - Workout frequency (bar chart)
  - Category distribution (pie chart)
- Export functionality:
  - PDF reports
  - CSV data export
- Performance metrics:
  - Average calories per workout
  - Average workout duration
  - Total stats summary

### 👤 Profile Management
- User profile information
- Personal statistics
- Goal setting:
  - Daily calorie targets
  - Weekly workout goals
  - Daily step targets
- Achievement badges (6 total):
  - First Workout
  - Week Warrior
  - Calorie Champion
  - Consistency King
  - Duration Dominator
  - Fit & Fabulous

### 💾 Data Management
- All data stored in browser LocalStorage
- **User-specific data separation**
- **Persistent data after page refresh**
- **Data never resets across login/logout**
- No backend or database required
- Automatic data synchronization

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to project directory
```bash
cd fitness-tracker
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

The app will open at `http://localhost:3000`

### Demo Credentials
- **Email:** demo@example.com
- **Password:** demo123

## 📁 Project Structure

```
fitness-tracker/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Sidebar.js
│   │   └── TopBar.js
│   ├── context/
│   │   ├── AuthContext.js
│   │   ├── ThemeContext.js
│   │   └── DataContext.js
│   ├── data/
│   │   └── foods.js (Food database - NEW)
│   ├── pages/
│   │   ├── Dashboard.js
│   │   ├── Home.js
│   │   ├── WorkoutTracker.js
│   │   ├── HealthTracking.js
│   │   ├── CalorieTracker.js (NEW)
│   │   ├── Profile.js
│   │   └── Analytics.js
│   ├── utils/
│   │   ├── helpers.js
│   │   └── useToast.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── README.md
├── CALORIE_GUIDE.md (NEW)
└── .gitignore
```

## 🛠 Technologies Used

- **React 18** - UI framework
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **jsPDF** - PDF generation
- **PapaParse** - CSV parsing
- **date-fns** - Date utilities

## 🎯 Using Calorie Tracker (NEW)

### Quick Start
1. Click "Calories" in sidebar
2. Click "Goal: 2000" to set your calorie target
3. Click "Log Food" to add a meal
4. Search and select food items
5. Adjust quantity if needed
6. Track progress with visual charts

### Food Database Includes
- **50+ foods** with calorie values
- **8 categories**: Indian, Dairy, Protein, Vegetables, Fruits, Snacks, Fast Food, Beverages
- **Easy search** - Type food name to find it
- **Custom quantities** - Multiply calories by servings

### Data Storage (Important!)
✅ **Data is saved per user account**
✅ **Survives logout/login**
✅ **Never deletes automatically**
✅ **Separate for each email**

Example:
- User A with email: john@gmail.com → Separate data storage
- User B with email: jane@gmail.com → Separate data storage
- Data persists when users log in/out

For complete guide, see [CALORIE_GUIDE.md](CALORIE_GUIDE.md)

## 💡 Key Features Explained

### LocalStorage Architecture
- Each user's data is stored separately
- Keys are prefixed with `fitness_${email}_`
- Automatic data loading on app start
- Real-time synchronization
- Never deletes unless user manually clears browser cache

### Authentication Flow
1. User registers or logs in
2. Credentials validated
3. User object stored in LocalStorage
4. Session maintained across refreshes
5. Logout clears session, but keeps all fitness data

### Food Logging System
1. Select meal type (Breakfast, Lunch, etc.)
2. Search for food from database
3. Adjust quantity for portion size
4. Calories calculated: Base × Quantity
5. Logged with timestamp and saved to account

### Data Context Management
- Centralized state management
- Context API for global data
- Automatic persistence to LocalStorage
- User-specific data isolation
- Food logs, workouts, health metrics all tracked

## 🔒 Data Security Notes

- Credentials stored in browser LocalStorage
- **Production Note:** Use server-side authentication for real applications
- Demo purposes only for client-side auth
- Consider encrypted storage for sensitive data in production

## 🎨 Customization

### Changing Colors
Edit `tailwind.config.js` to modify:
- Primary colors
- Secondary colors
- Custom gradients

### Adding Foods to Database
1. Open `src/data/foods.js`
2. Add to `FOOD_DATABASE` array:
```javascript
{
  id: 51,
  name: 'New Food (portion)',
  calories: 100,
  category: 'Category',
  type: 'type'
}
```

### Adjusting Calorie Goals
Default is 2000 kcal, but users can customize:
1. Click Goal button on Calorie Tracker
2. Enter new target
3. Click "Update Goal"

## 📱 Responsive Breakpoints

- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

## 🌙 Theme System

- Automatic dark mode detection
- Manual toggle in top bar
- System preference respect
- Persistent theme selection

## 🎓 Learning Resources

This project demonstrates:
- React Hooks (useState, useContext, useEffect, useMemo)
- Context API for state management
- LocalStorage API usage with persistence
- Tailwind CSS responsive design
- Chart integration with Recharts
- Form validation and handling
- File export functionality (PDF/CSV)
- Complex data filtering and search

## 📊 Data Persistence Examples

### Scenario 1: User Logs Out and Back In
```
Day 1:
- User logs in, logs 5 food items (1500 kcal)
- Data saved to LocalStorage
- User logs out

Day 2:
- User logs back in with same email
- All 5 food logs appear
- Calorie tracker shows previous progress
- Goal setting remains
```

### Scenario 2: Browser Refresh
```
- User logging food items
- Browser refreshes mid-session
- Page reloads with all data intact
- No data loss
```

### Scenario 3: Multiple Users
```
User A (john@test.com):
- Logs 2000 kcal
- Sets goal to 2500

User B (jane@test.com):
- Logs 1500 kcal
- Sets goal to 1800

Each account is completely separate
```

## 🚧 Future Enhancements

- Social sharing features
- Workout templates
- In-app notifications
- Meal planning
- Recipe suggestions
- Barcode scanner for foods
- Wearable integration
- Cloud sync option
- Mobile app version

## 📄 License

Open source project for educational purposes.

## 🤝 Contributing

Feel free to fork, modify, and use this project!

## 💬 Support

For issues or questions:
1. Check CALORIE_GUIDE.md for calorie tracking help
2. Review README.md for general features
3. Check code comments in components
4. Review issue descriptions in files

---

**Happy Tracking! 🏃‍♂️💪🍽️**

**Version:** 2.0 with Advanced Calorie Tracking
**Last Updated:** June 2026
**Status:** Production Ready with Full Data Persistence
