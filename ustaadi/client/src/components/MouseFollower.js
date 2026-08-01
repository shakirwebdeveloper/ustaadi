import React, { useRef, useEffect } from 'react';

const MouseFollower = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const circlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = 40;
    circlesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 2 + Math.random() * 6,
      baseX: 0,
      baseY: 0,
      speed: 0.005 + Math.random() * 0.015,
      opacity: 0.15 + Math.random() * 0.35,
    }));
    circlesRef.current.forEach((c) => {
      c.baseX = c.x;
      c.baseY = c.y;
    });

    const handleMouse = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = (e.clientX - rect.left) / rect.width;
      mouseRef.current.y = (e.clientY - rect.top) / rect.height;
    };
    canvas.addEventListener('mousemove', handleMouse);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mx = (mouseRef.current.x - 0.5) * 2;
      const my = (mouseRef.current.y - 0.5) * 2;

      circlesRef.current.forEach((c) => {
        const dx = mx * 40 * c.speed * 100;
        const dy = my * 40 * c.speed * 100;
        const targetX = c.baseX + dx;
        const targetY = c.baseY + dy;
        c.x += (targetX - c.x) * 0.05;
        c.y += (targetY - c.y) * 0.05;
        c.baseX += (c.x - c.baseX) * 0.01;
        c.baseY += (c.y - c.baseY) * 0.01;

        const shade = Math.round(200 + Math.abs(mx + my) * 55);
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${shade},${shade},${shade},${c.opacity})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouse);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
};

export default MouseFollower;
