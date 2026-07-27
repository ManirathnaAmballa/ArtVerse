function register() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");

    nameError.innerHTML = "";
    emailError.innerHTML = "";
    passwordError.innerHTML = "";

    let valid = true;

    // Name Validation
    if (name.length < 3) {
        nameError.innerHTML = "Name must contain at least 3 characters";
        valid = false;
    }

    // Gmail Validation
    let gmailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (!gmailPattern.test(email)) {
        emailError.innerHTML = "Enter a valid Gmail address";
        valid = false;
    }

    // Password Validation
    let passwordPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#])[A-Za-z\d@$!%*?&.#]{8,}$/;

    if (!passwordPattern.test(password)) {
        passwordError.innerHTML =
            "Password must contain 8 characters, 1 uppercase, 1 lowercase, 1 number and 1 special character";
        valid = false;
    }

    if (!valid) {
        return;
    }

   let users = JSON.parse(localStorage.getItem("users")) || [];


// Check already registered email

let existingUser = users.find(
    user => user.email === email
);


if(existingUser){

    emailError.innerHTML =
    "Email already registered. Please login";

    return;

}



let user = {

    name:name,

    email:email,

    password:password

};



users.push(user);



localStorage.setItem(
    "users",
    JSON.stringify(users)
);

    alert("Registration Successful!");

    window.location.href = "login.html";
}


// Show / Hide Password

let togglePassword = document.getElementById("togglePassword");

let passwordField = document.getElementById("password");

togglePassword.addEventListener("click", function () {

    if (passwordField.type === "password") {

        passwordField.type = "text";

        togglePassword.classList.remove("fa-eye");

        togglePassword.classList.add("fa-eye-slash");

    } else {

        passwordField.type = "password";

        togglePassword.classList.remove("fa-eye-slash");

        togglePassword.classList.add("fa-eye");

    }

});