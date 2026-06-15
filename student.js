const studentForm = document.getElementById('studentForm');
const studentList = document.getElementById('studentList');
const studentCount = document.getElementById('studentCount');
const statusMessage = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');

let students = [];

function saveStudents() {
    localStorage.setItem('students', JSON.stringify(students));
}

function loadStudents() {
    const stored = localStorage.getItem('students');
    if (stored) {
        students = JSON.parse(stored);
    }
}

function updateStatus() {
    if (students.length === 0) {
        statusMessage.textContent = 'No students yet. Use the form above to add one.';
        statusMessage.classList.add('status-empty');
    } else {
        statusMessage.textContent = 'You can remove any student with the Delete button.';
        statusMessage.classList.remove('status-empty');
    }
    studentCount.textContent = students.length;
}

function renderStudents() {
    studentList.innerHTML = '';

    students.forEach((student, index) => {
        const card = document.createElement('article');
        card.className = 'student-card';

        card.innerHTML = `
            <div class="card-content">
                <div>
                    <h3>${student.name}</h3>
                    <p><strong>Age:</strong> ${student.age}</p>
                    <p><strong>Course:</strong> ${student.course}</p>
                </div>
                <button class="delete-btn" type="button">Delete</button>
            </div>
        `;

        const deleteBtn = card.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => {
            students.splice(index, 1);
            saveStudents();
            renderStudents();
            updateStatus();
        });

        studentList.appendChild(card);
    });
}

function clearForm() {
    studentForm.reset();
    document.getElementById('name').focus();
}

function addStudent(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const age = document.getElementById('age').value.trim();
    const course = document.getElementById('course').value.trim();

    if (!name || !age || !course) {
        alert('Please complete all fields before adding a student.');
        return;
    }

    if (Number(age) < 1) {
        alert('Please enter a valid age.');
        return;
    }

    students.push({ name, age, course });
    saveStudents();
    renderStudents();
    updateStatus();
    clearForm();
}

studentForm.addEventListener('submit', addStudent);
resetBtn.addEventListener('click', clearForm);

loadStudents();
renderStudents();
updateStatus();

