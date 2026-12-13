const registerForm = document.getElementById('register-form');
const usernameInp = document.getElementById('username');
const emailInp = document.getElementById('email');
const passwordInp = document.getElementById('password');
const confirmPassInp = document.getElementById('confirmPassword');

const LABELS = {
    username: 'Username',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm password',
};

registerForm.addEventListener('submit', registerAndValidateFormDetails);

function registerAndValidateFormDetails(eve) {
    eve.preventDefault();

    // Run every validation so all fields get feedback at once.
    const results = [
        validateUsername(),
        validateEmail(),
        validatePassword(),
        validateConfirmPassword(),
    ];

    if (results.every(Boolean)) {
        alert('Successfully Registered.');
    }
}

function validateUsername() {
    return checkRequired(usernameInp) && checkLength(usernameInp, 3, 20) && showSuccess(usernameInp);
}

function validateEmail() {
    return checkRequired(emailInp) && checkEmailFormat(emailInp) && showSuccess(emailInp);
}

function validatePassword() {
    return checkRequired(passwordInp) && checkLength(passwordInp, 6, 20) && showSuccess(passwordInp);
}

function validateConfirmPassword() {
    return checkRequired(confirmPassInp) && checkPasswordsMatch(passwordInp, confirmPassInp) && showSuccess(confirmPassInp);
}

function checkRequired(input) {
    if (getValue(input) === '') {
        showError(input, `${LABELS[input.name]} is required`);
        return false;
    }
    return true;
}

function checkLength(input, min, max) {
    const length = getValue(input).length;
    if (length < min) {
        showError(input, `${LABELS[input.name]} must have at least ${min} characters`);
        return false;
    }
    if (length > max) {
        showError(input, `${LABELS[input.name]} can have at most ${max} characters`);
        return false;
    }
    return true;
}

function checkEmailFormat(input) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(getValue(input))) {
        showError(input, 'Email is not valid');
        return false;
    }
    return true;
}

function checkPasswordsMatch(password, confirmPassword) {
    if (password.value !== confirmPassword.value) {
        showError(confirmPassword, 'Password and confirm password do not match');
        return false;
    }
    return true;
}

// Passwords are not trimmed: spaces may be intentional.
function getValue(input) {
    return input.type === 'password' ? input.value : input.value.trim();
}

function showError(input, message) {
    input.classList.remove('success');
    input.classList.add('error');
    const small = input.nextElementSibling;
    small.textContent = message;
    small.style.opacity = 1;
}

function showSuccess(input) {
    input.classList.remove('error');
    input.classList.add('success');
    input.nextElementSibling.style.opacity = 0;
    return true;
}

// Live validation: runs as the user types
usernameInp.addEventListener('input', validateUsername);
emailInp.addEventListener('input', validateEmail);
passwordInp.addEventListener('input', () => {
    validatePassword();
    // Keep confirm password in sync when the password changes
    if (confirmPassInp.value !== '') validateConfirmPassword();
});
confirmPassInp.addEventListener('input', validateConfirmPassword);
