const form = document.getElementById("contactForm");
const successMsg = document.getElementById("successMsg");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");


const nameRegex = /^[A-Za-z ]+$/;


const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;


nameInput.addEventListener("input", () => {
    if (!nameRegex.test(nameInput.value.trim())) {
        setError(nameInput, "Only letters and spaces allowed");
    } else {
        clearError(nameInput);
    }
});

emailInput.addEventListener("input", () => {
    if (!emailRegex.test(emailInput.value.trim())) {
        setError(emailInput, "Enter a valid email (example: user@example.com)");
    } else {
        clearError(emailInput);
    }
});

messageInput.addEventListener("input", () => {
    if (messageInput.value.trim() === "") {
        setError(messageInput, "Message cannot be empty");
    } else {
        clearError(messageInput);
    }
});


document.querySelectorAll('input[name="topic"]').forEach(box => {
    box.addEventListener("change", () => {
        const checkboxError = document.getElementById("checkboxError");
        if (document.querySelectorAll('input[name="topic"]:checked').length > 0) {
            checkboxError.textContent = "";
        }
    });
});

form.addEventListener("submit", function (e) {
    e.preventDefault();
    let isValid = true;

    document.querySelectorAll(".error-message").forEach(err => err.textContent = "");
    successMsg.textContent = "";

    if (nameInput.value.trim() === "" || !nameRegex.test(nameInput.value.trim())) {
        setError(nameInput, "Only letters and spaces allowed");
        isValid = false;
    }

    if (!emailRegex.test(emailInput.value.trim())) {
        setError(emailInput, "Enter a valid email (example: user@example.com)");
        isValid = false;
    }

    if (messageInput.value.trim() === "") {
        setError(messageInput, "Message cannot be empty");
        isValid = false;
    }

    const checkboxes = document.querySelectorAll('input[name="topic"]:checked');
    const checkboxError = document.getElementById("checkboxError");

    if (checkboxes.length === 0) {
        checkboxError.textContent = "Please select at least one option.";
        isValid = false;
    } else {
        checkboxError.textContent = "";
    }

    if (isValid) {
        alert("Form submitted successfully!");
        form.reset();
    }
});


function setError(input, message) {
    const errField = input.nextElementSibling;
    errField.textContent = message;
}


function clearError(input) {
    const errField = input.nextElementSibling;
    errField.textContent = "";
}
