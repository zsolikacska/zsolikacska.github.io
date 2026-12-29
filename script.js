// Enhanced Gaming Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('nav-active');
        hamburger.classList.toggle('toggle');
    });


    // Snowfall effect with a navigation-bar toggle. The setting is remembered locally.
    const navbar = document.querySelector('.navbar');
    if (navbar && !document.getElementById('snowToggle')) {
        const snowToggle = document.createElement('button');
        snowToggle.type = 'button';
        snowToggle.id = 'snowToggle';
        snowToggle.className = 'snow-toggle';
        snowToggle.setAttribute('aria-pressed', 'false');
        snowToggle.setAttribute('aria-label', 'Turn snowfall on');

        const snowLayer = document.createElement('div');
        snowLayer.id = 'snowfallLayer';
        snowLayer.setAttribute('aria-hidden', 'true');
        snowLayer.hidden = true;
        document.body.appendChild(snowLayer);

        const snowStyle = document.createElement('style');
        snowStyle.id = 'wagoSnowfallStyles';
        snowStyle.textContent = `
            .snow-toggle {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                padding: 8px 12px;
                border: 1px solid rgba(0, 245, 255, .35);
                border-radius: 9px;
                background: rgba(0, 245, 255, .06);
                color: var(--text-secondary, #a1a1aa);
                font: 600 0.82rem var(--font-secondary, 'Rajdhani', sans-serif);
                letter-spacing: .06em;
                text-transform: uppercase;
                white-space: nowrap;
                cursor: pointer;
                transition: color .2s ease, border-color .2s ease, background .2s ease, box-shadow .2s ease;
            }
            .snow-toggle:hover,
            .snow-toggle[aria-pressed="true"] {
                color: var(--primary-color, #00f5ff);
                border-color: var(--primary-color, #00f5ff);
                background: rgba(0, 245, 255, .12);
                box-shadow: 0 0 14px rgba(0, 245, 255, .13);
            }
            .snow-toggle i { font-size: 1rem; }
            #snowfallLayer {
                position: fixed;
                inset: 0;
                z-index: 9998;
                overflow: hidden;
                pointer-events: none;
                user-select: none;
            }
            #snowfallLayer[hidden] { display: none !important; }
            #snowfallLayer .wago-snowflake {
                position: absolute;
                top: -12vh;
                left: var(--snow-left);
                color: rgba(239, 250, 255, var(--snow-opacity));
                font-size: var(--snow-size);
                line-height: 1;
                text-shadow: 0 0 7px rgba(173, 230, 255, .32);
                animation: wagoSnowFall var(--snow-duration) linear var(--snow-delay) infinite;
                will-change: transform;
            }
            @keyframes wagoSnowFall {
                0% { transform: translate3d(0, -12vh, 0) rotate(0deg); }
                100% { transform: translate3d(var(--snow-drift), 112vh, 0) rotate(360deg); }
            }
            @media (max-width: 768px) {
                .snow-toggle { padding: 7px 9px; font-size: .75rem; gap: 6px; }
            }
            @media (prefers-reduced-motion: reduce) {
                #snowfallLayer .wago-snowflake { animation-duration: 28s !important; }
            }
        `;
        document.head.appendChild(snowStyle);

        // Place the control in the same top navigation row, immediately before the hamburger.
        const hamburgerButton = navbar.querySelector('.hamburger');
        if (hamburgerButton) navbar.insertBefore(snowToggle, hamburgerButton);
        else navbar.appendChild(snowToggle);

        const snowflakes = ['❄', '❅', '❆', '·'];
        function createSnowflakes() {
            snowLayer.replaceChildren();
            const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const count = reducedMotion ? 24 : 58;

            for (let i = 0; i < count; i++) {
                const flake = document.createElement('span');
                const duration = 11 + Math.random() * 13;
                flake.className = 'wago-snowflake';
                flake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
                flake.style.setProperty('--snow-left', (Math.random() * 100).toFixed(2) + '%');
                flake.style.setProperty('--snow-size', (7 + Math.random() * 10).toFixed(1) + 'px');
                flake.style.setProperty('--snow-opacity', (0.28 + Math.random() * 0.55).toFixed(2));
                flake.style.setProperty('--snow-duration', duration.toFixed(2) + 's');
                flake.style.setProperty('--snow-delay', (-Math.random() * duration).toFixed(2) + 's');
                flake.style.setProperty('--snow-drift', ((Math.random() - 0.5) * 150).toFixed(0) + 'px');
                snowLayer.appendChild(flake);
            }
        }

        const snowStorageKey = 'wagoGamingHubSnowEnabled';
        let snowEnabled = true;
        try {
            const savedSetting = localStorage.getItem(snowStorageKey);
            if (savedSetting !== null) snowEnabled = savedSetting === 'true';
        } catch (error) {
            // Local storage may be unavailable; the toggle still works for this page view.
        }

        function setSnowEnabled(enabled) {
            snowEnabled = Boolean(enabled);
            if (snowEnabled) {
                if (!snowLayer.childElementCount) createSnowflakes();
                snowLayer.hidden = false;
            } else {
                snowLayer.hidden = true;
            }

            snowToggle.setAttribute('aria-pressed', String(snowEnabled));
            snowToggle.setAttribute('aria-label', snowEnabled ? 'Turn snowfall off' : 'Turn snowfall on');
            snowToggle.innerHTML = '<i class="fas fa-snowflake" aria-hidden="true"></i><span>Snow ' + (snowEnabled ? 'ON' : 'OFF') + '</span>';
            try {
                localStorage.setItem(snowStorageKey, String(snowEnabled));
            } catch (error) {
                // Ignore storage errors without interrupting the snowfall control.
            }
        }

        snowToggle.addEventListener('click', function() {
            setSnowEnabled(!snowEnabled);
        });

        setSnowEnabled(snowEnabled);
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Active navigation highlighting
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link');

function highlightNavigation() {
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach(link => {
    const href = link.getAttribute("href");

    // 🔥 If there is no href (e.g. the Macros button), skip it.
    if (!href || !href.startsWith("#")) return;

    const sectionId = href.slice(1);
    const section = document.getElementById(sectionId);

    if (!section) return;

    const rect = section.getBoundingClientRect();

    if (rect.top <= 100 && rect.bottom >= 100) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}


    window.addEventListener('scroll', highlightNavigation);

    // Parallax effect for hero section
    const hero = document.querySelector('.hero-section');
    const heroContent = document.querySelector('.hero-content');

    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        if (hero) {
            hero.style.transform = `translateY(${rate}px)`;
        }
    });

    // Animated counters for stats
    const stats = document.querySelectorAll('.stat-number');
    const animateStats = () => {
        stats.forEach(stat => {
            const target = stat.textContent;
            const numericValue = parseInt(target.replace(/[^\d]/g, ''));
            const suffix = target.replace(/[\d]/g, '');
            
            let current = 0;
            const increment = numericValue / 100;
            const timer = setInterval(() => {
                current += increment;
                if (current >= numericValue) {
                    current = numericValue;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(current) + suffix;
            }, 20);
        });
    };

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Animate stats when they come into view
                if (entry.target.classList.contains('stats-section')) {
                    animateStats();
                }
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.category-block, .ui-card, .stats-section').forEach(el => {
        observer.observe(el);
    });

    // Enhanced button interactions
    document.querySelectorAll('.btn, .btn-card').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        button.addEventListener('click', function(e) {
            // Ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Card hover effects
    document.querySelectorAll('.ui-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Dynamic background particles
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: #00f5ff;
            border-radius: 50%;
            pointer-events: none;
            opacity: 0.7;
            animation: particleFloat 10s linear infinite;
        `;
        
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        
        document.querySelector('.floating-particles').appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 10000);
    }

    // Create particles periodically
    setInterval(createParticle, 2000);

    // Glitch effect for hero title
    const glitchText = document.querySelector('.glitch');
    if (glitchText) {
        setInterval(() => {
            glitchText.style.animation = 'none';
            setTimeout(() => {
                glitchText.style.animation = 'glitch 3s infinite';
            }, 10);
        }, 5000);
    }

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });

    document.addEventListener('click', function() {
        document.body.classList.remove('keyboard-nav');
    });

    // Loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes particleFloat {
        0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 0.7;
        }
        90% {
            opacity: 0.7;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    .animate-in {
        animation: fadeInUp 0.8s ease-out;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .loaded {
        animation: fadeIn 0.5s ease-out;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    .keyboard-nav *:focus {
        outline: 2px solid #00f5ff;
        outline-offset: 2px;
    }
`;
document.head.appendChild(style);


// --- Copy WA buttons ---
const copyButtons = document.querySelectorAll(".btn-copy");

copyButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        const fileUrl = btn.dataset.file;

        fetch(fileUrl)
            .then(res => {
                if (!res.ok) throw new Error("Failed to load the file");
                return res.text();
            })
            .then(text => navigator.clipboard.writeText(text))
            .then(() => {
                btn.textContent = "Copied! ✅";
                setTimeout(() => {
                    btn.innerHTML = '<i class="fa-solid fa-copy"></i> Copy WA';
                }, 1500);
            })
            .catch(err => {
                console.error("Error while copying:", err);
                alert("Failed to copy the file contents.");
            });
    });
});


// --- Download buttons ---
const downloadButtons = document.querySelectorAll(".btn-download");

downloadButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        const fileUrl = btn.href;

        fetch(fileUrl)
            .then(res => res.blob())
            .then(blob => {
                const a = document.createElement("a");
                a.href = URL.createObjectURL(blob);
                a.download = fileUrl.split("/").pop();
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
            })
            .catch(err => console.error("Download error:", err));
    });
});


// --- VERSION MENU SWITCH + encrypted Classic / TBC / Forever tabs ---
const menuButtons = document.querySelectorAll('.content-menu-item');
const emptyMenuMessage = document.getElementById('emptyMenuMessage');
const protectedLockPanel = document.getElementById('foreverLockPanel');
const protectedContentMount = document.getElementById('foreverContentMount');
const protectedUnlockForm = document.getElementById('foreverUnlockForm');
const protectedPasswordInput = document.getElementById('foreverPassword');
const protectedUnlockButton = document.getElementById('foreverUnlockButton');
const protectedUnlockMessage = document.getElementById('foreverUnlockMessage');
const protectedContentTitle = document.getElementById('protectedContentTitle');
const protectedContentDescription = document.getElementById('protectedContentDescription');
let selectedProtectedMenu = null;
let unlockedProtectedMenu = null;

// Each menu has its own encrypted JSON file. All three may use the same password,
// while each file receives a unique salt and IV during encryption.
const protectedMenus = {
    ClassicMenu: {
        label: 'Classic',
        file: 'classic.enc.json',
        contentType: 'classic',
        requiredSections: ['ClassicMenuGeneral', 'ClassicMenuRaids']
    },
    TBCMenu: {
        label: 'TBC',
        file: 'tbc.enc.json',
        contentType: 'tbc',
        requiredSections: ['TBCMenuGeneral', 'TBCMenuRaids']
    },
    ForeverMenu: {
        label: 'Forever',
        file: 'forever.enc.json',
        contentType: 'forever',
        requiredSections: ['ForeverMenuGeneral', 'ForeverMenuRaids', 'ForeverMenuClassUI']
    }
};

function setProtectedMessage(message, type = 'error') {
    if (!protectedUnlockMessage) return;
    protectedUnlockMessage.textContent = message;
    protectedUnlockMessage.classList.toggle('success', type === 'success');
}

function clearProtectedContent() {
    if (protectedContentMount) {
        protectedContentMount.replaceChildren();
        protectedContentMount.hidden = true;
    }
    if (protectedPasswordInput) protectedPasswordInput.value = '';
    if (protectedLockPanel) protectedLockPanel.hidden = true;
    unlockedProtectedMenu = null;
    setProtectedMessage('');
}

function base64ToBytes(value) {
    const binary = atob(value);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
}

async function decryptProtectedHtml(password, payload, expectedType) {
    if (!window.crypto || !window.crypto.subtle) {
        throw new Error('Your browser does not support Web Crypto. Use HTTPS and an up-to-date browser.');
    }
    const acceptedFormats = ['wago-encrypted-v1', 'forever-encrypted-v1'];
    if (!payload || !acceptedFormats.includes(payload.format) || payload.algorithm !== 'AES-GCM-256' || payload.kdf !== 'PBKDF2-SHA-256') {
        throw new Error('Invalid encrypted file format.');
    }
    if (payload.contentType && payload.contentType !== expectedType) {
        throw new Error('This encrypted file belongs to ' + payload.contentType + ', not ' + expectedType + '.');
    }
    // The legacy Forever format is accepted only for Forever; the unified format is used for all new outputs.
    if (payload.format === 'forever-encrypted-v1' && expectedType !== 'forever') {
        throw new Error('This is a legacy Forever file, not a ' + expectedType + ' file.');
    }
    const iterations = Number(payload.iterations);
    if (!Number.isInteger(iterations) || iterations < 100000 || iterations > 2000000) {
        throw new Error('The encrypted file contains invalid PBKDF2 settings.');
    }

    const encoder = new TextEncoder();
    const salt = base64ToBytes(payload.salt);
    const iv = base64ToBytes(payload.iv);
    const ciphertext = base64ToBytes(payload.ciphertext);
    if (salt.length < 16 || iv.length !== 12 || ciphertext.length < 16) {
        throw new Error('The encrypted file is incomplete or corrupted.');
    }

    const material = await crypto.subtle.importKey(
        'raw', encoder.encode(password), { name: 'PBKDF2' }, false, ['deriveKey']
    );
    const key = await crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
        material,
        { name: 'AES-GCM', length: 256 },
        false,
        ['decrypt']
    );
    const plaintext = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ciphertext);
    return new TextDecoder('utf-8', { fatal: true }).decode(plaintext);
}

function enableProtectedFileButtons(mount) {
    mount.querySelectorAll('.btn-copy').forEach(button => {
        if (button.dataset.protectedHandler === 'copy') return;
        button.dataset.protectedHandler = 'copy';
        button.addEventListener('click', async event => {
            event.preventDefault();
            const fileUrl = button.dataset.file;
            try {
                const response = await fetch(new URL(fileUrl, document.baseURI));
                if (!response.ok) throw new Error('HTTP ' + response.status);
                const text = await response.text();
                await navigator.clipboard.writeText(text);
                button.innerHTML = 'Copied! ✅';
                setTimeout(() => { button.innerHTML = '<i class="fa-solid fa-copy"></i> Copy WA'; }, 1500);
            } catch (error) {
                console.error('Protected Copy WA error:', error);
                alert('Failed to copy the file contents. Check the file and clipboard permissions.');
            }
        });
    });

    mount.querySelectorAll('.btn-download').forEach(button => {
        if (button.dataset.protectedHandler === 'download') return;
        button.dataset.protectedHandler = 'download';
        button.addEventListener('click', async event => {
            event.preventDefault();
            const fileUrl = button.getAttribute('href');
            try {
                const response = await fetch(new URL(fileUrl, document.baseURI));
                if (!response.ok) throw new Error('HTTP ' + response.status);
                const blob = await response.blob();
                const objectUrl = URL.createObjectURL(blob);
                const anchor = document.createElement('a');
                anchor.href = objectUrl;
                anchor.download = decodeURIComponent(new URL(fileUrl, document.baseURI).pathname.split('/').pop()) || 'download';
                document.body.appendChild(anchor);
                anchor.click();
                anchor.remove();
                setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
            } catch (error) {
                console.error('Protected download error:', error);
                alert('Failed to download the file. Check your connection and the file path.');
            }
        });
    });
}

async function unlockSelectedContent() {
    const config = protectedMenus[selectedProtectedMenu];
    if (!config) return;
    const requestedMenu = selectedProtectedMenu;
    const password = protectedPasswordInput.value;
    if (!password) {
        setProtectedMessage('Please enter the password.');
        return;
    }

    protectedUnlockButton.disabled = true;
    protectedUnlockButton.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Decrypting…';
    setProtectedMessage('');
    try {
        const response = await fetch(new URL(config.file, document.baseURI).toString(), { cache: 'no-store' });
        if (!response.ok) {
            throw new Error(response.status === 404
                ? config.file + ' not found. Generate it with the local Encrypt page and upload it to the repository root.'
                : 'Failed to load the encrypted file (HTTP ' + response.status + ').');
        }
        const payload = await response.json();
        const decryptedHtml = await decryptProtectedHtml(password, payload, config.contentType);
        const parsed = new DOMParser().parseFromString(decryptedHtml, 'text/html');
        const missing = config.requiredSections.filter(id => !parsed.getElementById(id));
        if (missing.length) {
            throw new Error('Missing section(s) in ' + config.label + ' content: ' + missing.join(', ') + '. Check the matching *-content.html source.');
        }

        // A click on another tab while decryption is in progress must not mount the previous tab.
        if (selectedProtectedMenu !== requestedMenu) return;
        protectedContentMount.innerHTML = decryptedHtml;
        enableProtectedFileButtons(protectedContentMount);
        unlockedProtectedMenu = selectedProtectedMenu;
        protectedLockPanel.hidden = true;
        protectedContentMount.hidden = false;
        setProtectedMessage('Successfully unlocked.', 'success');
        protectedPasswordInput.value = '';
    } catch (error) {
        console.error(config.label + ' decryption failed:', error);
        const likelyWrongPassword = error && (error.name === 'OperationError' || error.name === 'DataError');
        setProtectedMessage(likelyWrongPassword ? 'Incorrect password or corrupted encrypted file.' : (error.message || 'The protected content could not be opened.'));
    } finally {
        protectedUnlockButton.disabled = false;
        protectedUnlockButton.innerHTML = '<i class="fas fa-unlock-alt" aria-hidden="true"></i> Unlock';
    }
}

function showContent(menuId) {
    const config = protectedMenus[menuId];
    if (selectedProtectedMenu !== menuId) clearProtectedContent();
    selectedProtectedMenu = config ? menuId : null;

    menuButtons.forEach(button => {
        const active = button.dataset.menu === menuId;
        button.classList.toggle('active', active);
        button.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (config) {
        if (emptyMenuMessage) emptyMenuMessage.hidden = true;
        protectedContentTitle.textContent = config.label + ' — Password-Protected Content';
        protectedContentDescription.textContent = 'Enter the password to access the ' + config.label + ' collection.';
        const alreadyUnlocked = unlockedProtectedMenu === menuId;
        protectedLockPanel.hidden = alreadyUnlocked;
        protectedContentMount.hidden = !alreadyUnlocked;
        if (!alreadyUnlocked) setTimeout(() => protectedPasswordInput.focus(), 0);
        return;
    }

    if (protectedLockPanel) protectedLockPanel.hidden = true;
    if (protectedContentMount) protectedContentMount.hidden = true;
    if (emptyMenuMessage) emptyMenuMessage.hidden = false;
}

menuButtons.forEach(button => {
    button.addEventListener('click', () => showContent(button.dataset.menu));
});

if (protectedUnlockForm) {
    protectedUnlockForm.addEventListener('submit', event => {
        event.preventDefault();
        unlockSelectedContent();
    });
}

// Keep Forever as the startup tab, as before. All content is now encrypted at rest.
showContent('ForeverMenu');


// ===== MACROS MODAL =====
const modal = document.getElementById("macrosModal");
const openBtn = document.getElementById("openMacros");
const closeBtn = document.querySelector(".close-modal");

openBtn.addEventListener("click", () => {
    modal.classList.add("show");
});

closeBtn.addEventListener("click", () => {
    modal.classList.remove("show");
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("show");
    }
});


// COPY MACRO BUTTONS
document.querySelectorAll(".btn-copy-macro").forEach(button => {
    button.addEventListener("click", async () => {
        const file = button.getAttribute("data-file");
        const originalText = button.textContent;

        try {
            const response = await fetch(file);
            const text = await response.text();

            await navigator.clipboard.writeText(text);

            button.textContent = "Copied! ✅";

            setTimeout(() => {
                button.textContent = originalText;
            }, 1500);

        } catch (error) {
            alert("Failed to copy macro.");
        }
    });
});


// ESC close
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        modal.style.display = "none";
    }
});