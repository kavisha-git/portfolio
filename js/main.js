/* ============================================
   MAIN — Loading screen, scroll-to-top, resume
   ============================================ */

// Loading screen dismiss
window.addEventListener('load', function () {
    setTimeout(function () {
        var loader = document.getElementById('loadingScreen');
        if (loader) loader.classList.add('hidden');
    }, 800);
});

// Scroll-to-top button visibility
var scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', function () {
    if (window.scrollY > 600) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
}, { passive: true });

scrollTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Resume download placeholder
var downloadBtn = document.getElementById('downloadResume');
if (downloadBtn) {
    downloadBtn.addEventListener('click', function (e) {
        e.preventDefault();
        alert('Resume download — link your actual resume PDF here!\n\nReplace the href with the path to your resume file.');
        // Example: window.open('resume.pdf', '_blank');
    });
}
