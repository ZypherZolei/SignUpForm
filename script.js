const btn = document.getElementById('submitButton');

const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');

btn.addEventListener('click', function() {

    if(passwordInput.value !== confirmPasswordInput.value) {
        passworMismatch();
    }
});

function passworMismatch(){

    passwordInput.style.borderColor = "red";
    confirmPasswordInput.style.borderColor = "red";


}