/* ============================================
   PARTICLES — Background particle generator
   ============================================ */

function createParticles(count) {
    count = count || 55;
    var container = document.querySelector('#particles-canvas');
    if (!container) return;

    for (var i = 0; i < count; i++) {
        var p = document.createElement('div');
        p.className = 'particle';
        p.style.left = (Math.random() * 100) + '%';
        p.style.top = (Math.random() * 100) + '%';
        p.style.animationDelay = (Math.random() * 22) + 's';
        p.style.animationDuration = (Math.random() * 12 + 16) + 's';
        container.appendChild(p);
    }
}

createParticles();
