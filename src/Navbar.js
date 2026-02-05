export class Navbar {
    constructor() {
        this.navbar = null;
        this.coordsInterval = null;
        this.timeInterval = null;
        this.glitchInterval = null;
        this.init();
    }

    init() {
        this.createNavbar();
        this.startCoordinates();
        this.startClock();
        this.startGlitch();
    }

    createNavbar() {
        this.navbar = document.createElement('nav');
        this.navbar.className = 'fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-background/30 border-b border-primary/20';

        this.navbar.innerHTML = `
      <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <!-- Left: Logo -->
        <div class="flex items-center">
          <h1 id="nav-logo" class="text-2xl font-bold text-primary tracking-wider">ZERO</h1>
        </div>

        <!-- Center: Navigation Links -->
        <div class="flex items-center gap-6">
          <a href="#home" class="nav-link px-4 py-2 text-primary border border-primary/30 hover:bg-primary hover:text-background transition-all duration-200">
            [HOME]
          </a>
          <a href="#services" class="nav-link px-4 py-2 text-primary border border-primary/30 hover:bg-primary hover:text-background transition-all duration-200">
            [SERVICES]
          </a>
        </div>

        <!-- Right: Coordinates and Time -->
        <div class="flex items-center gap-6 text-sm">
          <div class="text-primary/70">
            <span id="nav-coords">LAT: 00.00 / LON: 00.00</span>
          </div>
          <div class="text-primary font-semibold">
            <span id="nav-time">00:00:00 UTC</span>
          </div>
        </div>
      </div>
    `;

        document.body.appendChild(this.navbar);
    }

    startCoordinates() {
        const coordsElement = document.getElementById('nav-coords');
        if (!coordsElement) return;

        const updateCoords = () => {
            // Generate random coordinates
            const lat = (Math.random() * 180 - 90).toFixed(2);
            const lon = (Math.random() * 360 - 180).toFixed(2);
            coordsElement.textContent = `LAT: ${lat} / LON: ${lon}`;
        };

        updateCoords();
        // Update coordinates rapidly (every 500ms)
        this.coordsInterval = setInterval(updateCoords, 500);
    }

    startClock() {
        const timeElement = document.getElementById('nav-time');
        if (!timeElement) return;

        const updateTime = () => {
            const now = new Date();
            const hours = String(now.getUTCHours()).padStart(2, '0');
            const minutes = String(now.getUTCMinutes()).padStart(2, '0');
            const seconds = String(now.getUTCSeconds()).padStart(2, '0');
            timeElement.textContent = `${hours}:${minutes}:${seconds} UTC`;
        };

        updateTime();
        // Update time every second
        this.timeInterval = setInterval(updateTime, 1000);
    }

    startGlitch() {
        const logo = document.getElementById('nav-logo');
        if (!logo) return;

        const glitchChars = ['Z', '3', 'Ƶ', 'Ζ', '2', 'Ž', 'Ż'];
        const originalText = 'ZERO';

        const glitch = () => {
            // Random chance to glitch (30% each check)
            if (Math.random() < 0.3) {
                // Replace random characters
                let glitched = originalText.split('').map(char => {
                    return Math.random() < 0.3 ? glitchChars[Math.floor(Math.random() * glitchChars.length)] : char;
                }).join('');

                logo.textContent = glitched;

                // Quick flicker effect
                logo.style.opacity = '0.5';
                setTimeout(() => {
                    logo.style.opacity = '1';
                    // Sometimes add a color shift
                    if (Math.random() < 0.5) {
                        logo.style.color = '#ff0000';
                        setTimeout(() => {
                            logo.style.color = '#00ff41';
                        }, 50);
                    }
                }, 50);

                // Restore original text after brief glitch
                setTimeout(() => {
                    logo.textContent = originalText;
                }, 100);
            }
        };

        // Check for glitch every 2-4 seconds (randomized)
        const scheduleNextGlitch = () => {
            const delay = 2000 + Math.random() * 2000;
            this.glitchInterval = setTimeout(() => {
                glitch();
                scheduleNextGlitch();
            }, delay);
        };

        scheduleNextGlitch();
    }

    destroy() {
        if (this.coordsInterval) clearInterval(this.coordsInterval);
        if (this.timeInterval) clearInterval(this.timeInterval);
        if (this.glitchInterval) clearTimeout(this.glitchInterval);
        if (this.navbar) this.navbar.remove();
    }
}
