import React, { useEffect, useRef, useState, useContext } from 'react';
import { StoreContext } from '../context/StoreContext';
import { X, Copy, Check, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

export default function FestivalEffects() {
  const { activeFestival } = useContext(StoreContext);
  const canvasRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  // Reset dismissal state when active festival changes
  useEffect(() => {
    setIsDismissed(false);
    setCopied(false);
  }, [activeFestival]);

  // Particles canvas animation
  useEffect(() => {
    if (!activeFestival || isDismissed) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle class definition
    class Particle {
      constructor() {
        this.reset();
        // Stagger initial Y position so particles don't all appear at the top at once
        this.y = Math.random() * canvas.height;
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = -20;
        this.size = Math.random() * 8 + 4;
        this.speedX = Math.random() * 1.5 - 0.75;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 2 - 1;
        this.opacity = Math.random() * 0.5 + 0.5;

        const pType = activeFestival.particleType;
        if (pType === 'marigold') {
          // Orange / Yellow petals
          this.color = Math.random() > 0.5 ? '#FF8F00' : '#FFD54F';
          this.speedY = Math.random() * 1.5 + 1;
        } else if (pType === 'snowflake') {
          // White snowflakes
          this.color = '#FFFFFF';
          this.speedY = Math.random() * 1.0 + 0.8;
          this.size = Math.random() * 5 + 2;
        } else if (pType === 'heart') {
          // Red / Pink hearts (move upwards)
          this.color = Math.random() > 0.5 ? '#E91E63' : '#FF4081';
          this.speedY = -(Math.random() * 1.0 + 0.6);
          this.y = canvas.height + 20;
        } else if (pType === 'sparkle') {
          // Golden / Yellow star sparkles
          this.color = '#F5D6A4';
          this.speedY = Math.random() * 0.4 + 0.2;
          this.opacitySpeed = Math.random() * 0.02 + 0.01;
          this.opacityDirection = -1;
        } else if (pType === 'peacock') {
          // Peacock feathers (Blue/Teal/Green)
          const colorVal = Math.random();
          this.color = colorVal < 0.33 ? '#0F2C59' : colorVal < 0.66 ? '#00ACC1' : '#10B981';
          this.speedY = Math.random() * 1.2 + 0.8;
        } else {
          // Default confetti
          const hues = [15, 45, 140, 200, 320];
          this.color = `hsl(${hues[Math.floor(Math.random() * hues.length)]}, 90%, 65%)`;
          this.speedY = Math.random() * 2 + 1.5;
        }
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        const pType = activeFestival.particleType;
        if (pType === 'sparkle') {
          this.opacity += this.opacitySpeed * this.opacityDirection;
          if (this.opacity <= 0.1) {
            this.opacityDirection = 1;
          } else if (this.opacity >= 0.9) {
            this.opacityDirection = -1;
          }
        }

        // Out of bounds check
        if (pType === 'heart') {
          if (this.y < -20 || this.x < -20 || this.x > canvas.width + 20) {
            this.reset();
          }
        } else {
          if (this.y > canvas.height + 20 || this.x < -20 || this.x > canvas.width + 20) {
            this.reset();
          }
        }
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;

        const pType = activeFestival.particleType;
        if (pType === 'marigold') {
          // Draw simple oval leaf/petal shape
          ctx.beginPath();
          ctx.ellipse(0, 0, this.size, this.size / 1.7, 0, 0, 2 * Math.PI);
          ctx.fill();
        } else if (pType === 'snowflake') {
          // Draw circle snowflake
          ctx.beginPath();
          ctx.arc(0, 0, this.size, 0, 2 * Math.PI);
          ctx.fill();
        } else if (pType === 'heart') {
          // Draw heart
          ctx.beginPath();
          ctx.moveTo(0, -this.size / 4);
          ctx.bezierCurveTo(this.size / 2, -this.size, this.size * 1.2, -this.size / 3, 0, this.size);
          ctx.bezierCurveTo(-this.size * 1.2, -this.size / 3, -this.size / 2, -this.size, 0, -this.size / 4);
          ctx.fill();
        } else if (pType === 'sparkle') {
          // Draw a 4-point star sparkle
          ctx.beginPath();
          for (let i = 0; i < 4; i++) {
            ctx.lineTo(0, -this.size);
            ctx.lineTo(this.size / 3, -this.size / 3);
            ctx.rotate(Math.PI / 2);
          }
          ctx.closePath();
          ctx.fill();
        } else {
          // Draw small confetti square
          ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        }

        ctx.restore();
      }
    }

    // Instantiate particles
    const particleCount = Math.min(60, Math.floor(window.innerWidth / 20));
    const particles = Array.from({ length: particleCount }, () => new Particle());

    // Loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [activeFestival, isDismissed]);

  if (!activeFestival || isDismissed) return null;

  const handleCopyCoupon = () => {
    if (!activeFestival.coupon) return;
    navigator.clipboard.writeText(activeFestival.coupon);
    setCopied(true);
    toast.success(`Coupon "${activeFestival.coupon}" copied to clipboard!`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Canvas Overlay for Celebratory Particles */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-40"
        style={{ mixBlendMode: 'screen' }}
      />

      {/* Floating Dynamic Festive Banner */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-45 w-[92%] max-w-2xl animate-fade-in">
        <div className="bg-theme-card border-2 border-primary/45 rounded-3xl p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          {/* Subtle gradient light background */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent pointer-events-none"></div>

          {/* Banner message & content */}
          <div className="relative z-10 flex-grow pr-2">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1.5">
              <span className="p-1 bg-primary/20 text-primary rounded-lg text-xs font-black uppercase tracking-widest flex items-center gap-1">
                <Sparkles className="w-3 h-3 animate-spin text-primary" />
                {activeFestival.name} Limited Offer
              </span>
            </div>
            <p className="text-theme-text font-serif font-extrabold text-sm sm:text-base leading-snug m-0">
              {activeFestival.greeting}
            </p>
          </div>

          {/* Actions panel */}
          <div className="relative z-10 flex items-center gap-2 flex-shrink-0 w-full sm:w-auto justify-center">
            {activeFestival.coupon && (
              <button
                onClick={handleCopyCoupon}
                className="flex items-center justify-center gap-2 px-5 py-3 bg-primary hover:bg-primary/90 text-neutral-dark font-extrabold rounded-2xl text-xs shadow-lg transition-all active:scale-95 flex-grow sm:flex-grow-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : `Code: ${activeFestival.coupon}`}</span>
              </button>
            )}
            <button
              onClick={() => setIsDismissed(true)}
              className="p-2.5 bg-neutral-dark/30 hover:bg-neutral-dark/50 text-theme-text/80 hover:text-theme-text rounded-xl transition-all"
              title="Close Offer Banner"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
