document.addEventListener('DOMContentLoaded', function () {
    
    // 1. Scroll Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    // 2. Header Scroll Effect
    const header = document.querySelector('.site-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Mobile Navigation
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !isExpanded);
            navLinks.classList.toggle('active');
        });
    }

    // 4. Contact Form Handling (Preserved & Enhanced)
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            const formData = new FormData(contactForm);
            
            // Simulate button loading state
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = btn.textContent;
            btn.textContent = 'Sending...';
            btn.disabled = true;

            // Use the action from the form (user handles this part) OR demo success
            const action = contactForm.action;
            
            // For demo purposes if action is '#' or empty
            if (action === '#' || !action) {
                setTimeout(() => {
                    btn.textContent = 'Message Sent!';
                    btn.style.backgroundColor = '#10b981'; // Green
                    if(formStatus) {
                        formStatus.textContent = "Thanks! I'll be in touch.";
                        formStatus.style.color = '#10b981';
                    }
                    contactForm.reset();
                    setTimeout(() => {
                        btn.textContent = originalBtnText;
                        btn.disabled = false;
                        btn.style.backgroundColor = '';
                    }, 3000);
                }, 1500);
                return;
            }

            // Real fetch if action is present
            fetch(action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            }).then(response => {
                if (response.ok) {
                    contactForm.reset();
                    if (formStatus) {
                        formStatus.textContent = "Thanks for your message! I'll get back to you soon.";
                        formStatus.style.color = '#10b981';
                    }
                } else {
                    response.json().then(data => {
                        if (Object.hasOwn(data, 'errors')) {
                            if (formStatus) formStatus.textContent = data["errors"].map(error => error["message"]).join(", ");
                        } else {
                            if (formStatus) formStatus.textContent = "Oops! There was a problem submitting your form.";
                        }
                        if (formStatus) formStatus.style.color = '#ef4444';
                    })
                }
            }).catch(error => {
                if (formStatus) formStatus.textContent = "Oops! There was a problem submitting your form.";
                if (formStatus) formStatus.style.color = '#ef4444';
            }).finally(() => {
                 btn.textContent = originalBtnText;
                 btn.disabled = false;
            });
        });
    }
});