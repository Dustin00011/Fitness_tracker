# 🎯 Enhanced Calorie & Activity Tracking System

This guide covers the new comprehensive calorie tracking features added to FitTracker.

## 🆕 New Features Added

### 1. **Food Database (50+ Foods)**
- Common Indian foods (Paneer, Rice, Dal, Biryani, etc.)
- International foods (Pizza, Burger, Pasta, etc.)
- Dairy products (Milk, Yogurt, Cheese)
- Proteins (Chicken, Fish, Eggs, Tofu)
- Vegetables & Fruits
- Beverages (Coffee, Juice, Smoothies)
- Fast food & Snacks

Each food item includes:
- Food name
- Calorie value per serving
- Category classification
- Easy searchability

### 2. **Personalized Calorie Tracking**
- Set custom daily calorie goals (default: 2000 kcal)
- Log foods by meal type:
  - Breakfast
  - Lunch
  - Dinner
  - Snacks
- Track quantity/servings
- Real-time calorie calculations
- Progress visualization with color-coded bars

### 3. **Data Persistence**
All data is stored per user account:
- **Food logs** - Complete history of logged foods
- **Calorie goals** - User's custom daily targets
- **Workout data** - All activities and exercises
- **Health metrics** - Weight, water intake, sleep
- **Profile data** - User information and preferences

**Important:** Data persists across:
✅ Page refreshes
✅ Browser sessions
✅ Login/logout cycles
✅ Days and weeks (never resets)

### 4. **Charts & Visualization**
#### Calorie Tracker Page
- **Daily Progress Bar** - Visual representation of daily goal
- **Pie Chart** - Meal distribution (Breakfast, Lunch, Dinner, Snacks)
- **Remaining Calories Display** - Shows how much more you can eat
- **Meal Breakdown Cards** - Detailed stats per meal type

#### Dashboard Integration
- **Calorie Goal Widget** - Shows progress toward daily target
- **Calorie vs Workout Comparison** - Combined view of food + exercise
- **Weekly Trends** - Multi-day calorie charts

## 📱 How to Use Calorie Tracker

### Step 1: Access Calorie Tracker
1. Click on "Calories" in the sidebar
2. You'll see today's calorie summary

### Step 2: Set Your Calorie Goal
1. Click the purple "Goal: XXXX" button (top right)
2. Enter your daily calorie target
3. Click "Update Goal"
4. Goal is saved per account

### Step 3: Log Food
1. Click "Log Food" button
2. Select meal type (Breakfast, Lunch, Dinner, Snacks)
3. Search for food item
4. Select from suggestions
5. Adjust quantity if needed
6. Click "Log Food"

### Step 4: Track Progress
- **Green Progress Bar** = Under goal (healthy)
- **Red Progress Bar** = Over goal (exceeded)
- **Pie Chart** = See which meals contributed most
- **Remaining Calories** = How much more you can eat

### Step 5: Edit or Delete
- **Edit** - Click pencil icon to modify a food log
- **Delete** - Click trash icon to remove a food log
- **Filter** - Use dropdown to filter by meal type

## 💾 Data Storage & Persistence

### How It Works
```
Each User Account → Unique LocalStorage Keys
Format: fitness_[email]_[dataType]
```

Example:
```
User: john@example.com
Keys stored:
- fitness_john@example.com_workouts (all workouts)
- fitness_john@example.com_foodLogs (all food logs)
- fitness_john@example.com_calorieGoal (goal value)
- fitness_john@example.com_healthData (weight, water, sleep)
- fitness_john@example.com_goals (personal goals)
```

### Data Survives
✅ Page refresh
✅ Closing browser
✅ Logging out and back in
✅ Coming back days/weeks later
✅ Switching devices (if same browser with same account)

### Data is Unique Per Account
Each login email has separate data:
- User A and User B cannot see each other's data
- User A's goal won't affect User B's logs
- Each account maintains independent history

## 🍽️ Food Database Reference

### Categories
| Category | Examples |
|----------|----------|
| **Indian Staples** | Paneer, Rice, Roti, Dal, Biryani |
| **Proteins** | Chicken, Fish, Eggs, Meat |
| **Carbs** | Rice, Bread, Naan, Idli |
| **Vegetables** | Broccoli, Carrot, Spinach |
| **Fruits** | Apple, Banana, Mango, Orange |
| **Dairy** | Milk, Yogurt, Cheese, Ice Cream |
| **Snacks** | Pizza, Burger, Chips, Nuts |
| **Beverages** | Coffee, Tea, Juice, Smoothie |

### Adding Custom Calorie Values
If a food isn't in the database:
1. Search for similar food
2. Note its calorie value
3. Manually adjust quantity if needed
4. The system multiplies: `Base Calories × Quantity`

Example:
- Paneer (100g) = 265 kcal
- Need 250g? Use quantity 2.5 → 265 × 2.5 = 662.5 kcal

## 📊 Understanding the Charts

### Progress Bar
```
Green (Good): 0-100% of goal
Red (Alert): 100%+ of goal
```

### Pie Chart (Meal Distribution)
Shows percentage of daily calories from each meal:
- Breakfast 20%
- Lunch 35%
- Snacks 15%
- Dinner 30%

### Daily vs Weekly Views
- **Daily**: Today's food logs and calories
- **Weekly**: Workout calories from exercises

## 🎯 Tips for Effective Tracking

### Best Practices
1. **Log immediately** - Record foods right after eating
2. **Be accurate** - Use correct portion sizes
3. **Set realistic goals** - 1500-2500 kcal typical range
4. **Include all meals** - Don't skip snacks in logs
5. **Review weekly** - Check analytics for trends
6. **Adjust goals** - Based on your progress

### Calorie Goal Guidelines
| Goal | Typical Use |
|------|------------|
| 1200-1500 | Weight loss, light activity |
| 1500-2000 | Maintenance, moderate activity |
| 2000-2500 | Weight gain, high activity |
| 2500+ | Muscle building, athletes |

## 🔐 Data Safety Notes

### LocalStorage Limitations
✅ Data is never lost across sessions
✅ Data is per account (email based)
⚠️ Data is stored locally (not on server)
⚠️ Clearing browser cache will delete data
⚠️ Each browser/device has separate data

### Backup Recommendation
- Export CSV from Analytics page monthly
- Keep spreadsheet backup
- Transfer data if changing devices

## 🆘 Troubleshooting

### Food not showing up?
1. Check spelling in search
2. Try partial name search
3. Use category filters
4. Can manually enter similar food

### Data disappeared after logout?
1. Make sure you logged back in with same email
2. Check that email is exact match
3. Try clearing browser cache if persistent

### Can't edit a food log?
1. Click pencil icon next to food
2. Modify quantity or meal type
3. Click "Update"
4. Changes save instantly

### Goal not saving?
1. Click the Goal button again
2. Enter new value
3. Verify "Update Goal" clicked
4. Refresh page to confirm

## 📈 Advanced Features

### CSV Export
1. Go to Analytics page
2. Click "CSV" button
3. Opens spreadsheet with all data
4. Import to Excel/Google Sheets

### PDF Report
1. Go to Analytics page
2. Click "PDF" button
3. Creates printable report
4. Shows summary for selected period

### Streak Tracking
- Maintains current workout streak
- Counts consecutive days with workouts
- Resets if you miss a day
- Shows on Profile and Dashboard

## 🎉 Achievements

Unlock badges by:
| Badge | How to Unlock |
|-------|--------------|
| First Workout | Complete your first workout |
| Week Warrior | 7 workouts in a week |
| Calorie Champion | Burn 10,000 total calories |
| Consistency King | 14-day workout streak |
| Duration Dominator | 100 hours of workouts |
| Fit & Fabulous | 50 total workouts |

## 📞 Support

**Issue:** Need to change email?
→ Create new account with new email, old account remains

**Issue:** Want to combine two accounts?
→ Not supported, use single email for all tracking

**Issue:** Data not syncing?
→ Data is local only, ensure same browser/device

---

**Version:** 2.0 with Calorie Tracking
**Last Updated:** June 2026
**Data Status:** All data stored permanently per account
