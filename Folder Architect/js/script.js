function loadData() {
    fetch("data/students.json")
    .then(response => response.json())
    .then(data => {

        let output = "";

        data.forEach(student => {

            let total = 0;

            student.marks.forEach(mark => {
                total += mark;
            });

            let avg = (total / student.marks.length).toFixed(2);

            output += `
                <div class="card">
                    <h3>👩‍🎓 ${student.name}</h3>
                    <p>Marks: ${student.marks.join(", ")}</p>
                    <p><strong>Average: ${avg}</strong></p>
                </div>
            `;
        });

        document.getElementById("output").innerHTML = output;

    })
    .catch(() => {
        document.getElementById("output").innerHTML = "❌ Error loading data!";
    });
}