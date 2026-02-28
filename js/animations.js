/* ============================================
   ANIMATIONS — Counters, skill bars, reveal
   ============================================ */

// Counter animation for stat cards
function animateCounter(el) {
    var target = parseInt(el.dataset.target, 10);
    var current = 0;
    var step = Math.max(1, Math.ceil(target / 60));

    function tick() {
        current += step;
        if (current >= target) {
            el.textContent = target + '+';
            return;
        }
        el.textContent = current;
        requestAnimationFrame(tick);
    }
    tick();
}

var counterObserver = new IntersectionObserver(
    function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var num = entry.target.querySelector('.stat-number');
                if (num && num.textContent === '0') animateCounter(num);
            }
        });
    },
    { threshold: 0.4 }
);

document.querySelectorAll('.stat-card').forEach(function (card) {
    counterObserver.observe(card);
});

// Skill bars fill animation
var skillObserver = new IntersectionObserver(
    function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.skill-fill').forEach(function (bar) {
                    var w = bar.dataset.width;
                    setTimeout(function () { bar.style.width = w + '%'; }, 200);
                });
            }
        });
    },
    { threshold: 0.35 }
);

document.querySelectorAll('.skill-category').forEach(function (cat) {
    skillObserver.observe(cat);
});

// Reveal-on-scroll for sections
var revealObserver = new IntersectionObserver(
    function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    },
    { threshold: 0.08 }
);

document.querySelectorAll('.reveal').forEach(function (el) {
    revealObserver.observe(el);
});
