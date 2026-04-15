const app = {
    init() {
        this.canvas = document.getElementById('confetti-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.confetti = [];
        this.isCelebrationActive = false;
        
        window.addEventListener('resize', () => this.resizeCanvas());
        this.resizeCanvas();
    },

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    },

    showGift() {
        const landing = document.getElementById('landing-section');
        const delivery = document.getElementById('delivery-section');
        const nameInput = document.getElementById('user-name-input');
        
        this.userName = nameInput.value.trim() || "Special Someone";
        
        landing.classList.add('hidden');
        landing.style.opacity = '0';
        
        setTimeout(() => {
            landing.style.display = 'none';
            delivery.classList.add('active');
            
            // Allow the hand to be clicked to "take" the gift
            delivery.onclick = () => this.takeGift();
        }, 400);
    },

    takeGift() {
        const delivery = document.getElementById('delivery-section');
        const gift = document.getElementById('gift-section');
        
        delivery.classList.remove('active');
        delivery.style.transform = 'translateX(-50%) translateY(100px)'; // Slide slightly more
        
        setTimeout(() => {
            delivery.style.display = 'none';
            gift.classList.remove('hidden');
            gift.style.display = 'block';
        }, 800);
    },

    openGift() {
        const message = document.getElementById('message');
        const giftImg = document.querySelector('.gift-box-img');
        
        // Personalize the message
        message.innerHTML = `
            <p>💖 <strong>Happy Birthday, ${this.userName}!</strong> 💖</p>
            <p>You are truly one of a kind!</p>
            <p>May your year be filled with as much joy, love, and magic as you bring into the world. 🎉✨</p>
            <p>Stay amazing!</p>
        `;
        
        message.classList.add('show');
        giftImg.style.animation = 'none';
        giftImg.style.transform = 'scale(1.2) translateY(-20px)';
        
        this.startCelebration();
    },

    startCelebration() {
        if (this.isCelebrationActive) return;
        this.isCelebrationActive = true;
        this.createConfetti();
        this.animate();
    },

    createConfetti() {
        const colors = ['#ff4081', '#7c4dff', '#00e5ff', '#69f0ae', '#ffeb3b', '#ffffff'];
        for (let i = 0; i < 150; i++) {
            this.confetti.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height - this.canvas.height,
                size: Math.random() * 8 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                velocityX: Math.random() * 4 - 2,
                velocityY: Math.random() * 3 + 2,
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 10 - 5
            });
        }
    },

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.confetti.forEach((p, index) => {
            p.y += p.velocityY;
            p.x += p.velocityX;
            p.rotation += p.rotationSpeed;
            
            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate(p.rotation * Math.PI / 180);
            this.ctx.fillStyle = p.color;
            this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            this.ctx.restore();
            
            if (p.y > this.canvas.height) {
                p.y = -20;
                p.x = Math.random() * this.canvas.width;
            }
        });
        
        requestAnimationFrame(() => this.animate());
    }
};

window.onload = () => app.init();
