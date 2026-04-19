document.getElementById("signupForm").addEventListener("submit", function(event) {
    event.preventDefault(); 

    
    let email = document.getElementById("email").value.trim();
    let displayName = document.getElementById("displayName").value.trim();
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
    let month = document.getElementById("month").value;
    let day = document.getElementById("day").value;
    let year = document.getElementById("year").value;
    let terms = document.getElementById("terms").checked;

    
    let emailError = document.getElementById("emailError");
    let nameError = document.getElementById("nameError");
    let usernameError = document.getElementById("usernameError");
    let passwordError = document.getElementById("passwordError");
    let monthError = document.getElementById("monthError");
    let dayError = document.getElementById("dayError");
    let yearError = document.getElementById("yearError");
    let termsError = document.getElementById("termsError");

    
    emailError.innerText = "";
    nameError.innerText = "";
    usernameError.innerText = "";
    passwordError.innerText = "";
    monthError.innerText = "";
    dayError.innerText = "";
    yearError.innerText = "";
    termsError.innerText = "";

    let isValid = true;

    if (email === "") {
        emailError.innerText = "Email is required!";
        isValid = false;
    } else if (!email.includes("@") || !email.includes(".")) {
        emailError.innerText = "Enter a valid email!";
        isValid = false;
    }

    if (displayName === "") {
        nameError.innerText = "Display Name is required!";
        isValid = false;
    }

    if (username === "") {
        usernameError.innerText = "Username is required!";
        isValid = false;
    }

    if (password === "") {
        passwordError.innerText = "Password is required!";
        isValid = false;
    } else if (password.length < 6) {
        passwordError.innerText = "Must be at least 6 characters!";
        isValid = false;
    }

    
    if (month === "") {
        monthError.innerText = "Select a month!";
        isValid = false;
    }
    if (day === "") {
        dayError.innerText = "Select a day!";
        isValid = false;
    }
    if (year === "") {
        yearError.innerText = "Select a year!";
        isValid = false;
    }

    
    if (!terms) {
        termsError.innerText = "You must accept terms!";
        isValid = false;
    }

    if (isValid) {
        alert("Form submitted successfully!");
    }
});
