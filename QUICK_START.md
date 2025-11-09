# QUICK START GUIDE

## 🚀 Getting Started

### Step 1: Install MongoDB
Make sure MongoDB is installed and running on your system.
- Download from: https://www.mongodb.com/try/download/community
- Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

### Step 2: Start the Backend

Open a terminal and run:
```powershell
cd "c:\Users\vnaga\Desktop\Projects\Darshini intern amazon\backend"
npm run dev
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
```

### Step 3: Start the Frontend

Open a NEW terminal and run:
```powershell
cd "c:\Users\vnaga\Desktop\Projects\Darshini intern amazon\frontend"
npm run dev
```

You should see:
```
VITE vX.X.X  ready in XXX ms

➜  Local:   http://localhost:3000/
```

### Step 4: Open the Application

Open your browser and go to: **http://localhost:3000**

---

## 📋 Usage Flow

### 1. First Time Setup

1. **Global Settings** (Optional but recommended)
   - Click "Global Settings" in sidebar
   - Set days per week (5 or 6)
   - Set periods per day (6-10)
   - Configure default constraints
   - Click "Save Settings"

### 2. Add Your Data

Follow this order for best results:

#### A. Add Courses
1. Click "Courses"
2. Click "Add Course"
3. Enter:
   - Title (e.g., "Mathematics")
   - Abbreviation (e.g., "MATH")
   - Color (pick any color)
   - Forbidden Periods (optional, e.g., "5,6" for periods 5 & 6)
4. Click "Create"

**Example Courses to Add:**
- Mathematics (MATH)
- English (ENG)
- Science (SCI)
- History (HIST)
- Physical Education (PE)

#### B. Add Classes
1. Click "Classes"
2. Click "Add Class"
3. Enter:
   - Class Name (e.g., "Grade 10A")
   - Abbreviation (e.g., "10A")
   - Number of Students (e.g., 30)
   - Add Groups if needed (for electives/labs)
4. Optional: Mark as "Weak Class" with restricted periods
5. Click "Create"

**Example Classes to Add:**
- Grade 10A (10A) - 30 students
- Grade 10B (10B) - 32 students
- Grade 11 Science (11S) - 28 students

#### C. Add Classrooms
1. Click "Classrooms"
2. Click "Add Classroom"
3. Enter:
   - Classroom Name (e.g., "Room 101")
   - Abbreviation (e.g., "R101")
   - Type (Homeroom/Shared/Laboratory)
   - Capacity
4. Click "Create"

**Example Classrooms to Add:**
- Room 101 (R101) - Homeroom
- Room 102 (R102) - Homeroom
- Science Lab 1 (SL1) - Laboratory
- Computer Lab (CL1) - Laboratory

#### D. Add Faculty Members
1. Click "Faculties"
2. Click "Add Faculty"
3. Enter:
   - First Name, Last Name
   - Email
   - Phone (optional)
   - Abbreviation (e.g., "JD")
   - Title (e.g., "Ms.", "Dr.")
   - Gender
4. Set Constraints:
   - Max periods per day (e.g., 6)
   - Max working days (e.g., 6)
   - Max consecutive periods (e.g., 4)
5. Mark as Class Teacher if applicable
6. Set Time Off periods if needed
7. Click "Create"

**Example Faculty to Add:**
- John Doe - Mathematics Teacher
- Jane Smith - English Teacher
- Robert Brown - Science Teacher
- Mary Wilson - PE Teacher

#### E. Create Lessons
1. Click "Lessons"
2. Click "Add Lesson"
3. Select:
   - Course (e.g., Mathematics)
   - Class (e.g., Grade 10A)
   - Faculty (e.g., John Doe)
   - Lectures per Week (e.g., 5)
   - Duration (1, 2, or 3 periods)
   - Classroom Type (Homeroom/Laboratory/etc.)
4. Optional:
   - Add shared faculty
   - Select specific permitted classrooms
   - Set groups if applicable
5. Click "Create"

**Example Lessons to Add:**
- Math for 10A - John Doe - 5x per week
- English for 10A - Jane Smith - 4x per week
- Science for 10A - Robert Brown - 4x per week
- PE for 10A - Mary Wilson - 2x per week

### 3. Generate Timetable

1. Click "Timetable" in sidebar
2. Click "Generate New"
3. Wait for generation (may take 10-30 seconds)
4. Review the generated timetable
5. Check "Pending Lessons" section (if any)
6. View constraint violations (if any)

### 4. Review and Adjust

- **Green cells**: Successfully placed lessons
- **Gray cells**: Fixed periods (ECE, CCA, Sports, etc.)
- **Empty cells**: Free periods
- **Pending Lessons**: Need manual placement or constraint adjustment

---

## 🔧 Common Issues & Solutions

### MongoDB Connection Error
**Error**: "MongoDB connection error"
**Solution**: 
- Make sure MongoDB is running
- Check if MONGODB_URI in backend/.env is correct
- Try: `mongodb://localhost:27017/timetable_automation`

### Port Already in Use
**Error**: "Port 5000 is already in use"
**Solution**: 
- Change PORT in backend/.env to another port (e.g., 5001)
- Update frontend/vite.config.js proxy target to match

### No Lessons Placed
**Issue**: All lessons show as "Pending"
**Solution**:
- Check that you have added classrooms
- Verify faculty constraints aren't too restrictive
- Ensure forbidden periods don't block all times
- Try with fewer lessons first

### Frontend Won't Load
**Error**: Blank screen or errors
**Solution**:
- Check browser console for errors
- Make sure backend is running first
- Clear browser cache and reload
- Check that backend is on port 5000

---

## 📊 Example Test Data

Here's a complete set to test the system:

### Courses (3)
1. Mathematics (MATH) - Blue
2. English (ENG) - Green  
3. Science (SCI) - Purple

### Classes (2)
1. Grade 10A (10A) - 30 students
2. Grade 10B (10B) - 30 students

### Classrooms (4)
1. Room 101 (R101) - Homeroom for 10A
2. Room 102 (R102) - Homeroom for 10B
3. Science Lab (SL1) - Laboratory
4. Shared Room (SR1) - Shared

### Faculty (3)
1. John Doe (JD) - Mathematics - Max 6 periods/day
2. Jane Smith (JS) - English - Max 6 periods/day
3. Robert Brown (RB) - Science - Max 6 periods/day

### Lessons (12 total)
**For Grade 10A:**
1. Math - JD - 5x/week
2. English - JS - 4x/week
3. Science - RB - 3x/week

**For Grade 10B:**
1. Math - JD - 5x/week
2. English - JS - 4x/week
3. Science - RB - 3x/week

**Total: 24 periods per class** (fits in 6 days × 8 periods = 48 available slots per class)

---

## 🎯 Tips for Best Results

1. **Start Simple**: Begin with 2-3 classes, 3-4 courses, and basic lessons
2. **Add Gradually**: After successful generation, add more complexity
3. **Use Constraints Wisely**: Don't over-constrain - it makes generation harder
4. **Check Conflicts**: Use the verification feature before activating
5. **Generate Multiple**: Try generating 3-5 timetables and pick the best one
6. **Manual Adjustment**: Use drag-and-drop to fine-tune the generated timetable

---

## 📞 Need Help?

If you encounter issues:
1. Check this guide first
2. Review the main README.md
3. Check browser console for errors
4. Check backend terminal for error messages
5. Ensure MongoDB is running
6. Verify all data is entered correctly

---

## 🎉 Success!

Once you see your first generated timetable, you're all set! The system will:
- ✅ Respect all faculty constraints
- ✅ Avoid classroom conflicts
- ✅ Distribute lessons equally across days
- ✅ Handle forbidden periods
- ✅ Track pending lessons
- ✅ Provide violation warnings

Happy scheduling! 📅
