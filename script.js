document.addEventListener('DOMContentLoaded', () => {
    // --- MOBILE MENU TOGGLE ---
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });

        // Close menu when a link is clicked
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.querySelector('i').classList.replace('fa-times', 'fa-bars');
            });
        });
    }

    // --- STICKY NAVIGATION ON SCROLL ---
    const headerNav = document.getElementById('headerNav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            headerNav.classList.add('scrolled');
        } else {
            headerNav.classList.remove('scrolled');
        }
    });

    // --- ACTIVE LINK SELECTION ON SCROLL ---
    const sections = document.querySelectorAll('section, header');
    const navLinksList = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id') || '';
            }
        });

        navLinksList.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // --- TAB SYSTEM (ABOUT SECTION) ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked button
            btn.classList.add('active');

            // Hide all tab contents
            tabContents.forEach(content => content.classList.remove('active'));
            // Show corresponding tab content
            const targetId = btn.getAttribute('data-tab');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // --- INTERACTIVE DONATION FORM ---
    const donTabs = document.querySelectorAll('.don-tab');
    const amountBtns = document.querySelectorAll('.amount-btn');
    const customAmountInput = document.getElementById('customAmount');
    const impactText = document.getElementById('impactText');
    const donationForm = document.getElementById('donationForm');
    const paymentModal = document.getElementById('paymentModal');
    const successModal = document.getElementById('successModal');
    const closeModals = document.querySelectorAll('.modal-close, .modal-btn-close');
    const paymentForm = document.getElementById('paymentForm');

    let selectedFrequency = 'monthly';
    let selectedAmount = 50;

    // Donation frequency tabs
    donTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            donTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            selectedFrequency = tab.getAttribute('data-freq');
            updateImpactMessage();
        });
    });

    // Preset amount buttons
    amountBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            amountBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedAmount = parseInt(btn.getAttribute('data-amount'));
            if (customAmountInput) customAmountInput.value = ''; // Clear custom input
            updateImpactMessage();
        });
    });

    // Custom amount input
    if (customAmountInput) {
        customAmountInput.addEventListener('input', () => {
            amountBtns.forEach(b => b.classList.remove('active')); // Deselect presets
            const val = parseInt(customAmountInput.value);
            if (val > 0) {
                selectedAmount = val;
            } else {
                selectedAmount = 0;
            }
            updateImpactMessage();
        });
    }

    function updateImpactMessage() {
        if (!impactText) return;
        const freqText = selectedFrequency === 'once' ? 'one-time gift' : 'monthly donation';
        let output = '';

        if (selectedAmount <= 0) {
            output = `Your ${freqText} will help fund critical community support services.`;
        } else if (selectedAmount < 25) {
            output = `Your $${selectedAmount} ${freqText} will provide healthy meals for ${Math.max(1, Math.floor(selectedAmount / 5))} children.`;
        } else if (selectedAmount < 75) {
            output = `Your $${selectedAmount} ${freqText} will supply school kits and textbooks for ${Math.max(1, Math.floor(selectedAmount / 25))} students.`;
        } else if (selectedAmount < 150) {
            output = `Your $${selectedAmount} ${freqText} will sponsor medical checkups and basic healthcare support for a family.`;
        } else {
            output = `Your $${selectedAmount} ${freqText} will provide vocational skill training & empowerment workshops for women.`;
        }

        impactText.textContent = output;
    }

    // Trigger payment details modal on donation form submit
    if (donationForm) {
        donationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (selectedAmount <= 0) {
                alert('Please enter or select a donation amount.');
                return;
            }
            // Populate donation amount display in modal
            const donateAmountDisplay = document.getElementById('donateAmountDisplay');
            if (donateAmountDisplay) {
                donateAmountDisplay.textContent = `$${selectedAmount} (${selectedFrequency})`;
            }
            paymentModal.classList.add('active');
        });
    }

    // Payment Form Submit (Simulation)
    if (paymentForm) {
        paymentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            paymentModal.classList.remove('active');
            
            // Show Success Modal
            const successMsg = document.getElementById('successMsg');
            if (successMsg) {
                successMsg.innerHTML = `Your transaction has been processed. A donation receipt of <strong>$${selectedAmount}</strong> has been sent to your email. Thank you for making a difference!`;
            }
            successModal.classList.add('active');

            // Reset forms
            donationForm.reset();
            paymentForm.reset();
            if (customAmountInput) customAmountInput.value = '';
            amountBtns.forEach(b => b.classList.remove('active'));
            if (amountBtns[1]) amountBtns[1].classList.add('active'); // Reset to default preset
            selectedAmount = 50;
            updateImpactMessage();
        });
    }

    // Close Modals
    closeModals.forEach(closeBtn => {
        closeBtn.addEventListener('click', () => {
            paymentModal.classList.remove('active');
            successModal.classList.remove('active');
            const alertModal = document.getElementById('alertModal');
            if (alertModal) alertModal.classList.remove('active');
        });
    });

    // Close modal when clicking outside content
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
        }
    });

    // --- STATS COUNTER ANIMATION ---
    const statNums = document.querySelectorAll('.stat-num');
    let started = false;

    function startCounter() {
        statNums.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const suffix = counter.getAttribute('data-suffix') || '';
            const speed = 100; // time in ms for updates
            let count = 0;
            const inc = target / speed;

            const updateCount = () => {
                count += inc;
                if (count < target) {
                    counter.innerText = Math.floor(count) + suffix;
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target + suffix;
                }
            };
            updateCount();
        });
    }

    // Scroll trigger for counter animation
    const statsSection = document.getElementById('stats');
    if (statsSection) {
        const checkScroll = () => {
            const sectionPos = statsSection.getBoundingClientRect().top;
            const screenHeight = window.innerHeight;
            if (sectionPos < screenHeight - 100 && !started) {
                startCounter();
                started = true;
                window.removeEventListener('scroll', checkScroll);
            }
        };
        window.addEventListener('scroll', checkScroll);
        // Initial check in case it is already visible
        checkScroll();
    }

    // --- VOLUNTEER FORM HANDLING ---
    const volunteerForm = document.getElementById('volunteerForm');
    const alertModal = document.getElementById('alertModal');
    const alertModalTitle = document.getElementById('alertModalTitle');
    const alertModalMsg = document.getElementById('alertModalMsg');

    if (volunteerForm) {
        volunteerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fullName = document.getElementById('volName').value;
            const email = document.getElementById('volEmail').value;
            const interest = document.getElementById('volInterest').value;

            if (fullName && email) {
                if (alertModal && alertModalTitle && alertModalMsg) {
                    alertModalTitle.textContent = "Welcome Aboard!";
                    alertModalMsg.innerHTML = `Thank you, <strong>${fullName}</strong>, for volunteering to support our <strong>${interest}</strong> program. An onboarding email guide has been sent to <strong>${email}</strong>. Our team will contact you shortly.`;
                    alertModal.classList.add('active');
                }
                volunteerForm.reset();
            }
        });
    }

    // --- CONTACT FORM HANDLING ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;

            if (name && email) {
                if (alertModal && alertModalTitle && alertModalMsg) {
                    alertModalTitle.textContent = "Message Received!";
                    alertModalMsg.innerHTML = `Hi <strong>${name}</strong>, thank you for reaching out to Helping Hands Foundation. We have received your inquiry and will respond to you at <strong>${email}</strong> within 24 business hours.`;
                    alertModal.classList.add('active');
                }
                contactForm.reset();
            }
        });
    }

    // --- GALLERY FILTER SYSTEM ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filterValue === 'all') {
                    item.style.display = 'block';
                    setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 50);
                } else if (item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => { item.style.display = 'none'; }, 300);
                }
            });
        });
    });

    // --- TESTIMONIALS SLIDER ---
    const track = document.querySelector('.testimonial-track');
    const slides = document.querySelectorAll('.testimonial-card');
    const dotsContainer = document.querySelector('.slider-dots');

    if (track && slides.length > 0) {
        let currentSlide = 0;
        let slideInterval;

        // Create dots dynamically
        slides.forEach((_, idx) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (idx === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                goToSlide(idx);
                resetInterval();
            });
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.dot');

        function goToSlide(idx) {
            currentSlide = idx;
            track.style.transform = `translateX(-${currentSlide * 100}%)`;
            dots.forEach(d => d.classList.remove('active'));
            if (dots[currentSlide]) dots[currentSlide].classList.add('active');
        }

        function nextSlide() {
            let next = currentSlide + 1;
            if (next >= slides.length) next = 0;
            goToSlide(next);
        }

        function startInterval() {
            slideInterval = setInterval(nextSlide, 5000);
        }

        function resetInterval() {
            clearInterval(slideInterval);
            startInterval();
        }

        startInterval();
    }
});
