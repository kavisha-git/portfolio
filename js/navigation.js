/* ============================================
   NAVIGATION — Scroll effect, smooth scroll,
   active link, mobile drawer
   ============================================ */

// Smooth scrolling for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Navbar shrink on scroll
var navbar = document.getElementById('navbar');

function handleNavScroll() {
    if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}
window.addEventListener('scroll', handleNavScroll, { passive: true });

// Active nav-link highlight based on scroll position
var navLinksAll = document.querySelectorAll('.nav-links a');
var sectionsList = document.querySelectorAll('section[id]');

function highlightActiveLink() {
    var scrollY = window.scrollY + 200;
    sectionsList.forEach(function (sec) {
        var top = sec.offsetTop;
        var height = sec.offsetHeight;
        var id = sec.getAttribute('id');
        if (scrollY >= top && scrollY < top + height) {
            navLinksAll.forEach(function (a) { a.classList.remove('active'); });
            var active = document.querySelector('.nav-links a[href="#' + id + '"]');
            if (active) active.classList.add('active');
        }
    });
}
window.addEventListener('scroll', highlightActiveLink, { passive: true });

// Mobile drawer toggle
var hamburger = document.getElementById('hamburger');
var mobileDrawer = document.getElementById('mobileDrawer');
var drawerOverlay = document.getElementById('drawerOverlay');

function toggleDrawer() {
    hamburger.classList.toggle('open');
    mobileDrawer.classList.toggle('open');
    drawerOverlay.classList.toggle('visible');
}

function closeDrawer() {
    hamburger.classList.remove('open');
    mobileDrawer.classList.remove('open');
    drawerOverlay.classList.remove('visible');
}

hamburger.addEventListener('click', toggleDrawer);
drawerOverlay.addEventListener('click', closeDrawer);

document.querySelectorAll('.mobile-drawer a').forEach(function (link) {
    link.addEventListener('click', closeDrawer);
});
