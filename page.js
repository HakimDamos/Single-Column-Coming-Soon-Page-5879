const validateEmail = (email) => {

    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email.toLowerCase());
};

const handleSubmit = (e) => {
    e.preventDefault();

    // Get DOM elements
    const emailInput = document.getElementById("emailInput");
    const errorMsg = document.getElementById("errorMsg"); // This is the element we modify

    // Get value and prepare state variables
    const emailValue = emailInput ? emailInput.value.trim() : '';
    let errorMessage = "";
    let isValid = true;

    // --- Validation Rules --- (Logic to determine isValid and errorMessage)
    if (emailValue === '') {
        errorMessage = "Email field cannot be empty.";
        isValid = false;
    }
    // ... (other validation checks)
    // Error message appear when the email address is wrong
    else if (!validateEmail(emailValue)) {
        errorMessage = "Please provide a valid email address.";
        isValid = false;
    }

    // --- Display Feedback (Where .textContent is used) ---
    if (errorMsg) {
        if (!isValid) {
            // 1. SET the error message text
            errorMsg.textContent = errorMessage;
            errorMsg.classList.remove("hidden");
            emailInput.focus();
        } else {
            // 2. CLEAR the error message text
            errorMsg.textContent = "";
            errorMsg.classList.add("hidden");
            alert("✅ Success! Email is valid and ready for submission.");
        }
    }
};

const form = document.getElementById('inputform');
form.addEventListener("submit", handleSubmit);