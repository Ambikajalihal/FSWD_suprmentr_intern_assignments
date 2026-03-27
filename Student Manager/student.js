// STEP 1: create students array
let students = [
    { name: "Archana", marks: [80, 90, 85] },
    { name: "Rahul", marks: [70, 75, 80] },
    { name: "Priya", marks: [90, 92, 86] }
];

// STEP 2: function to calculate average
function calculateAverage(marks) {
    let total = 0;
    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
    }
    return total / marks.length;
}

// STEP 3: grade function
function getGrade(avg) {
    if (avg >= 90) return "A";
    else if (avg >= 75) return "B";
    else return "C";
}

// STEP 4: loop
students.forEach(student => {
    let avg = calculateAverage(student.marks);
    let grade = getGrade(avg);

    console.log(`${student.name} -> Avg: ${avg}, Grade: ${grade}`);
});