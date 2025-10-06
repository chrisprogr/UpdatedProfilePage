// Typed.js initialization
var typed = new Typed(".multiple-text", {
    strings: ["Frontend Developer", "Gamer", "Basketball Player"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

// Mobile menu toggle
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// Close mobile menu when clicking on a link
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    });
});

// Navbar functionality
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');

// Function to update active nav link
function updateActiveNavLink() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
}

// Update active nav link on scroll
window.addEventListener('scroll', updateActiveNavLink);

// FAST Smooth scroll for navigation links
document.querySelectorAll('.navbar a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Faster scrolling with shorter duration
            const targetPosition = targetElement.offsetTop - 80;
            const startPosition = window.pageYOffset;
            const distance = targetPosition - startPosition;
            const duration = 500; // Reduced from 1000ms to 500ms for faster scrolling
            let start = null;

            function animation(currentTime) {
                if (start === null) start = currentTime;
                const timeElapsed = currentTime - start;
                const progress = Math.min(timeElapsed / duration, 1);
                
                // Linear easing for faster feeling
                const ease = progress;
                
                window.scrollTo(0, startPosition + distance * ease);
                
                if (timeElapsed < duration) {
                    requestAnimationFrame(animation);
                } else {
                    // Update active nav link after scroll completion
                    updateActiveNavLink();
                }
            }

            requestAnimationFrame(animation);
        }
    });
});

// Update active nav link on page load
window.addEventListener('load', updateActiveNavLink);

// Close mobile menu when scrolling
window.onscroll = () => {
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

// Theme toggle functionality
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
    const themeIcon = themeToggle.querySelector('i');
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        
        if (document.body.classList.contains('light-theme')) {
            themeIcon.classList.remove('bx-moon');
            themeIcon.classList.add('bx-sun');
            themeToggle.innerHTML = '<i class="bx bx-moon"></i> Dark Mode';
        } else {
            themeIcon.classList.remove('bx-sun');
            themeIcon.classList.add('bx-moon');
            themeToggle.innerHTML = '<i class="bx bx-sun"></i> Light Mode';
        }
    });
}

// Profile image click effect
const profileImage = document.getElementById('profile-image');
if (profileImage) {
    profileImage.addEventListener('click', () => {
        profileImage.style.transform = 'scale(1.1) rotate(5deg)';
        profileImage.style.boxShadow = '0 0 30px #0ef';
        
        setTimeout(() => {
            profileImage.style.transform = 'scale(1) rotate(0deg)';
            profileImage.style.boxShadow = 'none';
        }, 500);
    });
}

// Form validation
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

// Validation functions
const validateName = (name) => {
    const nameRegex = /^[a-zA-Z\s]{2,50}$/;
    return nameRegex.test(name.trim());
};

const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
};

const validatePassword = (password) => {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return passwordRegex.test(password);
};

const validateMessage = (message) => {
    return message.trim().length >= 10 && message.trim().length <= 500;
};

// Show error message
const showError = (input, message) => {
    const formGroup = input.parentElement;
    const errorElement = formGroup.querySelector('.error-message');
    
    input.classList.remove('success');
    input.classList.add('error');
    errorElement.textContent = message;
};

// Show success state
const showSuccess = (input) => {
    const formGroup = input.parentElement;
    const errorElement = formGroup.querySelector('.error-message');
    
    input.classList.remove('error');
    input.classList.add('success');
    errorElement.textContent = '';
};

// Real-time validation
const setupRealTimeValidation = () => {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const messageInput = document.getElementById('message');

    if (nameInput) {
        nameInput.addEventListener('input', () => {
            if (nameInput.value.trim() === '') {
                showError(nameInput, 'Name is required');
            } else if (!validateName(nameInput.value)) {
                showError(nameInput, 'Name must be 2-50 characters and contain only letters');
            } else {
                showSuccess(nameInput);
            }
        });
    }

    if (emailInput) {
        emailInput.addEventListener('input', () => {
            if (emailInput.value.trim() === '') {
                showError(emailInput, 'Email is required');
            } else if (!validateEmail(emailInput.value)) {
                showError(emailInput, 'Please enter a valid email address');
            } else {
                showSuccess(emailInput);
            }
        });
    }

    if (passwordInput) {
        passwordInput.addEventListener('input', () => {
            if (passwordInput.value === '') {
                showError(passwordInput, 'Password is required');
            } else if (!validatePassword(passwordInput.value)) {
                showError(passwordInput, 'Password must be at least 8 characters with uppercase, lowercase, and number');
            } else {
                showSuccess(passwordInput);
            }
        });
    }

    if (messageInput) {
        messageInput.addEventListener('input', () => {
            if (messageInput.value.trim() === '') {
                showError(messageInput, 'Message is required');
            } else if (!validateMessage(messageInput.value)) {
                showError(messageInput, 'Message must be between 10 and 500 characters');
            } else {
                showSuccess(messageInput);
            }
        });
    }
};

// Form submission handler
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const message = document.getElementById('message').value;
        
        let isValid = true;
        
        // Validate all fields
        if (!validateName(name)) {
            showError(document.getElementById('name'), 'Please enter a valid name');
            isValid = false;
        }
        
        if (!validateEmail(email)) {
            showError(document.getElementById('email'), 'Please enter a valid email');
            isValid = false;
        }
        
        if (!validatePassword(password)) {
            showError(document.getElementById('password'), 'Please enter a valid password');
            isValid = false;
        }
        
        if (!validateMessage(message)) {
            showError(document.getElementById('message'), 'Please enter a valid message (10-500 characters)');
            isValid = false;
        }
        
        if (isValid) {
            // Simulate form submission
            formFeedback.textContent = 'Thank you! Your message has been sent successfully.';
            formFeedback.className = 'form-feedback success';
            
            // Reset form
            contactForm.reset();
            
            // Remove success classes
            document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
                input.classList.remove('success');
            });
            
            // Hide feedback after 5 seconds
            setTimeout(() => {
                formFeedback.style.display = 'none';
            }, 5000);
        } else {
            formFeedback.textContent = 'Please fix the errors above before submitting.';
            formFeedback.className = 'form-feedback error';
        }
    });
}

// Photo Album Functionality
const albumCard = document.getElementById('album-card');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const photoCounter = document.querySelector('.photo-counter');

let currentPhoto = 1;
const totalPhotos = 3;

// Photo data - replace with your actual images
const photos = [
    {
        front: {
            image: 'Our-Favorite-Picture.jpg',
            title: 'Our Favorite Picture',
            description: 'Click to see more memories'
        },
        back: {
            image: 'Polaroid.jpg',
            title: 'Our Polaroid Together',
            description: 'Click for next memory'
        }
    },
    {
        front: {
            image: 'Favorite Place.jpg',
            title: 'Nature Date',
            description: 'Click to see more memories'
        },
        back: {
            image: 'Our School Picture.jpg',
            title: 'I love your eyes',
            description: 'Click for next memory'
        }
    },
    {
        front: {
            image: 'Pretty baby.jpg',
            title: 'So pretty',
            description: 'Click to see more memories'
        },
        back: {
            image: 'Pretty.jpg',
            title: 'Fav Picture of yours',
            description: 'Click for next memory'
        }
    }
];

function updateAlbumCard() {
    if (!albumCard) return;
    
    const currentPhotoData = photos[currentPhoto - 1];
    const cardFront = albumCard.querySelector('.card-front');
    const cardBack = albumCard.querySelector('.card-back');
    
    // Update front card
    cardFront.querySelector('img').src = currentPhotoData.front.image;
    cardFront.querySelector('.photo-info h3').textContent = currentPhotoData.front.title;
    cardFront.querySelector('.photo-info p').textContent = currentPhotoData.front.description;
    
    // Update back card
    cardBack.querySelector('img').src = currentPhotoData.back.image;
    cardBack.querySelector('.photo-info h3').textContent = currentPhotoData.back.title;
    cardBack.querySelector('.photo-info p').textContent = currentPhotoData.back.description;
    
    // Update counter
    if (photoCounter) {
        photoCounter.textContent = `${currentPhoto}/${totalPhotos}`;
    }
    
    // Reset flip state
    albumCard.classList.remove('flipped');
}

// Flip card on click
if (albumCard) {
    albumCard.addEventListener('click', () => {
        albumCard.classList.toggle('flipped');
    });
}

// Next photo
if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currentPhoto = currentPhoto % totalPhotos + 1;
        updateAlbumCard();
    });
}

// Previous photo
if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currentPhoto = currentPhoto === 1 ? totalPhotos : currentPhoto - 1;
        updateAlbumCard();
    });
}

// Auto-flip every 5 seconds
if (albumCard) {
    setInterval(() => {
        if (!albumCard.classList.contains('flipped')) {
            albumCard.classList.add('flipped');
        } else {
            albumCard.classList.remove('flipped');
        }
    }, 5000);
}

// Friends cards hover effect - FULL SCREEN VERSION
document.querySelectorAll('.friend-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
        card.style.boxShadow = '0 0 30px #0ef';
        card.style.borderColor = '#0ef';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
        card.style.boxShadow = '0 0 20px rgba(0, 238, 255, 0.2)';
        card.style.borderColor = 'transparent';
    });
});

// Skill items hover effect
document.querySelectorAll('.skill-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateX(10px)';
        item.style.background = 'rgba(0, 238, 255, 0.1)';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateX(0)';
        item.style.background = '';
    });
});

// Project box click effect
document.querySelectorAll('.project-box').forEach(box => {
    box.addEventListener('click', (e) => {
        if (e.target.tagName !== 'A') {
            box.style.transform = 'scale(0.95)';
            setTimeout(() => {
                box.style.transform = '';
            }, 300);
        }
    });
});

// Contact info click effect
document.querySelectorAll('.contact-info').forEach(info => {
    info.addEventListener('click', () => {
        info.style.transform = 'scale(0.98)';
        setTimeout(() => {
            info.style.transform = '';
        }, 200);
    });
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Simplified Moods functionality
document.addEventListener('DOMContentLoaded', function() {
    const happyCard = document.querySelector('.happy-card');
    const stressedCard = document.querySelector('.stressed-card');
    const happyBtn = document.querySelector('.happy-btn');
    const stressedBtn = document.querySelector('.stressed-btn');
    const dailyNotes = document.querySelector('.daily-notes');
    const saveMoodBtn = document.querySelector('.save-mood-btn');
    const clearMoodBtn = document.querySelector('.clear-mood-btn');
    const happyCount = document.querySelector('.happy-card .stat-count');
    const stressedCount = document.querySelector('.stressed-card .stat-count');

    let currentMood = null;
    let moodData = {
        happy: 0,
        stressed: 0,
        todayMood: null,
        todayNotes: '',
        lastUpdated: null
    };

    // Load saved mood data
    function loadMoodData() {
        const savedData = localStorage.getItem('simpleMoodTracker');
        if (savedData) {
            moodData = JSON.parse(savedData);
            happyCount.textContent = moodData.happy;
            stressedCount.textContent = moodData.stressed;
            
            // Check if today's mood is already set
            const today = new Date().toDateString();
            if (moodData.lastUpdated === today && moodData.todayMood) {
                setActiveMood(moodData.todayMood);
                dailyNotes.value = moodData.todayNotes || '';
            }
        }
    }

    // Set active mood
    function setActiveMood(mood) {
        // Remove active class from both cards
        happyCard.classList.remove('active');
        stressedCard.classList.remove('active');
        
        // Add active class to selected mood
        if (mood === 'happy') {
            happyCard.classList.add('active');
            currentMood = 'happy';
        } else if (mood === 'stressed') {
            stressedCard.classList.add('active');
            currentMood = 'stressed';
        }
    }

    // Happy button click
    if (happyBtn) {
        happyBtn.addEventListener('click', function() {
            setActiveMood('happy');
        });
    }

    // Stressed button click
    if (stressedBtn) {
        stressedBtn.addEventListener('click', function() {
            setActiveMood('stressed');
        });
    }

    // Card clicks
    if (happyCard) {
        happyCard.addEventListener('click', function(e) {
            if (!e.target.classList.contains('mood-btn')) {
                setActiveMood('happy');
            }
        });
    }

    if (stressedCard) {
        stressedCard.addEventListener('click', function(e) {
            if (!e.target.classList.contains('mood-btn')) {
                setActiveMood('stressed');
            }
        });
    }

    // Save mood
    if (saveMoodBtn) {
        saveMoodBtn.addEventListener('click', function() {
            if (!currentMood) {
                alert('Please select a mood first!');
                return;
            }

            const today = new Date().toDateString();
            
            // Only increment count if it's a new day or different mood
            if (moodData.lastUpdated !== today || moodData.todayMood !== currentMood) {
                moodData[currentMood]++;
            }

            // Update today's data
            moodData.todayMood = currentMood;
            moodData.todayNotes = dailyNotes.value;
            moodData.lastUpdated = today;

            // Update display
            happyCount.textContent = moodData.happy;
            stressedCount.textContent = moodData.stressed;

            // Save to localStorage
            localStorage.setItem('simpleMoodTracker', JSON.stringify(moodData));

            // Show success animation
            const activeCard = document.querySelector('.mood-card.active');
            if (activeCard) {
                activeCard.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    activeCard.style.transform = '';
                }, 300);
            }

            // Show success message
            const originalText = saveMoodBtn.textContent;
            saveMoodBtn.textContent = 'Mood Saved!';
            saveMoodBtn.style.background = '#51cf66';
            
            setTimeout(() => {
                saveMoodBtn.textContent = originalText;
                saveMoodBtn.style.background = '#0ef';
            }, 2000);
        });
    }

    // Clear mood
    if (clearMoodBtn) {
        clearMoodBtn.addEventListener('click', function() {
            currentMood = null;
            if (dailyNotes) dailyNotes.value = '';
            if (happyCard) happyCard.classList.remove('active');
            if (stressedCard) stressedCard.classList.remove('active');
        });
    }

    // Initialize moods
    loadMoodData();
});

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    // Initialize real-time validation
    setupRealTimeValidation();
    
    // Initialize photo album
    updateAlbumCard();
    
    // Observe sections for animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // Add scroll event for header background
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(31, 36, 45, 0.98)';
            if (document.body.classList.contains('light-theme')) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
            }
        } else {
            header.style.background = 'rgba(31, 36, 45, 0.95)';
            if (document.body.classList.contains('light-theme')) {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
            }
        }
    });
});

// Social media links hover effect
document.querySelectorAll('.social-media a').forEach(link => {
    link.addEventListener('mouseenter', () => {
        link.style.transform = 'rotate(15deg) scale(1.2)';
    });
    
    link.addEventListener('mouseleave', () => {
        link.style.transform = 'rotate(0) scale(1)';
    });
});

// Button hover effects
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', () => {
        if (!button.classList.contains('theme-btn')) {
            button.style.background = '#00ccff';
            button.style.boxShadow = '0 0 25px #0ef';
        }
    });
    
    button.addEventListener('mouseleave', () => {
        if (!button.classList.contains('theme-btn')) {
            button.style.background = '#0ef';
            button.style.boxShadow = '0 0 10px #0ef';
        }
    });
});

// Loading animation for images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', function() {
        this.style.opacity = '1';
        this.style.transform = 'scale(1)';
    });
    
    // Set initial state
    img.style.opacity = '0';
    img.style.transform = 'scale(0.9)';
    img.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

// Keyboard navigation for photo album
document.addEventListener('keydown', (e) => {
    if (albumCard) {
        if (e.key === 'ArrowLeft') {
            currentPhoto = currentPhoto === 1 ? totalPhotos : currentPhoto - 1;
            updateAlbumCard();
        } else if (e.key === 'ArrowRight') {
            currentPhoto = currentPhoto % totalPhotos + 1;
            updateAlbumCard();
        } else if (e.key === ' ' || e.key === 'Enter') {
            albumCard.classList.toggle('flipped');
            e.preventDefault();
        }
    }
});

// Touch gestures for mobile photo album
if (albumCard) {
    let touchStartX = 0;
    let touchEndX = 0;

    albumCard.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    albumCard.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        
        if (touchEndX < touchStartX - swipeThreshold) {
            // Swipe left - next photo
            currentPhoto = currentPhoto % totalPhotos + 1;
            updateAlbumCard();
        } else if (touchEndX > touchStartX + swipeThreshold) {
            // Swipe right - previous photo
            currentPhoto = currentPhoto === 1 ? totalPhotos : currentPhoto - 1;
            updateAlbumCard();
        }
    }
}

// FAST Navigation - Alternative method for even faster scrolling
function fastScrollTo(targetElement) {
    const targetPosition = targetElement.offsetTop - 80;
    
    // Use native smooth scroll with faster behavior
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
    
    // Update active nav link after a short delay
    setTimeout(updateActiveNavLink, 300);
}

// Apply fast scrolling to all navigation links
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            fastScrollTo(targetElement);
        }
    });
});

// Instant scroll for very close sections (within 300px)
function instantScrollIfClose(targetElement) {
    const targetPosition = targetElement.offsetTop - 80;
    const currentPosition = window.pageYOffset;
    const distance = Math.abs(targetPosition - currentPosition);
    
    if (distance < 300) {
        // If very close, scroll instantly
        window.scrollTo(0, targetPosition);
        updateActiveNavLink();
    } else {
        // Otherwise use smooth scroll
        fastScrollTo(targetElement);
    }
}

// Enhanced friend cards with smooth animations
document.querySelectorAll('.friend-card').forEach(card => {
    const friendImg = card.querySelector('.friend-img img');
    
    // Add loading animation
    friendImg.addEventListener('load', function() {
        this.style.transform = 'scale(1)';
        this.style.opacity = '1';
    });
    
    // Initial state
    friendImg.style.transform = 'scale(1.1)';
    friendImg.style.opacity = '0.8';
    friendImg.style.transition = 'transform 0.5s ease, opacity 0.5s ease';
});

// Preload images for better performance
function preloadImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.complete) {
            img.style.opacity = '1';
            img.style.transform = 'scale(1)';
        }
    });
}

// Initialize everything when page loads
window.addEventListener('load', () => {
    preloadImages();
    updateActiveNavLink();
    
    // Add subtle animation to friend cards on load
    document.querySelectorAll('.friend-card').forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });

    // Add subtle animation to mood cards on load
    document.querySelectorAll('.mood-card').forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 300);
    });
});

// Enhanced scroll performance
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (!scrollTimeout) {
        scrollTimeout = setTimeout(() => {
            scrollTimeout = null;
            updateActiveNavLink();
        }, 10);
    }
});

// Add parallax effect to friend cards on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    document.querySelectorAll('.friend-card').forEach((card, index) => {
        const speed = 0.03 * (index % 3);
        card.style.transform = `translateY(${rate * speed}px)`;
    });
});

// Remove parallax on mobile for better performance
if (window.innerWidth < 768) {
    window.removeEventListener('scroll', () => {});
}

// Schedule cards click effects
document.querySelectorAll('.day-card').forEach(card => {
    card.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// Mood cards additional hover effects
document.querySelectorAll('.mood-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        if (!this.classList.contains('active')) {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        if (!this.classList.contains('active')) {
            this.style.transform = 'translateY(0) scale(1)';
        }
    });
});