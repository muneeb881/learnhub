
// ============================
// Password Show / Hide
// ============================

const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const togglePassword = document.getElementById("togglePassword");
const toggleConfirm = document.getElementById("toggleConfirm");

// Password Eye

togglePassword.addEventListener("click", () => {

    if(password.type === "password"){

        password.type = "text";

        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");

    }else{

        password.type = "password";

        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");

    }

});

// Confirm Password Eye

toggleConfirm.addEventListener("click", () => {

    if(confirmPassword.type === "password"){

        confirmPassword.type = "text";

        toggleConfirm.classList.remove("fa-eye");
        toggleConfirm.classList.add("fa-eye-slash");

    }else{

        confirmPassword.type = "password";

        toggleConfirm.classList.remove("fa-eye-slash");
        toggleConfirm.classList.add("fa-eye");

    }

});

// ============================
// Form Validation
// ============================

const form = document.getElementById("signupForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    if(password.value !== confirmPassword.value){

        alert("❌ Passwords do not match!");
        return;

    }

    alert("🎉 Account Created Successfully!");
window.location.href = "index.html";
    form.reset();

    password.type = "password";
    confirmPassword.type = "password";

    togglePassword.classList.remove("fa-eye-slash");
    togglePassword.classList.add("fa-eye");

    toggleConfirm.classList.remove("fa-eye-slash");
    toggleConfirm.classList.add("fa-eye");

});