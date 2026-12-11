// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");

const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {

    nav.classList.toggle("open");

});


// CLOSE MENU AFTER CLICKING A LINK

nav.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

    });

});


// MARIO COIN COUNTER

const playerLabel = document.querySelector(".character-label");

const coinCount = document.getElementById("coin-count");

let coins = 0;

playerLabel.addEventListener("click", () => {

    coins++;

    coinCount.textContent = String(coins).padStart(3, "0");

    playerLabel.textContent = `PLAYER: HARSHITA +${coins} 🪙`;

});
