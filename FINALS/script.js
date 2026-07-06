document.addEventListener('DOMContentLoaded', () => {
    
    // --- Theme Toggle Implementation ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    // Check local storage for persistent user preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'dark') {
            themeToggleBtn.textContent = 'Light Mode';
        }
    }

    themeToggleBtn.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        
        if (theme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeToggleBtn.textContent = 'Dark Mode';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggleBtn.textContent = 'Light Mode';
        }
    });

// ===== Dynamic Navigation Highlight =====

const homeLink = document.getElementById("nav-home");
const projectsLink = document.getElementById("nav-projects");

const homeSection = document.getElementById("home");
const projectsSection = document.getElementById("projects");

if (homeLink && projectsLink && homeSection && projectsSection) {

    function updateNavHighlight() {

        const projectsTop = projectsSection.getBoundingClientRect().top;

        if (projectsTop <= 150) {
            homeLink.classList.remove("active");
            projectsLink.classList.add("active");
        } else {
            projectsLink.classList.remove("active");
            homeLink.classList.add("active");
        }
    }

    updateNavHighlight();

    window.addEventListener("scroll", updateNavHighlight);

}


    // --- Lightbox Implementation ---
    // 💡 Bound to the window object so your inline HTML onclick triggers can access them safely
    window.openLightbox = function(imageSrc) {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        
        lightboxImg.src = imageSrc;
        lightbox.style.display = 'flex';

        // Small timeout creates a smooth zoom effect
        setTimeout(() => {
            lightboxImg.style.transform = 'scale(1)';
        }, 10);
    }

    // 💡 FIXED: Re-attached to the window object so your click triggers can access it globally again
    window.closeLightbox = function() {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        
        lightboxImg.style.transform = 'scale(0.95)';
        lightbox.style.display = 'none';
    }

    // --- Contact Form Validation Implementation ---
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', (event) => {
        // Stop default browser behavior
        event.preventDefault();

        // Target Form Elements
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');

        // Target Error Messages
        const nameError = document.getElementById('name-error');
        const emailError = document.getElementById('email-error');
        const messageError = document.getElementById('message-error');

        let isValid = true;

        // Name Check
        if (nameInput.value.trim() === "") {
            nameError.style.display = 'block';
            nameInput.style.borderColor = '#dc3545';
            isValid = false;
        } else {
            nameError.style.display = 'none';
            nameInput.style.borderColor = '';
        }

        // Email Regular Expression Validation
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!emailInput.value.match(emailPattern)) {
            emailError.style.display = 'block';
            emailInput.style.borderColor = '#dc3545';
            isValid = false;
        } else {
            emailError.style.display = 'none';
            emailInput.style.borderColor = '';
        }

        // Message Check
        if (messageInput.value.trim() === "") {
            messageError.style.display = 'block';
            messageInput.style.borderColor = '#dc3545';
            isValid = false;
        } else {
            messageError.style.display = 'none';
            messageInput.style.borderColor = '';
        }

        // Form Success Handling
        if (isValid) {
            alert(`Thank you, ${nameInput.value.trim()}! Your message has been sent successfully.`);
            
            // Clear input fields safely
            contactForm.reset();
        }
    });
});