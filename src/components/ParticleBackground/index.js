import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';

const Canvas = styled.canvas`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: -1;
`;

const ParticleBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const shimmers = [];
        const particleCount = 70; // Slightly increased
        const shimmerCount = 8; // Elegant shimmer lines

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.3;
                this.speedY = (Math.random() - 0.5) * 0.3;
                this.opacity = Math.random() * 0.3 + 0.1;
                this.color = this.getRandomColor();
                this.twinkleSpeed = Math.random() * 0.015 + 0.01;
                this.pulseOffset = Math.random() * Math.PI * 2;
                this.glowSize = Math.random() * 10 + 5;
            }

            getRandomColor() {
                // Professional pink/magenta background palette
                const colors = [
                    'rgba(255, 20, 147, ',   // Deep pink
                    'rgba(255, 0, 110, ',    // Magenta
                    'rgba(255, 77, 109, ',   // Coral
                    'rgba(236, 72, 153, ',   // Pink
                    'rgba(147, 51, 234, ',   // Purple
                    'rgba(168, 85, 247, ',   // Light purple
                ];
                return colors[Math.floor(Math.random() * colors.length)];
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Elegant breathing pulse
                const time = Date.now() * 0.001;
                this.opacity = 0.15 + Math.sin(time * this.twinkleSpeed + this.pulseOffset) * 0.12;

                // Wrap around edges
                if (this.x > canvas.width) this.x = 0;
                if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                if (this.y < 0) this.y = canvas.height;
            }

            draw() {
                // Soft elegant glow
                ctx.shadowBlur = this.glowSize;
                ctx.shadowColor = this.color + '0.3)';

                ctx.fillStyle = this.color + this.opacity + ')';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();

                ctx.shadowBlur = 0;
            }
        }

        class Shimmer {
            constructor() {
                this.reset();
                this.progress = Math.random(); // Start at random positions
            }

            reset() {
                this.startX = Math.random() * canvas.width;
                this.startY = -20;
                this.endX = this.startX + (Math.random() - 0.5) * 100;
                this.endY = canvas.height + 20;
                this.progress = 0;
                this.speed = Math.random() * 0.0008 + 0.0003;
                this.opacity = Math.random() * 0.15 + 0.05;
                this.width = Math.random() * 1.5 + 0.5;
                this.color = this.getRandomColor();
                this.pulseOffset = Math.random() * Math.PI * 2;
            }

            getRandomColor() {
                const colors = [
                    'rgba(255, 20, 147, ',   // Deep pink
                    'rgba(255, 105, 179, ',  // Hot pink
                    'rgba(255, 182, 193, ',  // Light pink
                    'rgba(255, 215, 0, ',    // Gold
                ];
                return colors[Math.floor(Math.random() * colors.length)];
            }

            update() {
                this.progress += this.speed;
                if (this.progress >= 1) {
                    this.reset();
                }
            }

            draw() {
                const currentX = this.startX + (this.endX - this.startX) * this.progress;
                const currentY = this.startY + (this.endY - this.startY) * this.progress;

                // Create elegant shimmer trail
                const gradient = ctx.createLinearGradient(
                    currentX, currentY - 50,
                    currentX, currentY + 50
                );

                const time = Date.now() * 0.001;
                const pulseOpacity = this.opacity * (0.7 + 0.3 * Math.sin(time * 2 + this.pulseOffset));

                gradient.addColorStop(0, this.color + '0)');
                gradient.addColorStop(0.5, this.color + pulseOpacity + ')');
                gradient.addColorStop(1, this.color + '0)');

                ctx.strokeStyle = gradient;
                ctx.lineWidth = this.width;
                ctx.shadowBlur = 15;
                ctx.shadowColor = this.color + pulseOpacity + ')';

                ctx.beginPath();
                ctx.moveTo(currentX, currentY - 50);
                ctx.lineTo(currentX, currentY + 50);
                ctx.stroke();

                ctx.shadowBlur = 0;
            }
        }

        // Create particles
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        // Create shimmers
        for (let i = 0; i < shimmerCount; i++) {
            shimmers.push(new Shimmer());
        }

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw shimmers first (behind particles)
            shimmers.forEach(shimmer => {
                shimmer.update();
                shimmer.draw();
            });

            // Draw particles
            particles.forEach(particle => {
                particle.update();
                particle.draw();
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

export default ParticleBackground;
