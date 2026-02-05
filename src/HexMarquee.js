export class HexMarquee {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) {
            console.error(`Container with id "${containerId}" not found`);
            return;
        }

        this.hexString = '';
        this.init();
    }

    init() {
        this.generateHexString();
        this.render();
    }

    generateHexString() {
        // Generate a long string of random hex codes
        // Enough to cover wide screens multiple times
        const hexCodes = [];
        for (let i = 0; i < 100; i++) {
            const hex = '0x' + Math.floor(Math.random() * 255).toString(16).toUpperCase().padStart(2, '0');
            hexCodes.push(hex);
        }
        this.hexString = hexCodes.join(' ');
    }

    render() {
        // Create the scrolling content wrapper
        // We duplicate the content to ensure smooth infinity scroll
        const content = `
      <div class="marquee-track flex gap-4 whitespace-nowrap py-2 font-mono font-bold text-lg select-none">
        <span class="marquee-content">${this.hexString}</span>
        <span class="marquee-content">${this.hexString}</span>
        <span class="marquee-content">${this.hexString}</span>
        <span class="marquee-content">${this.hexString}</span>
      </div>
    `;

        this.container.innerHTML = content;

        // Apply styles to container
        this.container.classList.add('bg-primary', 'text-black', 'overflow-hidden', 'w-full', 'border-y-2', 'border-black');
    }
}
