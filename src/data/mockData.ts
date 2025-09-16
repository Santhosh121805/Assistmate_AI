// Mock data for AssistMate timetable generation
export interface Subject {
  id: string;
  name: string;
  code: string;
}

export interface Teacher {
  id: string;
  name: string;
  subjects: string[];
  email: string;
}

export interface Room {
  id: string;
  number: number;
  capacity: number;
  type: string;
}

export interface Section {
  id: string;
  name: string;
  studentCount: number;
}

export interface TimetableSlot {
  period: number;
  subject: string;
  teacher: string;
  room: number;
  time: string;
}

export interface GeneratedTimetable {
  section: string;
  days: {
    [key: string]: TimetableSlot[];
  };
}

export const mockSubjects: Subject[] = [
  { id: "1", name: "Computer Networking", code: "CN" },
  { id: "2", name: "Data Structures", code: "DS" },
  { id: "3", name: "Calculus", code: "CALC" },
  { id: "4", name: "Physics", code: "PHY" },
  { id: "5", name: "English Communication", code: "ENG" }
];

export const mockTeachers: Teacher[] = [
  { id: "1", name: "Dr. Priya R.", subjects: ["Computer Networking"], email: "priya@college.edu" },
  { id: "2", name: "Mr. Arun K.", subjects: ["Data Structures"], email: "arun@college.edu" },
  { id: "3", name: "Ms. Sneha M.", subjects: ["Calculus"], email: "sneha@college.edu" },
  { id: "4", name: "Prof. Ramesh T.", subjects: ["Physics"], email: "ramesh@college.edu" },
  { id: "5", name: "Mrs. Kavita S.", subjects: ["English Communication"], email: "kavita@college.edu" },
  { id: "6", name: "Mr. Mohan B.", subjects: ["Computer Networking", "Data Structures"], email: "mohan@college.edu" }
];

export const mockRooms: Room[] = [
  { id: "1", number: 301, capacity: 60, type: "Classroom" },
  { id: "2", number: 302, capacity: 60, type: "Classroom" },
  { id: "3", number: 303, capacity: 40, type: "Lab" },
  { id: "4", number: 304, capacity: 40, type: "Lab" }
];

export const mockSections: Section[] = [
  { id: "1", name: "CAC A", studentCount: 55 },
  { id: "2", name: "CAC B", studentCount: 52 },
  { id: "3", name: "CAC C", studentCount: 48 }
];

// Generate sample timetable
export const generateMockTimetable = (sectionName: string): GeneratedTimetable => {
  const timeSlots = ["9:00-10:00", "10:00-11:00", "11:15-12:15", "12:15-1:15", "2:00-3:00", "3:00-4:00"];
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  
  const timetable: GeneratedTimetable = {
    section: sectionName,
    days: {}
  };

  days.forEach((day, dayIndex) => {
    timetable.days[day] = [];
    timeSlots.forEach((time, periodIndex) => {
      // Create variation in schedule to avoid conflicts
      const subjectIndex = (dayIndex + periodIndex) % mockSubjects.length;
      const teacherIndex = (dayIndex + periodIndex) % mockTeachers.length;
      const roomIndex = (dayIndex + periodIndex) % mockRooms.length;

      timetable.days[day].push({
        period: periodIndex + 1,
        subject: mockSubjects[subjectIndex].name,
        teacher: mockTeachers[teacherIndex].name,
        room: mockRooms[roomIndex].number,
        time: time
      });
    });
  });

  return timetable;
};

// Voice commands mapping
export const voiceCommands = {
  "show me the timetable": { action: "SHOW_TIMETABLE", target: "student" },
  "open teacher portal": { action: "OPEN_PORTAL", target: "teacher" },
  "generate timetable with 5 subjects": { action: "GENERATE_TIMETABLE", params: { subjects: 5 } },
  "student login": { action: "LOGIN", target: "student" },
  "teacher login": { action: "LOGIN", target: "teacher" },
  "show accessibility options": { action: "SHOW_ACCESSIBILITY" },
  "enable sign language mode": { action: "ENABLE_ACCESSIBILITY", mode: "sign_language" },
  "enable voice assistance": { action: "ENABLE_ACCESSIBILITY", mode: "voice_assistant" },
  "enable haptic mode": { action: "ENABLE_ACCESSIBILITY", mode: "haptic" }
};