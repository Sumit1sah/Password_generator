# 🔐 Password Generator

A clean, responsive, and feature-rich password generator built with vanilla **HTML**, **CSS**, and **JavaScript** — no frameworks, no dependencies.

---

## 🌐 Live Preview

> Open `index.html` directly in your browser — no server required.

---

## ✨ Features

- ⚡ **Instant Password Generation** — generates a random password based on your selected options
- 📏 **Adjustable Length** — slider to set password length from 8 to 40 characters
- 🔠 **Character Type Selection** — toggle any combination of:
  - Uppercase letters (A–Z)
  - Lowercase letters (a–z)
  - Numbers (0–9)
  - Special characters (`!@#$%^&*` etc.)
- 🛡️ **Password Strength Meter** — real-time entropy-based strength indicator (Weak / Fair / Strong / Very Strong)
- 📋 **One-Click Copy** — copies password to clipboard with a smooth toast notification
- 🌙 **Dark Mode** — toggle between light and dark themes
- 📱 **Responsive Design** — works seamlessly on desktop, tablet, and mobile

---

## 📁 Project Structure

```
password_generator/
├── index.html      # Main HTML structure
├── style.css       # Styling + dark mode + responsive layout
├── style.js        # Password logic, strength meter, dark mode toggle
└── image/
    └── icon.jpg    # App logo
```

---

## 🚀 Getting Started

1. **Clone or download** this repository:
   ```bash
   git clone https://github.com/Sumit1sah/password_generator.git
   ```

2. **Open** `index.html` in any modern browser:
   ```bash
   # Just double-click index.html, or:
   start index.html       # Windows
   open index.html        # macOS
   ```

No build steps. No npm install. It just works.

---

## 🧠 How It Works

### Password Generation
Builds a character pool based on selected checkboxes, then picks random characters from it using `Math.random()`.

### Strength Calculation
Uses **Shannon entropy** formula:

```
entropy = length × log₂(poolSize)
```

| Entropy       | Strength     |
|---------------|--------------|
| < 40 bits     | 🔴 Weak      |
| 40 – 59 bits  | 🟠 Fair      |
| 60 – 79 bits  | 🟢 Strong    |
| ≥ 80 bits     | ✅ Very Strong |

### Copy to Clipboard
Uses the modern `navigator.clipboard.writeText()` API with a toast notification on success.

---

## 🖼️ Screenshots

| Light Mode | Dark Mode |
|------------|-----------|
| ![light](image/icon.jpg) | 🌙 Toggle the dark mode button in the header |

---

## 🛠️ Built With

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure |
| CSS3 | Styling, dark mode, animations |
| JavaScript (ES6+) | Logic, DOM manipulation |
| [Font Awesome 4.7](https://fontawesome.com/) | Icons |

---

## 👤 Author

**Sumit Sah**

[![GitHub](https://img.shields.io/badge/GitHub-Sumit1sah-181717?logo=github)](https://github.com/Sumit1sah)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-sumit1sah-0A66C2?logo=linkedin)](https://www.linkedin.com/in/sumit1sah/)

---

## 📄 License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).
