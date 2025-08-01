document.addEventListener('DOMContentLoaded', function() {
    const giftButtons = document.querySelectorAll('.gift-btn');
    const animationContainer = document.getElementById('animationContainer');
    
    // Sound effect simulation (visual feedback)
    function createRippleEffect(button) {
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.marginLeft = '-10px';
        ripple.style.marginTop = '-10px';
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
    
    // Create falling emoji animation - SIMPLE VERSION
    function createFallingEmoji(emoji, count = 30) {
        console.log(`🚀 Starting falling animation with ${count} ${emoji} emojis`);
        
        // Clear any existing animations
        animationContainer.innerHTML = '';
        
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                console.log(`Creating emoji ${i + 1}/${count}: ${emoji}`);
                
                // Create emoji element
                const emojiElement = document.createElement('div');
                emojiElement.textContent = emoji;
                
                // Set basic styles directly
                emojiElement.style.position = 'fixed';
                emojiElement.style.fontSize = '3rem';
                emojiElement.style.zIndex = '9999';
                emojiElement.style.pointerEvents = 'none';
                emojiElement.style.userSelect = 'none';
                
                // Random horizontal position
                const startX = Math.random() * (window.innerWidth - 100);
                emojiElement.style.left = startX + 'px';
                emojiElement.style.top = '-100px';
                
                // Add to container
                document.body.appendChild(emojiElement);
                
                // Animate the falling
                const fallDistance = window.innerHeight + 200;
                const duration = Math.random() * 2000 + 3000; // 3-5 seconds
                
                let startTime = null;
                
                function animate(currentTime) {
                    if (startTime === null) startTime = currentTime;
                    const elapsed = currentTime - startTime;
                    const progress = elapsed / duration;
                    
                    if (progress < 1) {
                        // Update position
                        const currentY = -100 + (fallDistance * progress);
                        emojiElement.style.top = currentY + 'px';
                        
                        // Add slight rotation
                        emojiElement.style.transform = `rotate(${progress * 360}deg)`;
                        
                        // Continue animation
                        requestAnimationFrame(animate);
                    } else {
                        // Remove emoji when done
                        if (emojiElement.parentNode) {
                            emojiElement.remove();
                        }
                        console.log(`Emoji ${i + 1} finished falling`);
                    }
                }
                
                // Start the animation
                requestAnimationFrame(animate);
                
            }, i * 150); // Stagger creation
        }
    }
    
    // Add click event listeners to gift buttons
    giftButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create ripple effect
            createRippleEffect(this);
            
            // Add click animation to button
            this.style.transform = 'translateY(-2px) scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Get emoji from data attribute
            const emoji = this.getAttribute('data-emoji');
            
            // Special handling for different gifts
            let emojiToShow = emoji;
            let count = 30;
            
            if (this.id === 'gift1') {
                // Jellyfish emojis
                emojiToShow = '🪼';
                count = 25;
            } else if (this.id === 'gift2') {
                // Potty emojis
                emojiToShow = '💩';
                count = 20;
            } else if (this.id === 'gift3') {
                // Ajwain (using herb/spice related emojis)
                const ajwainEmojis = ['🌿', '🍃', '🌱', '🌾'];
                emojiToShow = ajwainEmojis[Math.floor(Math.random() * ajwainEmojis.length)];
                count = 35;
            }
            
                         // Create the falling animation
             createFallingEmoji(emojiToShow, count);
             
             // Show success message
             showSuccessMessage(this.querySelector('.gift-text').textContent);
             
             // Debug log
             console.log(`🎁 ${this.querySelector('.gift-text').textContent} activated! Showing ${count} ${emojiToShow} emojis`);
        });
    });
    
    // Show success message
    function showSuccessMessage(giftName) {
        // Remove any existing messages
        const existingMessage = document.querySelector('.success-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const message = document.createElement('div');
        message.className = 'success-message';
        message.innerHTML = `
            <div class="success-content">
                <span class="success-icon">✨</span>
                <span class="success-text">${giftName} activated!</span>
                <span class="success-icon">✨</span>
            </div>
        `;
        
        document.body.appendChild(message);
        
        // Remove message after 3 seconds
        setTimeout(() => {
            message.style.opacity = '0';
            setTimeout(() => {
                if (message.parentNode) {
                    message.remove();
                }
            }, 300);
        }, 2500);
    }
    
    // Add CSS for ripple and success message animations
    const style = document.createElement('style');
    style.textContent = `
                 @keyframes ripple {
             to {
                 transform: scale(4);
                 opacity: 0;
             }
         }
        
        .success-message {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 2000;
            background: linear-gradient(135deg, #00f260 0%, #0575e6 100%);
            color: white;
            padding: 1rem 2rem;
            border-radius: 50px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            animation: slideInDown 0.5s ease-out;
            font-weight: 600;
            font-size: 1.1rem;
        }
        
        .success-content {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .success-icon {
            font-size: 1.3rem;
        }
        
        @keyframes slideInDown {
            from {
                opacity: 0;
                transform: translateX(-50%) translateY(-100%);
            }
            to {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Add some sparkle effects on page load
    function createSparkles() {
        const sparkleContainer = document.createElement('div');
        sparkleContainer.style.position = 'fixed';
        sparkleContainer.style.top = '0';
        sparkleContainer.style.left = '0';
        sparkleContainer.style.width = '100vw';
        sparkleContainer.style.height = '100vh';
        sparkleContainer.style.pointerEvents = 'none';
        sparkleContainer.style.zIndex = '5';
        
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.textContent = '✨';
                sparkle.style.position = 'absolute';
                sparkle.style.fontSize = '1rem';
                sparkle.style.left = Math.random() * window.innerWidth + 'px';
                sparkle.style.top = Math.random() * window.innerHeight + 'px';
                sparkle.style.animation = 'twinkle 2s ease-in-out';
                sparkle.style.pointerEvents = 'none';
                
                sparkleContainer.appendChild(sparkle);
                
                setTimeout(() => {
                    if (sparkle.parentNode) {
                        sparkle.remove();
                    }
                }, 2000);
            }, i * 300);
        }
        
        document.body.appendChild(sparkleContainer);
        
        setTimeout(() => {
            if (sparkleContainer.parentNode) {
                sparkleContainer.remove();
            }
        }, 5000);
    }
    
    // Add twinkle animation
    const twinkleStyle = document.createElement('style');
    twinkleStyle.textContent = `
        @keyframes twinkle {
            0%, 100% {
                opacity: 0;
                transform: scale(0.5);
            }
            50% {
                opacity: 1;
                transform: scale(1);
            }
        }
    `;
    document.head.appendChild(twinkleStyle);
    
    // Create sparkles on page load
    setTimeout(createSparkles, 1000);
    
    // Add test button for debugging 
    const testBtn = document.createElement('button');
    testBtn.textContent = 'Test Falling 🪼';
    testBtn.style.position = 'fixed';
    testBtn.style.bottom = '20px';
    testBtn.style.right = '20px';
    testBtn.style.zIndex = '10000';
    testBtn.style.padding = '15px 20px';
    testBtn.style.background = '#ff6b6b';
    testBtn.style.color = 'white';
    testBtn.style.border = 'none';
    testBtn.style.borderRadius = '25px';
    testBtn.style.cursor = 'pointer';
    testBtn.style.fontSize = '16px';
    testBtn.style.fontWeight = 'bold';
    testBtn.style.boxShadow = '0 4px 15px rgba(255, 107, 107, 0.4)';
    testBtn.onclick = () => {
        console.log('🧪 Test button clicked!');
        createFallingEmoji('🪼', 5);
    };
    document.body.appendChild(testBtn);
}); 