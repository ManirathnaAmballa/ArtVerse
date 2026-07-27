// If user is already logged in
if (localStorage.getItem("loggedIn") === "true") {

    window.location.href = "index.html";

}



function login() {


    let email =
    document.getElementById("email").value.trim();


    let password =
    document.getElementById("password").value;



    let emailError =
    document.getElementById("emailError");


    let passwordError =
    document.getElementById("passwordError");



    emailError.innerHTML = "";

    passwordError.innerHTML = "";




    // Gmail Validation

    let gmailPattern =
    /^[a-zA-Z0-9._%+-]+@gmail\.com$/;



    if(!gmailPattern.test(email)){


        emailError.innerHTML =
        "Enter a valid Gmail address";


        return;

    }




    // Password Empty Check

    if(password === ""){


        passwordError.innerHTML =
        "Enter your password";


        return;

    }





    // Get Users

    let users =
    JSON.parse(localStorage.getItem("users")) || [];




    // Find User

    let user =
    users.find(
        item =>
        item.email === email &&
        item.password === password
    );





    if(!user){


        passwordError.innerHTML =
        "Invalid Email or Password";


        return;


    }





    // Login Success


    localStorage.setItem(
        "loggedIn",
        "true"
    );


    localStorage.setItem(
        "loggedUser",
        user.name
    );


    localStorage.setItem(
        "currentUser",
        user.email
    );



    alert("Login Successful!");



    window.location.href =
    "index.html";

}





// Show / Hide Password


let togglePassword =
document.getElementById("togglePassword");


let passwordField =
document.getElementById("password");



togglePassword.addEventListener(
"click",
function(){



    if(passwordField.type === "password"){


        passwordField.type = "text";


        togglePassword.classList.remove(
            "fa-eye"
        );


        togglePassword.classList.add(
            "fa-eye-slash"
        );


    }

    else{


        passwordField.type = "password";


        togglePassword.classList.remove(
            "fa-eye-slash"
        );


        togglePassword.classList.add(
            "fa-eye"
        );


    }


});