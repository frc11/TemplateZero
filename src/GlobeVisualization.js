import createGlobe from 'cobe';

export class GlobeVisualization {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            console.error(`Canvas with id "${canvasId}" not found`);
            return;
        }

        this.phi = 0;
        this.theta = 0;
        this.globe = null;
        this.isDragging = false;
        this.previousMouse = { x: 0, y: 0 };

        // Cyber attack arcs
        this.arcs = [];
        this.maxArcs = 5;

        this.init();
    }

    init() {
        this.setupInteraction();
        this.createGlobe();
        this.startArcGeneration();
    }

    setupInteraction() {
        // Mouse drag to rotate
        this.canvas.addEventListener('mousedown', (e) => {
            this.isDragging = true;
            this.previousMouse = { x: e.clientX, y: e.clientY };
        });

        window.addEventListener('mousemove', (e) => {
            if (this.isDragging) {
                const deltaX = e.clientX - this.previousMouse.x;
                const deltaY = e.clientY - this.previousMouse.y;

                this.phi += deltaX * 0.01;
                this.theta += deltaY * 0.01;

                this.previousMouse = { x: e.clientX, y: e.clientY };
            }
        });

        window.addEventListener('mouseup', () => {
            this.isDragging = false;
        });

        // Touch support for mobile
        this.canvas.addEventListener('touchstart', (e) => {
            this.isDragging = true;
            const touch = e.touches[0];
            this.previousMouse = { x: touch.clientX, y: touch.clientY };
        });

        window.addEventListener('touchmove', (e) => {
            if (this.isDragging && e.touches.length > 0) {
                const touch = e.touches[0];
                const deltaX = touch.clientX - this.previousMouse.x;
                const deltaY = touch.clientY - this.previousMouse.y;

                this.phi += deltaX * 0.01;
                this.theta += deltaY * 0.01;

                this.previousMouse = { x: touch.clientX, y: touch.clientY };
            }
        });

        window.addEventListener('touchend', () => {
            this.isDragging = false;
        });
    }

    createGlobe() {
        this.globe = createGlobe(this.canvas, {
            devicePixelRatio: 2,
            width: this.canvas.offsetWidth * 2,
            height: this.canvas.offsetHeight * 2,
            phi: 0,
            theta: 0.3,
            dark: 1,
            diffuse: 1.2,
            mapSamples: 16000,
            mapBrightness: 6,
            baseColor: [0.1, 0.1, 0.1], // Dark background
            markerColor: [0, 1, 0.25], // Matrix green for dots
            glowColor: [0, 0.5, 0.2],
            markers: [], // We'll use the map dots instead
            onRender: (state) => {
                // Update rotation
                if (!this.isDragging) {
                    this.phi += 0.003; // Auto-rotate slowly
                }
                state.phi = this.phi;
                state.theta = this.theta;

                // Update and render arcs
                this.updateArcs(state);
            }
        });
    }

    startArcGeneration() {
        // Generate arcs periodically
        setInterval(() => {
            if (this.arcs.length < this.maxArcs) {
                this.addArc();
            }
        }, 2000); // New arc every 2 seconds
    }

    addArc() {
        // Random start and end points (lat, lon in radians)
        const start = {
            lat: (Math.random() - 0.5) * Math.PI,
            lon: (Math.random() - 0.5) * Math.PI * 2
        };
        const end = {
            lat: (Math.random() - 0.5) * Math.PI,
            lon: (Math.random() - 0.5) * Math.PI * 2
        };

        this.arcs.push({
            start,
            end,
            progress: 0,
            speed: 0.01 + Math.random() * 0.02, // Random speed
            color: [0, 1, 0.25], // Green
            lifetime: 0,
            maxLifetime: 100 // Frames
        });
    }

    updateArcs(state) {
        // Update and filter arcs
        this.arcs = this.arcs.filter(arc => {
            arc.progress += arc.speed;
            arc.lifetime++;

            // Remove completed arcs
            if (arc.progress >= 1 || arc.lifetime > arc.maxLifetime) {
                return false;
            }

            // Draw arc
            this.drawArc(state, arc);
            return true;
        });
    }

    drawArc(state, arc) {
        const ctx = state.context;
        const { start, end, progress } = arc;

        // Interpolate position along the arc
        const lat = start.lat + (end.lat - start.lat) * progress;
        const lon = start.lon + (end.lon - start.lon) * progress;

        // Convert spherical to screen coordinates
        const r = state.width / 2;
        const x = r + r * Math.cos(lat) * Math.sin(lon + state.phi);
        const y = r + r * Math.sin(lat);

        // Draw glowing point
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 255, 65, ${1 - progress})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(0, 255, 65, 0.8)';
        ctx.fill();

        // Draw trail
        if (progress > 0.1) {
            const trailLat = start.lat + (end.lat - start.lat) * (progress - 0.1);
            const trailLon = start.lon + (end.lon - start.lon) * (progress - 0.1);
            const trailX = r + r * Math.cos(trailLat) * Math.sin(trailLon + state.phi);
            const trailY = r + r * Math.sin(trailLat);

            ctx.beginPath();
            ctx.moveTo(trailX, trailY);
            ctx.lineTo(x, y);
            ctx.strokeStyle = `rgba(0, 255, 65, ${0.5 * (1 - progress)})`;
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    }

    destroy() {
        if (this.globe) {
            this.globe.destroy();
        }
    }
}
