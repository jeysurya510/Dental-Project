
// current year
document.getElementById("yr").textContent = new Date().getFullYear();

// phone menu toggle
const menuButton = document.getElementById("hamburger");
const navigationMenu = document.getElementById("menu");

menuButton.addEventListener("click", function() {
    if (navigationMenu.style.display === "flex") {
        navigationMenu.style.display = "none";
    } else {
        navigationMenu.style.display = "flex";
    }
});

// FAQ
const faqQuestions = document.querySelectorAll('.faq-q');

faqQuestions.forEach(function(question) {
    question.addEventListener("click", function() {

        const answer = this.nextElementSibling;
        
 
        const isOpen = answer.style.display === "block";
        

        document.querySelectorAll('.faq-a').forEach(function(ans) {
            ans.style.display = "none";
        });
        

        if (isOpen) {
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }
    });
});

// auto scroll
const testimonialSlider = document.getElementById('slider');

if (testimonialSlider) {
    let scrollPosition = 0;
    
    setInterval(function() {

        scrollPosition += 330;
        

        if (scrollPosition > testimonialSlider.scrollWidth - testimonialSlider.clientWidth) {
            scrollPosition = 0;
        }
        

        testimonialSlider.scrollTo({
            left: scrollPosition,
            behavior: "smooth"
        });
    }, 3500);
}

const contactForm = document.getElementById("leadForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
        const nameInput = this.querySelector('input[type="text"]');
        const phoneInput = this.querySelector('input[type="tel"]');
        const consentCheckbox = this.querySelector('input[type="checkbox"]');
        if (!nameInput.value || !phoneInput.value) {
            alert("Please fill in all fields");
            return;
        }
        
        if (!consentCheckbox.checked) {
            alert("Please agree to terms and conditions");
            return;
        }
        alert("Thank you! We will contact you soon.");
        this.reset();
    });
}