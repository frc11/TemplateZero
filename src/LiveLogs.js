export class LiveLogs {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) {
            console.error(`Container with id "${containerId}" not found`);
            return;
        }

        this.logs = [];
        this.maxLogs = 50; // Keep last 50 logs
        this.updateInterval = null;

        // Attack types and descriptions
        this.attackTypes = [
            { type: 'SQL Injection', color: 'text-red-500' },
            { type: 'XSS Attack', color: 'text-red-500' },
            { type: 'DDoS Attack', color: 'text-red-500' },
            { type: 'Brute Force', color: 'text-red-500' },
            { type: 'Port Scan', color: 'text-yellow-500' },
            { type: 'Malware Upload', color: 'text-red-500' },
            { type: 'CSRF Token', color: 'text-red-500' },
            { type: 'Directory Traversal', color: 'text-red-500' },
            { type: 'Command Injection', color: 'text-red-500' },
            { type: 'Buffer Overflow', color: 'text-red-500' }
        ];

        this.locations = [
            'US-EAST', 'EU-WEST', 'ASIA-PAC', 'US-WEST', 'SA-NORTH',
            'EU-CENTRAL', 'ASIA-SOUTH', 'AU-SYDNEY', 'CA-CENTRAL', 'UK-LONDON'
        ];

        this.init();
    }

    init() {
        this.startLogging();
    }

    generateRandomIP() {
        return `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`;
    }

    generateTimestamp() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        const ms = String(now.getMilliseconds()).padStart(3, '0');
        return `${hours}:${minutes}:${seconds}.${ms}`;
    }

    generateLogEntry() {
        const attack = this.attackTypes[Math.floor(Math.random() * this.attackTypes.length)];
        const ip = this.generateRandomIP();
        const location = this.locations[Math.floor(Math.random() * this.locations.length)];
        const timestamp = this.generateTimestamp();
        const blocked = Math.random() > 0.2; // 80% blocked, 20% detected

        let message, color;
        if (blocked) {
            message = `[BLOCK] ${attack.type} attempt from ${ip} (${location})`;
            color = 'text-primary'; // Green for blocked
        } else {
            message = `[DETECT] Suspicious activity from ${ip} (${location})`;
            color = 'text-yellow-500'; // Yellow for detection
        }

        return {
            timestamp,
            message,
            color,
            id: Date.now() + Math.random()
        };
    }

    addLog(entry) {
        this.logs.push(entry);

        // Keep only last maxLogs
        if (this.logs.length > this.maxLogs) {
            this.logs.shift();
        }

        this.render();
    }

    render() {
        // Render logs from oldest to newest
        this.container.innerHTML = this.logs.map(log => `
      <div class="flex gap-2 text-xs font-mono mb-1">
        <span class="text-primary/50">${log.timestamp}</span>
        <span class="${log.color}">${log.message}</span>
      </div>
    `).join('');

        // Auto-scroll to bottom
        this.container.scrollTop = this.container.scrollHeight;
    }

    startLogging() {
        // Add logs at varying intervals (200-800ms) for realistic effect
        const addRandomLog = () => {
            this.addLog(this.generateLogEntry());

            // Random interval between 200-800ms
            const nextInterval = 200 + Math.random() * 600;
            setTimeout(addRandomLog, nextInterval);
        };

        // Start the logging
        addRandomLog();

        // Also add initial burst of logs
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                this.addLog(this.generateLogEntry());
            }, i * 100);
        }
    }

    stop() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
    }
}
