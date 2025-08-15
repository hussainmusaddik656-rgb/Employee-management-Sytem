const users = {
    "anamika@example.com": { 
        name: "Anamika Singha", 
        position: "Software Engineer", 
        gender: "Female", 
        phone: "+91 6000211872", 
        email: "anamikasingha2005@gmail.com", 
        jobStartDate: "2026-10-15", 
        address: "Rupnagar, Guwahati, Assam"
    },
    "rangring@example.com": { 
        name: "Rangring Singha", 
        position: "Data Analyst", 
        gender: "Female", 
        phone: "+91 97884563215", 
        email: "rangring@example.com", 
        jobStartDate: "2019-07-10", 
        address: "Panikhaiti, Guwahati, Assam"
    },
    "musa@example.com": { 
        name: "Musaddik Hussain Bhuyan", 
        position: "Project Manager", 
        gender: "Male", 
        phone: "+91 9632178540", 
        email: "lanthoibi@example.com", 
        jobStartDate: "2018-03-22", 
        address: "Panikhaiti, Guwahati, Assam"
    }
};

function login() {
    let email = document.getElementById("email").value;
    if (users[email]) {
        document.getElementById("login-page").style.display = "none";
        document.getElementById("dashboard-heading").style.display = "block";
        document.getElementById("navbar").style.display = "block";
        document.getElementById("dashboard").style.display = "block";

        // Show popup message
        let popup = document.getElementById("popup");
        popup.innerText = `Welcome, ${users[email].name}`;
        popup.style.display = "block";
        setTimeout(() => { popup.style.display = "none"; }, 3000);

        let employeeList = document.getElementById("employee-list");
        employeeList.innerHTML = `<div class="employee-card">
            <h3>${users[email].name}</h3>
            <p><strong>Position:</strong> ${users[email].position}</p>
            <p><strong>Gender:</strong> ${users[email].gender}</p>
            <p><strong>Phone:</strong> ${users[email].phone}</p>
            <p><strong>Email:</strong> ${users[email].email}</p>
            <p><strong>Job Start Date:</strong> ${users[email].jobStartDate}</p>
            <p><strong>Address:</strong> ${users[email].address}</p>
        </div>`;
    }
}

function showLeaveForm() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("leave-form").style.display = "block";
}

function submitLeave() {
    // Show loading animation for 10 seconds
    document.getElementById("loading").style.display = "block";

    setTimeout(() => {
        // Hide loading animation and show approved message
        document.getElementById("loading").style.display = "none";
        document.getElementById("leave-approved").style.display = "block";
    }, 10000);
}