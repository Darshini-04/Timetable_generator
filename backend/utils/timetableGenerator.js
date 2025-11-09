/**
 * Timetable Generation Algorithm
 * Uses constraint-based backtracking algorithm to generate timetables
 */

export async function generateTimetable(lessons, classes, faculties, classrooms, globalParams) {
  const slots = [];
  const pendingLessons = [];
  const constraintViolations = [];
  
  const days = globalParams?.workingDays || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const periodsPerDay = globalParams?.periodsPerDay || 8;
  const hasZeroPeriod = globalParams?.hasZeroPeriod || false;
  const startPeriod = hasZeroPeriod ? 0 : 1;
  
  // Initialize empty timetable structure
  const timetableGrid = {};
  classes.forEach(cls => {
    timetableGrid[cls._id] = {};
    days.forEach(day => {
      timetableGrid[cls._id][day] = {};
      for (let period = startPeriod; period <= periodsPerDay; period++) {
        timetableGrid[cls._id][day][period] = null;
      }
    });
  });
  
  // Add fixed lessons first (ECE, CCA, Sports, Library, SL)
  if (globalParams?.fixedLessons) {
    globalParams.fixedLessons.forEach(fixedLesson => {
      fixedLesson.classes.forEach(classId => {
        if (timetableGrid[classId] && timetableGrid[classId][fixedLesson.day]) {
          slots.push({
            day: fixedLesson.day,
            period: fixedLesson.period,
            class: classId,
            isFixed: true,
            fixedType: fixedLesson.type,
            lesson: null,
            classroom: null,
            faculty: null,
            groups: []
          });
          
          timetableGrid[classId][fixedLesson.day][fixedLesson.period] = {
            type: 'fixed',
            fixedType: fixedLesson.type
          };
        }
      });
    });
  }
  
  // Expand lessons based on lectures per week
  const expandedLessons = [];
  lessons.forEach(lesson => {
    for (let i = 0; i < lesson.lecturesPerWeek; i++) {
      expandedLessons.push({
        ...lesson.toObject(),
        lessonInstance: i + 1
      });
    }
  });
  
  // Sort lessons by constraints (most constrained first)
  expandedLessons.sort((a, b) => {
    const scoreA = calculateConstraintScore(a);
    const scoreB = calculateConstraintScore(b);
    return scoreB - scoreA;
  });
  
  // Try to place each lesson
  for (const lesson of expandedLessons) {
    const placed = tryPlaceLesson(
      lesson,
      timetableGrid,
      slots,
      days,
      startPeriod,
      periodsPerDay,
      globalParams,
      classes,
      faculties,
      classrooms,
      constraintViolations
    );
    
    if (!placed) {
      pendingLessons.push(lesson._id || lesson.id);
      constraintViolations.push({
        type: 'placement_failed',
        description: `Could not place lesson: ${lesson.course?.title || 'Unknown'} for ${lesson.class?.name || 'Unknown'}`,
        severity: 'error',
        affectedSlots: []
      });
    }
  }
  
  // Calculate generation score
  const score = calculateGenerationScore(slots, pendingLessons, constraintViolations);
  
  return {
    slots,
    pendingLessons,
    constraintViolations,
    score
  };
}

function calculateConstraintScore(lesson) {
  let score = 0;
  
  // More lectures per week = more constrained
  score += lesson.lecturesPerWeek * 10;
  
  // Longer duration = more constrained
  score += lesson.duration * 5;
  
  // Specific classroom requirements = more constrained
  if (lesson.classroomType !== 'anyPermitted') {
    score += 20;
  }
  
  // Limited permitted classrooms = more constrained
  if (lesson.permittedClassrooms && lesson.permittedClassrooms.length > 0) {
    score += 30 - lesson.permittedClassrooms.length;
  }
  
  return score;
}

function tryPlaceLesson(lesson, timetableGrid, slots, days, startPeriod, periodsPerDay, globalParams, classes, faculties, classrooms, violations) {
  const classId = lesson.class._id || lesson.class;
  const facultyId = lesson.faculty._id || lesson.faculty;
  const courseId = lesson.course._id || lesson.course;
  
  // Get all possible slots
  const possibleSlots = [];
  
  for (const day of days) {
    for (let period = startPeriod; period <= periodsPerDay - lesson.duration + 1; period++) {
      // Check if slot is available for the class
      let slotAvailable = true;
      
      for (let p = period; p < period + lesson.duration; p++) {
        if (timetableGrid[classId][day][p] !== null) {
          slotAvailable = false;
          break;
        }
      }
      
      if (slotAvailable) {
        possibleSlots.push({ day, period });
      }
    }
  }
  
  // Filter slots based on constraints
  const validSlots = possibleSlots.filter(slot => {
    return checkAllConstraints(
      slot,
      lesson,
      timetableGrid,
      slots,
      globalParams,
      classes,
      faculties,
      classrooms
    );
  });
  
  if (validSlots.length === 0) {
    return false;
  }
  
  // Select best slot (distribute equally across days)
  const selectedSlot = selectBestSlot(validSlots, lesson, timetableGrid, classId, days);
  
  // Find appropriate classroom
  const classroom = findClassroom(lesson, selectedSlot, slots, classrooms);
  
  // Place the lesson
  for (let p = selectedSlot.period; p < selectedSlot.period + lesson.duration; p++) {
    timetableGrid[classId][selectedSlot.day][p] = {
      lesson: lesson._id || lesson.id,
      faculty: facultyId,
      classroom: classroom?._id,
      type: 'lesson'
    };
  }
  
  slots.push({
    day: selectedSlot.day,
    period: selectedSlot.period,
    lesson: lesson._id || lesson.id,
    classroom: classroom?._id,
    faculty: facultyId,
    class: classId,
    groups: lesson.groups || [],
    isFixed: false
  });
  
  return true;
}

function checkAllConstraints(slot, lesson, timetableGrid, slots, globalParams, classes, faculties, classrooms) {
  // Check faculty availability
  if (!checkFacultyAvailability(slot, lesson, slots, faculties, globalParams)) {
    return false;
  }
  
  // Check class time constraints
  if (!checkClassTimeConstraints(slot, lesson, classes)) {
    return false;
  }
  
  // Check course time constraints
  if (lesson.course?.forbiddenPeriods && lesson.course.forbiddenPeriods.includes(slot.period)) {
    return false;
  }
  
  // Check if classroom is available
  if (!checkClassroomAvailability(slot, lesson, slots, classrooms)) {
    return false;
  }
  
  // Check for same course on consecutive days (twice weekly courses)
  if (lesson.lecturesPerWeek === 2 && globalParams?.avoidConsecutiveDaysForTwiceWeekly) {
    if (!checkConsecutiveDays(slot, lesson, slots)) {
      return false;
    }
  }
  
  // Check faculty max periods per day
  if (!checkFacultyDailyLimit(slot, lesson, slots, faculties)) {
    return false;
  }
  
  return true;
}

function checkFacultyAvailability(slot, lesson, slots, faculties, globalParams) {
  const facultyId = lesson.faculty._id || lesson.faculty;
  
  // Check if faculty is already teaching at this time
  const conflictingSlot = slots.find(s => 
    s.day === slot.day && 
    s.period === slot.period && 
    s.faculty?.toString() === facultyId.toString()
  );
  
  if (conflictingSlot) {
    return false;
  }
  
  // Check faculty time off
  const faculty = faculties.find(f => f._id.toString() === facultyId.toString());
  if (faculty?.timeOff) {
    const timeOff = faculty.timeOff.find(t => t.day === slot.day && !t.available);
    if (timeOff && timeOff.periods.includes(slot.period)) {
      return false;
    }
  }
  
  // Check external faculty working days
  if (faculty?.isExternalFaculty && faculty.workingDays.length > 0) {
    if (!faculty.workingDays.includes(slot.day)) {
      return false;
    }
  }
  
  return true;
}

function checkClassTimeConstraints(slot, lesson, classes) {
  const classId = lesson.class._id || lesson.class;
  const classData = classes.find(c => c._id.toString() === classId.toString());
  
  if (!classData) return true;
  
  // Check forbidden periods
  if (classData.forbiddenPeriods && classData.forbiddenPeriods.includes(slot.period)) {
    return false;
  }
  
  // Check weak class constraints
  if (classData.isWeakClass) {
    if (!classData.allowZeroPeriod && slot.period === 0) {
      return false;
    }
    if (!classData.allowLastPeriod && slot.period >= 7) {
      return false;
    }
  }
  
  return true;
}

function checkClassroomAvailability(slot, lesson, slots, classrooms) {
  // If lesson requires specific classroom type
  if (lesson.classroomType === 'homeroom') {
    return true; // Will use class's homeroom
  }
  
  if (lesson.permittedClassrooms && lesson.permittedClassrooms.length > 0) {
    // Check if at least one permitted classroom is available
    const availableClassroom = lesson.permittedClassrooms.find(roomId => {
      const isOccupied = slots.some(s => 
        s.day === slot.day && 
        s.period === slot.period && 
        s.classroom?.toString() === roomId.toString()
      );
      return !isOccupied;
    });
    
    return availableClassroom !== undefined;
  }
  
  return true;
}

function checkConsecutiveDays(slot, lesson, slots) {
  const courseId = lesson.course._id || lesson.course;
  const classId = lesson.class._id || lesson.class;
  
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const currentDayIndex = days.indexOf(slot.day);
  
  // Check previous day
  if (currentDayIndex > 0) {
    const prevDay = days[currentDayIndex - 1];
    const prevDayLesson = slots.find(s => 
      s.day === prevDay && 
      s.lesson?.course?.toString() === courseId.toString() &&
      s.class?.toString() === classId.toString()
    );
    if (prevDayLesson) return false;
  }
  
  // Check next day
  if (currentDayIndex < days.length - 1) {
    const nextDay = days[currentDayIndex + 1];
    const nextDayLesson = slots.find(s => 
      s.day === nextDay && 
      s.lesson?.course?.toString() === courseId.toString() &&
      s.class?.toString() === classId.toString()
    );
    if (nextDayLesson) return false;
  }
  
  return true;
}

function checkFacultyDailyLimit(slot, lesson, slots, faculties) {
  const facultyId = lesson.faculty._id || lesson.faculty;
  const faculty = faculties.find(f => f._id.toString() === facultyId.toString());
  
  if (!faculty || !faculty.maxPeriodsPerDay) return true;
  
  const dailyCount = slots.filter(s => 
    s.day === slot.day && 
    s.faculty?.toString() === facultyId.toString()
  ).length;
  
  return dailyCount < faculty.maxPeriodsPerDay;
}

function selectBestSlot(validSlots, lesson, timetableGrid, classId, days) {
  // Try to distribute lessons equally across days
  const dayCounts = {};
  days.forEach(day => {
    dayCounts[day] = 0;
    Object.values(timetableGrid[classId][day]).forEach(slot => {
      if (slot !== null) dayCounts[day]++;
    });
  });
  
  // Sort by day with least lessons
  validSlots.sort((a, b) => {
    return dayCounts[a.day] - dayCounts[b.day];
  });
  
  return validSlots[0];
}

function findClassroom(lesson, slot, slots, classrooms) {
  if (lesson.classroomType === 'homeroom') {
    // Use class's homeroom
    return classrooms.find(c => c.isHomeroom && c.assignedClass?.toString() === lesson.class._id?.toString());
  }
  
  if (lesson.preferredClassroom) {
    const isAvailable = !slots.some(s => 
      s.day === slot.day && 
      s.period === slot.period && 
      s.classroom?.toString() === lesson.preferredClassroom.toString()
    );
    if (isAvailable) {
      return classrooms.find(c => c._id.toString() === lesson.preferredClassroom.toString());
    }
  }
  
  if (lesson.permittedClassrooms && lesson.permittedClassrooms.length > 0) {
    const available = lesson.permittedClassrooms.find(roomId => {
      const isOccupied = slots.some(s => 
        s.day === slot.day && 
        s.period === slot.period && 
        s.classroom?.toString() === roomId.toString()
      );
      return !isOccupied;
    });
    
    if (available) {
      return classrooms.find(c => c._id.toString() === available.toString());
    }
  }
  
  // Find any available classroom
  return classrooms.find(c => {
    const isOccupied = slots.some(s => 
      s.day === slot.day && 
      s.period === slot.period && 
      s.classroom?.toString() === c._id.toString()
    );
    return !isOccupied && c.isShared;
  });
}

function calculateGenerationScore(slots, pendingLessons, violations) {
  let score = 100;
  
  // Deduct for pending lessons
  score -= pendingLessons.length * 5;
  
  // Deduct for violations
  violations.forEach(v => {
    if (v.severity === 'error') score -= 10;
    else if (v.severity === 'warning') score -= 3;
    else score -= 1;
  });
  
  return Math.max(0, score);
}

export async function verifyTimetable(timetable, globalParams) {
  const violations = [];
  
  // Check for faculty conflicts
  const facultySlots = {};
  timetable.slots.forEach(slot => {
    if (!slot.faculty) return;
    
    const key = `${slot.faculty}-${slot.day}-${slot.period}`;
    if (facultySlots[key]) {
      violations.push({
        type: 'faculty_conflict',
        description: `Faculty has multiple classes at ${slot.day} Period ${slot.period}`,
        severity: 'error',
        affectedSlots: [{ day: slot.day, period: slot.period }]
      });
    }
    facultySlots[key] = true;
  });
  
  // Check for classroom conflicts
  const classroomSlots = {};
  timetable.slots.forEach(slot => {
    if (!slot.classroom) return;
    
    const key = `${slot.classroom}-${slot.day}-${slot.period}`;
    if (classroomSlots[key]) {
      violations.push({
        type: 'classroom_conflict',
        description: `Classroom has multiple classes at ${slot.day} Period ${slot.period}`,
        severity: 'error',
        affectedSlots: [{ day: slot.day, period: slot.period }]
      });
    }
    classroomSlots[key] = true;
  });
  
  // Check for class conflicts
  const classSlots = {};
  timetable.slots.forEach(slot => {
    if (!slot.class) return;
    
    const key = `${slot.class}-${slot.day}-${slot.period}`;
    if (classSlots[key]) {
      violations.push({
        type: 'class_conflict',
        description: `Class has multiple lessons at ${slot.day} Period ${slot.period}`,
        severity: 'error',
        affectedSlots: [{ day: slot.day, period: slot.period }]
      });
    }
    classSlots[key] = true;
  });
  
  return violations;
}
