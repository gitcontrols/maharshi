document.addEventListener('DOMContentLoaded', () => {
    // Sticky Header
    const header = document.querySelector('header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    // Initial check in case page is already scrolled
    handleScroll();
    window.addEventListener('scroll', handleScroll);

    // Mobile Menu Toggle (Basic implementation)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            // For a simple implementation, we'll just toggle display or a class.
            // A more complex implementation would involve an off-canvas menu.
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'rgba(255, 255, 255, 0.95)';
                navLinks.style.padding = '1rem';
                navLinks.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
            }
        });
    }
    // Contact Form Submission Handler
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            
            if (nameInput.value && emailInput.value && messageInput.value) {
                // Show a modern premium success message
                const container = contactForm.parentElement;
                container.innerHTML = `
                    <div style="text-align: center; padding: 3rem 1.5rem; background: rgba(38, 101, 214, 0.05); border-radius: var(--radius-lg); border: 1px solid rgba(38, 101, 214, 0.2);">
                        <i data-lucide="check-circle" style="color: #10b981; width: 64px; height: 64px; margin-bottom: 1.5rem;"></i>
                        <h3 style="color: var(--color-primary-dark); margin-bottom: 0.5rem;">Thank You, ${nameInput.value}!</h3>
                        <p class="text-muted" style="margin-bottom: 1.5rem;">Your message has been successfully sent. Our advisor will reach out to you shortly at ${emailInput.value}.</p>
                        <button onclick="window.location.reload()" class="btn btn-primary">Send Another Message</button>
                    </div>
                `;
                lucide.createIcons();
            } else {
                alert('Please fill out all fields before sending.');
            }
        });
        
        // Fix the submit button behavior by ensuring form action or event trigger
        const submitBtn = contactForm.querySelector('button');
        if (submitBtn && submitBtn.type === 'button') {
            submitBtn.addEventListener('click', () => {
                contactForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
            });
        }
    }
});
