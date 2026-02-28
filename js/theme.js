/* ============================================
   THEME — Dark / Light toggle with persistence
   ============================================ */

var themeToggleBtn = document.getElementById('themeToggle');
var themeIcon = document.getElementById('themeIcon');
var htmlEl = document.documentElement;

// Load saved theme
var savedTheme = localStorage.getItem('theme') || 'dark';
htmlEl.setAttribute('data-theme', savedTheme);

if (savedTheme === 'light') {
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
}

themeToggleBtn.addEventListener('click', function () {
    var current = htmlEl.getAttribute('data-theme');
    var next = current === 'dark' ? 'light' : 'dark';

    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);

    if (next === 'light') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
});
