const projectElement = document.querySelector("#title");
const detailElement = document.querySelector("#description");
const startDateElement = document.querySelector("#startDate");
const EndDateElement = document.querySelector("#endDate");
const priorityElement = document.querySelector("#priority");
const DepartmentElement = document.querySelector("#department");
const statusElement = document.querySelector("#status");
const modalElement = document.querySelector("#projectModal");
const modal = bootstrap.Modal.getOrCreateInstance(modalElement);

async function fetchData(){
    await fetch("https://674e84f1635bad45618eebc1.mockapi.io/api/v1/projects")
    .then(res => res.json())
    .then(data => renderProjects(data))
    .catch(err => console.log(err))
    .finally(() => console.log("Api called"))
}

function renderProjects(project){
    document.querySelector("#projectSelector").innerHTML = project.map((proj,i) => `
    <tr>
                    <th scope="col">${i+1}</th>
                    <th scope="col">${proj.ProjectName}
                    <br><span style: "font-size=10px">
                    (${proj.Details.slice(0,25)}...)</span>
                    </th>
                    <th scope="col">${proj.Department}</th>
                    <th scope="col">${proj.startDate}</th>
                    <th scope="col">${proj.EndDate}</th>
                    <th scope="col">${proj.priority}</th>
                    <th scope="col">${proj.status}</th>
                    <th scope="col">
                    <button class="btn btn-primary"><i class="fa-solid fa-pen-to-square"></i></button>
                    <button class="btn btn btn-secondary"><i class="fa-solid fa-trash"></i></button>
                    </th>
                </tr>
                `).join('')
}



async function createNewProject() {

    const newProject = {
        "ProjectName": projectElement.value,
        "Details": detailElement.value.trim(),
        "startDate": startDateElement.value,
        "EndDate": EndDateElement.value,
        "priority": priorityElement.value,
        "Department": DepartmentElement.value,
        "status": statusElement.value
    };

    const response = await fetch(
        "https://674e84f1635bad45618eebc1.mockapi.io/api/v1/projects",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newProject)
        }
    );

    if (response.ok) {

        console.log("Project added successfully");

        modal.hide();

        fetchData();

        projectElement.value = "";
        detailElement.value = "";
        startDateElement.value = "";
        EndDateElement.value = "";
        priorityElement.value = "";
        DepartmentElement.value = "";
        statusElement.value = "";

    } else {
        console.log("Failed to add project");
    }
}

window.addEventListener('DOMContentLoaded' , () => {
    fetchData()
})