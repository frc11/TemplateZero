export class MatrixBackground {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.columns = 0;
        this.drops = [];
        this.animationId = null;
        this.isVisible = true;
        this.observer = null;

        // Character sets: Japanese katakana + some kanji + binary
        this.characters = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ01';

        this.init();
    }

    init() {
        this.createCanvas();
        this.setupColumns();
        this.setupIntersectionObserver();
        this.animate();
    }

    createCanvas() {
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'matrix-bg';
        this.canvas.className = 'fixed inset-0 z-[-1] pointer-events-none';
        this.canvas.style.opacity = '0.2'; // Very subtle, won't interfere with reading

        this.ctx = this.canvas.getContext('2d');

        // Set canvas size
        this.resize();
        window.addEventListener('resize', () => this.resize());

        document.body.appendChild(this.canvas);
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.setupColumns();
    }

    setupColumns() {
        const fontSize = 14;
        this.columns = Math.floor(this.canvas.width / fontSize);

        // Initialize drops array (one per column)
        this.drops = [];
        for (let i = 0; i < this.columns; i++) {
            // Random starting position
            this.drops[i] = Math.random() * -100;
        }
    }

    setupIntersectionObserver() {
        // Pause animation when canvas is not visible
        this.observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    this.isVisible = entry.isIntersecting;
                    if (this.isVisible && !this.animationId) {
                        this.animate();
                    }
                });
            },
            { threshold: 0 }
        );

        this.observer.observe(this.canvas);
    }

    draw() {
        if (!this.isVisible) return;

        const fontSize = 14;

        // Fade effect: draw semi-transparent black over the canvas
        this.ctx.fillStyle = 'rgba(3, 3, 3, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Set text properties
        this.ctx.fillStyle = '#00ff41'; // Matrix green
        this.ctx.font = `${fontSize}px monospace`;

        // Draw characters
        for (let i = 0; i < this.drops.length; i++) {
            // Random character from the set
            const char = this.characters[Math.floor(Math.random() * this.characters.length)];

            // Draw the character
            const x = i * fontSize;
            const y = this.drops[i] * fontSize;

            this.ctx.fillText(char, x, y);

            // Move drop down
            this.drops[i]++;

            // Reset drop to top randomly
            if (y > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }
        }
    }

    animate() {
        this.draw();

        if (this.isVisible) {
            this.animationId = requestAnimationFrame(() => this.animate());
        } else {
            this.animationId = null;
        }
    }

    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        if (this.observer) {
            this.observer.disconnect();
        }
        if (this.canvas) {
            this.canvas.remove();
        }
        window.removeEventListener('resize', () => this.resize());
    }
}
