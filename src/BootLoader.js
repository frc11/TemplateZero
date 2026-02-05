export class BootLoader {
    constructor(onComplete) {
        this.onComplete = onComplete;
        this.messages = [
            '> MOUNTING VOLUMES...',
            '> BYPASSING FIREWALL...',
            '> ACCESS GRANTED.'
        ];
        this.currentMessageIndex = 0;
        this.currentCharIndex = 0;
        this.container = null;
    }

    hasBooted() {
        return localStorage.getItem('zero-protocol-booted') === 'true';
    }

    markAsBooted() {
        localStorage.setItem('zero-protocol-booted', 'true');
    }

    createContainer() {
        const container = document.createElement('div');
        container.id = 'bootloader';
        container.className = 'fixed inset-0 z-50 bg-background flex items-center justify-center';
        container.innerHTML = `
      <div class="w-full max-w-2xl px-8">
        <div id="boot-terminal" class="space-y-2 text-primary font-mono text-lg"></div>
      </div>
    `;
        document.body.appendChild(container);
        this.container = container;
        this.terminal = document.getElementById('boot-terminal');
    }

    async typeMessage(message, delay = 30) {
        return new Promise((resolve) => {
            const line = document.createElement('div');
            line.className = 'text-primary/90';
            this.terminal.appendChild(line);

            let charIndex = 0;
            const typeChar = () => {
                if (charIndex < message.length) {
                    line.textContent += message[charIndex];
                    charIndex++;
                    setTimeout(typeChar, delay);
                } else {
                    resolve();
                }
            };
            typeChar();
        });
    }

    async flash() {
        return new Promise((resolve) => {
            // Create white flash overlay
            const flash = document.createElement('div');
            flash.className = 'fixed inset-0 z-[60] bg-white';
            document.body.appendChild(flash);

            // Remove flash after 100ms
            setTimeout(() => {
                flash.remove();
                resolve();
            }, 100);
        });
    }

    async animate() {
        // Type each message sequentially
        for (const message of this.messages) {
            await this.typeMessage(message);
            await new Promise(resolve => setTimeout(resolve, 150)); // Small pause between messages
        }

        // Wait a bit before flash
        await new Promise(resolve => setTimeout(resolve, 300));

        // Flash effect
        await this.flash();

        // Remove bootloader
        this.container.remove();

        // Mark as booted
        this.markAsBooted();

        // Call completion callback
        if (this.onComplete) {
            this.onComplete();
        }
    }

    async start() {
        // Check if already booted
        if (this.hasBooted()) {
            if (this.onComplete) {
                this.onComplete();
            }
            return;
        }

        // Create and animate bootloader
        this.createContainer();
        await this.animate();
    }

    // Reset for testing purposes
    static reset() {
        localStorage.removeItem('zero-protocol-booted');
    }
}
