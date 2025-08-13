const sectionHeader = document.querySelector('.section-header');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');


const backgrounds = [
    "url('images/headphones_hero_1.jpg')",
    "url('images/headphones_hero_2.jpg')"
];

let currentIndex = 0;
let sliderInterval;

function updateBackground(index) {
    sectionHeader.style.backgroundImage = backgrounds[index];
}
function startAutoSlide() {
    sliderInterval = setInterval( () => {
        currentIndex = (currentIndex + 1) % backgrounds.length;
        updateBackground(currentIndex);
    }, 5000);
}

nextBtn.addEventListener('click', () => {
    clearInterval(sliderInterval);
    currentIndex = (currentIndex + 1) % backgrounds.length;
     updateBackground(currentIndex);
     startAutoSlide();
});

prevBtnBtn.addEventListener('click', () => {
    clearInterval(sliderInterval);
    currentIndex = (currentIndex - 1 + backgrounds.length) % backgrounds.length;
     updateBackground(currentIndex);
     startAutoSlide();
});

updateBackground(currentIndex);
startAutoSlide();




document.getElementById("myForm").addEventListener("submit", function(event) {
    

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let errorMsg = document.getElementById("errorMsg");

    errorMsg.textContent = "";

    if (name === "") {
        errorMsg.textContent = "Name is required";
        return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        errorMsg.textContent = "Please enter a valid email address.";
        return;
    }
    alert("Form submitted successfully!");
    
});