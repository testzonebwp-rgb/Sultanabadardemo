document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Header Behavior
    const header = document.querySelector('.header');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();

    // World Clocks Updating Logic
    const timePk = document.getElementById('time-pk');
    const timeUae = document.getElementById('time-uae');
    const timeUk = document.getElementById('time-uk');
    const timeUs = document.getElementById('time-us');

    const updateClocks = () => {
        const now = new Date();
        const options = { hour: '2-digit', minute: '2-digit', hour12: true };

        if (timePk) timePk.textContent = now.toLocaleTimeString('en-US', { ...options, timeZone: 'Asia/Karachi' });
        if (timeUae) timeUae.textContent = now.toLocaleTimeString('en-US', { ...options, timeZone: 'Asia/Dubai' });
        if (timeUk) timeUk.textContent = now.toLocaleTimeString('en-US', { ...options, timeZone: 'Europe/London' });
        if (timeUs) timeUs.textContent = now.toLocaleTimeString('en-US', { ...options, timeZone: 'America/New_York' });
    };

    // Update immediately, then every second
    updateClocks();
    setInterval(updateClocks, 1000);

    // 2. Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileToggle.classList.toggle('active');

            // Toggle body scroll
            if (navLinks.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close menu on link click
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileToggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // 3. Scroll Reveal Animations (Intersection Observer)
    const fadeUpElements = document.querySelectorAll('.fade-up');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target); 
            }
        });
    }, revealOptions);

    fadeUpElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 4. Number Counter Animation for Stats
    const statsElements = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    const animateCounters = () => {
        statsElements.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps approx

            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    stat.innerText = Math.ceil(current).toLocaleString();
                    requestAnimationFrame(updateCounter);
                } else {
                    // Add '+' to specific ones if needed, or just set exact
                    stat.innerText = target.toLocaleString() + '+';
                }
            };
            updateCounter();
        });
    };

    // Trigger counters only when stats section is in view
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasAnimated) {
                hasAnimated = true;
                animateCounters();
            }
        }, { threshold: 0.5 });

        statsObserver.observe(statsSection);
    }

    // 5. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Adjust for sticky header height
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 6. 3D Tilt Effect for Cards
    const tiltCards = document.querySelectorAll('.tilt-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -12;
            const rotateY = ((x - centerX) / centerX) * 12;

            card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            card.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 0.5s ease-out';
        });

        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });

    // 7. Email Webmail Options Toggle
    const emailBtnContainer = document.querySelector('.email-btn-container');
    const emailBtn = document.querySelector('.btn-email');

    if (emailBtnContainer && emailBtn) {
        emailBtn.addEventListener('click', (e) => {
            e.preventDefault();
            emailBtnContainer.classList.toggle('active');
            e.stopPropagation();
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!emailBtnContainer.contains(e.target)) {
                emailBtnContainer.classList.remove('active');
            }
        });

        // Handle Copy Address Button
        const copyBtn = document.querySelector('.btn-copy-email');
        if (copyBtn) {
            copyBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const emailAddress = 'info@sultanabadar.org';
                navigator.clipboard.writeText(emailAddress).then(() => {
                    const label = copyBtn.querySelector('.copy-text-label');
                    if (label) {
                        const originalText = label.innerText;
                        label.innerText = 'Copied!';
                        setTimeout(() => {
                            label.innerText = originalText;
                            emailBtnContainer.classList.remove('active');
                        }, 2000);
                    }
                }).catch(err => console.error('Failed to copy', err));
            });
        }
    }

    // 8. Donation QR Code Modal Logic
    const donateModal = document.getElementById('donate-modal');
    const openDonateModalBtn = document.getElementById('open-donate-modal');
    const closeDonateModalBtn = document.querySelector('.close-modal');

    if (donateModal && openDonateModalBtn && closeDonateModalBtn) {
        openDonateModalBtn.addEventListener('click', (e) => {
            e.preventDefault();
            donateModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling under modal
        });

        closeDonateModalBtn.addEventListener('click', () => {
            donateModal.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Close when clicking outside of the modal content
        donateModal.addEventListener('click', (e) => {
            if (e.target === donateModal) {
                donateModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // 9. Analogue Clock Logic
    const secondHand = document.querySelector('.second-hand');
    const minsHand = document.querySelector('.min-hand');
    const hourHand = document.querySelector('.hour-hand');
    const dateDisplay = document.getElementById('clock-date-display');

    const updateAnalogueClock = () => {
        if (!secondHand || !minsHand || !hourHand) return;

        const now = new Date();

        const seconds = now.getSeconds();
        const secondsDegrees = (seconds / 60) * 360;
        secondHand.style.transform = `rotate(${secondsDegrees}deg)`;

        const mins = now.getMinutes();
        const minsDegrees = ((mins / 60) * 360) + ((seconds / 60) * 6);
        minsHand.style.transform = `rotate(${minsDegrees}deg)`;

        const hour = now.getHours();
        const hourDegrees = ((hour / 12) * 360) + ((mins / 60) * 30);
        hourHand.style.transform = `rotate(${hourDegrees}deg)`;

        if (dateDisplay) {
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            dateDisplay.textContent = now.toLocaleDateString('en-US', options);
        }
    };

    if (document.querySelector('.elegant-clock')) {
        setInterval(updateAnalogueClock, 1000);
        updateAnalogueClock(); // Initial call
    }
});
