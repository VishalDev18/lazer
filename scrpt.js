// Example: Simple form submit alert
document.getElementById('contactForm')?.addEventListener('submit', function(e){
    e.preventDefault();
    alert('Message sent! Thank you for contacting us.');
    this.reset();
});
    