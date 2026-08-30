import { useEffect, useRef } from 'react';

export default function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    // Particle system
    interface Particle {
      x: number;
      y: number;
      size: number;
      baseAlpha: number;
      alpha: number;
      vx: number;
      vy: number;
      color: string;
      pulseSpeed: number;
      pulseOffset: number;
    }

    const colors = ['#64ffda', '#00f0ff', '#a855f7', '#38bdf8', '#ffffff'];
    let particles: Particle[] = [];

    const initParticles = () => {
      particles = [];
      const particleCount = Math.floor((width * height) / 14000);
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 1.8 + 0.5,
          baseAlpha: Math.random() * 0.45 + 0.15,
          alpha: 0,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          color: colors[Math.floor(Math.random() * colors.length)],
          pulseSpeed: Math.random() * 0.02 + 0.005,
          pulseOffset: Math.random() * Math.PI * 2,
        });
      }
    };

    initParticles();

    let time = 0;

    const render = () => {
      time += 0.015;

      // Smooth mouse lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // 1. Draw subtle ambient mouse spotlight
      const gradient = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        0,
        mouse.x,
        mouse.y,
        450
      );
      gradient.addColorStop(0, 'rgba(0, 240, 255, 0.045)');
      gradient.addColorStop(0.5, 'rgba(168, 85, 247, 0.02)');
      gradient.addColorStop(1, 'rgba(2, 7, 20, 0)');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // 2. Draw floating cosmic particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Twinkle calculation
        const pulse = Math.sin(time * p.pulseSpeed * 60 + p.pulseOffset);
        p.alpha = Math.max(0.05, p.baseAlpha + pulse * 0.2);

        // Distance from mouse light
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        let extraAlpha = 0;
        if (dist < 200) {
          extraAlpha = (1 - dist / 200) * 0.35;
        }

        ctx.save();
        ctx.globalAlpha = Math.min(1, p.alpha + extraAlpha);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = p.size > 1.2 ? 8 : 0;
        ctx.shadowColor = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Background canvas for starfield & mouse spotlight */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Atmospheric glowing aurora orbs */}
      <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] rounded-full bg-cyan-500/10 blur-[160px] animate-aurora pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-[700px] h-[700px] rounded-full bg-purple-600/10 blur-[180px] animate-aurora pointer-events-none delay-1000" />
      <div className="absolute bottom-1/4 -left-40 w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-[170px] animate-aurora pointer-events-none delay-2000" />

      {/* Subtle tech grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(100, 255, 218, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(100, 255, 218, 0.5) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />
    </div>
  );
}
