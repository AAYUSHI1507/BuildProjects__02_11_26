let passwordLengthInp = document.getElementById('passwordLength');
// let incUpperCase = document.getElementById('includeUpperCase');
// let incLowerCase = document.getElementById('includeLowercase');
// let incSymbols = document.getElementById('includeSymbols');
// let incNumbers = document.getElementById('includeNumbers');
// let genPassButton = document.getElementById('generatePassword');
let passGenForm = document.getElementById('passwordGenerate');

// change for the input range
passwordLengthInp.addEventListener('input', passwordLengthSetter);
passGenForm.addEventListener('submit', generatePasswordFunction);


function generatePasswordFunction(eve) {
    eve.preventDefault();
    const formData = new FormData(eve.target);
    const data = Object.fromEntries(formData.entries());
    console.log(data);
    // console.log(data.includeUpperCase);
    let incUpp = data.includeUpperCase || false;
    let incLow = data.includeLowercase || false;
    let incSym = data.includeSymbols || false;
    let incNumb = data.includeNumbers || false;
    console.log(incUpp);
    console.log(incLow);
    console.log(incSym);
    console.log(incNumb);

    let inputArr = checkRequiredOneCheckbox

    let mainstring = '';


    if (checkRequiredOneCheckbox([incUpp, incLow, incNumb, incSym])) {
        let upperCaseString = 'ABCDEFCHIJKLMNOPQRSTUVWXYZ';
        
        console.log(mainstring);
        console.log(incUpp);
        console.log(incLow);

        if (incLow == "on") {
            console.log('In low method');
            
            let lowerCaseString = upperCaseString.toLowerCase();
            mainstring+=lowerCaseString;
            // console.log('In low method maintstring: '+ mainstring);
            
        }
        if (incUpp == "on") {
            // let lowerCaseString = upperCaseString.toLowerCase();
            mainstring+=upperCaseString;
        }
        if (incNumb == "on") {
            let NumbersString = "1234567890";
            mainstring+=NumbersString;
        }
        if (incSym == "on") {
            let sym = "$#@!%^&*+=_-";
            mainstring+=sym;
        }
        console.log('Mainstring After comb: ' + mainstring);
    }
    let finalResult = generateRandomString(passwordLengthInp.value,mainstring);
    console.log(finalResult);
    document.getElementById('generatedPasswordResult').value = finalResult;
    console.log('--end--');

    
}

function checkRequiredOneCheckbox(inputArr) {
    if (inputArr.every((ele) => ele == false) == true) {
        alert('Please select atleast one option.');
        return false;
    }
    return true;
}

function generateRandomString(passLength,mainString) {
    let letters = mainString || 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let mainStr = '';
    let lettersSize = letters.length;
    console.log(passLength)

    for (let i = 0; i < passLength; i++) {
        mainStr += letters[Math.floor(Math.random() * lettersSize)];
    }
    console.log('generatebtnRandomMethodstring: ' + mainStr + ' :');

    return mainStr;
}


function passwordLengthSetter(eve, value = 0) {
    // console.log(eve);
    let lengthChecker;
    try {
        lengthChecker = ((eve != null) ? eve.target.value : eve)

    } catch (error) {
        lengthChecker = eve;
        console.log(lengthChecker);

    }


    document.getElementById('LengthOfPass').textContent = lengthChecker;
    console.log('entered')



}

passwordLengthSetter(passwordLengthInp.value);