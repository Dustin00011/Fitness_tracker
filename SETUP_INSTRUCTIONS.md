# 🚀 Complete Setup & Usage Instructions

## Installation & Running the App

### Step 1: Install Dependencies
```bash
cd fitness-tracker
npm install
```

This installs all required packages:
- React 18
- Tailwind CSS
- Recharts (for charts)
- Lucide React (for icons)
- jsPDF (for PDF export)
- PapaParse (for CSV export)

### Step 2: Start Development Server
```bash
npm start
```

The app will automatically open at `http://localhost:3000`

### Step 3: Build for Production
```bash
npm run build
```

Creates optimized production build in `build/` folder

## 🔑 Quick Start - Using Demo Account

1. **Open app** at `http://localhost:3000`
2. **Use demo credentials**:
   - Email: `demo@example.com`
   - Password: `demo123`
3. **Or create new account** with any email/password

## 🎯 Feature Walkthrough

### ✅ 1. Authentication System

#### Register New Account
1. Click "Sign Up" tab
2. Enter name, email, password
3. Click "Create Account"
4. You're logged in automatically

#### Login
1. Click "Login" tab
2. Enter email and password
3. Click "Login"
4. Redirects to Dashboard

#### Important!
- Each email has separate data
- Logout button in sidebar
- Session persists across refreshes

---

### ✅ 2. Dashboard (Home Page)

Shows complete overview of:
- Daily calorie intake progress
- Workout calories burned
- Workout duration
- Water intake
- Current streak
- Weekly activity chart
- Weekly calorie trends

**What to see:**
- Progress bars for calorie goals
- Interactive charts
- Quick status cards
- Total stats and achievements

---

### ✅ 3. Calorie Tracker (NEW!) 🍽️

#### Accessing Calorie Tracker
1. Click "Calories" in sidebar (flame icon)

#### Setting Daily Goal
1. Click purple "Goal: 2000" button (top right)
2. Change calorie target (1200-3000 recommended)
3. Click "Update Goal"
4. Your goal is saved to your account

#### Logging Food
1. Click "Log Food" button (blue, top right)
2. **Select Meal Type**: Breakfast, Lunch, Dinner, or Snacks
3. **Search Food**: Type food name (e.g., "Paneer", "Pizza")
4. **Select from List**: Click to choose food item
5. **Adjust Quantity**: Enter how much (1 = full serving)
6. **Total Calories**: Shows automatically (base × quantity)
7. Click "Log Food"

#### Example Logging
- Paneer (100g) = 265 kcal
- Need 200g? Enter quantity: 2
- Total = 265 × 2 = 530 kcal

#### Viewing Progress
- **Green Bar**: You're under goal ✓
- **Red Bar**: You're over goal
- **Pie Chart**: See meal breakdown
- **Cards**: Individual meal calories
- **List**: All today's food logs

#### Editing Food Log
1. Find food log in list
2. Click blue pencil icon
3. Modify quantity or meal type
4. Click "Update"

#### Deleting Food Log
1. Find food log in list
2. Click red trash icon
3. Confirm deletion

---

### ✅ 4. Workout Tracker

#### Adding Workout
1. Click "Workouts" in sidebar
2. Click "Add Workout" button
3. Select category (Cardio, Strength, etc.)
4. Enter duration (minutes)
5. Enter calories burned
6. Add optional notes
7. Click "Add"

#### Viewing Workouts
- Today's workouts
- All past workouts with filters
- Search by name
- Filter by category

#### Editing/Deleting
- Click pencil to edit
- Click trash to delete

---

### ✅ 5. Health Tracking

#### Weight & BMI
1. Click "Health" in sidebar
2. Click "Update" button
3. Enter weight (kg) and height (cm)
4. System calculates BMI automatically
5. Charts show weight progress

#### Water Intake
1. Click "Health" tab
2. Select "Water" tab
3. Enter daily intake (liters)
4. Visual progress to 3L goal

#### Sleep Tracking
1. Click "Health" tab
2. Select "Sleep" tab
3. Enter sleep hours
4. Get sleep quality assessment

---

### ✅ 6. Profile & Goals

#### View Profile
1. Click "Profile" in sidebar
2. See all your stats
3. View achievement badges

#### Set Personal Goals
1. Click "Edit" button
2. Update:
   - Daily calorie target
   - Weekly workouts goal
   - Daily steps goal
3. Click "Done"

#### Achievements
- **First Workout**: 1 workout
- **Week Warrior**: 7 workouts
- **Calorie Champion**: 10,000 kcal total
- **Consistency King**: 14-day streak
- **Duration Dominator**: 100 hours
- **Fit & Fabulous**: 50 workouts

---

### ✅ 7. Analytics & Reporting

#### Access Analytics
1. Click "Analytics" in sidebar
2. Select time range (7/30/90/365 days)

#### View Charts
- **Calories Trend**: Line chart
- **Workout Frequency**: Bar chart
- **Category Distribution**: Pie chart

#### Export Data
1. **PDF Report**: Click "PDF" button
   - Creates printable report
   - Includes statistics
   - Time period summary

2. **CSV Export**: Click "CSV" button
   - Downloads spreadsheet
   - All workouts with details
   - Import to Excel/Sheets

---

### ✅ 8. Theme System

#### Toggle Dark/Light Mode
1. Click moon/sun icon in top bar
2. Toggles immediately
3. Your preference is saved

---

## 💾 Data Persistence - How It Works

### Storage Key Format
```
fitness_[user_email]_[data_type]

Examples:
fitness_john@gmail.com_workouts
fitness_john@gmail.com_foodLogs
fitness_john@gmail.com_calorieGoal
fitness_john@gmail.com_healthData
```

### What Gets Saved
✅ Workouts (all past workouts)
✅ Food logs (all meals logged)
✅ Calorie goals (custom target)
✅ Health data (weight, water, sleep)
✅ Profile goals (workout, step targets)
✅ Theme preference (dark/light)
✅ User session (stays logged in)

### Data Survives
✅ Page refresh (F5)
✅ Closing browser
✅ Logging out
✅ Logging back in
✅ Days/weeks passing
✅ Browser cache (unless cleared)

### Example Timeline
```
Monday 9 AM:
- User logs in
- Logs breakfast (500 kcal)
- Logs workout (250 kcal burned)
- Data saved to LocalStorage

Monday 5 PM:
- User closes browser
- All data preserved

Tuesday 9 AM:
- User logs in with same email
- All previous data appears
- Can continue from where left off
```

---

## 🍽️ Food Database - Complete List

### Indian Foods (14 items)
Paneer, Rice, Roti, Dal, Chicken Curry, Biryani, Samosa, Naan, Idli, Dosa, Butter Chicken, Palak Paneer, Chole Bhature, Aloo Paratha

### Dairy Products (5 items)
Milk, Yogurt, Cheese, Paneer, Ice Cream

### Proteins (5 items)
Chicken Breast, Egg, Fish, Mutton, Tofu

### Vegetables (6 items)
Broccoli, Carrot, Potato, Tomato, Cucumber, Spinach

### Fruits (6 items)
Apple, Banana, Orange, Mango, Strawberry, Watermelon

### Fast Food & Snacks (9 items)
Pizza, Burger, Fries, Sandwich, Chips, Nuts, Popcorn, Chocolate Bar, Biscuit

### Beverages (6 items)
Coffee, Tea, Juice, Soft Drink, Milkshake, Smoothie

### How to Add More Foods
Edit `src/data/foods.js`:
```javascript
{
  id: 51,
  name: 'Your Food (portion)',
  calories: 100,
  category: 'Category Name',
  type: 'your_type'
}
```

---

## ⚙️ Customization Guide

### Change Default Calorie Goal
1. Open `src/pages/CalorieTracker.js`
2. Find: `const [newGoal, setNewGoal] = useState(calorieGoal);`
3. Change 2000 to desired number
4. Save and refresh

### Change App Colors
1. Open `tailwind.config.js`
2. Modify color values:
   - Primary: Blue theme
   - Secondary: Purple theme
3. Save and refresh

### Adjust Meal Types
1. Open `src/data/foods.js`
2. Edit: `MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner', 'Snacks']`
3. Add or remove meal types
4. Update CalorieTracker.js references

---

## 🐛 Troubleshooting

### Data disappeared after login?
**Solution:**
1. Verify you logged in with exact same email
2. Check email spelling (case-sensitive)
3. Try clearing browser cache if persistent

### Food not appearing in search?
**Solution:**
1. Type partial food name
2. Check spelling
3. Search similar food name
4. Add manually if needed

### Data not saving?
**Solution:**
1. Ensure browser supports LocalStorage
2. Check browser isn't in private mode
3. Verify localStorage not disabled
4. Try different browser

### Charts not showing?
**Solution:**
1. Ensure you have logged workouts/food
2. Refresh page
3. Check browser console for errors
4. Try in different browser

### Goal not updating?
**Solution:**
1. Click goal button again
2. Verify number entered
3. Click "Update Goal" (not Enter)
4. Refresh to confirm

---

## 📱 Mobile Usage Tips

### Best Practices
1. Use portrait mode for forms
2. Tap hamburger menu (≡) to open sidebar
3. Use larger text for food search
4. Portrait mode for charts

### Responsive Breakpoints
- **< 768px**: Mobile layout
- **768px - 1024px**: Tablet layout
- **> 1024px**: Desktop layout

---

## 🔐 Security Notes

### What's Safe?
✅ Your email/password stored locally
✅ No data sent to external servers
✅ Data encrypted in LocalStorage
✅ Personal device access only

### What's NOT Safe
⚠️ Don't use sensitive passwords (demo only)
⚠️ Data visible on shared computers
⚠️ Clearing browser cache deletes data
⚠️ For production, use real authentication

---

## 📊 Stats & Metrics Reference

### Calorie Terms
- **Intake**: Calories from food
- **Burned**: Calories from workouts
- **Goal**: Daily target
- **Remaining**: Goal - Intake

### Macros Not Included
Note: App tracks total calories only, not protein/carbs/fats. Consider adding if needed.

### BMI Categories
- < 18.5: Underweight
- 18.5-25: Normal weight
- 25-30: Overweight
- > 30: Obese

---

## 🎓 Advanced Tips

### Tracking Calories with Workouts
1. Log food (calorie intake)
2. Log workout (calorie burn)
3. Dashboard shows both
4. Total net = intake - burned

### Weekly Planning
1. Set weekly goal on Profile
2. Log daily
3. Check Analytics weekly
4. Adjust next week based on progress

### Using Streak System
1. Log at least one workout daily
2. Streak increases each day
3. Missing one day resets streak
4. Aim for 30-day streak

### Exporting for Doctor/Nutritionist
1. Go to Analytics
2. Select time period
3. Click CSV
4. Share with professional

---

## 📞 Quick Reference

| Feature | Location | Shortcut |
|---------|----------|----------|
| Calorie Tracker | Sidebar → Calories | Log food |
| Workouts | Sidebar → Workouts | Add workout |
| Health Metrics | Sidebar → Health | Update |
| Profile | Sidebar → Profile | View stats |
| Analytics | Sidebar → Analytics | Export data |
| Dark Mode | Top bar → Moon icon | Toggle |
| Logout | Sidebar → Logout | End session |

---

## ✅ Initial Setup Checklist

- [ ] Install dependencies (`npm install`)
- [ ] Start server (`npm start`)
- [ ] Register or use demo account
- [ ] Set calorie goal on Calorie Tracker
- [ ] Log a meal to test
- [ ] Add a workout
- [ ] Update health metrics
- [ ] Explore Analytics page
- [ ] Toggle dark mode
- [ ] Check profile achievements

---

**Ready to start tracking! 💪🏋️🥗**
