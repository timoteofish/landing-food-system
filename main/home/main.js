const pageCurtain = document.querySelector(".page-curtain");

if (pageCurtain) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => pageCurtain.classList.add("page-curtain--opening"));
  });
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Stat counters

const CASH_SVG = `
    <svg viewBox="0 0 40 26" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="1" y="1" width="38" height="24" rx="3" fill="#00b050" stroke="#00692d" stroke-width="1.2"/>
        <rect x="5" y="5" width="30" height="16" rx="2" fill="none" stroke="#d8ffe7" stroke-width="1" opacity="0.75"/>
        <circle cx="20" cy="13" r="7.5" fill="#f2fff7" stroke="#00692d" stroke-width="1"/>
        <text x="20" y="18" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="900" fill="#00692d">$</text>
        <path d="M5 5 H35" stroke="#ffffff" stroke-width="1.5" opacity="0.35"/>
    </svg>`;

function releaseGlitter(block) {
    const glitter = block?.querySelector('.stat-glitter');
    if (!glitter || reducedMotion.matches) return;

    const sparkCount = 26;
    const cashCount = 18;
    const totalCount = sparkCount + cashCount;

    for (let i = 0; i < totalCount; i += 1) {
        const isCash = i >= sparkCount;
        const particle = document.createElement('span');
        particle.className = isCash ? 'stat-glitter__cash' : 'stat-glitter__spark';
        if (isCash) {
            particle.innerHTML = CASH_SVG;
        }

        const startX = 20 + Math.random() * 60;
        const startY = 20 + Math.random() * 60;
        const spread = (Math.random() - 0.5) * 130;
        const lift = 30 + Math.random() * 45;
        const fall = 70 + Math.random() * 80;
        const spin = (Math.random() - 0.5) * 540;

        if (!isCash) {
            const size = 4 + Math.random() * 6;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
        }

        glitter.appendChild(particle);

        const keyframes = isCash
            ? [
                { left: `${startX}%`, top: `${startY}%`, transform: 'translate(-50%, -50%) scale(0.3) rotateY(90deg)', opacity: 0 },
                { left: `calc(${startX}% + ${spread * 0.45}px)`, top: `calc(${startY}% - ${lift}px)`, transform: `translate(-50%, -50%) scale(1.15) rotateY(0deg) rotate(${spin * 0.35}deg)`, opacity: 1, offset: 0.3 },
                { left: `calc(${startX}% + ${spread}px)`, top: `calc(${startY}% + ${fall}px)`, transform: `translate(-50%, -50%) scale(0.8) rotate(${spin}deg)`, opacity: 0 },
            ]
            : [
                { left: `${startX}%`, top: `${startY}%`, transform: 'translate(-50%, -50%) scale(0.4)', opacity: 1 },
                { left: `calc(${startX}% + ${spread * 0.5}px)`, top: `calc(${startY}% - ${lift * 0.7}px)`, transform: 'translate(-50%, -50%) scale(1.35)', opacity: 1, offset: 0.35 },
                { left: `calc(${startX}% + ${spread}px)`, top: `calc(${startY}% + ${fall}px)`, transform: 'translate(-50%, -50%) scale(0.6)', opacity: 0 },
            ];

        const animation = particle.animate(keyframes, {
            duration: 900 + Math.random() * 600,
            delay: Math.random() * 220,
            easing: 'cubic-bezier(0.25, 0.6, 0.35, 1)',
            fill: 'forwards',
        });
        animation.finished.then(() => particle.remove()).catch(() => particle.remove());
    }

    block.classList.remove('is-celebrating');
    void block.offsetWidth;
    block.classList.add('is-celebrating');
    window.setTimeout(() => block.classList.remove('is-celebrating'), 900);
}

function animateStatNumber(element) {
    const target = Number(element.dataset.target) || 0;
    const block = element.closest('.stat-block');
    const duration = 2600;

    if (reducedMotion.matches || target === 0) {
        element.textContent = target.toLocaleString('pt-BR');
        return;
    }

    const startTime = performance.now();
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = Math.round(target * eased).toLocaleString('pt-BR');
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            releaseGlitter(block);
        }
    }
    requestAnimationFrame(update);
}

const statNumbers = [...document.querySelectorAll('.stat-number')];
if (statNumbers.length) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            animateStatNumber(entry.target);
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.4 });
    statNumbers.forEach((number) => statsObserver.observe(number));
}

// Subheadline letter pulse

const subheadlineWords = [...document.querySelectorAll('.hero-subheadline__word')];

function lightSubheadlineWord(word) {
    return word.animate(
        [
            { color: '#e0040d', transform: 'scale(1)', filter: 'brightness(1)', offset: 0 },
            { color: '#fff', transform: 'scale(1.14)', filter: 'brightness(1.35) drop-shadow(0 0 10px rgb(255 255 255 / 65%))', offset: 0.65 },
            { color: '#fff', transform: 'scale(1.06)', filter: 'brightness(1.15) drop-shadow(0 0 6px rgb(255 255 255 / 40%))', offset: 1 },
        ],
        { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
    );
}

function shimmerSubheadline() {
    const frames = [
        { color: '#fff', filter: 'brightness(1.15) drop-shadow(0 0 6px rgb(255 255 255 / 40%))' },
        { color: '#fff', filter: 'brightness(1.5) drop-shadow(0 0 16px rgb(255 255 255 / 85%))' },
        { color: '#fff', filter: 'brightness(1.15) drop-shadow(0 0 6px rgb(255 255 255 / 40%))' },
        { color: '#fff', filter: 'brightness(1.5) drop-shadow(0 0 16px rgb(255 255 255 / 85%))' },
        { color: '#fff', filter: 'brightness(1.15) drop-shadow(0 0 6px rgb(255 255 255 / 40%))' },
        { color: '#e0040d', filter: 'brightness(1)' },
    ];
    const timed = frames.map((frame, index) => ({ ...frame, offset: index / (frames.length - 1) }));
    return subheadlineWords.map((word) =>
        word.animate(timed, { duration: 760, easing: 'ease-in-out', fill: 'forwards' }),
    );
}

async function runSubheadlinePulse() {
    if (reducedMotion.matches || !subheadlineWords.length) return;

    const lightAnimations = [];
    for (const word of subheadlineWords) {
        if (reducedMotion.matches) return;
        const animation = lightSubheadlineWord(word);
        lightAnimations.push(animation);
        try {
            await animation.finished;
        } catch {
            return;
        }
    }

    const shimmerAnimations = shimmerSubheadline();
    try {
        await Promise.all(shimmerAnimations.map((animation) => animation.finished));
    } catch {
        return;
    }
    shimmerAnimations.forEach((animation) => animation.cancel());
    lightAnimations.forEach((animation) => animation.cancel());

    if (!reducedMotion.matches) {
        window.setTimeout(runSubheadlinePulse, 2200);
    }
}

runSubheadlinePulse();

// Header

const pulseColor = '#c90018';
let animationTimer;
let activeAnimations = [];
let brand;
let brandIcon;
let brandLetters = [];

function animateIconNudge() {
    return brandIcon.animate(
        [
            { transform: 'rotate(0deg) scale(1)', offset: 0 },
            { transform: 'rotate(-7deg) scale(1.05)', offset: 0.035 },
            { transform: 'rotate(6deg) scale(1.05)', offset: 0.07 },
            { transform: 'rotate(-4deg) scale(1.03)', offset: 0.105 },
            { transform: 'rotate(2deg) scale(1.01)', offset: 0.14 },
            { transform: 'rotate(0deg) scale(1)', offset: 0.18 },
            { transform: 'rotate(0deg) scale(1)', offset: 1 },
        ],
        { duration: 810, easing: 'ease-in-out' },
    );
}

function animateLetter(letter) {
    return letter.animate(
        [
            { color: '#252525', transform: 'scale(1)' },
            { color: pulseColor, transform: 'scale(1.28)', offset: 0.35 },
            { color: '#252525', transform: 'scale(1)', offset: 1 },
        ],
        { duration: 420, easing: 'ease-in-out' },
    );
}

async function runBrandAnimation() {
    if (reducedMotion.matches) return;

    activeAnimations = [animateIconNudge()];
    try {
        await activeAnimations[0].finished;
    } catch {
        return;
    }

    for (const letter of brandLetters) {
        if (reducedMotion.matches) return;
        const animation = animateLetter(letter);
        activeAnimations.push(animation);
        try {
            await animation.finished;
        } catch {
            return;
        }
    }

    if (!reducedMotion.matches) {
        animationTimer = window.setTimeout(runBrandAnimation, 4500);
    }
}

reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
        window.clearTimeout(animationTimer);
        activeAnimations.forEach((animation) => animation.cancel());
        activeAnimations = [];
    } else {
        runBrandAnimation();
    }
});

function setupBrand() {
    brand = document.querySelector('.brand');
    brandIcon = document.querySelector('.brand img');
    brandLetters = [...document.querySelectorAll('.brand-name span')];
    if (!brand || !brandIcon) return;

    runBrandAnimation();
    brand.addEventListener('click', () => {
    if (reducedMotion.matches) return;

    const clickAnimation = brandIcon.animate(
        [
            { transform: 'rotate(0deg) scale(1)' },
            { transform: 'rotate(-9deg) scale(1.08)', offset: 0.35 },
            { transform: 'rotate(8deg) scale(1.08)', offset: 0.7 },
            { transform: 'rotate(0deg) scale(1)' },
        ],
        { duration: 420, easing: 'ease-out' },
    );
    clickAnimation.finished.then(() => {
        brandLetters.reduce((sequence, letter) => sequence.then(() => animateLetter(letter).finished), Promise.resolve());
    }).catch(() => {});
    });
}

function setActiveNavigation(activeLink) {
    for (const link of document.querySelectorAll('.navigation a')) {
        const isActive = link === activeLink;
        link.classList.toggle('is-active', isActive);
        if (isActive) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    }
}

function markActiveNavigation() {
    const currentPath = window.location.pathname.replace(/\/+$/, '');
    const currentFolder = currentPath.split('/').slice(0, -1).pop() || '';

    for (const link of document.querySelectorAll('.navigation a')) {
        const destination = new URL(link.href, window.location.href);
        const destinationPath = destination.pathname.replace(/\/+$/, '');
        const destinationFolder = destinationPath.split('/').slice(0, -1).pop() || '';
        if (destinationFolder === currentFolder) {
            setActiveNavigation(link);
            break;
        }
    }
}

function setupMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const headerMenu = document.querySelector('.header-menu');
    if (!menuToggle || !headerMenu) return;

    menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
    headerMenu?.classList.toggle('is-open', !isOpen);
    });

    headerMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        setActiveNavigation(link);
        menuToggle?.setAttribute('aria-expanded', 'false');
        menuToggle?.setAttribute('aria-label', 'Abrir menu');
        headerMenu.classList.remove('is-open');
    });
    });
}



setupBrand();
setupMenu();
markActiveNavigation();

// Footer

const legalContent = {
        termos: {
          title: "Termos de Uso",
          paragraphs: [
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          ]
        },
        privacidade: {
          title: "Política de Privacidade",
          paragraphs: [
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          ]
        }
      };

const legalPanel = document.querySelector("#legal-panel");
const legalTitle = document.querySelector("#legal-title");
const legalBody = document.querySelector("#legal-content");
const legalButtons = document.querySelectorAll("[data-legal-tab]");
const closeLegalPanel = document.querySelector(".legal-close");

function closeLegal() {
    if (legalPanel?.open) legalPanel.close();
    legalButtons.forEach((button) => button.setAttribute("aria-expanded", "false"));
}

legalButtons.forEach((button) => {
        button.addEventListener("click", () => {
        const tab = button.dataset.legalTab;
        if (!legalPanel || !legalTitle || !legalBody || !legalContent[tab]) return;
        const isOpenTab = legalPanel.open && legalTitle.textContent === legalContent[tab].title;

        if (isOpenTab) {
            closeLegal();
            return;
        }

        legalTitle.textContent = legalContent[tab].title;
        legalBody.replaceChildren(
            ...legalContent[tab].paragraphs.map((text) => {
            const paragraph = document.createElement("p");
            paragraph.textContent = text;
            return paragraph;
            })
        );
        legalPanel.showModal();
        legalButtons.forEach((item) => {
            item.setAttribute("aria-expanded", String(item === button));
        });
        });
});

legalPanel?.addEventListener("close", () => {
    legalButtons.forEach((button) => button.setAttribute("aria-expanded", "false"));
});

closeLegalPanel?.addEventListener("click", closeLegal);

// Page transition
const navigationCurtain = document.querySelector('.page-curtain');
const navigationReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll('a[href]').forEach((link) => {
    link.addEventListener('click', (event) => {
        const destination = new URL(link.href, window.location.href);
        if (destination.origin !== window.location.origin || destination.hash || !navigationCurtain) return;
        if (navigationReducedMotion.matches) return;

        event.preventDefault();
        navigationCurtain.classList.remove('page-curtain--opening');
        navigationCurtain.classList.add('page-curtain--closing');
        window.setTimeout(() => {
            window.location.href = destination.href;
        }, 700);
    });
});

// Contact panel
const contactPanel = document.querySelector('#contact-panel');
const contactButton = document.querySelector('.contact-button');
const contactClose = contactPanel?.querySelector('.contact-panel__close');
const contactForm = contactPanel?.querySelector('.contact-form');

contactButton?.addEventListener('click', () => {
    if (contactPanel && !contactPanel.open) contactPanel.showModal();
});
contactClose?.addEventListener('click', () => contactPanel?.close());
contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
});
contactPanel?.addEventListener('click', (event) => {
    if (event.target === contactPanel) contactPanel.close();
});

// Contact input validation
const contactMethodField = document.querySelector('#contact-method');
const contactValueField = document.querySelector('#contact-value');
const contactEmailGroup = document.querySelector('#contact-email-group');
const contactNumberGroup = document.querySelector('#contact-number-group');

function updateContactInput() {
    if (!contactMethodField || !contactValueField) return;

    const isEmail = contactMethodField.value === 'email';
    if (contactNumberGroup) contactNumberGroup.hidden = isEmail;
    if (contactEmailGroup) contactEmailGroup.hidden = !isEmail;
    contactValueField.type = isEmail ? 'email' : 'tel';
    contactValueField.inputMode = isEmail ? 'email' : 'numeric';
    contactValueField.pattern = isEmail ? '[^\\s@]+@[^\\s@]+\\.[^\\s@]+' : '.*';
    contactValueField.placeholder = isEmail ? 'Digite seu e-mail' : 'Digite apenas números';
    contactValueField.value = '';
}

contactMethodField?.addEventListener('change', updateContactInput);
const phoneFormats = {
    '+55': { groups: [2, 5, 4], separators: [' ', '-'] },
    '+1': { groups: [3, 3, 4], separators: [') ', '-'], prefix: '(' },
    '+351': { groups: [3, 3, 3], separators: [' ', ' '] },
    '+34': { groups: [3, 3, 3], separators: [' ', ' '] },
    '+33': { groups: [2, 2, 2, 2, 2], separators: [' ', ' ', ' ', ' '] },
    '+44': { groups: [4, 3, 4], separators: [' ', ' '] },
    '+49': { groups: [4, 4, 4], separators: [' ', ' '] },
    '+39': { groups: [3, 3, 4], separators: [' ', ' '] },
    '+81': { groups: [2, 4, 4], separators: ['-', '-'] },
    '+86': { groups: [3, 4, 4], separators: [' ', ' '] },
    '+52': { groups: [3, 3, 4], separators: [' ', ' '] },
    '+54': { groups: [2, 4, 4], separators: [' ', '-'] },
    '+56': { groups: [1, 4, 4], separators: [' ', ' '] },
    '+57': { groups: [3, 3, 4], separators: [' ', ' '] },
    '+58': { groups: [3, 3, 4], separators: [' ', ' '] },
    '+91': { groups: [5, 5], separators: [' '] },
    '+7': { groups: [3, 3, 2, 2], separators: [') ', '-', '-'], prefix: '(' },
    '+27': { groups: [2, 3, 4], separators: [' ', ' '] },
    '+61': { groups: [1, 4, 4], separators: [' ', ' '] },
    '+82': { groups: [2, 4, 4], separators: ['-', '-'] },
};

function formatPhoneNumber(value) {
    const digits = value.replace(/\D/g, '').slice(0, 15);
    const countryCode = document.querySelector('#country-code')?.value;
    const format = phoneFormats[countryCode];
    if (!format) return digits.replace(/(\d{3})(?=\d)/g, '$1 ');

    let result = '';
    let position = 0;
    format.groups.forEach((size, index) => {
        const part = digits.slice(position, position + size);
        if (!part) return;
        if (index > 0) result += format.separators[index - 1] || ' ';
        if (index === 0 && format.prefix) result += format.prefix;
        result += part;
        position += size;
    });
    return result;
}

contactValueField?.addEventListener('input', () => {
    if (contactMethodField?.value !== 'email') {
        contactValueField.value = formatPhoneNumber(contactValueField.value);
    }
});

document.querySelector('#country-code')?.addEventListener('change', () => {
    if (contactValueField && contactMethodField?.value !== 'email') {
        contactValueField.value = formatPhoneNumber(contactValueField.value);
    }
});

updateContactInput();
