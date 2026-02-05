export class ScrambleText {
    constructor(element, finalText, options = {}) {
        this.element = element;
        this.finalText = finalText;
        this.scrambleChars = '#!?@&*%$';
        this.frameRequest = null;

        // Options
        this.duration = options.duration || 2000; // Total animation duration
        this.scrambleSpeed = options.scrambleSpeed || 50; // ms per frame
        this.RevealDelay = options.revealDelay || 0; // Delay before starting

        this.currentText = '';
        this.frame = 0;
    }

    // Get random scramble character
    randomChar() {
        return this.scrambleChars[Math.floor(Math.random() * this.scrambleChars.length)];
    }

    // Start the scramble animation
    async start() {
        // Wait for reveal delay if specified
        if (this.RevealDelay > 0) {
            await new Promise(resolve => setTimeout(resolve, this.RevealDelay));
        }

        return new Promise((resolve) => {
            const startTime = Date.now();
            const chars = this.finalText.split('');
            const totalFrames = Math.floor(this.duration / this.scrambleSpeed);

            const animate = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / this.duration, 1);

                // Calculate how many characters should be revealed
                const revealedCount = Math.floor(progress * chars.length);

                // Build the current frame text
                let frameText = '';
                for (let i = 0; i < chars.length; i++) {
                    if (i < revealedCount) {
                        // Already revealed - show correct character
                        frameText += chars[i];
                    } else if (chars[i] === ' ') {
                        // Keep spaces as spaces
                        frameText += ' ';
                    } else {
                        // Not yet revealed - show random scramble character
                        frameText += this.randomChar();
                    }
                }

                this.element.textContent = frameText;

                // Continue animation or finish
                if (progress < 1) {
                    this.frameRequest = setTimeout(animate, this.scrambleSpeed);
                } else {
                    // Ensure final text is set correctly
                    this.element.textContent = this.finalText;
                    resolve();
                }
            };

            animate();
        });
    }

    // Stop the animation
    stop() {
        if (this.frameRequest) {
            clearTimeout(this.frameRequest);
        }
        this.element.textContent = this.finalText;
    }
}
