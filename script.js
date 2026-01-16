// script.js

const toggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation-menu");
const links = document.querySelectorAll(".nav-link");

toggle.addEventListener("click", () => {
  navigation.classList.toggle("active");
});

// cerrar menú al tocar una opción
links.forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("active");
  });
});
