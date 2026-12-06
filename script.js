document.addEventListener("DOMContentLoaded", function() {

    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");

    navToggle.addEventListener("click", function() {
        if (navMenu.style.display === "flex") {
            navMenu.style.display = "";
        } else {
            navMenu.style.display = "flex";
        }
    });

    const rsvpButtons = document.querySelectorAll(".rsvp-btn");

    for (let i = 0; i < rsvpButtons.length; i++) {
        rsvpButtons[i].addEventListener("click", function() {
            this.textContent = "ВЫ ЗАПИСАНЫ ✓";
            this.style.backgroundColor = "#5f8274";
            alert("Вы успешно записались на онлайн-встречу Superbloom!");
        });
    }

    const signupBtn = document.getElementById("signup-btn");

    signupBtn.addEventListener("click", function(event) {
        event.preventDefault();
        let userEmail = prompt("Введите ваш email, чтобы подобрать специалиста:", "");
        if (userEmail !== null && userEmail.trim() !== "") {
            alert("Спасибо! Мы отправили приветственное руководство на " + userEmail);
        }
    });

    const loginBtn = document.getElementById("login-btn");

    if (loginBtn) {
        loginBtn.addEventListener("click", function(event) {
            event.preventDefault();
            let login = prompt("Введите ваш логин или email:", "");
            if (login !== null && login.trim() !== "") {
                let password = prompt("Введите пароль:", "");
                if (password !== null && password.trim() !== "") {
                    alert("Добро пожаловать, " + login + "! Вы успешно вошли в личный кабинет.");
                }
            }
        });
    }

});
