// Paints one canvas: it shows the strokes one by one and moves the brush.
function paintCanvas(canvas) {
    // Do nothing if this canvas is already being painted
    if (canvas.classList.contains("busy")) {
        return;
    }
    canvas.classList.add("busy");

    const strokes = canvas.querySelectorAll(".stroke");
    const brush = canvas.querySelector(".brush");

    // Clear the old painting first
    for (let i = 0; i < strokes.length; i++) {
        strokes[i].classList.remove("painted");
    }

    let step = 0;
    const timer = setInterval(function () {
        if (step < strokes.length) {
            strokes[step].classList.add("painted");
            strokes[step].appendChild(brush); // the brush moves to the new stroke
            step++;
        } else {
            clearInterval(timer);
            canvas.classList.remove("busy");
        }
    }, 450);
}

// Every painting paints itself once when the page opens (one after another)
const allCanvases = document.querySelectorAll(".canvas");
for (let i = 0; i < allCanvases.length; i++) {
    setTimeout(function () {
        paintCanvas(allCanvases[i]);
    }, i * 300);
}

// The big painting at the top repaints itself every 8 seconds
const bigCanvas = document.querySelector(".canvas.big");
if (bigCanvas !== null) {
    setInterval(function () {
        paintCanvas(bigCanvas);
    }, 8000);
}

// A card or course block paints its picture again on hover or tap
const paintables = document.querySelectorAll(".paintable");
for (let i = 0; i < paintables.length; i++) {
    paintables[i].addEventListener("mouseover", function (e) {
        paintCanvas(e.currentTarget.querySelector(".canvas"));
    });
    paintables[i].addEventListener("click", function (e) {
        paintCanvas(e.currentTarget.querySelector(".canvas"));
    });
}

// The headline word changes every 2 seconds (index % length loops the list)
const rotatingWord = document.getElementById("rotating-word");
const words = ["paint", "draw", "sketch", "create"];
let wordIndex = 0;
if (rotatingWord !== null) {
    setInterval(function () {
        wordIndex++;
        rotatingWord.textContent = words[wordIndex % words.length];
    }, 2000);
}

// Mobile menu button opens and closes the menu
const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu");
menuButton.addEventListener("click", function () {
    menu.classList.toggle("open");
});

// Contact form: show a thank you note when the form is sent
const contactForm = document.querySelector(".contact-form");
if (contactForm !== null) {
    contactForm.addEventListener("submit", function () {
        document.getElementById("form-note").textContent = "Thank you! Your email app will open so you can send your enquiry.";
    });
}
