// VHS/CRT Effect Initialization
document.addEventListener('DOMContentLoaded', function() {
    // Create VHS overlay elements
    const vhsOverlay = document.createElement('div');
    vhsOverlay.className = 'vhs-overlay';
    
    const scanlines = document.createElement('div');
    scanlines.className = 'scanlines';
    
    const colorBleed = document.createElement('div');
    colorBleed.className = 'color-bleed';
    
    // Add CRT class to body for global effects
    document.body.classList.add('crt');
    
    // Append effect elements to body
    document.body.appendChild(vhsOverlay);
    document.body.appendChild(scanlines);
    document.body.appendChild(colorBleed);
    
    // Add glitch effect to elements with 'glitch-effect' class
    const glitchElements = document.querySelectorAll('.glitch-effect');
    glitchElements.forEach(el => {
        el.style.animationDuration = (Math.random() * 5 + 5) + 's';
    });
    
    // Add random glitch effect to elements periodically
    setInterval(() => {
        const elements = document.querySelectorAll('h1, h2, h3, p, a, button');
        const randomElement = elements[Math.floor(Math.random() * elements.length)];
        if (randomElement) {
            randomElement.classList.add('glitch-effect');
            setTimeout(() => {
                randomElement.classList.remove('glitch-effect');
            }, 200);
        }
    }, 3000);
});
