/* SCROLL TO TOP BUTTON */

const topButton = document.createElement("button");
topButton.innerHTML = "↑";
topButton.id = "topBtn";
document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.bottom = "30px";
topButton.style.right = "30px";
topButton.style.width = "55px";
topButton.style.height = "55px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#ef4444";
topButton.style.color = "white";
topButton.style.fontSize = "24px";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.boxShadow = "0 5px 20px rgba(0,0,0,.4)";
topButton.style.zIndex = "999";

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* NAVBAR SHADOW */

const header = document.querySelector("header");
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 8px 30px rgba(0,0,0,.5)";
    } else {
        header.style.boxShadow = "none";
    }
});

/* FADE IN ANIMATION */

const cards = document.querySelectorAll(".card");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0px)";
        }
    });
});

cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(60px)";
    card.style.transition = "1s";
    observer.observe(card);
});

/* CONTACT FORM VALIDATION */

const form = document.getElementById("contactForm");
if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let subject = document.getElementById("subject").value.trim();
        let message = document.getElementById("message").value.trim();
        let output = document.getElementById("formMessage");

        if (name === "" || email === "" || subject === "" || message === "") {
            output.style.color = "red";
            output.innerHTML = "Please fill all fields.";
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            output.style.color = "orange";
            output.innerHTML = "Please enter a valid email address.";
            return;
        }

        output.style.color = "lime";
        output.innerHTML = "✅ Your message has been sent successfully!";
        form.reset();
    });
}

/* MOBILE MENU TOGGLE */

const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".nav-links");
const menuIcon = menuToggle.querySelector("i");

menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
    if (mobileMenu.classList.contains("active")) {
        menuIcon.classList.replace("fa-bars", "fa-xmark");
    } else {
        menuIcon.classList.replace("fa-xmark", "fa-bars");
    }
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
        menuIcon.classList.replace("fa-xmark", "fa-bars");
    });
});

/* BMI CALCULATOR */

function calculateBMI() {
    let height = document.getElementById("height").value;
    let weight = document.getElementById("weight").value;
    let result = document.getElementById("result");

    if (height === "" || weight === "") {
        result.innerHTML = "Please enter height and weight.";
        result.style.color = "yellow";
        return;
    }

    height = height / 100;
    let bmi = (weight / (height * height)).toFixed(1);
    let status = "";

    if (bmi < 18.5) {
        status = "Underweight";
        result.style.background = "#3b82f6";
    } else if (bmi < 25) {
        status = "Normal Weight";
        result.style.background = "#22c55e";
    } else if (bmi < 30) {
        status = "Overweight";
        result.style.background = "#f59e0b";
    } else {
        status = "Obese";
        result.style.background = "#ef4444";
    }

    result.innerHTML = "Your BMI : <strong>" + bmi + "</strong><br>" + status;
}