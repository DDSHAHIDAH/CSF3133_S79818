// Get registration form elements

const form = document.getElementById("membership-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const activityInput = document.getElementById("activity");

const bar = document.getElementById("bar");
const percentage = document.getElementById("percentage");

const progressMessage = document.getElementById("progress-message");
const formMessage = document.getElementById("form-message");

const progressContainer = document.querySelector(".progress-container");

// Store all required form fields

const fields = [
    nameInput,
    emailInput,
    phoneInput,
    activityInput
];

// Calculate form completion progress

function updateProgress() {

    let completedFields = 0;

    fields.forEach(function (field) {

        if (field.value.trim() !== "") {
            completedFields++;
        }

    });

    // Each completed field contributes 25%

    const progress = (completedFields / fields.length) * 100;

    // Update progress bar width and percentage text

    bar.style.width = progress + "%";
    percentage.textContent = progress + "%";

    progressContainer.setAttribute("aria-valuenow", progress);

    // Display a message when all fields are completed

    if (progress === 100) {

        progressMessage.textContent = "Ready to submit!";

    } else {

        progressMessage.textContent = "";

    }
}

// Update progress whenever an input value changes

fields.forEach(function (field) {

    field.addEventListener("input", function () {

        updateProgress();

        formMessage.textContent = "";

    });

    field.addEventListener("change", function () {

        updateProgress();

        formMessage.textContent = "";

    });

});

// Handle membership registration form submission

form.addEventListener("submit", function (event) {

    event.preventDefault();

    // Check that all fields contain a value

    const allFieldsCompleted = fields.every(function (field) {

        return field.value.trim() !== "";

    });

    if (!allFieldsCompleted || !form.checkValidity()) {

        formMessage.textContent =
            "Please complete all required fields correctly.";

        form.reportValidity();

        return;

    }

    // Display registration confirmation

    formMessage.textContent =
        "Registration successful! Welcome to KampusFit, "
        + nameInput.value.trim() + "!";

    // Clear the form and reset the progress bar

    form.reset();

    updateProgress();

});

// Coach contact button

const contactButton = document.getElementById("contact-button");
const contactMessage = document.getElementById("contact-message");

contactButton.addEventListener("click", function () {

    if (contactMessage.textContent === "") {

        contactMessage.textContent =
            "Contact the KampusFit club committee for coaching enquiries.";

    } else {

        contactMessage.textContent = "";

    }

});

// Initialize form completion progress

updateProgress();