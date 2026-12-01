let registerForm = document.getElementById('register-form');

let emailInp = document.getElementById('email');

let usernameInp = document.getElementById('username');

let passwordInp = document.getElementById('password');

let confirmPassInp = document.getElementById('confirmPassword');

let submitBtn = document.getElementById('form-submit');

// use this to get the validations on the form in small tag : let smallth = document.getElementById('password').nextElementSibling;

registerForm.addEventListener('submit', registerAndValidateFormDetails);

function registerAndValidateFormDetails(eve) {

    eve.preventDefault();
    let isRequiredValid = checkRequired([usernameInp, emailInp, passwordInp, confirmPassInp]);
    console.log(isRequiredValid)
    let isformValid = isRequiredValid;
    console.log(isformValid)
    if (isformValid) {
        let isUserNameValid = checkLength(usernameInp, 3, 20);

        let isPasswordValid = checkLength(passwordInp, 6, 20);

        let isEmailFormatCorrect = checkEmailFormat(emailInp)

        console.log('is password: ')
        console.log(isPasswordValid);


    }
    // registerForm.reset();
}

function checkRequired(inputarray) {
    let resultArr = [];
    // console.log(inputarray)
    inputarray.forEach(element => {
        if (element.value.trim() === "") {
            element.nextElementSibling.textContent = `This ${element.name} is required`;
            element.nextElementSibling.style.opacity = 1;
            resultArr.push(false);

        } else {
            element.nextElementSibling.style.opacity = 0;
            resultArr.push(true);
        }
    });

    if (resultArr.includes(false)) {
        return false;
    }
    return true
}

function checkLength(input, min, max) {
    console.log('In method');
    if (input.value.trim().length < min) {
        console.log('In method');
        showErrors(input, `${input.name} must have minimum ${min} chars`)
        return true;
    } else if (input.value.trim().length> max) {
        showErrors(input, `${input.name} can have maximum ${max} chars`)
        return false;
    } else {
        input.nextElementSibling.style.opacity = 0;
        return false;
    }
}

function showErrors(input, message) {
    input.nextElementSibling.textContent = message;
    input.nextElementSibling.style.opacity = 1;
}

function checkEmailFormat(email) {
    // Email regex that covers most common email formats
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(email.value.trim())) {
        console.log('email in emailformat '+ email);
        emailInp.classList.add('.form-group .success');
        showSuccess(email);
        return true;
    } else {
        showErrors(email, "Email is not valid");
        return false;
    }
}

function showSuccess(email) {
    
    email.classList.add('.form-group .success');
    console.log('showed email success message');

}