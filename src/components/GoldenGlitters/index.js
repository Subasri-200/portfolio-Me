import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';

const Canvas = styled.canvas`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 100;
`;

const GoldenGlitters = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const diamondSparkles = [];
        const particleCount = 80; // Increased for professional look
        const diamondCount = 15; // Diamond sparkles

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                // Varied sizes for depth
                this.size = Math.random() * 2.5 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.3;
                this.speedY = (Math.random() - 0.5) * 0.3;
                this.opacity = Math.random() * 0.6 + 0.2;
                this.color = this.getRandomColor();
                this.twinkleSpeed = Math.random() * 0.02 + 0.01;
                this.pulseOffset = Math.random() * Math.PI * 2;
                this.glowIntensity = Math.random() * 15 + 10;
            }

            getRandomColor() {
                // Professional pink/magenta palette with gold accents
                const colors = [
                    'rgba(255, 20, 147, ',   // Deep pink
                    'rgba(255, 0, 110, ',    // Magenta
                    'rgba(255, 77, 109, ',   // Coral
                    'rgba(255, 105, 179, ',  // Hot pink
                    'rgba(255, 182, 193, ',  // Light pink
                    'rgba(255, 215, 0, ',    // Gold accent
                    'rgba(255, 255, 255, ',  // Pure white sparkle
                ];
                return colors[Math.floor(Math.random() * colors.length)];
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Elegant pulsing animation
                const time = Date.now() * 0.001;
                this.opacity = 0.3 + Math.sin(time * this.twinkleSpeed + this.pulseOffset) * 0.35;

                // Wrap around edges
                if (this.x > canvas.width) this.x = 0;
                if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                if (this.y < 0) this.y = canvas.height;
            }

            draw() {
                // Multi-layered glow for professional look
                ctx.shadowBlur = this.glowIntensity;
                ctx.shadowColor = this.color + '0.7)';

                // Main particle
                ctx.fillStyle = this.color + this.opacity + ')';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();

                // Star-burst effect for larger particles
                if (this.size > 1.5 && Math.random() > 0.93) {
                    ctx.strokeStyle = this.color + (this.opacity * 0.8) + ')';
                    ctx.lineWidth = 0.8;
                    const sparkleSize = this.size * 3;

                    // Four-point star
                    ctx.beginPath();
                    ctx.moveTo(this.x - sparkleSize, this.y);
                    ctx.lineTo(this.x + sparkleSize, this.y);
                    ctx.moveTo(this.x, this.y - sparkleSize);
                    ctx.lineTo(this.x, this.y + sparkleSize);

                    // Diagonal rays
                    const diagSize = sparkleSize * 0.7;
                    ctx.moveTo(this.x - diagSize, this.y - diagSize);
                    ctx.lineTo(this.x + diagSize, this.y + diagSize);
                    ctx.moveTo(this.x + diagSize, this.y - diagSize);
                    ctx.lineTo(this.x - diagSize, this.y + diagSize);
                    ctx.stroke();
                }

                ctx.shadowBlur = 0;
            }
        }

        class DiamondSparkle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 4 + 2;
                this.speedX = (Math.random() - 0.5) * 0.2;
                this.speedY = (Math.random() - 0.5) * 0.2;
                this.opacity = 0;
                this.maxOpacity = Math.random() * 0.7 + 0.3;
                this.fadeSpeed = Math.random() * 0.02 + 0.01;
                this.rotation = Math.random() * Math.PI * 2;
                this.rotationSpeed = (Math.random() - 0.5) * 0.02;
                this.color = this.getRandomColor();
                this.pulseOffset = Math.random() * Math.PI * 2;
            }

            getRandomColor() {
                const colors = [
                    'rgba(255, 20, 147, ',   // Deep pink
                    'rgba(255, 215, 0, ',    // Gold
                    'rgba(255, 255, 255, ',  // White
                    'rgba(255, 105, 179, ',  // Hot pink
                ];
                return colors[Math.floor(Math.random() * colors.length)];
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                this.rotation += this.rotationSpeed;

                // Fade in and out elegantly
                const time = Date.now() * 0.001;
                this.opacity = this.maxOpacity * (0.5 + 0.5 * Math.sin(time * this.fadeSpeed + this.pulseOffset));

                // Wrap around
                if (this.x > canvas.width) this.x = 0;
                if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                if (this.y < 0) this.y = canvas.height;
            }

            draw() {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation);

                // Diamond glow
                ctx.shadowBlur = 20;
                ctx.shadowColor = this.color + '0.8)';

                // Draw diamond shape
                ctx.fillStyle = this.color + this.opacity + ')';
                ctx.beginPath();
                ctx.moveTo(0, -this.size);
                ctx.lineTo(this.size * 0.6, 0);
                ctx.lineTo(0, this.size);
                ctx.lineTo(-this.size * 0.6, 0);
                ctx.closePath();
                ctx.fill();

                // Inner sparkle
                ctx.fillStyle = 'rgba(255, 255, 255, ' + (this.opacity * 0.6) + ')';
                ctx.beginPath();
                ctx.arc(0, 0, this.size * 0.3, 0, Math.PI * 2);
                ctx.fill();

                ctx.shadowBlur = 0;
                ctx.restore();
            }
        }

        // Create particles
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        // Create diamond sparkles
        for (let i = 0; i < diamondCount; i++) {
            diamondSparkles.push(new DiamondSparkle());
        }

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw regular particles
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });

            // Draw diamond sparkles on top
            diamondSparkles.forEach(sparkle => {
                sparkle.update();
                sparkle.draw();
            });

            requestAnimationFrame(animate);
        };

        animate();

        // Handle resize
        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return <Canvas ref={canvasRef} />;
};

export default GoldenGlitters;
