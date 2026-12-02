// Mobile navigation menu
const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu");
if (menuButton !== null && menu !== null) {
    menuButton.addEventListener("click", function () {
        menu.classList.toggle("open");
    });
}

// Course cards open a larger landscape-style course presentation
const courseButtons = document.querySelectorAll(".course-select");
const detailPanel = document.getElementById("course-detail");
const detailImage = document.getElementById("detail-image");
const detailCategory = document.getElementById("detail-category");
const detailTitle = document.getElementById("detail-title");
const detailDescription = document.getElementById("detail-description");
const closeDetail = document.getElementById("close-detail");

const courseDetails = {
    colour: { image: "images/colour-theory.jpg", category: "FOUNDATION COURSE", title: "Colour Theory and Design", description: "Understand how colours work, how they interact, and how to use them with confidence in your own artistic designs." },
    still: { image: "images/still-life.jpg", category: "CHARCOAL AND PASTEL", title: "Still Life Drawing", description: "Learn form, light and shadow from everyday objects. Explore composition, observation and the character of different materials." },
    figure: { image: "images/figure-drawing.jpg", category: "CHARCOAL, PEN AND INK", title: "Figure Drawing", description: "Study the human figure through gesture, proportion and expressive line, using charcoal, pen and ink." },
    landscape: { image: "images/landscape-painting.jpg", category: "OIL PAINTING", title: "Landscape Painting", description: "Explore skies, hills, light, depth, atmosphere and colour through landscape painting in oil." },
    portrait: { image: "images/portrait-painting.jpg", category: "OIL PAINTING", title: "Portrait Painting", description: "Explore portraiture through observation, form, tone and expression." },
    abstract: { image: "images/abstract-art.jpg", category: "CREATIVE PRACTICE", title: "Abstract and Interpretation", description: "Move beyond realism and express ideas, feeling and energy through shape, colour and composition." }
};

for (let i = 0; i < courseButtons.length; i++) {
    courseButtons[i].addEventListener("click", function () {
        const courseKey = courseButtons[i].getAttribute("data-course");
        const selectedCourse = courseDetails[courseKey];
        detailImage.src = selectedCourse.image;
        detailImage.alt = selectedCourse.title + " illustration";
        detailCategory.textContent = selectedCourse.category;
        detailTitle.textContent = selectedCourse.title;
        detailDescription.textContent = selectedCourse.description;
        detailPanel.classList.add("visible");
    });
}

if (closeDetail !== null) {
    closeDetail.addEventListener("click", function () {
        detailPanel.classList.remove("visible");
    });
}
