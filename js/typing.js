/* ============================================
   TYPING EFFECT — Hero tagline typewriter
   ============================================ */

var typingPhrases = [
    'Computer Engineering Student',
    'Robotics Enthusiast',
    'Embedded Systems Developer',
    'Computer Vision Explorer',
    'Problem Solver & Innovator',
];

var phraseIdx = 0;
var charIdx = 0;
var deleting = false;

function typeLoop() {
    var current = typingPhrases[phraseIdx];
    var el = document.getElementById('typedText');
    if (!el) return;

    if (deleting) {
        charIdx--;
        el.textContent = current.substring(0, charIdx);
    } else {
        charIdx++;
        el.textContent = current.substring(0, charIdx);
    }

    if (!deleting && charIdx === current.length) {
        setTimeout(function () { deleting = true; typeLoop(); }, 2200);
        return;
    }

    if (deleting && charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % typingPhrases.length;
    }

    setTimeout(typeLoop, deleting ? 40 : 90);
}

setTimeout(typeLoop, 1200);
