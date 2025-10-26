/*
JavaScript for "Steel" One-Page Website
--------------------------------------
This file handles client-side interactivity:
1. Preloader fade-out.
2. Back-to-top button appearance/behavior.
3. Smooth scrolling for nav anchors and buttons.
4. Client-side contact form validation and simulated submission success.
*/

document.addEventListener('DOMContentLoaded', () => {

    /* --------------------
       1. Preloader Fade Out
       -------------------- */
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Use window.onload to ensure all resources (including images) are loaded,
        // but fall back to DOMContentLoaded + a slight delay for better UX on slow networks.
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('fade-out');
            }, 300); // 300ms delay after load
        });
    }

    /* --------------------
       2. Back-to-Top Button Logic
       -------------------- */
    const backToTopButton = document.getElementById('backToTop');
    const scrollThreshold = 300; // Pixels to scroll before button appears

    const toggleBackToTop = () => {
        if (window.scrollY > scrollThreshold) {
            backToTopButton.style.display = 'block';
        } else {
            backToTopButton.style.display = 'none';
        }
    };

    // Initial check and on-scroll listener
    toggleBackToTop();
    window.addEventListener('scroll', toggleBackToTop);

    /* --------------------
       3. Smooth Scroll to Anchors
       -------------------- */
    document.querySelectorAll('a.smooth-scroll[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });

            // For mobile: collapse the navbar after clicking an anchor
            const navbarCollapse = document.getElementById('navbarCollapse');
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                 // Check if the BS Collapse object exists before trying to hide
                 if(bsCollapse) {
                    bsCollapse.hide();
                 }
            }
        });
    });


    /* --------------------
       4. Contact Form Validation and Submission
       -------------------- */
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        
        let isValid = true;
        const formElements = this.querySelectorAll('input[required], textarea[required]');

        // Clear previous validation states
        formElements.forEach(el => {
            el.classList.remove('is-invalid');
            el.classList.remove('is-valid');
        });

        // Client-side validation loop
        formElements.forEach(el => {
            if (!el.value.trim()) {
                el.classList.add('is-invalid');
                isValid = false;
            } else if (el.type === 'email' && !validateEmail(el.value.trim())) {
                el.classList.add('is-invalid');
                isValid = false;
            } else {
                 el.classList.add('is-valid');
            }
        });

        if (isValid) {
            // SIMULATE FORM SUBMISSION SUCCESS
            // In a production environment, you would use fetch() or XMLHttpRequest here
            console.log('Form is valid. Simulating submission...');

            // Hide form, show success message
            contactForm.reset(); // Clear fields
            formElements.forEach(el => {
                el.classList.remove('is-valid'); // Remove green validation state
            });
            contactForm.style.display = 'none';
            successMessage.classList.remove('d-none');
            successMessage.setAttribute('role', 'alert');
            
            // Optionally, hide the success message after a few seconds and show form
            setTimeout(() => {
                successMessage.classList.add('d-none');
                contactForm.style.display = 'block';
            }, 5000);
        }
    });

    /**
     * Basic email validation function
     * @param {string} email
     * @returns {boolean}
     */
    function validateEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    /* --------------------
       5. Footer Dynamic Year
       -------------------- */
    const currentYearEl = document.getElementById('currentYear');
    if (currentYearEl) {
        currentYearEl.textContent = new Date().getFullYear();
    }
});