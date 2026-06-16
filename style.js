function generatePassword() {
    const length = parseInt(document.querySelector(".length").value);
    const uppercase = document.getElementById("uppercase").checked;
    const lowercase = document.getElementById("lowercase").checked;
    const numbers = document.getElementById("numbers").checked;
    const special = document.getElementById("special").checked;

    let chars = "";
    if (uppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lowercase) chars += "abcdefghijklmnopqrstuvwxyz";
    if (numbers)   chars += "0123456789";
    if (special)   chars += "!@#$%^&*()_+[]{}|;:,.<>?";

    if (chars === "") {
        alert("Choose at least one option!");
        return;
    }

    let password = "";
    for (let i = 0; i < length; i++) {
        password += chars[Math.floor(Math.random() * chars.length)];
    }
    document.querySelector(".password").value = password;
    updateStrength();
}

function copyPassword() {
    const passwordField = document.querySelector(".password");
    if (!passwordField.value) {
        alert("Generate a password first!");
        return;
    }
    navigator.clipboard.writeText(passwordField.value).then(() => {
        const toast = document.getElementById("toast");
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 2000);
    });
}

function updateStrength() {
    const length = parseInt(document.querySelector(".length").value) || 0;
    let poolSize = 0;
    if (document.getElementById("uppercase").checked) poolSize += 26;
    if (document.getElementById("lowercase").checked) poolSize += 26;
    if (document.getElementById("numbers").checked)   poolSize += 10;
    if (document.getElementById("special").checked)   poolSize += 32;

    const entropy = poolSize > 0 ? length * Math.log2(poolSize) : 0;

    const fill = document.getElementById("strength-fill");
    const text = document.getElementById("strength-text");

    let label, color, pct;
    if (entropy === 0)       { label = "";        color = "#ccc";    pct = 0; }
    else if (entropy < 40)   { label = "Weak";    color = "#e74c3c"; pct = 25; }
    else if (entropy < 60)   { label = "Fair";    color = "#f39c12"; pct = 50; }
    else if (entropy < 80)   { label = "Strong";  color = "#2ecc71"; pct = 75; }
    else                     { label = "Very Strong"; color = "#27ae60"; pct = 100; }

    fill.style.width = pct + "%";
    fill.style.background = color;
    text.textContent = label;
    text.style.color = color;
}

function toggleDark() {
    document.body.classList.toggle("dark");
    const btn = document.getElementById("dark-toggle");
    btn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
}

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".option input").forEach(el => el.addEventListener("change", updateStrength));
    document.querySelector(".length").addEventListener("input", updateStrength);
    updateStrength();
});
