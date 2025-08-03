// Clear localStorage data
function clearUserSession() {
    localStorage.removeItem('cart');
    localStorage.removeItem('orders');
    localStorage.removeItem('lastOrder');
}

// Login validation
function validateLoginForm() {
    var email = document.getElementById('email').value.trim();
    var password = document.getElementById('password').value.trim();

    if (email === "") {
        alert("Please enter your email.");
        return false;
    }
    if (password === "") {
        alert("Please enter your password.");
        return false;
    }

    clearUserSession(); // Clear old session data
    alert("Login submitted successfully!");
    return true;
}

// Register validation
function validateRegisterForm() {
    var username = document.getElementById('username').value.trim();
    var email = document.getElementById('email').value.trim();
    var password = document.getElementById('password').value.trim();
    var confirmPassword = document.getElementById('confirmPassword').value.trim();
    var genderElems = document.getElementsByName('gender');
    var gender = null;

    for (var i = 0; i < genderElems.length; i++) {
        if (genderElems[i].checked) {
            gender = genderElems[i].value;
            break;
        }
    }

    if (username === "") {
        alert("Please enter a username.");
        return false;
    }
    if (email === "") {
        alert("Please enter an email.");
        return false;
    }
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Please enter a valid email.");
        return false;
    }
    if (password === "") {
        alert("Please enter a password.");
        return false;
    }
    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return false;
    }
    if (!gender) {
        alert("Please select a gender.");
        return false;
    }

    clearUserSession(); // Clear old session data
    alert("Registration submitted successfully!");
    return true;
}
