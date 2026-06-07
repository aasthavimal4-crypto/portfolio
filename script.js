/**
 * Aastha Vimal Portfolio JavaScript Logic
 */

document.addEventListener('DOMContentLoaded', () => {

    /* --- Mobile Navigation Menu --- */
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Toggle body scroll locking when menu is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close menu when links are clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }


    /* --- Typing Animation for Subtitle --- */
    const typingTextElement = document.getElementById('typing-text');
    const words = ["Developer", "Problem Solver", "Tech Innovator"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Delete characters
            typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            // Write characters
            typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 150; // Normal typing speed
        }

        // Word completed
        if (!isDeleting && charIndex === currentWord.length) {
            // Wait at the end of word
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            // Move to next word
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Small break before typing next word
        }

        setTimeout(type, typingSpeed);
    }

    if (typingTextElement) {
        type();
    }


    /* --- Active Navigation Link Indicator on Scroll --- */
    const sections = document.querySelectorAll('section');
    
    // Config intersection observer
    const observerOptions = {
        root: null, // Viewport
        rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the active middle band
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
                
                if (activeLink) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });


    /* --- Form Validation and Feedback --- */
    const contactForm = document.getElementById('contact-form');
    const statusMsg = document.getElementById('form-status-msg');

    if (contactForm) {
        const inputs = contactForm.querySelectorAll('.form-input');
        
        // Clear invalid classes on input
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (input.value.trim() !== '') {
                    input.classList.remove('invalid');
                }
            });
            input.addEventListener('blur', () => {
                validateInput(input);
            });
        });

        function validateInput(input) {
            let isValid = true;
            
            // Empty check
            if (input.value.trim() === '') {
                input.classList.add('invalid');
                isValid = false;
            } else {
                input.classList.remove('invalid');
            }

            // Email check
            if (input.type === 'email' && input.value.trim() !== '') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value.trim())) {
                    input.classList.add('invalid');
                    isValid = false;
                }
            }

            return isValid;
        }

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let formIsValid = true;
            inputs.forEach(input => {
                if (!validateInput(input)) {
                    formIsValid = false;
                }
            });

            if (!formIsValid) {
                showStatus('Please correct the highlighted errors before submitting.', 'error');
                return;
            }

            // Simulated form submission (Loading state)
            const submitBtn = document.getElementById('form-submit-btn');
            const btnSpan = submitBtn.querySelector('span');
            const originalText = btnSpan.textContent;
            
            btnSpan.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                showStatus('Thank you! Your message has been sent successfully.', 'success');
                contactForm.reset();
                
                // Clear any lingering active floating labels
                inputs.forEach(input => input.classList.remove('invalid'));
                
                btnSpan.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });

        function showStatus(message, type) {
            statusMsg.textContent = message;
            statusMsg.className = `form-status-msg ${type}`;
            statusMsg.style.display = 'block';

            // Automatically hide success messages after 5 seconds
            if (type === 'success') {
                setTimeout(() => {
                    statusMsg.style.display = 'none';
                }, 5000);
            }
        }
    }
});
