export class CustomCursor {
    constructor() {
        this.cursor = null;
        this.trails = [];
        this.maxTrails = 8;
        this.isClicking = false;
        this.mouseX = 0;
        this.mouseY = 0;
        this.init();
    }

    init() {
        this.createCursor();
        this.addEventListeners();
        this.animate();
    }

    createCursor() {
        // Main cursor container
        this.cursor = document.createElement('div');
        this.cursor.id = 'custom-cursor';
        this.cursor.className = 'fixed pointer-events-none z-[9999] transition-colors duration-100';
        this.cursor.style.left = '-100px';
        this.cursor.style.top = '-100px';

        // Create sniper crosshair design: [ + ]
        this.cursor.innerHTML = `
      <svg width="40" height="40" viewBox="0 0 40 40" class="cursor-svg">
        <!-- Center dot -->
        <circle cx="20" cy="20" r="1.5" fill="currentColor" class="cursor-center"/>
        
        <!-- Horizontal line -->
        <line x1="8" y1="20" x2="16" y2="20" stroke="currentColor" stroke-width="1.5" class="cursor-line"/>
        <line x1="24" y1="20" x2="32" y2="20" stroke="currentColor" stroke-width="1.5" class="cursor-line"/>
        
        <!-- Vertical line -->
        <line x1="20" y1="8" x2="20" y2="16" stroke="currentColor" stroke-width="1.5" class="cursor-line"/>
        <line x1="20" y1="24" x2="20" y2="32" stroke="currentColor" stroke-width="1.5" class="cursor-line"/>
        
        <!-- Corner brackets [ ] -->
        <path d="M 6 6 L 6 10" stroke="currentColor" stroke-width="1.5" class="cursor-bracket"/>
        <path d="M 6 6 L 10 6" stroke="currentColor" stroke-width="1.5" class="cursor-bracket"/>
        
        <path d="M 34 6 L 34 10" stroke="currentColor" stroke-width="1.5" class="cursor-bracket"/>
        <path d="M 34 6 L 30 6" stroke="currentColor" stroke-width="1.5" class="cursor-bracket"/>
        
        <path d="M 6 34 L 6 30" stroke="currentColor" stroke-width="1.5" class="cursor-bracket"/>
        <path d="M 6 34 L 10 34" stroke="currentColor" stroke-width="1.5" class="cursor-bracket"/>
        
        <path d="M 34 34 L 34 30" stroke="currentColor" stroke-width="1.5" class="cursor-bracket"/>
        <path d="M 34 34 L 30 34" stroke="currentColor" stroke-width="1.5" class="cursor-bracket"/>
      </svg>
    `;

        document.body.appendChild(this.cursor);
    }

    createTrail() {
        const trail = document.createElement('div');
        trail.className = 'fixed pointer-events-none z-[9998]';
        trail.innerHTML = this.cursor.innerHTML;
        trail.style.left = this.cursor.style.left;
        trail.style.top = this.cursor.style.top;
        trail.style.opacity = '0.4';

        document.body.appendChild(trail);
        this.trails.push({ element: trail, life: 1 });

        // Remove old trails
        if (this.trails.length > this.maxTrails) {
            const old = this.trails.shift();
            old.element.remove();
        }
    }

    addEventListeners() {
        // Track mouse position
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });

        // Click animation
        document.addEventListener('mousedown', () => {
            this.isClicking = true;
            this.cursor.style.color = '#ff0000'; // Red on click
            this.cursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
        });

        document.addEventListener('mouseup', () => {
            this.isClicking = false;
            this.cursor.style.color = '#00ff41'; // Back to green
            this.cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    }

    animate() {
        // Update cursor position
        this.cursor.style.left = `${this.mouseX}px`;
        this.cursor.style.top = `${this.mouseY}px`;
        this.cursor.style.transform = 'translate(-50%, -50%)';
        this.cursor.style.color = this.isClicking ? '#ff0000' : '#00ff41';

        // Create trail periodically (every few frames for ghosting effect)
        if (Math.random() < 0.3) {
            this.createTrail();
        }

        // Update trails (fade out)
        this.trails = this.trails.filter(trail => {
            trail.life -= 0.05;
            trail.element.style.opacity = trail.life * 0.4;

            if (trail.life <= 0) {
                trail.element.remove();
                return false;
            }
            return true;
        });

        requestAnimationFrame(() => this.animate());
    }

    destroy() {
        if (this.cursor) {
            this.cursor.remove();
        }
        this.trails.forEach(trail => trail.element.remove());
        this.trails = [];
    }
}
