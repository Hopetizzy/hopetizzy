/**
 * Hopetizzy Portfolio Script
 * Handles navigation, smooth scrolling, and interactions.
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- Typewriter Effect ---
    // We execute this immediately to ensure text appears even if other things fail
    const tw1 = document.getElementById('tw-1');
    const tw2 = document.getElementById('tw-2');

    const typeText = (element, text, speed, callback) => {
        let i = 0;
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                if (callback) callback();
            }
        }
        type();
    };

    if (tw1 && tw2) {
        // Clear initial content just in case
        tw1.innerHTML = "";
        tw2.innerHTML = "";

        // Start typing
        setTimeout(() => {
            typeText(tw1, "Designing Logic,", 50, () => {
                tw1.innerHTML += "<br>";
                setTimeout(() => {
                    typeText(tw2, "Composing Experiences.", 50);
                }, 300);
            });
        }, 500);
    } else {
        // Fallback if elements not found (shouldn't happen)
        console.warn("Typewriter elements not found");
    }

    // --- Mobile Navigation Toggle ---
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('open');
        });
    }

    // Close mobile menu when clicking a link
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Scroll Reveal Animations ---
    // We use a "safety first" approach. 
    // We only hide elements IF the observer is supported and ready.

    const animatedElements = document.querySelectorAll('.about-card, .project-card, .skill-item, .section-title, .section-subtitle, .skill-category h3');

    // Add CSS for animation states
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        .reveal-element {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s cubic-bezier(0.5, 0, 0, 1), transform 0.8s cubic-bezier(0.5, 0, 0, 1);
        }
        .reveal-element.visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(styleSheet);

    // Observer Logic
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply classes and observe
    animatedElements.forEach(el => {
        el.classList.add('reveal-element');
        observer.observe(el);
    });

    // Safety Net: Force visibility after 3 seconds in case logic fails
    setTimeout(() => {
        animatedElements.forEach(el => {
            if (!el.classList.contains('visible')) {
                el.classList.add('visible');
            }
        });
    }, 3000);


    // --- Custom Cursor ---
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');

    if (matchMedia('(pointer:fine)').matches && cursor && follower) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.top = e.clientY + 'px';
            cursor.style.left = e.clientX + 'px';

            // Lag effect for follower
            setTimeout(() => {
                follower.style.top = e.clientY + 'px';
                follower.style.left = e.clientX + 'px';
            }, 50);
        });

        // Interactive hover states
        const hoverables = document.querySelectorAll('a, button, .project-card');
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('active');
                follower.classList.add('active');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('active');
                follower.classList.remove('active');
            });
        });
    }

    // --- Canvas Particle Background ---
    const canvas = document.getElementById('canvas-bg');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray;

        const setCanvasSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        };

        window.addEventListener('resize', setCanvasSize);

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2;
                this.speedX = (Math.random() * 0.5) - 0.25;
                this.speedY = (Math.random() * 0.5) - 0.25;
                this.color = 'rgba(124, 58, 237, 0.3)'; // Violet
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
                if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
            }
            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            particlesArray = [];
            // High density
            const numberOfParticles = (canvas.width * canvas.height) / 8000;
            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();

                // Connections
                for (let j = i; j < particlesArray.length; j++) {
                    const dx = particlesArray[i].x - particlesArray[j].x;
                    const dy = particlesArray[i].y - particlesArray[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 120) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(124, 58, 237, ${1 - distance / 120})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                        ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        }

        setCanvasSize();
        animateParticles();
    }

    // --- 3D Tilt Effect ---
    const tiltCards = document.querySelectorAll('.glass-card');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });

    // --- Magnetic Buttons ---
    const buttons = document.querySelectorAll('.btn, .btn-sm');

    buttons.forEach(btn => {
        btn.classList.add('btn-magnetic'); // Add hook class

        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Magnetic pull strength
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0px, 0px)';
        });
    });

    // --- TizzyBot Terminal Logic ---
    const terminalInput = document.getElementById('terminal-input');
    const terminalOutput = document.querySelector('.terminal-output');
    const terminalBody = document.getElementById('terminal-body');

    if (terminalInput) {
        let contactStep = 0; // 0: Idle, 1: Name, 2: Email, 3: Message
        let contactData = { name: '', email: '', message: '' };

        const print = (text, isHtml = false) => {
            const p = document.createElement('p');
            if (isHtml) p.innerHTML = text;
            else p.textContent = text;
            terminalOutput.appendChild(p);
            terminalBody.scrollTop = terminalBody.scrollHeight;
        };

        const handleCommand = (cmd) => {
            const lowerCmd = cmd.toLowerCase().trim();

            if (contactStep > 0) {
                // Handling Contact Flow
                if (lowerCmd === 'cancel') {
                    contactStep = 0;
                    print('Contact process cancelled.', false);
                    document.querySelector('.prompt').innerHTML = 'visitor@tizzy:~$';
                    return;
                }

                if (contactStep === 1) {
                    contactData.name = cmd;
                    print(`Nice to meet you, ${cmd}. What's your email address?`);
                    document.querySelector('.prompt').innerHTML = 'Email: ';
                    contactStep = 2;
                } else if (contactStep === 2) {
                    contactData.email = cmd;
                    print('Got it. detailed message?');
                    document.querySelector('.prompt').innerHTML = 'Message: ';
                    contactStep = 3;
                } else if (contactStep === 3) {
                    contactData.message = cmd;
                    print('Sending transmission...');

                    // Simulate API Call
                    setTimeout(() => {
                        print('<span style="color: #4ade80;">✔ Message sent successfully!</span>', true);
                        print('Tizzy will get back to you shortly.');
                        contactStep = 0;
                        document.querySelector('.prompt').innerHTML = 'visitor@tizzy:~$';
                    }, 1500);
                }
                return;
            }

            // Standard Commands
            switch (lowerCmd) {
                case 'help':
                    print('<span class="cmd">about</span>    - Who is Tizzy?');
                    print('<span class="cmd">skills</span>   - View technical arsenal');
                    print('<span class="cmd">contact</span>  - Send a message');
                    print('<span class="cmd">clear</span>    - Clear terminal');
                    print('', true);
                    break;
                case 'about':
                    print('Hopetizzy: Frontend Developer & Music Producer based in the digital void.');
                    break;
                case 'skills':
                    print('HTML5, CSS3, JavaScript, React.js, UI/UX Design');
                    break;
                case 'contact':
                    contactStep = 1;
                    print('Initiating contact protocol...');
                    print('What is your name? (type "cancel" to exit)');
                    document.querySelector('.prompt').innerHTML = 'Name: ';
                    break;
                case 'clear':
                    terminalOutput.innerHTML = '';
                    break;
                default:
                    if (lowerCmd !== '') {
                        print(`Command not found: ${cmd}. Type <span class="cmd">help</span>.`, true);
                    }
            }
        };

        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const cmd = terminalInput.value;
                // Echo the command
                if (contactStep === 0) {
                    const p = document.createElement('p');
                    p.innerHTML = `<span class="prompt">visitor@tizzy:~$</span> ${cmd}`;
                    terminalOutput.appendChild(p);
                } else {
                    // During contact flow, echo just the value
                    const p = document.createElement('p');
                    const promptText = document.querySelector('.prompt').textContent;
                    p.innerHTML = `<span class="prompt">${promptText}</span> ${cmd}`;
                    terminalOutput.appendChild(p);
                }

                handleCommand(cmd);
                terminalInput.value = '';
                terminalBody.scrollTop = terminalBody.scrollHeight;
            }
        });

        // Focus trap
        document.querySelector('.terminal-window').addEventListener('click', () => {
            terminalInput.focus();
        });
    }
});
