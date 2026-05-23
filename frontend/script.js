// BACKEND API URL
const BASE_URL = "http://localhost:3000/api/v1/users";

// FORM TYPE
let isLogin = true;

// TOGGLE FORM
function toggleForm() {

    isLogin = !isLogin;

    const formTitle      = document.getElementById("formTitle");
    const formSubtitle   = document.getElementById("formSubtitle");
    const submitBtn      = document.getElementById("submitBtn");
    const toggleText     = document.getElementById("toggleText");
    const registerFields = document.getElementById("registerFields");

    clearErrors();

    if (isLogin) {
        formTitle.innerText    = "Welcome back.";
        formSubtitle.innerText = "Sign in to your account to continue";
        submitBtn.innerText    = "Sign In →";
        registerFields.classList.add("hidden");
        toggleText.innerHTML = `Don't have an account? <span onclick="toggleForm()">Register here</span>`;
    } else {
        formTitle.innerText    = "Create account.";
        formSubtitle.innerText = "Join us — it only takes a minute";
        submitBtn.innerText    = "Create Account →";
        registerFields.classList.remove("hidden");
        toggleText.innerHTML = `Already have an account? <span onclick="toggleForm()">Sign In</span>`;
    }
}

// CLEAR ERROR MESSAGES
function clearErrors() {
    ["nameError","phoneError","emailError","passwordError"].forEach(id => {
        document.getElementById(id).innerText = "";
    });
}

// VALIDATE FORM
function validateForm(data) {
    let isValid = true;
    clearErrors();

    if (!isLogin) {
        if (!data.name.trim()) {
            document.getElementById("nameError").innerText = "Name is required";
            isValid = false;
        }
        if (!data.phone.trim()) {
            document.getElementById("phoneError").innerText = "Phone number is required";
            isValid = false;
        } else if (!/^[0-9]{10}$/.test(data.phone)) {
            document.getElementById("phoneError").innerText = "Phone must be 10 digits";
            isValid = false;
        }
    }

    if (!data.email.trim()) {
        document.getElementById("emailError").innerText = "Email is required";
        isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        document.getElementById("emailError").innerText = "Invalid email format";
        isValid = false;
    }

    if (!data.password.trim()) {
        document.getElementById("passwordError").innerText = "Password is required";
        isValid = false;
    } else if (data.password.length < 6) {
        document.getElementById("passwordError").innerText = "Password must be at least 6 characters";
        isValid = false;
    }

    return isValid;
}

// HANDLE SUBMIT
async function handleSubmit() {
    try {
        const data = {
            name:     document.getElementById("name").value,
            phone:    document.getElementById("phone").value,
            email:    document.getElementById("email").value,
            password: document.getElementById("password").value
        };

        if (!validateForm(data)) return;

        // LOGIN API
        if (isLogin) {
            const response = await fetch(`${BASE_URL}/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: data.email, password: data.password })
            });
            const result = await response.json();
            if (!response.ok) { alert(result.message); return; }
            localStorage.setItem("token", result.token);
            alert(result.message);
            console.log(result);

        // REGISTER API
        } else {
            const response = await fetch(`${BASE_URL}/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });
            const result = await response.json();
            if (!response.ok) { alert(result.message); return; }
            alert(result.message);
            console.log(result);
            toggleForm();
        }

    } catch (error) {
        console.log(error);
        alert("Something went wrong");
    }
}
