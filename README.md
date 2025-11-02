# Ping Coming Soon Page

A modern and responsive "Coming Soon" page built using **HTML**, **CSS**, and **JavaScript**.  
The project mimics a product launch page that allows users to submit their email to get notified when the site goes live.

---

## 📁 Project Structure

```
project/
│
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Styles and responsive design
└── js/
    └── main.js         # Email validation script
```

---

## 🚀 Features

- 📱 **Fully Responsive Design** – Works on desktop, tablet, and mobile screens.
- 🎨 **Modern UI** – Clean and minimal design with centered content.
- ✉️ **Email Validation** – Basic JavaScript validation for empty or invalid emails.
- 🌈 **Hover Effects** – Smooth color transitions on social media icons and buttons.
- 🔔 **Error Messages** – Shows dynamic feedback below the form.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|-------------|----------|
| **HTML5** | Structure and content of the page |
| **CSS3** | Styling, layout, and media queries |
| **JavaScript (ES6)** | Form validation and dynamic message handling |
| **Google Fonts (Libre Franklin)** | Typography |
| **Font Awesome 6.5.0 (CDN)** | Social media icons |

---

## 🧩 Responsive Design

- Uses **Flexbox** for layout alignment.  
- Includes **media queries** for different screen sizes:
  - `max-width: 768px` → Adjusts form layout (button below input).
  - `min-width: 1024px` → Enlarges text and spacing for desktop.

---

## ⚙️ JavaScript Validation Logic

File: `main.js`
```js
function validation() {
  let email = document.getElementById("email").value;
  let result = document.getElementById("result");
  let input = document.getElementById("email");

  if (email == "") {
      result.innerHTML = "please enter your email";
      result.style.color = "red";
      input.style.border = "2px solid red";
      return false;
  } else if (email.indexOf("@", 3) == -1 || email.indexOf(".com") == -1) {
      result.innerHTML = "enter your email correctly";
      result.style.color = "red";
      input.style.border = "2px solid red";
      return false;
  } else {
      result.innerHTML = "Email is valid!";
      result.style.color = "green";
      input.style.border = "2px solid green";
      return true;
  }
}
```

---

## 📸 Layout Overview

- **Logo** at the top  
- **Main heading**: "We are launching soon!"  
- **Subtext**: "Subscribe and get notified"  
- **Email input + button** (with error message below)  
- **Illustration image** in the middle  
- **Social icons** at the bottom (Facebook, Twitter, Instagram)  
- **Copyright**

---

## 🧠 How to Run

1. Download or clone the repository.  
2. Place all files in the same directory structure shown above.  
3. Open `index.html` in your browser.  
4. Enter an email and test the validation message.

---

## 📄 License

This project is for educational and personal use.  
You can modify or expand it freely.

---

## ✨ Author

**Mahmoud Mostafa Abdul Aziz Ahmed**  
*Frontend Developer — Passionate about clean, responsive design.*
