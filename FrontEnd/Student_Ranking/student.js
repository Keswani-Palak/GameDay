const table = document.querySelector('#table');
const addBtn = document.querySelector('#addBtn');
const name = document.querySelector('#name');
const score = document.querySelector('#score');
const sort = document.querySelector('#sort');
const search = document.querySelector('#search');
const input = document.querySelector('#searchValue');

let students = [];

addBtn.addEventListener('click', addStudent);

function addStudent() {
    let tr = document.createElement('tr');
    let td2 = document.createElement('td');
    let td3 = document.createElement('td');

    td2.textContent = name.value;
    td3.textContent = score.value;

    tr.appendChild(td2);
    tr.appendChild(td3);

    table.appendChild(tr);

    let Obj = {
        "name": name.value,
        "score": score.value,
    };

    students.push(Obj);
    console.log(students);

    name.value = " ";
    score.value = " ";
    name.focus();
}

sort.addEventListener('click', sortStudent)

//sorts the students in descending order and calls a function named 
function sortStudent() {
    students.sort((a, b) => b.score - a.score);
    console.log(students);
    renderTable(students);
}


//takes one by one student from students array and appends it on table
function renderTable(students) {
    table.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Marks</th>
        </tr>
    `

    students.forEach(student => {
        let tr = document.createElement('tr')
        let td1 = document.createElement('td')
        let td2 = document.createElement('td')

        td1.textContent = student.name
        td2.textContent = student.score

        tr.appendChild(td1)
        tr.appendChild(td2)
        table.appendChild(tr)
    })
}


search.addEventListener('click', () => {
    let searchText = input.value

    let filteredStudents = students.filter(student =>
        student.name.includes(searchText)
    )

    renderTable(filteredStudents)
})


