document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const messageInput = document.getElementById("message");
  const successMsg = document.getElementById("successMsg");

  const isRequired = (value) => value.trim() !== "";
  
  const isEmailValid = (email) => {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  };

  const isPhoneValid = (phone) => {
    if (phone.trim() === "") return false;
    const re = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im;
    return re.test(String(phone));
  };

  const showError = (inputElement) => {
    const inputGroup = inputElement.parentElement;
    inputGroup.classList.add("error");
  };

  const clearError = (inputElement) => {
    const inputGroup = inputElement.parentElement;
    inputGroup.classList.remove("error");
  };

  const inputs = [nameInput, emailInput, phoneInput, messageInput];
  inputs.forEach(input => {
    input.addEventListener("input", () => {
      clearError(input);
      successMsg.classList.remove("show");
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    let isFormValid = true;

    if (!isRequired(nameInput.value)) {
      showError(nameInput);
      isFormValid = false;
    }

    if (!isRequired(emailInput.value) || !isEmailValid(emailInput.value)) {
      showError(emailInput);
      isFormValid = false;
    }

    if (!isRequired(phoneInput.value) || !isPhoneValid(phoneInput.value)) {
      showError(phoneInput);
      isFormValid = false;
    }

    if (!isRequired(messageInput.value)) {
      showError(messageInput);
      isFormValid = false;
    }

    if (isFormValid) {
      successMsg.classList.add("show");
      form.reset();
    }
  });
});
