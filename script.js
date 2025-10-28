const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const successNotification = document.getElementById("successNotification");

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validation functions
function validateName() {
  const name = nameInput.value.trim();
  const errorElement = document.getElementById("nameError");

  if (name === "") {
    showError(nameInput, errorElement, "Name is required");
    return false;
  } else if (name.length < 2) {
    showError(
      nameInput,
      errorElement,
      "Name must be at least 2 characters long"
    );
    return false;
  } else {
    showSuccess(nameInput, errorElement);
    return true;
  }
}

function validateEmail() {
  const email = emailInput.value.trim();
  const errorElement = document.getElementById("emailError");

  if (email === "") {
    showError(emailInput, errorElement, "Email is required");
    return false;
  } else if (!emailRegex.test(email)) {
    showError(emailInput, errorElement, "Please enter a valid email address");
    return false;
  } else {
    showSuccess(emailInput, errorElement);
    return true;
  }
}

function validateMessage() {
  const message = messageInput.value.trim();
  const errorElement = document.getElementById("messageError");

  if (message === "") {
    showError(messageInput, errorElement, "Message is required");
    return false;
  } else if (message.length < 10) {
    showError(
      messageInput,
      errorElement,
      "Message must be at least 10 characters long"
    );
    return false;
  } else {
    showSuccess(messageInput, errorElement);
    return true;
  }
}

function showError(input, errorElement, message) {
  input.classList.add("error");
  input.classList.remove("success");
  errorElement.textContent = message;
  errorElement.classList.add("show");
}

function showSuccess(input, errorElement) {
  input.classList.remove("error");
  input.classList.add("success");
  errorElement.textContent = "";
  errorElement.classList.remove("show");
}

// Real-time validation on blur
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
messageInput.addEventListener("blur", validateMessage);

// Clear error on input
nameInput.addEventListener("input", function () {
  if (this.classList.contains("error")) {
    validateName();
  }
});

emailInput.addEventListener("input", function () {
  if (this.classList.contains("error")) {
    validateEmail();
  }
});

messageInput.addEventListener("input", function () {
  if (this.classList.contains("error")) {
    validateMessage();
  }
});

// Form submission
form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Validate all fields
  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isMessageValid = validateMessage();

  // If all validations pass
  if (isNameValid && isEmailValid && isMessageValid) {
    // Show success message
    successNotification.classList.add("show");

    // Log form data (for demonstration)
    console.log("Form submitted successfully!");
    console.log("Name:", nameInput.value.trim());
    console.log("Email:", emailInput.value.trim());
    console.log("Message:", messageInput.value.trim());

    // Reset form
    form.reset();

    // Remove success styling from inputs
    nameInput.classList.remove("success");
    emailInput.classList.remove("success");
    messageInput.classList.remove("success");

    // Hide success message after 5 seconds
    setTimeout(function () {
      successNotification.classList.remove("show");
    }, 5000);
  } else {
    // Scroll to first error
    const firstError = document.querySelector(".error");
    if (firstError) {
      firstError.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
});
