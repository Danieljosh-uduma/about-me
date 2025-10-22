const form = document.querySelector('form');
const nameLabel = document.querySelector('label[for="fullname"]');
const emailLabel = document.querySelector('label[for="email"]');
const subjectLabel = document.querySelector('label[for="subject"]');
const messageLabel = document.querySelector('label[for="message"]');
const nameInput = document.querySelector('input[id="fullname"]');
const emailInput = document.querySelector('input[id="email"]');
const subjectInput = document.querySelector('input[id="subject"]');
const messageInput = document.querySelector('textarea[id="message"]');
const successMessage = document.querySelector('p.success.msg');
let nameValid, emailValid, subjectValid, messageValid = false;


nameInput.addEventListener('input', () => {
    const nameError = nameLabel.querySelector('span');
    if (nameInput.value !== "" && nameInput.value.match("[a-zA-Z]+ [a-zA-Z]+")) {
        nameError.textContent = "";
        nameLabel.classList.remove("error")
        nameLabel.classList.add("success-label")
        nameValid = true;
    } else {
        nameError.textContent = "Please enter your full name.(i.e First and Last name)";
        nameLabel.classList.remove("success-label")
        nameLabel.classList.add("error")
        nameValid = false;
    }
})
emailInput.addEventListener('input', () => {
    const emailError = emailLabel.querySelector('span');
    if (emailInput.value !== "" && emailInput.value.match("[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$")) {
        emailError.textContent = "";
        emailLabel.classList.remove("error")
        emailLabel.classList.add("success-label")
        emailValid = true;
    } else {
        emailError.textContent = "Please enter a valid email address.";
        emailLabel.classList.remove("success-label")
        emailLabel.classList.add("error")
        emailValid = false;
    }
})
subjectInput.addEventListener('input', () => {
    const subjectError = subjectLabel.querySelector('span');
    if (subjectInput.value !== "" && subjectInput.value.length >= 3) {
        subjectError.textContent = "";
        subjectLabel.classList.remove("error")
        subjectLabel.classList.add("success-label")
        subjectValid = true;
    } else {
        subjectError.textContent = "Subject must be at least 3 characters long.";
        subjectLabel.classList.remove("success-label")
        subjectLabel.classList.add("error")
        subjectValid = false;
    }
})
messageInput.addEventListener('input', () => {
    const messageError = messageLabel.querySelector('span');
    if (messageInput.value !== "" && messageInput.value.length >= 10) {
        messageError.textContent = "";
        messageLabel.classList.remove("error")
        messageLabel.classList.add("success-label")
        messageValid = true;
    } else {
        messageError.textContent = "Message must be at least 10 characters long.";
        messageLabel.classList.remove("success-label")
        messageLabel.classList.add("error")
        messageValid = false;
    }
})
form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (nameValid && emailValid && subjectValid && messageValid) {
        successMessage.classList.add("show")
        form.reset();
        nameLabel.classList.remove("success-label")
        emailLabel.classList.remove("success-label")
        subjectLabel.classList.remove("success-label")
        messageLabel.classList.remove("success-label")
        setInterval(() => {
            successMessage.classList.remove("show")
        }, 3000)
    } else {
        alert("Please fill out the form correctly before submitting.");
    }
})