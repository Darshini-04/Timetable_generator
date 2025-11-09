# 📅 STEP-BY-STEP TIMETABLE GENERATION GUIDE

## 🎯 Complete Process: From Zero to Generated Timetable

Follow these steps in exact order to create your first automated timetable.

---

## ⏱️ Estimated Time: 15-20 minutes

---

## STEP 1: Start the Application ✅

### 1.1 Start Backend Server
Open PowerShell Terminal and run:
```powershell
cd "c:\Users\vnaga\Desktop\Projects\Darshini intern amazon\backend"
node server.js
```
✅ **Wait for:** "🚀 Server running on port 5000"

### 1.2 Start Frontend Server
Open a **NEW** PowerShell Terminal and run:
```powershell
cd "c:\Users\vnaga\Desktop\Projects\Darshini intern amazon\frontend"
npm run dev
```
✅ **Wait for:** "Local: http://localhost:3000"

### 1.3 Open Browser
Open: **http://localhost:3000**

You should see the Dashboard with sidebar navigation.

---

## STEP 2: Configure Global Settings (Optional but Recommended) ⚙️

1. Click **"Global Settings"** in the sidebar
2. Set these values:

| Setting | Value |
|---------|-------|
| Days per Week | 6 |
| Periods per Day | 8 |
| Has Zero Period | ✓ (checked) |
| Max Windows per Week | 5 |
| Max Consecutive Periods | 4 |
| Max Lessons per Day | 6 |
| Distribute Equally | ✓ (checked) |
| Avoid Consecutive Days for Twice Weekly | ✓ (checked) |

3. Click **"Save Settings"**
4. ✅ You should see: "Settings saved successfully"

---

## STEP 3: Add Courses 📚

### 3.1 Navigate to Courses
1. Click **"Courses"** in the sidebar
2. Click **"+ Add Course"** button

### 3.2 Add First Course: Mathematics
Fill in the form:
- **Course Title:** Mathematics
- **Abbreviation:** MATH
- **Color:** Click and pick Blue (#3B82F6)
- **Forbidden Periods:** Leave empty (or enter "5,6" if you don't want Math in periods 5 & 6)
- Click **"Create"**

### 3.3 Add More Courses
Repeat the process for these courses:

| Title | Abbreviation | Color | Forbidden Periods |
|-------|--------------|-------|-------------------|
| English | ENG | Green (#10B981) | - |
| Science | SCI | Purple (#8B5CF6) | - |
| History | HIST | Orange (#F59E0B) | - |
| Physical Education | PE | Red (#EF4444) | 1, 2 |

✅ **Result:** You should have 5 courses displayed as colored cards

---

## STEP 4: Add Classes 👥

### 4.1 Navigate to Classes
1. Click **"Classes"** in the sidebar
2. Click **"+ Add Class"** button

### 4.2 Add First Class: Grade 10A
Fill in the form:
- **Class Name:** Grade 10A
- **Abbreviation:** 10A
- **Number of Students:** 30
- **Color:** Pick a color (e.g., Green)
- **Groups/Batches:** Leave empty for now
- **Weak Class:** ☐ (unchecked)
- **Allow Zero Period:** ✓ (checked)
- **Allow Last Period:** ✓ (checked)
- Click **"Create"**

### 4.3 Add Second Class: Grade 10B
Repeat with:
- **Class Name:** Grade 10B
- **Abbreviation:** 10B
- **Number of Students:** 32
- **Color:** Pick different color (e.g., Blue)
- Click **"Create"**

✅ **Result:** You should have 2 classes displayed

---

## STEP 5: Add Classrooms 🏫

### 5.1 Navigate to Classrooms
1. Click **"Classrooms"** in the sidebar
2. Click **"+ Add Classroom"** button

### 5.2 Add Classrooms
Add these 4 classrooms one by one:

**Classroom 1: Room 101 (Homeroom for 10A)**
- **Classroom Name:** Room 101
- **Abbreviation:** R101
- **Color:** Yellow
- **Type:** Homeroom
- **Is Homeroom:** ✓ (checked)
- **Is Shared:** ☐ (unchecked)
- **Capacity:** 35
- Click **"Create"**

**Classroom 2: Room 102 (Homeroom for 10B)**
- **Classroom Name:** Room 102
- **Abbreviation:** R102
- **Type:** Homeroom
- **Is Homeroom:** ✓
- **Capacity:** 35
- Click **"Create"**

**Classroom 3: Science Lab**
- **Classroom Name:** Science Lab 1
- **Abbreviation:** SL1
- **Type:** Laboratory
- **Is Shared:** ✓
- **Capacity:** 24
- Click **"Create"**

**Classroom 4: Shared Room**
- **Classroom Name:** Shared Room 1
- **Abbreviation:** SR1
- **Type:** Shared
- **Is Shared:** ✓
- **Capacity:** 30
- Click **"Create"**

✅ **Result:** You should have 4 classrooms

---

## STEP 6: Add Faculty Members 👨‍🏫👩‍🏫

### 6.1 Navigate to Faculties
1. Click **"Faculties"** in the sidebar
2. Click **"+ Add Faculty"** button

### 6.2 Add Faculty Members
Add these 5 faculty members:

**Faculty 1: John Doe (Mathematics Teacher)**
- **First Name:** John
- **Last Name:** Doe
- **Email:** john.doe@school.com
- **Phone:** 1234567890
- **Abbreviation:** JD
- **Title:** Mr.
- **Gender:** Male
- **Is Class Teacher:** ✓ (checked) - select "Grade 10A"
- **Color:** Blue
- **Max Periods per Day:** 6
- **Max Working Days per Week:** 6
- **Working Days:** Leave empty (means all days)
- Click **"Create"**

**Faculty 2: Jane Smith (English Teacher)**
- **First Name:** Jane
- **Last Name:** Smith
- **Email:** jane.smith@school.com
- **Abbreviation:** JS
- **Title:** Ms.
- **Gender:** Female
- **Max Periods per Day:** 6
- Click **"Create"**

**Faculty 3: Robert Brown (Science Teacher)**
- **First Name:** Robert
- **Last Name:** Brown
- **Email:** robert.brown@school.com
- **Abbreviation:** RB
- **Title:** Mr.
- **Gender:** Male
- **Max Periods per Day:** 6
- Click **"Create"**

**Faculty 4: David Lee (History Teacher)**
- **First Name:** David
- **Last Name:** Lee
- **Email:** david.lee@school.com
- **Abbreviation:** DL
- **Title:** Mr.
- **Gender:** Male
- **Max Periods per Day:** 6
- Click **"Create"**

**Faculty 5: Mary Wilson (PE Teacher - Part Time)**
- **First Name:** Mary
- **Last Name:** Wilson
- **Email:** mary.wilson@school.com
- **Abbreviation:** MW
- **Title:** Ms.
- **Gender:** Female
- **Is External Faculty:** ✓ (checked)
- **Max Periods per Day:** 4
- **Working Days:** Monday, Wednesday, Friday
- Click **"Create"**

✅ **Result:** You should have 5 faculty members

---

## STEP 7: Create Lessons 📖

### 7.1 Navigate to Lessons
1. Click **"Lessons"** in the sidebar
2. Click **"+ Add Lesson"** button

### 7.2 Add Lessons for Grade 10A

**Lesson 1: Math for 10A**
- **Course:** Mathematics (select from dropdown)
- **Class:** Grade 10A (select from dropdown)
- **Groups:** Leave empty (whole class)
- **Faculty:** John Doe (select from dropdown)
- **Lectures per Week:** 5
- **Duration:** 1 (single period)
- **Classroom Type:** Homeroom
- Click **"Create"**

**Lesson 2: English for 10A**
- **Course:** English
- **Class:** Grade 10A
- **Faculty:** Jane Smith
- **Lectures per Week:** 4
- **Duration:** 1
- **Classroom Type:** Homeroom
- Click **"Create"**

**Lesson 3: Science for 10A**
- **Course:** Science
- **Class:** Grade 10A
- **Faculty:** Robert Brown
- **Lectures per Week:** 4
- **Duration:** 1
- **Classroom Type:** Laboratory
- **Permitted Classrooms:** Select "Science Lab 1"
- Click **"Create"**

**Lesson 4: History for 10A**
- **Course:** History
- **Class:** Grade 10A
- **Faculty:** David Lee
- **Lectures per Week:** 3
- **Duration:** 1
- **Classroom Type:** Homeroom
- Click **"Create"**

**Lesson 5: PE for 10A**
- **Course:** Physical Education
- **Class:** Grade 10A
- **Faculty:** Mary Wilson
- **Lectures per Week:** 2
- **Duration:** 1
- **Classroom Type:** Any Permitted
- Click **"Create"**

### 7.3 Add Lessons for Grade 10B

Repeat the same 5 lessons but select **"Grade 10B"** as the class:

1. Math for 10B - John Doe - 5x per week
2. English for 10B - Jane Smith - 4x per week
3. Science for 10B - Robert Brown - 4x per week
4. History for 10B - David Lee - 3x per week
5. PE for 10B - Mary Wilson - 2x per week

✅ **Result:** You should have 10 lesson cards (5 for each class)

**Total Lessons Created:**
- Grade 10A: 5 + 4 + 4 + 3 + 2 = **18 periods per week**
- Grade 10B: 5 + 4 + 4 + 3 + 2 = **18 periods per week**
- **Total: 36 periods to schedule**

---

## STEP 8: Generate Timetable 🎯

### 8.1 Navigate to Timetable
1. Click **"Timetable"** in the sidebar
2. You should see "No active timetable"

### 8.2 Generate
1. Click **"Generate New"** button
2. A popup will ask for confirmation
3. Click **"OK"** or **"Yes"**

### 8.3 Wait for Generation
- ⏳ **Generation time:** 10-30 seconds
- You'll see "Generating..." on the button
- **Wait patiently** - don't click again!

### 8.4 Review Generated Timetable
Once generation completes, you'll see:

✅ **Success Indicators:**
- Green notification: "Timetable generated successfully!"
- A grid showing Days (Monday-Saturday) × Periods (1-8)
- Lessons placed in colored cells
- Each cell shows: Course abbreviation + Class abbreviation

### 8.5 Check Results
Look for:
- **Timetable Grid:** All lessons should be placed
- **Pending Lessons:** Should show 0 (or very few)
- **Generation Score:** Should be 70-100
- **Constraint Violations:** Should be 0 or minimal

---

## STEP 9: Verify the Timetable ✓

### 9.1 Visual Check
Look at the timetable grid and verify:

✅ **For Grade 10A:**
- Math appears 5 times across different days
- English appears 4 times
- Science appears 4 times (in Science Lab)
- History appears 3 times
- PE appears 2 times

✅ **For Grade 10B:**
- Same distribution as 10A
- Different time slots (no conflicts)

✅ **Faculty Check:**
- John Doe (Math) doesn't have more than 6 periods per day
- Mary Wilson (PE) only appears on Mon, Wed, Fri
- No faculty teaches two classes at the same time

✅ **Classroom Check:**
- Science lessons are in Science Lab
- No classroom double-booked

### 9.2 Use Verify Function (Optional)
1. Scroll down on the Timetable page
2. Click **"Verify Timetable"** button
3. Review any constraint violations

---

## STEP 10: View Different Perspectives 👀

### 10.1 View by Class
1. Stay on Timetable page
2. Use filter/dropdown to select "Grade 10A"
3. You'll see only 10A's schedule

### 10.2 View by Faculty
1. Use filter to select "John Doe"
2. You'll see only his teaching schedule

### 10.3 Dashboard Overview
1. Click **"Dashboard"** in sidebar
2. See statistics:
   - 5 Courses
   - 2 Classes
   - 4 Classrooms
   - 5 Faculties
   - 10 Lessons
   - 1 Timetable

---

## 🎉 SUCCESS! You've Generated Your First Timetable!

### What You've Accomplished:
✅ Set up global parameters
✅ Created 5 courses
✅ Added 2 classes
✅ Defined 4 classrooms
✅ Registered 5 faculty members
✅ Created 10 lessons (36 periods total)
✅ Generated an automated timetable
✅ Verified constraint satisfaction

---

## 📊 Understanding Your Timetable

### Reading the Grid

```
Example Cell:
┌─────────┐
│  MATH   │  ← Course abbreviation
│   10A   │  ← Class abbreviation
└─────────┘
```

### Color Coding
- Each **course** has its own color
- Easy to spot patterns
- Quick visual check for distribution

### Empty Cells
- **"-"** or blank = Free period
- Can be used for:
  - Study periods
  - Library time
  - Teacher preparation
  - Student activities

---

## 🔄 If You Want to Regenerate

### Option 1: Generate Multiple Timetables
1. Click **"Generate New"** again
2. Enter number of timetables: **3**
3. System generates 3 different options
4. Pick the one with highest score
5. Click **"Activate"** on your chosen timetable

### Option 2: Adjust and Regenerate
If you're not satisfied:
1. Modify constraints (forbidden periods, max periods, etc.)
2. Add/remove lessons
3. Click **"Generate New"** again
4. Compare results

---

## 🛠️ Troubleshooting

### Problem: Pending Lessons (Some lessons not placed)

**Possible Reasons:**
1. ❌ Not enough classroom capacity
2. ❌ Too many forbidden periods
3. ❌ Faculty constraints too tight
4. ❌ Working days too limited

**Solutions:**
1. ✅ Add more classrooms
2. ✅ Reduce forbidden periods
3. ✅ Increase max periods per day for faculty
4. ✅ Add more working days for external faculty
5. ✅ Reduce lectures per week for some courses

### Problem: Low Generation Score

**Score < 50:**
- Many constraint violations
- Review and relax constraints

**Score 50-70:**
- Some soft constraint violations
- Acceptable but can be improved

**Score 70-90:**
- Good timetable
- Minor soft constraint violations

**Score 90-100:**
- Excellent timetable
- Activate immediately!

### Problem: Too Many Conflicts

**Check:**
1. Faculty time-off settings
2. Classroom availability
3. Forbidden periods
4. External faculty working days

**Fix:**
1. Reduce restrictions
2. Add more resources (classrooms, time slots)
3. Adjust lesson frequency

---

## 📝 Next Steps - Advanced Features

### 1. Add Groups/Batches
- Edit a class
- Click "Add Group"
- Create groups like "Group A", "Group B"
- Create lessons for specific groups

### 2. Set Lesson Relationships
- Edit a lesson
- Select "Cannot Follow Lessons"
- Prevent English after Math (to avoid student boredom)

### 3. Add Fixed Periods
- Go to Global Settings
- Add fixed lessons (ECE, CCA, Sports, Library)
- These appear in every timetable

### 4. Configure Time Off
- Edit faculty
- Click "Time Off" section
- Mark specific days/periods as unavailable

### 5. Manual Adjustments
- View timetable
- Drag and drop lessons (future feature)
- Swap periods manually
- Re-verify after changes

---

## 💡 Tips for Better Timetables

### 1. Start Simple
- Begin with 2-3 classes
- Add 3-4 core courses
- Generate and test
- Gradually add complexity

### 2. Balance Resources
- **Faculty-to-Student ratio:** 1:6 is good
- **Classrooms:** Have 20% extra capacity
- **Time slots:** 8 periods × 6 days = 48 slots per class

### 3. Reasonable Constraints
- Don't forbid too many periods
- Allow flexibility in working days
- Set realistic max periods per day

### 4. Distribution Strategy
- 5 lectures/week → Daily
- 4 lectures/week → 4 different days
- 2 lectures/week → Mon & Thu (not consecutive)

### 5. Regular Verification
- Generate timetable
- Verify constraints
- Check score
- Adjust and regenerate if needed

---

## 📥 Sample Data Summary

Use this as reference:

### Courses: 5
- Math, English, Science, History, PE

### Classes: 2
- Grade 10A (30 students)
- Grade 10B (32 students)

### Classrooms: 4
- 2 Homerooms (R101, R102)
- 1 Science Lab (SL1)
- 1 Shared Room (SR1)

### Faculty: 5
- John Doe (Math) - Full time
- Jane Smith (English) - Full time
- Robert Brown (Science) - Full time
- David Lee (History) - Full time
- Mary Wilson (PE) - Part time (Mon, Wed, Fri)

### Lessons: 10 (36 periods)
- 5 lessons for 10A
- 5 lessons for 10B

### Expected Result:
- ✅ 95-100% lessons placed
- ✅ 0 faculty conflicts
- ✅ 0 classroom conflicts
- ✅ Balanced distribution
- ✅ Score: 80-100

---

## 🎓 Congratulations!

You now know how to:
- ✅ Set up the timetable system
- ✅ Add all required data
- ✅ Generate automated timetables
- ✅ Verify and validate results
- ✅ Troubleshoot common issues
- ✅ Optimize for better outcomes

**Your timetable automation system is fully operational!**

---

## 📞 Quick Reference

| Action | Location | Time |
|--------|----------|------|
| Add Course | Courses → + Add Course | 1 min |
| Add Class | Classes → + Add Class | 1 min |
| Add Classroom | Classrooms → + Add Classroom | 1 min |
| Add Faculty | Faculties → + Add Faculty | 2 min |
| Add Lesson | Lessons → + Add Lesson | 1 min |
| Generate | Timetable → Generate New | 10-30 sec |
| Verify | Timetable → Verify | 2-5 sec |

**Total time for first timetable: 15-20 minutes**

---

*Happy Scheduling! 📅✨*
