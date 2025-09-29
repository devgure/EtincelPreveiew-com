// Spark Dating App - Main JavaScript
// Handles animations, interactions, and core functionality

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeParticleBackground();
    initializeScrollAnimations();
    initializeCounters();
    initializeDemoFeatures();
});

// Animation Initialization
function initializeAnimations() {
    // Reveal text animations on load
    const revealElements = document.querySelectorAll('.reveal-text');
    
    anime({
        targets: revealElements,
        opacity: [0, 1],
        translateY: [30, 0],
        delay: anime.stagger(200),
        duration: 800,
        easing: 'easeOutQuart'
    });
    
    // Floating elements animation
    anime({
        targets: '.floating-element',
        translateY: [-10, 10],
        duration: 3000,
        direction: 'alternate',
        loop: true,
        easing: 'easeInOutSine'
    });
    
    // Card hover animations
    const cards = document.querySelectorAll('.card-hover');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            anime({
                targets: card,
                scale: 1.02,
                duration: 300,
                easing: 'easeOutQuart'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            anime({
                targets: card,
                scale: 1,
                duration: 300,
                easing: 'easeOutQuart'
            });
        });
    });
}

// Particle Background using p5.js
function initializeParticleBackground() {
    const container = document.getElementById('particle-container');
    if (!container) return;
    
    new p5((p) => {
        let particles = [];
        const numParticles = 50;
        
        p.setup = () => {
            const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('particle-container');
            
            // Create particles
            for (let i = 0; i < numParticles; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-0.5, 0.5),
                    vy: p.random(-0.5, 0.5),
                    size: p.random(2, 6),
                    opacity: p.random(0.1, 0.3)
                });
            }
        };
        
        p.draw = () => {
            p.clear();
            
            // Update and draw particles
            particles.forEach(particle => {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = p.width;
                if (particle.x > p.width) particle.x = 0;
                if (particle.y < 0) particle.y = p.height;
                if (particle.y > p.height) particle.y = 0;
                
                // Draw particle
                p.fill(255, 255, 255, particle.opacity * 255);
                p.noStroke();
                p.ellipse(particle.x, particle.y, particle.size);
                
                // Draw connections
                particles.forEach(other => {
                    const distance = p.dist(particle.x, particle.y, other.x, other.y);
                    if (distance < 100) {
                        const alpha = p.map(distance, 0, 100, 0.1, 0);
                        p.stroke(255, 255, 255, alpha * 255);
                        p.strokeWeight(1);
                        p.line(particle.x, particle.y, other.x, other.y);
                    }
                });
            });
        };
        
        p.windowResized = () => {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    });
}

// Scroll-triggered animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);
    
    // Observe all reveal elements
    document.querySelectorAll('.reveal-text').forEach(el => {
        observer.observe(el);
    });
}

// Animated counters
function initializeCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                
                anime({
                    targets: counter,
                    innerHTML: [0, target],
                    duration: 2000,
                    easing: 'easeOutQuart',
                    round: 1,
                    update: function(anim) {
                        const value = Math.round(anim.animatables[0].target.innerHTML);
                        counter.innerHTML = value.toLocaleString();
                    }
                });
                
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

// Demo Features
function initializeDemoFeatures() {
    // AI Matching Demo
    window.demoAIMatching = function() {
        const modal = createDemoModal('AI Matching Demo', `
            <div class="text-center">
                <div class="text-6xl mb-4">🧠</div>
                <h3 class="text-2xl font-bold text-gray-900 mb-4">AI Compatibility Analysis</h3>
                <div class="bg-blue-50 rounded-xl p-6 mb-6">
                    <div class="text-4xl font-bold text-blue-600 mb-2">98%</div>
                    <div class="text-gray-600">Compatibility Score</div>
                    <div class="mt-4 text-sm text-gray-500">
                        Based on: Personality traits, interests, values, communication style, and relationship goals
                    </div>
                </div>
                <p class="text-gray-600 mb-6">
                    Our AI analyzes hundreds of data points to predict long-term compatibility 
                    with unprecedented accuracy.
                </p>
            </div>
        `);
        document.body.appendChild(modal);
    };
    
    // Blockchain Demo
    window.demoBlockchain = function() {
        const modal = createDemoModal('Blockchain Security Demo', `
            <div class="text-center">
                <div class="text-6xl mb-4">⛓️</div>
                <h3 class="text-2xl font-bold text-gray-900 mb-4">Blockchain Verification</h3>
                <div class="bg-purple-50 rounded-xl p-6 mb-6">
                    <div class="flex items-center justify-center gap-2 mb-4">
                        <div class="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span class="text-green-600 font-semibold">Identity Verified</span>
                    </div>
                    <div class="text-sm text-gray-500">
                        Block Hash: 0x7a8b9c2d3e4f5g6h7i8j9k0l<br>
                        Timestamp: ${new Date().toISOString()}<br>
                        Verification: Facial Recognition + Document Check
                    </div>
                </div>
                <p class="text-gray-600 mb-6">
                    Every verification is permanently recorded on the blockchain, 
                    creating an immutable record of authenticity.
                </p>
            </div>
        `);
        document.body.appendChild(modal);
    };
    
    // Chat AI Demo
    window.demoChatAI = function() {
        const modal = createDemoModal('Smart Conversation AI', `
            <div class="text-center">
                <div class="text-6xl mb-4">💬</div>
                <h3 class="text-2xl font-bold text-gray-900 mb-4">AI Conversation Assistant</h3>
                <div class="bg-amber-50 rounded-xl p-6 mb-6 text-left">
                    <div class="mb-4">
                        <strong>You:</strong> Hi! I noticed you love hiking too. What's your favorite trail?
                    </div>
                    <div class="mb-4">
                        <strong>AI Suggestion:</strong> "That's amazing! I've always wanted to try the Pacific Crest Trail. What made you fall in love with hiking?"
                    </div>
                    <div class="text-sm text-gray-500">
                        Context: Based on their profile mentioning love for nature photography and weekend adventures
                    </div>
                </div>
                <p class="text-gray-600 mb-6">
                    Get personalized conversation suggestions that help you connect 
                    on a deeper level with your matches.
                </p>
            </div>
        `);
        document.body.appendChild(modal);
    };
}

// Modal Creation Utility
function createDemoModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl p-8 max-w-md mx-4 max-h-[80vh] overflow-y-auto">
            <div class="flex justify-between items-center mb-6">
                <h3 class="text-2xl font-bold text-gray-900">${title}</h3>
                <button onclick="this.closest('.fixed').remove()" class="text-gray-400 hover:text-gray-600">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
            ${content}
            <div class="mt-6 text-center">
                <button onclick="this.closest('.fixed').remove()" class="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
                    Got it!
                </button>
            </div>
        </div>
    `;
    
    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    return modal;
}

// Coming Soon Modal
function showComingSoon() {
    const modal = document.getElementById('comingSoonModal');
    modal.classList.remove('hidden');
    
    // Animate modal appearance
    anime({
        targets: modal.querySelector('div'),
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuart'
    });
}

function hideComingSoon() {
    const modal = document.getElementById('comingSoonModal');
    
    anime({
        targets: modal.querySelector('div'),
        scale: [1, 0.8],
        opacity: [1, 0],
        duration: 300,
        easing: 'easeInQuart',
        complete: () => {
            modal.classList.add('hidden');
        }
    });
}

// Compatibility Calculator (for matching page)
function calculateCompatibility(profile1, profile2) {
    // Simplified compatibility algorithm
    const factors = {
        interests: 0.3,
        personality: 0.3,
        values: 0.25,
        lifestyle: 0.15
    };
    
    let score = 0;
    
    // Interest matching
    const commonInterests = profile1.interests.filter(interest => 
        profile2.interests.includes(interest)
    ).length;
    score += (commonInterests / Math.max(profile1.interests.length, profile2.interests.length)) * factors.interests;
    
    // Personality compatibility
    const personalityDiff = Math.abs(profile1.personalityType - profile2.personalityType);
    score += (1 - personalityDiff / 10) * factors.personality;
    
    // Values alignment
    const valuesMatch = profile1.values.filter(value => 
        profile2.values.includes(value)
    ).length;
    score += (valuesMatch / Math.max(profile1.values.length, profile2.values.length)) * factors.values;
    
    // Lifestyle compatibility
    const lifestyleMatch = profile1.lifestyle === profile2.lifestyle ? 1 : 0.5;
    score += lifestyleMatch * factors.lifestyle;
    
    return Math.round(score * 100);
}

// AI Chat Suggestions
function generateChatSuggestion(context, previousMessages = []) {
    const suggestions = {
        icebreakers: [
            "I noticed you love [interest]. What's your favorite thing about it?",
            "Your profile mentioned [topic] - that's fascinating! Tell me more.",
            "I see we both enjoy [shared interest]. Have you tried [related activity]?",
            "Your photos from [location] look amazing! What was your favorite part?"
        ],
        responses: [
            "That's really interesting! What made you get into that?",
            "I love that! Do you have any recommendations for someone wanting to try it?",
            "That's so cool! What's the most memorable experience you've had with that?",
            "Amazing! How long have you been doing that?"
        ]
    };
    
    const category = previousMessages.length === 0 ? 'icebreakers' : 'responses';
    const suggestion = suggestions[category][Math.floor(Math.random() * suggestions[category].length)];
    
    return suggestion.replace(/\[.*?\]/g, (match) => {
        const key = match.slice(1, -1);
        return context[key] || match;
    });
}

// Blockchain Verification Simulation
function simulateBlockchainVerification(userData) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const verification = {
                verified: true,
                timestamp: new Date().toISOString(),
                blockHash: '0x' + Math.random().toString(16).substr(2, 40),
                verificationMethod: 'facial_recognition',
                trustScore: Math.floor(Math.random() * 20) + 80, // 80-100
                expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days
            };
            resolve(verification);
        }, 2000);
    });
}

// Utility Functions
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Export functions for use in other pages
window.Spark = {
    calculateCompatibility,
    generateChatSuggestion,
    simulateBlockchainVerification,
    formatNumber,
    showComingSoon,
    hideComingSoon
};