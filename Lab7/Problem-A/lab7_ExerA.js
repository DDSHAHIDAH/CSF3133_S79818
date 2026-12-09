// Automatic slideshow

let slideIndex = 0;

function showSlides() {

    const slides = document.getElementsByClassName("slide");

    // Hide all slideshow images
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to the next slide
    slideIndex++;

    // Return to the first slide after the last image
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display the current slide
    slides[slideIndex - 1].style.display = "block";

    // Change the slide every 3 seconds
    setTimeout(showSlides, 3000);
}

showSlides();


// Volunteer registration progress bar

let progress = 0;

const bar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const message = document.getElementById("message");
const progressContainer = document.querySelector(".progress-container");

// Update the progress bar and percentage text

function updateProgress() {

    bar.style.width = progress + "%";
    percentage.textContent = progress + "%";

    progressContainer.setAttribute("aria-valuenow", progress);

    // Disable registration when progress reaches 100%
    if (progress === 100) {

        message.textContent = "Registration full!";
        joinButton.disabled = true;

    } else {

        message.textContent = "";
        joinButton.disabled = false;
    }
}

// Increase registration progress by 10%

joinButton.addEventListener("click", function () {

    if (progress < 100) {

        progress += 10;

        updateProgress();
    }
});

// Reset registration progress to 0%

resetButton.addEventListener("click", function () {

    progress = 0;

    updateProgress();
});

// Set the initial progress value

updateProgress();


// Independent collapsible FAQ sections

const buttons = document.querySelectorAll(".collapsible");

buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        const panel = this.nextElementSibling;

        // Close the selected FAQ if it is already open
        if (panel.style.display === "block") {

            panel.style.display = "none";

            this.classList.remove("active");

            this.setAttribute("aria-expanded", "false");

        } else {

            // Open the selected FAQ independently
            panel.style.display = "block";

            this.classList.add("active");

            this.setAttribute("aria-expanded", "true");
        }
    });
});