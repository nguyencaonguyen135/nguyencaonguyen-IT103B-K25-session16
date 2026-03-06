let inputEmail = document.getElementById("email");
let inputPassword = document.getElementById("password");
let inputRePassword = document.getElementById("re-password");
let form = document.getElementById("form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = inputEmail.value.trim();
    const password = inputPassword.value.trim();
    const rePassword = inputRePassword.value.trim();

    const user = {
        email: email,
        password: password,
        rePassword: rePassword
    };


    console.log(user);
});

