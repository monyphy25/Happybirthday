class RomanticSurprise {
    constructor() {
        // Screens
        this.screenIntro = document.getElementById('screen-intro');
        this.screenEnvelope = document.getElementById('screen-envelope');
        this.screenCake = document.getElementById('screen-cake');

        // Elements
        this.startBtn = document.getElementById('start-btn');
        this.envelopeScene = document.querySelector('.envelope-scene');
        this.envelope = document.getElementById('envelope');
        this.openText = document.getElementById('open-text');
        this.polaroid = document.querySelector('.polaroid');
        this.letterTitle = document.querySelector('.letter-title');
        this.typewriterText = document.getElementById('typewriterText');
        this.nextBtn = document.getElementById('next-btn');
        this.candles = document.querySelectorAll('.candle');

        // State
        this.candlesBlownMsgShown = false;

        // The Letter Message
        this.message = "ជូនចំពោះមនុស្សដ៏អស្ចារ្យបំផុតនៅក្នុងពិភពលោករបស់បង,\n\nចាប់តាំងពីពេលដែលអូនបានចូលមកក្នុងជីវិតរបស់បង អ្វីៗគ្រប់យ៉ាងប្រែជាស្រស់បំព្រង កក់ក្តៅ និងស្រស់ស្អាតជាងមុន។ ថ្ងៃនេះគឺជាថ្ងៃដ៏ពិសេសសម្រាប់អូន។\n\nអូនគឺជាមិត្តល្អបំផុតរបស់បង និងជាក្តីសុខរបស់បង។ បងស្រលាញ់ស្នាមញញឹមរបស់អូន ភាពសប្បុរសរបស់អូន និងរបៀបដែលអូនធ្វើឲ្យបេះដូងបងលោតខុសចង្វាក់ជារៀងរាល់ថ្ងៃ។\n\nរីករាយថ្ងៃកំណើត អូនសម្លាញ់។ សូមឲ្យឆ្នាំនេះក្លាយជាឆ្នាំដ៏ល្អបំផុត។\n\nស្រលាញ់អូនជារៀងរហូត។ ❤️";

        this.init();
    }

    init() {
        this.createFireflies();
        this.attachEventListeners();
    }

    createFireflies() {
        const firefliesContainer = document.getElementById('fireflies');
        const numFireflies = window.innerWidth < 768 ? 40 : 80;

        for (let i = 0; i < numFireflies; i++) {
            const firefly = document.createElement('div');
            firefly.classList.add('firefly');

            // Random properties
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const delay = Math.random() * 10;
            const duration = Math.random() * 5 + 8;

            firefly.style.left = `${x}vw`;
            firefly.style.top = `${y}vh`;
            firefly.style.animationDelay = `${delay}s`;
            firefly.style.animationDuration = `${duration}s`;

            firefliesContainer.appendChild(firefly);
        }
    }

    attachEventListeners() {
        this.startBtn.addEventListener('click', () => this.transitionToEnvelope());

        this.envelopeScene.addEventListener('click', () => {
            if (!this.envelope.classList.contains('open')) {
                this.openEnvelope();
            }
        });

        this.nextBtn.addEventListener('click', () => this.transitionToCake());

        this.candles.forEach(candle => {
            candle.addEventListener('click', (e) => this.blowOutCandle(e.currentTarget));
        });
    }

    transitionToEnvelope() {
        this.screenIntro.classList.remove('active');
        setTimeout(() => {
            this.screenEnvelope.classList.add('active');
        }, 1000);
    }

    openEnvelope() {
        this.envelope.classList.add('open');
        this.openText.style.opacity = '0';

        // Fire soft rose confetti
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#4a0d21', '#7a1538', '#d4af37', '#fdfbf7']
        });

        // After envelope opens, reveal letter contents
        setTimeout(() => {
            this.polaroid.style.opacity = '1';
            this.polaroid.style.transform = 'rotate(-3deg) scale(1)';

            setTimeout(() => {
                this.letterTitle.style.opacity = '1';
                this.letterTitle.style.transition = 'opacity 1s';

                setTimeout(() => {
                    this.startTypewriter();
                }, 1000);
            }, 800);
        }, 1500);
    }

    startTypewriter() {
        let i = 0;
        this.typewriterText.innerHTML = '';

        const typeWriter = () => {
            if (i < this.message.length) {
                // Handle line breaks
                if (this.message.charAt(i) === '\n') {
                    this.typewriterText.innerHTML += '<br>';
                } else {
                    this.typewriterText.innerHTML += this.message.charAt(i);
                }

                // Auto scroll to bottom while typing (in case container is small)
                const letter = document.getElementById('letter');
                letter.scrollTop = letter.scrollHeight;

                i++;
                setTimeout(typeWriter, 40); // typing speed
            } else {
                // Done typing, show next button
                setTimeout(() => {
                    this.nextBtn.classList.remove('hidden');
                    setTimeout(() => {
                        this.nextBtn.style.opacity = '1';
                    }, 50);
                }, 1000);
            }
        };

        typeWriter();
    }

    transitionToCake() {
        this.screenEnvelope.classList.remove('active');
        setTimeout(() => {
            this.screenCake.classList.add('active');
        }, 1000);
    }

    blowOutCandle(candleElement) {
        const flame = candleElement.querySelector('.flame');
        if (!flame || flame.classList.contains('blown-out')) return;

        // Hide flame
        flame.classList.add('blown-out');

        // Add smoke effect
        const smoke = document.createElement('div');
        smoke.classList.add('smoke');
        candleElement.appendChild(smoke);

        // Check if all candles are blown out
        const activeFlames = document.querySelectorAll('.flame:not(.blown-out)');

        if (activeFlames.length === 0) {
            this.celebrate();
        }
    }

    celebrate() {
        // Change text
        const blowText = document.querySelector('.blow-text');
        blowText.textContent = "Yay! Happy Birthday!! 🎉";
        blowText.style.color = "#d4af37";
        blowText.style.fontSize = "1.5rem";
        blowText.style.fontWeight = "bold";
        blowText.style.animation = "none";
        blowText.style.opacity = "1";

        // Big Confetti
        const duration = 15 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 20 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, {
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            }));
            confetti(Object.assign({}, defaults, {
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            }));
        }, 250);
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    new RomanticSurprise();
});
