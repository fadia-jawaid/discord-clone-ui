document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let email = document.getElementById("Email1").value.trim();
    let password = document.getElementById("Password1").value.trim();

    let emailError = document.getElementById("useremil");
    let passwordError = document.getElementById("userpass");

    emailError.innerText = "";
    passwordError.innerText = "";

    let isValid = true;

    if (email === "") {
        emailError.innerText = "Email is required!";
        isValid = false;
    } else if (!email.includes("@") || !email.includes(".")) {
        emailError.innerText = "Enter a valid email!";
        isValid = false;
    }
   
    if (password === "") {
        passwordError.innerText = "Password is required!";
        isValid = false;
    }
    else if (password.length < 6) {
        passwordError.innerText = "Must be at least 6 characters!";
        isValid = false;
    }

    if (isValid) {
        alert("Login successful!");
    }
});
