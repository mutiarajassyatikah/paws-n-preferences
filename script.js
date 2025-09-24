// Configuration
const TOTAL_CATS = 15;
const CATAAS_BASE_URL = 'https://cataas.com/cat';

// State
let currentIndex = 0;
let likedCats = [];
let cards = [];
let startX = 0;
let currentX = 0;
let isDragging = false;

// DOM Elements
const cardStack = document.getElementById('cardStack');
const dislikeBtn = document.getElementById('dislikeBtn');
const likeBtn = document.getElementById('likeBtn');
const results = document.getElementById('results');
const resultsSummary = document.getElementById('resultsSummary');
const likedCatsContainer = document.getElementById('likedCats');
const resetBtn = document.getElementById('resetBtn');
const counter = document.getElementById('counter');

// Initialize the app
function init() {
    createCards();
    setupEventListeners();
    updateCounter();
}

// Create cat cards
function createCards() {
    for (let i = 0; i < TOTAL_CATS; i++) {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.zIndex = TOTAL_CATS - i;
        card.style.transform = `translateY(${i * 2}px) scale(${1 - i * 0.02})`;
        
        // Generate a unique cat image URL with different parameters for variety
        const catUrl = `${CATAAS_BASE_URL}?${i}&width=400&height=400`;
        
        card.innerHTML = `
            <div class="card-image-container">
                <div class="card-image">
                    <img src="${catUrl}" alt="Cat ${i+1}" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\'fas fa-cat fa-3x\'></i><br>Cat #${i+1}'">
                </div>
            </div>
            <div class="card-info">
                <div class="card-title">Cat #${i+1}</div>
                <div class="card-description">Swipe right if you like me!</div>
            </div>
            <div class="swipe-indicator swipe-left">Dislike</div>
            <div class="swipe-indicator swipe-right">Like</div>
        `;
        
        cardStack.appendChild(card);
        cards.push(card);
    }
}

// Set up event listeners
function setupEventListeners() {
    // Touch events for mobile
    cards.forEach(card => {
        card.addEventListener('touchstart', handleTouchStart, { passive: false });
        card.addEventListener('touchmove', handleTouchMove, { passive: false });
        card.addEventListener('touchend', handleTouchEnd);
    });
    
    // Mouse events for desktop
    cards.forEach(card => {
        card.addEventListener('mousedown', handleMouseDown);
        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseup', handleMouseUp);
        card.addEventListener('mouseleave', handleMouseUp);
    });
    
    // Button events
    dislikeBtn.addEventListener('click', () => swipeCard('left'));
    likeBtn.addEventListener('click', () => swipeCard('right'));
    
    // Reset button
    resetBtn.addEventListener('click', resetApp);
    
    // Keyboard support
    document.addEventListener('keydown', handleKeyDown);
}

// Update counter display
function updateCounter() {
    counter.textContent = `Card ${Math.min(currentIndex + 1, TOTAL_CATS)} of ${TOTAL_CATS}`;
}

// Touch event handlers
function handleTouchStart(e) {
    if (currentIndex >= TOTAL_CATS) return;
    
    const touch = e.touches[0];
    startX = touch.clientX;
    currentX = startX;
    isDragging = true;
    
    const card = cards[currentIndex];
    card.style.transition = 'none';
    e.preventDefault();
}

function handleTouchMove(e) {
    if (!isDragging || currentIndex >= TOTAL_CATS) return;
    
    const touch = e.touches[0];
    currentX = touch.clientX;
    const deltaX = currentX - startX;
    
    const card = cards[currentIndex];
    card.style.transform = `translateX(${deltaX}px) rotate(${deltaX * 0.1}deg)`;
    
    // Show swipe indicators
    const swipeLeft = card.querySelector('.swipe-left');
    const swipeRight = card.querySelector('.swipe-right');
    
    if (deltaX > 50) {
        swipeRight.style.opacity = Math.min(deltaX / 100, 1);
        swipeLeft.style.opacity = 0;
    } else if (deltaX < -50) {
        swipeLeft.style.opacity = Math.min(-deltaX / 100, 1);
        swipeRight.style.opacity = 0;
    } else {
        swipeLeft.style.opacity = 0;
        swipeRight.style.opacity = 0;
    }
    
    e.preventDefault();
}

function handleTouchEnd() {
    if (!isDragging || currentIndex >= TOTAL_CATS) return;
    
    isDragging = false;
    const deltaX = currentX - startX;
    const card = cards[currentIndex];
    card.style.transition = 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)';
    
    // Hide swipe indicators
    card.querySelector('.swipe-left').style.opacity = 0;
    card.querySelector('.swipe-right').style.opacity = 0;
    
    // Use stricter thresholds for cleaner swipes
    if (deltaX > 120) { // Increased from 100 to 120
        swipeCard('right');
    } else if (deltaX < -120) { // Increased from -100 to -120
        swipeCard('left');
    } else {
        // Return to original position more smoothly
        card.style.transform = `translateY(${currentIndex * 2}px) scale(${1 - currentIndex * 0.02})`;
    }
}

function handleMouseUp() {
    if (!isDragging || currentIndex >= TOTAL_CATS) return;
    
    isDragging = false;
    const deltaX = currentX - startX;
    const card = cards[currentIndex];
    card.style.transition = 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)';
    card.style.cursor = 'grab';
    
    // Hide swipe indicators
    card.querySelector('.swipe-left').style.opacity = 0;
    card.querySelector('.swipe-right').style.opacity = 0;
    
    // Use stricter thresholds for cleaner swipes
    if (deltaX > 120) { // Increased from 100 to 120
        swipeCard('right');
    } else if (deltaX < -120) { // Increased from -100 to -120
        swipeCard('left');
    } else {
        // Return to original position more smoothly
        card.style.transform = `translateY(${currentIndex * 2}px) scale(${1 - currentIndex * 0.02})`;
    }
}

// Mouse event handlers
function handleMouseDown(e) {
    if (currentIndex >= TOTAL_CATS) return;
    
    startX = e.clientX;
    currentX = startX;
    isDragging = true;
    
    const card = cards[currentIndex];
    card.style.transition = 'none';
    card.style.cursor = 'grabbing';
}

function handleMouseMove(e) {
    if (!isDragging || currentIndex >= TOTAL_CATS) return;
    
    currentX = e.clientX;
    const deltaX = currentX - startX;
    
    const card = cards[currentIndex];
    card.style.transform = `translateX(${deltaX}px) rotate(${deltaX * 0.1}deg)`;
    
    // Show swipe indicators
    const swipeLeft = card.querySelector('.swipe-left');
    const swipeRight = card.querySelector('.swipe-right');
    
    if (deltaX > 50) {
        swipeRight.style.opacity = Math.min(deltaX / 100, 1);
        swipeLeft.style.opacity = 0;
    } else if (deltaX < -50) {
        swipeLeft.style.opacity = Math.min(-deltaX / 100, 1);
        swipeRight.style.opacity = 0;
    } else {
        swipeLeft.style.opacity = 0;
        swipeRight.style.opacity = 0;
    }
}

function handleMouseUp() {
    if (!isDragging || currentIndex >= TOTAL_CATS) return;
    
    isDragging = false;
    const deltaX = currentX - startX;
    const card = cards[currentIndex];
    card.style.transition = 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)';
    card.style.cursor = 'grab';
    
    // Hide swipe indicators
    card.querySelector('.swipe-left').style.opacity = 0;
    card.querySelector('.swipe-right').style.opacity = 0;
    
    // Determine swipe direction
    if (deltaX > 100) {
        swipeCard('right');
    } else if (deltaX < -100) {
        swipeCard('left');
    } else {
        // Return to original position
        card.style.transform = `translateY(${currentIndex * 2}px) scale(${1 - currentIndex * 0.02})`;
    }
}

// Keyboard support
function handleKeyDown(e) {
    if (currentIndex >= TOTAL_CATS) return;
    
    if (e.key === 'ArrowLeft' || e.key === 'a') {
        swipeCard('left');
    } else if (e.key === 'ArrowRight' || e.key === 'd') {
        swipeCard('right');
    }
}

// Swipe card in specified direction
// Swipe card in specified direction - CLEAN VERSION
function swipeCard(direction) {
    if (currentIndex >= TOTAL_CATS) return;
    
    const card = cards[currentIndex];
    const isLike = direction === 'right';
    
    // Remove any existing transitions first
    card.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
    
    // Immediately move the card off-screen
    if (isLike) {
        card.style.transform = 'translateX(500px) rotate(20deg)';
    } else {
        card.style.transform = 'translateX(-500px) rotate(-20deg)';
    }
    
    // Hide the card completely after animation
    card.style.opacity = '0';
    
    // Record preference
    if (isLike) {
        const imgSrc = card.querySelector('img') ? card.querySelector('img').src : '';
        likedCats.push({
            id: currentIndex,
            url: imgSrc
        });
    }
    
    // Disable interactions immediately
    card.style.pointerEvents = 'none';
    
    // Move to next card after a short delay
    setTimeout(() => {
        currentIndex++;
        updateCounter();
        
        // Check if we've reached the end
        if (currentIndex >= TOTAL_CATS) {
            setTimeout(showResults, 300);
        }
    }, 300);
}

// Show results screen
// Show results screen with smooth pop-out effect
function showResults() {
    // First, hide the card stack and controls with a fade-out effect
    const cardStack = document.getElementById('cardStack');
    const controls = document.querySelector('.controls');
    const instructions = document.querySelector('.instructions');
    const counter = document.getElementById('counter');
    
    // Fade out the swiping interface
    cardStack.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    controls.style.transition = 'opacity 0.4s ease';
    instructions.style.transition = 'opacity 0.4s ease';
    counter.style.transition = 'opacity 0.4s ease';
    
    cardStack.style.opacity = '0';
    cardStack.style.transform = 'translateY(-20px) scale(0.95)';
    controls.style.opacity = '0';
    instructions.style.opacity = '0';
    counter.style.opacity = '0';
    
    // Wait for fade-out to complete, then show results with pop-in effect
    setTimeout(() => {
        // Hide the swiping interface
        cardStack.style.display = 'none';
        controls.style.display = 'none';
        instructions.style.display = 'none';
        counter.style.display = 'none';
        
        // Show results with pop-in animation
        results.style.display = 'block';
        results.style.opacity = '0';
        results.style.transform = 'scale(0.8) translateY(50px)';
        results.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
        
        // Force reflow to ensure transition works
        void results.offsetWidth;
        
        // Animate results in
        results.style.opacity = '1';
        results.style.transform = 'scale(1) translateY(0)';
        
        const likeCount = likedCats.length;
        let summaryText = '';
        
        if (likeCount === 0) {
            summaryText = "You didn't like any of the cats. Are you more of a dog person?";
        } else if (likeCount <= 3) {
            summaryText = `You liked ${likeCount} out of ${TOTAL_CATS} cats. You're quite selective!`;
        } else if (likeCount <= 7) {
            summaryText = `You liked ${likeCount} out of ${TOTAL_CATS} cats. You have a good taste in felines!`;
        } else {
            summaryText = `You liked ${likeCount} out of ${TOTAL_CATS} cats. You're a true cat lover!`;
        }
        
        resultsSummary.textContent = summaryText;
        
        likedCatsContainer.innerHTML = '';
        
        if (likedCats.length === 0) {
            likedCatsContainer.innerHTML = '<div class="no-cats"><i class="fas fa-cat fa-3x"></i><p>No cats liked yet</p></div>';
            // Animate the no-cats message
            const noCatsElement = likedCatsContainer.querySelector('.no-cats');
            noCatsElement.style.opacity = '0';
            noCatsElement.style.transform = 'translateY(20px)';
            noCatsElement.style.transition = 'all 0.5s ease 0.3s';
            
            setTimeout(() => {
                noCatsElement.style.opacity = '1';
                noCatsElement.style.transform = 'translateY(0)';
            }, 50);
        } else {
            likedCats.forEach((cat, index) => {
                const catElement = document.createElement('div');
                catElement.className = 'liked-cat';
                catElement.style.opacity = '0';
                catElement.style.transform = 'scale(0.8) translateY(20px)';
                catElement.style.transition = `all 0.4s ease ${index * 0.1}s`;
                
                if (cat.url) {
                    catElement.innerHTML = `<img src="${cat.url}" alt="Liked cat">`;
                } else {
                    catElement.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#fce7f3;color:var(--primary);border-radius:10px;"><i class="fas fa-cat fa-2x"></i></div>`;
                }
                
                likedCatsContainer.appendChild(catElement);
                
                // Animate each cat card in
                setTimeout(() => {
                    catElement.style.opacity = '1';
                    catElement.style.transform = 'scale(1) translateY(0)';
                }, 50);
            });
        }
        
        // Scroll to results smoothly
        setTimeout(() => {
            results.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 600);
        
    }, 400); // Match this delay with the fade-out duration
}

// Reset the app
// Reset the app
function resetApp() {
    currentIndex = 0;
    likedCats = [];
    
    // Show the swiping interface again
    const cardStack = document.getElementById('cardStack');
    const controls = document.querySelector('.controls');
    const instructions = document.querySelector('.instructions');
    const counter = document.getElementById('counter');
    
    cardStack.style.display = 'block';
    controls.style.display = 'flex';
    instructions.style.display = 'flex';
    counter.style.display = 'block';
    
    // Reset opacity and transformations
    cardStack.style.opacity = '1';
    cardStack.style.transform = 'none';
    controls.style.opacity = '1';
    instructions.style.opacity = '1';
    counter.style.opacity = '1';
    
    // Reset cards
    cards.forEach((card, i) => {
        card.style.animation = '';
        card.style.transform = `translateY(${i * 2}px) scale(${1 - i * 0.02})`;
        card.style.opacity = '1';
        card.style.transition = 'transform 0.3s ease';
    });
    
    // Hide results with fade-out
    results.style.opacity = '0';
    results.style.transform = 'scale(0.9) translateY(20px)';
    results.style.transition = 'all 0.4s ease';
    
    setTimeout(() => {
        results.style.display = 'none';
        results.style.opacity = '1';
        results.style.transform = 'none';
    }, 400);
    
    updateCounter();
}

// Initialize the app when the page loads
window.addEventListener('DOMContentLoaded', init);