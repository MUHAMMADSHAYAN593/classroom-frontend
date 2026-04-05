export const DEPARTMENTS = [
    'CS',
    'Math',
    'Physics',
    'Chemistry',
    'Biology',
    'Economics',
    'Accounting',
    'English'
]

export const DEPARTMENTS_OPTIONS = DEPARTMENTS.map((dept)=>({
    value: dept,
    label: dept
}))

export const MOCK_SUBJECTS = [
    {
        id: 1,
        course: "Computer Science",
        code: "CS101",
        name: "Introduction to Computer Science",
        department: "CS",
        description: "A foundational course covering basics of programming and data structures.",
        createdAt: new Date("2024-01-01")
    },
    {
        id: 2,
        course: "Mathematics",
        code: "MATH201",
        name: "Calculus II",
        department: "Math",
        description: "Advanced calculus topics including integration and series.",
        createdAt: new Date("2024-01-05")
    },
    {
        id: 3,
        course: "Physics",
        code: "PHYS101",
        name: "General Physics I",
        department: "Physics",
        description: "Classical mechanics covering motion, energy, and thermodynamics.",
        createdAt: new Date("2024-01-10")
    }
]