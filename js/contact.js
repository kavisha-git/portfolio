/* ============================================
   CONTACT FORM — EmailJS integration
   ============================================ */

// Replace these with your actual EmailJS credentials
// Sign up at: https://www.emailjs.com/
var EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
var EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
var EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';

// Initialise EmailJS
if (typeof emailjs !== 'undefined') {
    emailjs.init(EMAILJS_PUBLIC_KEY);
}

var contactForm = document.getElementById('contactForm');
var submitBtn = document.getElementById('submitBtn');
var formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var subject = document.getElementById('subject').value;
    var message = document.getElementById('message').value;

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    formStatus.style.display = 'none';
    formStatus.className = 'form-status';

    var params = {
        from_name: name,
        from_email: email,
        subject: subject,
        message: message,
        to_name: 'Kavisha Rashmika Kalhara',
    };

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params)
        .then(function () {
            formStatus.textContent = 'Thank you, ' + name + '! Your message has been sent. I\'ll get back to you at ' + email + ' soon.';
            formStatus.className = 'form-status success';
            contactForm.reset();
        })
        .catch(function () {
            formStatus.textContent = 'Oops! Something went wrong. Please try again or email me directly at kavisha@eng.pdn.ac.lk';
            formStatus.className = 'form-status error';
        })
        .finally(function () {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            setTimeout(function () {
                formStatus.style.display = 'none';
                formStatus.className = 'form-status';
            }, 6000);
        });
});
