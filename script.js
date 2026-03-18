// script.js

// This script handles form submissions, RMA records management, and interactive features for the RMA Manager

// Form submission handling function
function handleFormSubmission(form) {
    const formData = new FormData(form);
    const rmaRecord = {};
    formData.forEach((value, key) => {
        rmaRecord[key] = value;
    });
    addRMARecord(rmaRecord);
}

// Function to add new RMA records
function addRMARecord(record) {
    // Assuming there's an RMA array to hold records
    rmaRecords.push(record);
    displayRMAList(); // Refresh the displayed list
}

// Function to display the RMA list
function displayRMAList() {
    const listElement = document.getElementById('rma-list');
    listElement.innerHTML = ''; // Clear existing list
    rmaRecords.forEach(record => {
        const listItem = document.createElement('li');
        listItem.textContent = `RMA Code: ${record.code}, Status: ${record.status}`;
        listItem.addEventListener('click', () => updateStatus(record)); // Interactive feature
        listElement.appendChild(listItem);
    });
}

// Function to update status of an RMA record
function updateStatus(record) {
    const newStatus = prompt('Enter new status:', record.status);
    if (newStatus) {
        record.status = newStatus;
        displayRMAList(); // Refresh the list
    }
}

// Sample list to hold RMA records
let rmaRecords = [];