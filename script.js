// Script for ESSU Arteche Extension Campus Website
document.addEventListener('DOMContentLoaded', function () {
    console.log('Script loaded successfully.');

    // Contact Form Handler
    const contactForm = document.getElementById('contactForm') || document.querySelector('.contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault(); // Prevent page reload

            // Get form field values
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const subjectInput = document.getElementById('subject');
            const messageInput = document.getElementById('message');

            const name = nameInput ? nameInput.value.trim() : '';
            const email = emailInput ? emailInput.value.trim() : '';
            const subject = subjectInput ? subjectInput.value.trim() : '';
            const message = messageInput ? messageInput.value.trim() : '';

            // Validation
            if (!name || !email || !subject || !message) {
                alert('Please fill out all required fields.');
                return;
            }

            // Simple Email format check
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // Success Alert
            alert(`Maraming salamat, ${name}!\n\nYour message regarding "${subject}" has been successfully sent.\nWe will respond to your email (${email}) shortly.`);

            // Reset form
            contactForm.reset();
        });
    }
});
