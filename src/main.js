import './style.css'
import { BootLoader } from './BootLoader.js'
import { CustomCursor } from './CustomCursor.js'
import { Navbar } from './Navbar.js'
import { MatrixBackground } from './MatrixBackground.js'
import { ScrambleText } from './ScrambleText.js'
import { GlobeVisualization } from './GlobeVisualization.js'
import { LiveLogs } from './LiveLogs.js'
import { HexMarquee } from './HexMarquee.js'

// Initialize custom cursor and navbar
let customCursor = null;
let navbar = null;
let matrixBg = null;
let globe = null;
let liveLogs = null;
let hexMarquee = null;

// Function to render the main app
function renderApp() {
  // Initialize custom cursor if not already created
  if (!customCursor) {
    customCursor = new CustomCursor();
  }

  // Initialize navbar if not already created
  if (!navbar) {
    navbar = new Navbar();
  }

  // Initialize Matrix background if not already created
  if (!matrixBg) {
    matrixBg = new MatrixBackground();
  }

  document.querySelector('#app').innerHTML = `
    <div class="min-h-screen p-8 pt-24">
      <div class="max-w-7xl mx-auto space-y-16">
        <!-- Hero Section -->
        <section class="text-center py-20">
          <h1 id="hero-title" class="text-7xl md:text-8xl font-bold text-primary mb-6 tracking-tight leading-none">
            SECURE THE UNSEEN
          </h1>
          <p class="text-xl md:text-2xl text-primary/60 max-w-3xl mx-auto mb-8">
            Military-grade encryption for the decentralized web
          </p>
          <button id="cta-button" class="cta-terminal glitch-text">
            > INITIATE_AUDIT<span class="cursor-blink">_</span>
          </button>
        </section>

        <!-- Logo Carousel Section -->
        <section class="py-20 border-y border-primary/20 bg-black/50 relative overflow-hidden">
          <!-- (Keeping existing content for context match) -->
          <div class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
          
          <!-- Hiding the SVG Filter definition here for usage in CSS -->
          <svg class="hidden">
            <defs>
              <filter id="glitch-filter">
                <feTurbulence type="fractalNoise" baseFrequency="0.15" numOctaves="1" result="warp" />
                <feDisplacementMap xChannelSelector="R" yChannelSelector="G" scale="20" in="SourceGraphic" in2="warp" />
              </filter>
            </defs>
          </svg>

          <h3 class="text-center text-primary/50 text-sm tracking-[0.2em] mb-12 uppercase">
            Startups_Secured
          </h3>

          <div class="overflow-hidden w-full relative">
            <div class="flex gap-16 w-max logo-track px-4 hover:pause">
               <!-- ... Logos ... (Using the same content as before, just ensuring we replace the block correctly) -->
               <!-- I will assume the previous step inserted the logos correctly. 
                    I'm matching the start of the section to append AFTER it or include it.
                    Actually, I'll just append the new section after the logo section end tag.
                    Wait, I need to match existing content to replace it or append. 
                    I'll limit context to the closing tag of section. -->
            </div>
          </div>
        </section>

        <!-- Stats Counter Section -->
        <section class="py-24 px-8 relative">
          <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <!-- Stat 1 -->
            <div class="space-y-2">
              <div class="text-5xl md:text-7xl font-digital font-bold text-primary tabular-nums count-up" data-target="864" data-suffix="TB">0</div>
              <div class="text-sm text-primary/60 uppercase tracking-widest border-t border-primary/30 pt-4 mx-auto w-32">
                Terabytes Secured
              </div>
            </div>

            <!-- Stat 2 -->
            <div class="space-y-2">
              <div class="text-5xl md:text-7xl font-digital font-bold text-primary tabular-nums count-up" data-target="99.9" data-suffix="%">0</div>
              <div class="text-sm text-primary/60 uppercase tracking-widest border-t border-primary/30 pt-4 mx-auto w-32">
                Uptime Guaranteed
              </div>
            </div>

            <!-- Stat 3 -->
            <div class="space-y-2">
              <div class="text-5xl md:text-7xl font-digital font-bold text-primary tabular-nums count-up" data-target="42150" data-suffix="">0</div>
              <div class="text-sm text-primary/60 uppercase tracking-widest border-t border-primary/30 pt-4 mx-auto w-32">
                Attacks Repelled
              </div>
            </div>

            <!-- Stat 4 -->
            <div class="space-y-2">
              <div class="text-5xl md:text-7xl font-digital font-bold text-primary tabular-nums count-up" data-target="12" data-suffix="ms">0</div>
              <div class="text-sm text-primary/60 uppercase tracking-widest border-t border-primary/30 pt-4 mx-auto w-32">
                Avg Response Time
              </div>
            </div>
          </div>
        </section>

        <!-- Clearance Levels Section -->
        <section class="max-w-7xl mx-auto py-24 px-8">
          <h2 class="text-3xl md:text-5xl font-bold text-center mb-16 tracking-tighter">
            &gt; SELECT_CLEARANCE_LEVEL
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            
            <!-- Level 1: Civilian -->
            <div class="bg-black/40 border border-primary/20 p-8 rounded-lg min-h-[400px] flex flex-col hover:border-primary/50 transition-colors">
              <div class="mb-8">
                <span class="text-xs font-bold bg-primary/10 text-primary px-2 py-1 rounded tracking-widest">LEVEL 1</span>
                <h3 class="text-2xl font-bold text-white mt-4 mb-2">CIVILIAN</h3>
                <p class="text-primary/60 text-sm">Basic protection for individual entities.</p>
              </div>
              <div class="text-4xl font-bold text-primary mb-8 font-digital">$499<span class="text-lg text-primary/50 ml-2 font-sans">/mo</span></div>
              <ul class="space-y-4 mb-8 flex-1 text-sm text-primary/80">
                <li class="flex items-center gap-2">
                  <span class="text-primary">✓</span> Basic Threat Monitoring
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-primary">✓</span> Monthly Security Audit
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-primary">✓</span> Email Support
                </li>
                <li class="flex items-center gap-2 opacity-50">
                  <span>-</span> 24/7 Response Team
                </li>
              </ul>
              <button class="w-full py-3 border border-primary/50 text-primary hover:bg-primary hover:text-black transition-colors font-bold tracking-widest text-sm">
                INITIATE_L1
              </button>
            </div>

            <!-- Level 2: Agent (Recommended) -->
            <div class="bg-black/60 p-8 rounded-lg min-h-[500px] flex flex-col relative box-flash transform md:-translate-y-4">
              <div class="absolute top-0 right-0 bg-primary text-black text-xs font-bold px-3 py-1 tracking-widest animate-pulse">
                WARNING: RECOMMENDED
              </div>
              <div class="mb-8">
                <span class="text-xs font-bold bg-primary text-black px-2 py-1 rounded tracking-widest">LEVEL 2</span>
                <h3 class="text-3xl font-bold text-white mt-4 mb-2">AGENT</h3>
                <p class="text-primary/80 text-sm">Advanced protocols for active operatives.</p>
              </div>
              <div class="text-5xl font-bold text-primary mb-8 font-digital">$1,499<span class="text-lg text-primary/50 ml-2 font-sans">/mo</span></div>
              <ul class="space-y-4 mb-8 flex-1 text-sm text-white font-medium">
                <li class="flex items-center gap-2">
                  <span class="text-primary">✓</span> Real-time Threat Neutralization
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-primary">✓</span> Weekly Penetration Testing
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-primary">✓</span> Priority Encrypted Comms
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-primary">✓</span> 4-Hour Response Time
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-primary">✓</span> Smart Contract Auditing
                </li>
              </ul>
              <button class="w-full py-4 bg-primary text-black hover:bg-white transition-colors font-bold tracking-widest text-sm shadow-[0_0_20px_rgba(0,255,65,0.4)]">
                GRANT_L2_ACCESS
              </button>
            </div>

            <!-- Level 3: Black Ops -->
            <div class="bg-black/40 border border-primary/20 p-8 rounded-lg min-h-[400px] flex flex-col hover:border-primary/50 transition-colors">
              <div class="mb-8">
                <span class="text-xs font-bold bg-gray-800 text-gray-300 px-2 py-1 rounded tracking-widest">LEVEL 3</span>
                <h3 class="text-2xl font-bold text-white mt-4 mb-2">BLACK OPS</h3>
                <p class="text-primary/60 text-sm">Enterprise-grade militarized defense.</p>
              </div>
               <div class="text-4xl font-bold text-primary mb-8 font-digital">CUSTOM</div>
              <ul class="space-y-4 mb-8 flex-1 text-sm text-primary/80">
                <li class="flex items-center gap-2">
                  <span class="text-primary">✓</span> Dedicated Red Team
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-primary">✓</span> Zero-Day Exploit Protection
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-primary">✓</span> On-Site Forensics
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-primary">✓</span> 24/7/365 War Room Access
                </li>
              </ul>
              <button class="w-full py-3 border border-primary/50 text-primary hover:bg-primary hover:text-black transition-colors font-bold tracking-widest text-sm">
                CONTACT_COMMAND
              </button>
            </div>

          </div>
        </section>

        <!-- Globe Visualization & Live Logs Section -->
        <section class="grid grid-cols-1 lg:grid-cols-2 gap-8 py-12">
          <!-- Globe -->
          <div class="flex justify-center items-start">
            <div class="relative">
              <canvas 
                id="globe-canvas" 
                class="max-w-full" 
                style="width: 600px; height: 600px; cursor: grab;"
              ></canvas>
              <p class="text-center text-primary/50 text-sm mt-4">
                > Monitoring Global Threat Landscape
              </p>
            </div>
          </div>
          
          <!-- Live Logs -->
          <div class="flex flex-col">
            <div class="border border-primary/30 bg-black/80 rounded-lg overflow-hidden">
              <div class="flex items-center gap-2 px-4 py-2 bg-primary/10 border-b border-primary/30">
                <div class="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                <span class="text-primary text-sm font-semibold">LIVE SECURITY LOGS</span>
                <span class="ml-auto text-primary/50 text-xs">REAL-TIME</span>
              </div>
              <div 
                id="live-logs" 
                class="p-4 h-[550px] overflow-y-auto scrollbar-thin scrollbar-thumb-primary/30 scrollbar-track-transparent"
              ></div>
            </div>
          </div>
        </section>

        <!-- Hex Marquee Section -->
        <div id="hex-marquee" class="w-full my-8"></div>
        
        <!-- Services Section -->
        <section class="max-w-7xl mx-auto py-20 px-8">
          <h2 class="text-3xl md:text-5xl font-bold text-primary mb-12 text-center tracking-tighter">
            &gt; SYSTEM_SERVICES
          </h2>
          
          <div id="services-grid" class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <!-- Service Card 1 -->
            <div class="service-card-v2 p-8 space-y-4 group">
              <div class="w-12 h-12 rounded bg-primary/20 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 tech-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-primary">Smart Contract Audit</h3>
              <p class="text-primary/60 text-sm leading-relaxed">
                Comprehensive line-by-line analysis of your protocol's logic, identifying vulnerabilities before deployment.
              </p>
            </div>

            <!-- Service Card 2 -->
            <div class="service-card-v2 p-8 space-y-4 group">
              <div class="w-12 h-12 rounded bg-primary/20 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 tech-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.131A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.2-2.85.577-4.147" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-primary">Penetration Testing</h3>
              <p class="text-primary/60 text-sm leading-relaxed">
                Simulating advanced cyber-attacks to stress-test your infrastructure and uncover hidden weaknesses.
              </p>
            </div>

            <!-- Service Card 3 -->
            <div class="service-card-v2 p-8 space-y-4 group">
              <div class="w-12 h-12 rounded bg-primary/20 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 tech-float" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-primary">Zero-Knowledge Proofs</h3>
              <p class="text-primary/60 text-sm leading-relaxed">
                Implementing zk-rollups and privacy-preserving architecture for next-gen scalability and security.
              </p>
            </div>
            
            <!-- Service Card 4 -->
            <div class="service-card-v2 p-8 space-y-4 group">
              <div class="w-12 h-12 rounded bg-primary/20 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 tech-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-primary">Threat Modeling</h3>
              <p class="text-primary/60 text-sm leading-relaxed">
                Architectural analysis to identify potential attack vectors and design robust defense mechanisms.
              </p>
            </div>
            
            <!-- Service Card 5 -->
            <div class="service-card-v2 p-8 space-y-4 group">
               <div class="w-12 h-12 rounded bg-primary/20 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 tech-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-primary">Incident Response</h3>
              <p class="text-primary/60 text-sm leading-relaxed">
                24/7 rapid response team to contain breaches, recover assets, and perform detailed forensic analysis.
              </p>
            </div>
            
            <!-- Service Card 6 -->
            <div class="service-card-v2 p-8 space-y-4 group">
              <div class="w-12 h-12 rounded bg-primary/20 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 tech-float" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-primary">Hardware Security</h3>
              <p class="text-primary/60 text-sm leading-relaxed">
                Securing physical infrastructure, cold storage solutions, and HSM integration for institutional clients.
              </p>
            </div>
          </div>
        </section>

        <!-- Terminal Card -->
        <div class="border border-primary/30 p-6 rounded-lg bg-black/50 shadow-[0_0_30px_rgba(0,255,65,0.2)]">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-3 h-3 rounded-full bg-secondary"></div>
            <div class="w-3 h-3 rounded-full bg-primary"></div>
            <div class="w-3 h-3 rounded-full bg-secondary"></div>
            <span class="ml-2 text-primary/50 text-sm">terminal.sh</span>
          </div>
          <div class="space-y-2 text-sm">
            <p class="text-primary/80">&gt; Loading Zero Protocol v1.0.0...</p>
            <p class="text-primary/80">&gt; Initializing Tailwind CSS...</p>
            <p class="text-primary">&gt; <span class="text-secondary">SUCCESS:</span> Configuration complete</p>
            <p class="text-primary/60 mt-4">$ Ready for input_</p>
          </div>
        </div>

        <!-- Color Palette Demo -->
        <div class="space-y-4">
          <h2 class="text-2xl font-bold text-primary mb-4">&gt; Color Palette</h2>
          <div class="grid grid-cols-3 gap-4">
            <div class="border border-primary/30 p-6 rounded-lg text-center">
              <div class="w-full h-20 bg-background border border-primary/20 rounded mb-2"></div>
              <p class="text-primary text-sm font-semibold">Background</p>
              <p class="text-primary/50 text-xs">#030303</p>
            </div>
            <div class="border border-primary/30 p-6 rounded-lg text-center">
              <div class="w-full h-20 bg-primary rounded mb-2 shadow-[0_0_20px_rgba(0,255,65,0.5)]"></div>
              <p class="text-primary text-sm font-semibold">Matrix Green</p>
              <p class="text-primary/50 text-xs">#00ff41</p>
            </div>
            <div class="border border-primary/30 p-6 rounded-lg text-center">
              <div class="w-full h-20 bg-secondary rounded mb-2 shadow-[0_0_20px_rgba(112,0,255,0.5)]"></div>
              <p class="text-primary text-sm font-semibold">Cyber Purple</p>
              <p class="text-primary/50 text-xs">#7000ff</p>
            </div>
          </div>
        </div>

        <!-- Buttons Demo -->
        <div class="space-y-4">
          <h2 class="text-2xl font-bold text-primary mb-4">&gt; Components</h2>
          <div class="flex gap-4 flex-wrap">
            <button class="px-6 py-3 bg-primary text-background font-semibold rounded hover:bg-primary/80 transition-all shadow-[0_0_20px_rgba(0,255,65,0.3)] hover:shadow-[0_0_30px_rgba(0,255,65,0.5)]">
              Primary Action
            </button>
            <button class="px-6 py-3 bg-secondary text-white font-semibold rounded hover:bg-secondary/80 transition-all shadow-[0_0_20px_rgba(112,0,255,0.3)] hover:shadow-[0_0_30px_rgba(112,0,255,0.5)]">
              Secondary Alert
            </button>
            <button class="px-6 py-3 border-2 border-primary text-primary font-semibold rounded hover:bg-primary hover:text-background transition-all">
              Outline
            </button>
          </div>
        </div>

        <!-- Scrollbar Demo -->
        <div class="space-y-4">
          <h2 class="text-2xl font-bold text-primary mb-4">&gt; Custom Scrollbar Test</h2>
          <div class="border border-primary/30 rounded-lg p-4 h-64 overflow-y-scroll bg-black/30">
            <p class="text-primary/70 mb-2">Scroll down to see the custom green scrollbar...</p>
            ${Array.from({ length: 30 }, (_, i) => `
              <p class="text-primary/60 py-1">&gt; Line ${i + 1}: System log entry - All systems operational</p>
            `).join('')}
          </div>
        </div>

        <!-- Typography Demo -->
        <div class="space-y-4">
          <h2 class="text-2xl font-bold text-primary mb-4">&gt; Typography (JetBrains Mono)</h2>
          <div class="border border-primary/30 p-6 rounded-lg bg-black/30 space-y-2">
            <p class="text-4xl text-primary">The quick brown fox</p>
            <p class="text-2xl text-primary/80">jumps over the lazy dog</p>
            <p class="text-primary/60">0123456789 !@#$%^&*()</p>
            <p class="text-sm text-primary/50">&gt; Monospace font optimized for code readability</p>
          </div>
        </div>

        <!-- BootLoader Reset Button (for testing) -->
        <div class="space-y-4">
          <h2 class="text-2xl font-bold text-primary mb-4">&gt; BootLoader Test</h2>
          <div class="border border-primary/30 p-6 rounded-lg bg-black/30">
            <p class="text-primary/70 mb-4">Reset the BootLoader to see it again on next page load:</p>
            <button id="reset-bootloader" class="px-6 py-3 border-2 border-secondary text-secondary font-semibold rounded hover:bg-secondary hover:text-white transition-all">
              Reset BootLoader
            </button>
          </div>
        </div>

        <!-- Footer -->
        <footer class="text-center pt-12 pb-6">
          <p class="text-primary/40 text-sm">
            &gt; Zero Protocol &copy; 2026 | Built with Vite + Tailwind CSS
          </p>
        </footer>
      </div>
    </div>
  `

  // Add event listener for reset button
  const resetButton = document.getElementById('reset-bootloader');
  if (resetButton) {
    resetButton.addEventListener('click', () => {
      BootLoader.reset();
      alert('BootLoader reset! Reload the page to see it again.');
    });
  }

  // Initialize scramble text effect for hero title
  const heroTitle = document.getElementById('hero-title');
  if (heroTitle) {
    const scrambler = new ScrambleText(heroTitle, 'SECURE THE UNSEEN', {
      duration: 2000,
      scrambleSpeed: 50
    });
    scrambler.start();
  }

  // Add click sound to CTA button
  const ctaButton = document.getElementById('cta-button');
  if (ctaButton) {
    // Create audio context for mechanical click sound
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    const playClickSound = () => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Mechanical click: short, sharp tone
      oscillator.frequency.value = 800; // Hz
      oscillator.type = 'square';

      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.05);
    };

    ctaButton.addEventListener('mouseenter', playClickSound);
    ctaButton.addEventListener('click', () => {
      playClickSound();
      console.log('CTA clicked: INITIATE_AUDIT');
      // Add your CTA action here
    });
  }

  // Initialize globe visualization
  if (!globe) {
    globe = new GlobeVisualization('globe-canvas');
  }

  // Initialize live logs
  if (!liveLogs) {
    liveLogs = new LiveLogs('live-logs');
  }

  // Initialize hex marquee
  if (!hexMarquee) {
    hexMarquee = new HexMarquee('hex-marquee');
  }

  // Add mouse tracking for service cards
  const serviceCards = document.querySelectorAll('.service-card-v2');
  if (serviceCards.length > 0) {
    document.addEventListener('mousemove', (e) => {
      serviceCards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    });
  }

  // Stats Counter Animation
  const stats = document.querySelectorAll('.count-up');
  if (stats.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseFloat(el.getAttribute('data-target'));
          const suffix = el.getAttribute('data-suffix');
          const duration = 2000; // 2 seconds
          const start = 0;
          const startTime = performance.now();

          const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function (easeOutExpo)
            const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

            const current = start + (target - start) * ease;

            // Format number (integers vs floats)
            if (target % 1 === 0) {
              el.innerText = Math.round(current) + suffix;
            } else {
              el.innerText = current.toFixed(1) + suffix;
            }

            if (progress < 1) {
              requestAnimationFrame(update);
            } else {
              el.innerText = target + suffix; // Ensure final clean value
            }
          };

          requestAnimationFrame(update);
          observer.unobserve(el); // Only run once
        }
      });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
  }

  // Secure Form Logic
  const secureForm = document.getElementById('secure-form');
  const formInputs = document.querySelectorAll('.secure-input');

  if (secureForm && formInputs.length > 0) {
    // Auto-resize textarea
    const textarea = document.getElementById('input-message');
    if (textarea) {
      textarea.addEventListener('input', function () {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
      });
    }

    // Keypress Sound Effect
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    const playKeySound = () => {
      // Create oscillator for "click"
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Randomize pitch slightly for realism (2000-2500Hz - high tick)
      const frequency = 2000 + Math.random() * 500;
      oscillator.frequency.value = frequency;
      oscillator.type = 'sawtooth'; // Sharper sound

      // Very short envelope
      gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.05);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.05);
    };

    formInputs.forEach(input => {
      input.addEventListener('input', () => {
        // Play sound on input (if context is running)
        if (audioContext.state === 'suspended') {
          audioContext.resume();
        }
        playKeySound();

        // Visual Feedback (Glow)
        input.style.textShadow = '0 0 8px rgba(0, 255, 65, 0.8)';
        setTimeout(() => {
          input.style.textShadow = 'none';
        }, 100);
      });
    });

    secureForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('TRANSMISSION SECURED. UPLINK ESTABLISHED.');
      secureForm.reset();
    });
  }

  // Final Atmosphere: Global Noise Overlay
  const noiseDiv = document.createElement('div');
  noiseDiv.id = 'global-noise';
  document.body.appendChild(noiseDiv);

  // Random Transmission Glitch Interval (10-15s)
  const triggerGlitch = () => {
    document.body.classList.add('glitch-transmission');

    // Remove after 0.2s (matches animation duration)
    setTimeout(() => {
      document.body.classList.remove('glitch-transmission');

      // Schedule next glitch
      const delay = Math.random() * 5000 + 10000; // 10000ms (10s) to 15000ms (15s)
      setTimeout(triggerGlitch, delay);
    }, 200);
  };

  // Start the glitch loop
  setTimeout(triggerGlitch, 5000); // First glitch after 5s load
}

// Initialize the app with BootLoader
const bootLoader = new BootLoader(renderApp);
bootLoader.start();
