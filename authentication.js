// Function to handle user registration
function registerUser() {
    var jsonData = {
        email: document.getElementById("reg-email").value,
        name: document.getElementById("reg-name").value,
        password: document.getElementById("reg-password").value,
        confirmPassword: document.getElementById("reg-confirm-password").value
    };

    // Validation
    if (Object.values(jsonData).some(value => value === "")) {
        alert('All fields are required!');
        return;
    }

    if (jsonData.password !== jsonData.confirmPassword) {
        alert('Password and confirm password must be the same!');
        return;
    }

    var request = new XMLHttpRequest();
    request.open("POST", "https://siq7nyg2h5.execute-api.us-east-1.amazonaws.com/register", true);
    request.setRequestHeader('Content-Type', 'application/json');

    request.onload = function() {
        var response = JSON.parse(request.responseText);
        if (response.message === "User registered successfully") {
            alert("Registration successful! You can now log in.");
            window.location.href = 'login.html'; // Redirect to login page
        } else {
            alert('Error. Unable to register user.');
        }
    };

    request.onerror = function() {
        console.error("Request failed");
    };

    request.send(JSON.stringify({
        email: jsonData.email,
        name: jsonData.name,
        password: jsonData.password
    }));
}

// Function to handle user login
function handleLogin(event) {
    event.preventDefault(); // Prevent form from submitting normally

    // Retrieve input values from form fields
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Create an object with login data
    const loginData = {
        email: email,
        password: password
    };

    // Send request to login endpoint
    const request = new XMLHttpRequest();
    request.open('POST', 'https://siq7nyg2h5.execute-api.us-east-1.amazonaws.com/login', true);
    request.setRequestHeader('Content-Type', 'application/json');

    // Define the onload callback function to handle the response from the server
    request.onload = function() {
        if (request.status >= 200 && request.status < 400) {
            const response = JSON.parse(request.responseText);
            if (response.message === "Login successful") {
                alert("Login successful!");
                sessionStorage.setItem('loggedIn', 'true'); // Set login state
                window.location.href = 'shopspree.html'; // Redirect to the homepage
            } else {
                alert("Invalid email or password");
            }
        } else {
            console.error("Login failed");
        }
    };

    request.onerror = function() {
        console.error("Request failed");
    };

    request.send(JSON.stringify(loginData));
}

// Attach event listeners based on the page
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('registerForm')) {
        document.getElementById('registerForm').addEventListener('submit', function(event) {
            event.preventDefault();
            registerUser();
        });
    }

    if (document.getElementById('loginForm')) {
        document.getElementById('loginForm').addEventListener('submit', handleLogin);
    }
});
