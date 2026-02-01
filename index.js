document.querySelectorAll('a[data-target]').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.dataset.target);
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

const alertBox = document.querySelector(".alert-box");
const alertText = document.querySelector(".alert-text");
const btn = document.querySelector(".MyBtn");
const closebtn = document.querySelector(".close");
const input = document.querySelector(".name_");
const inputa = document.querySelector(".number");
const inputb = document.querySelector(".comment");

btn.addEventListener("click", function() {
    if (input.value === "" || inputa.value === "" || inputb.value === "") {
        alertText.innerText = "Please Fill the information.";
        alertBox.classList.add("show");
        input.value = "";
        inputa.value = "";
        inputb.value = "";
    } else {
        alertText.innerText = "Thanks for review";
        alertBox.classList.add("show");
        input.value = "";
        inputa.value = "";
        inputb.value = "";
    }

});

closebtn.addEventListener("click", function() {
    alertBox.classList.remove("show");
});

const sla = document.querySelector(".sk1");
const rlas = document.querySelector(".Right");
const llas = document.querySelector(".Left");

rlas.addEventListener("Click", function() {
    sla.classList.add("move");
});

const button = document.querySelector(".sm");
const hiddenBoxes = document.querySelectorAll(".hidden");

let expanded = false;

button.addEventListener("click", () => {
    expanded = !expanded;

    hiddenBoxes.forEach((box, i) => {
        setTimeout(() => {
            box.classList.toggle("visible", expanded);
            box.classList.toggle("hidden", !expanded);
        }, i * 120);
    });

    button.textContent = expanded ? "Show less" : "Show more";
});