// DOM Elements
const exploreBtn = document.getElementById('exploreBtn');
const themeToggle = document.getElementById('themeToggle');
const musicToggle = document.getElementById('musicToggle');
const backgroundMusic = document.getElementById('backgroundMusic');
const typewriterText = document.getElementById('typewriterText');
const letterSection = document.getElementById('letterSection');
const gallerySection = document.getElementById('gallerySection');
const finalSection = document.getElementById('finalSection');
const configPanel = document.getElementById('configPanel');
const configToggle = document.getElementById('configToggle');
const musicUpload = document.getElementById('musicUpload');
const photoUpload = document.getElementById('photoUpload');
const musicSelector = document.getElementById('musicSelector');
const photoList = document.getElementById('photoList');
const galleryGrid = document.getElementById('galleryGrid');

// Storage for custom content
let customMusic = [];
let customPhotos = [];

// Typewriter Text
const typewriterContent = "My dearest love, I wrote this letter with all my heart...";

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
    // Setup Event Listeners
    setupEventListeners();
    
    // Start animations
    animateElements();
});

// Setup Event Listeners
function setupEventListeners() {
    // Explore Button
    exploreBtn.addEventListener('click', () => {
        letterSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    
    // Theme Toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // Music Toggle
    musicToggle.addEventListener('click', toggleMusic);
    
    // Config Panel Toggle
    configToggle.addEventListener('click', toggleConfigPanel);
    
    // Music Upload
    musicUpload.addEventListener('change', handleMusicUpload);
    
    // Photo Upload
    photoUpload.addEventListener('change', handlePhotoUpload);
    
    // Music Selector
    musicSelector.addEventListener('change', handleMusicSelection);
}

// Animate Elements
function animateElements() {
    // Animate hero content
    gsap.from('.hero-content', {
        duration: 1.5,
        y: 100,
        opacity: 0,
        ease: 'power3.out',
        delay: 0.5
    });
    
    gsap.from('.title-line', {
        duration: 1,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 1
    });
    
    gsap.from('.hero-subtitle', {
        duration: 1,
        y: 30,
        opacity: 0,
        ease: 'power3.out',
        delay: 1.5
    });
    
    gsap.from('.explore-btn', {
        duration: 1,
        scale: 0,
        opacity: 0,
        ease: 'back.out(1.7)',
        delay: 2
    });
    
    // Scroll animations
    setupScrollAnimations();
}

// Setup Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('letter-card')) {
                    gsap.from(entry.target, {
                        duration: 1,
                        y: 100,
                        opacity: 0,
                        ease: 'power3.out'
                    });
                    startTypewriter();
                }
                
                if (entry.target.classList.contains('gallery-title')) {
                    gsap.from(entry.target, {
                        duration: 1,
                        y: 50,
                        opacity: 0,
                        ease: 'power3.out'
                    });
                }
                
                if (entry.target.classList.contains('gallery-item')) {
                    gsap.from(entry.target, {
                        duration: 0.8,
                        y: 50,
                        opacity: 0,
                        stagger: 0.2,
                        ease: 'power3.out'
                    });
                }
                
                if (entry.target.classList.contains('final-section')) {
                    gsap.from('.final-heart', {
                        duration: 1.5,
                        scale: 0,
                        opacity: 0,
                        ease: 'elastic.out(1, 0.5)'
                    });
                    
                    gsap.from('.final-text', {
                        duration: 1,
                        y: 50,
                        opacity: 0,
                        ease: 'power3.out',
                        delay: 0.5
                    });
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements
    const letterCard = document.querySelector('.letter-card');
    if (letterCard) observer.observe(letterCard);
    
    const galleryTitle = document.querySelector('.gallery-title');
    if (galleryTitle) observer.observe(galleryTitle);
    
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => observer.observe(item));
    
    const finalSection = document.querySelector('.final-section');
    if (finalSection) observer.observe(finalSection);
}

// Typewriter Effect
function startTypewriter() {
    let index = 0;
    typewriterText.textContent = '';
    
    function type() {
        if (index < typewriterContent.length) {
            typewriterText.textContent += typewriterContent.charAt(index);
            index++;
            setTimeout(type, 50);
        }
    }
    
    type();
}

// Toggle Dark/Light Mode
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    
    // Save preference
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
}

// Load Theme Preference
function loadThemePreference() {
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode === 'true') {
        document.body.classList.add('dark-mode');
    }
}

// Toggle Music
function toggleMusic() {
    if (backgroundMusic.paused) {
        backgroundMusic.play();
        musicToggle.classList.add('playing');
    } else {
        backgroundMusic.pause();
        musicToggle.classList.remove('playing');
    }
}

// Config Panel Functions
function toggleConfigPanel() {
    configPanel.classList.toggle('open');
}

function handleMusicUpload(event) {
    const files = event.target.files;
    
    for (let file of files) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const musicData = {
                name: file.name,
                url: e.target.result
            };
            customMusic.push(musicData);
            updateMusicSelector();
        };
        reader.readAsDataURL(file);
    }
}

function handlePhotoUpload(event) {
    const files = event.target.files;
    
    for (let file of files) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const photoData = {
                name: file.name,
                url: e.target.result
            };
            customPhotos.push(photoData);
            updatePhotoList();
            updateGallery();
        };
        reader.readAsDataURL(file);
    }
}

function updateMusicSelector() {
    musicSelector.innerHTML = '<option value="default">Default Music</option>';
    
    customMusic.forEach((music, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = music.name;
        musicSelector.appendChild(option);
    });
}

function updatePhotoList() {
    photoList.innerHTML = '';
    
    if (customPhotos.length === 0) {
        photoList.innerHTML = '<p>No custom photos uploaded yet</p>';
        return;
    }
    
    customPhotos.forEach((photo, index) => {
        const photoItem = document.createElement('div');
        photoItem.className = 'photo-item';
        photoItem.innerHTML = `
            <img src="${photo.url}" alt="${photo.name}">
            <span>${photo.name}</span>
            <button onclick="removePhoto(${index})">Remove</button>
        `;
        photoList.appendChild(photoItem);
    });
}

function updateGallery() {
    // Remove existing custom photos
    const existingCustomPhotos = galleryGrid.querySelectorAll('.custom-photo');
    existingCustomPhotos.forEach(photo => photo.remove());
    
    // Add custom photos to gallery
    customPhotos.forEach(photo => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item custom-photo';
        galleryItem.innerHTML = `
            <img src="${photo.url}" alt="${photo.name}" class="gallery-image">
            <div class="gallery-caption">${photo.name}</div>
        `;
        galleryGrid.appendChild(galleryItem);
    });
}

function handleMusicSelection(event) {
    const selectedIndex = event.target.value;
    
    if (selectedIndex === 'default') {
        backgroundMusic.src = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
    } else {
        backgroundMusic.src = customMusic[selectedIndex].url;
    }
    
    // If music was playing, restart it with new source
    if (!backgroundMusic.paused) {
        backgroundMusic.play();
    }
}

function removePhoto(index) {
    customPhotos.splice(index, 1);
    updatePhotoList();
    updateGallery();
}

// Make removePhoto available globally
window.removePhoto = removePhoto;

// Initialize theme preference
loadThemePreference();

// Set music volume
backgroundMusic.volume = 0.3;

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    if (e.key === 'm' || e.key === 'M') {
        toggleMusic();
    }
    
    if (e.key === 'd' || e.key === 'D') {
        toggleTheme();
    }
});

// Console message
console.log('💖 Romantic Apology Letter Website 💖');
console.log('Created with love ❤️');
console.log('Keyboard shortcuts: M = Toggle Music, D = Toggle Dark Mode');
