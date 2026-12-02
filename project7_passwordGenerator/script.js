let passwordLengthInp = document.getElementById('passwordLength');
// change for the input range
passwordLengthInp.addEventListener('input', passwordLengthSetter);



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