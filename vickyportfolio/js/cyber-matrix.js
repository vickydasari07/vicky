/**
 * DASARI VIVEK — CYBERSECURITY MATRIX & NETWORK CANVAS
 * Lightweight, high-performance interactive cyber grid & node telemetry
 */

(function () {
  const canvas = document.getElementById('cyberCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let nodes = [];
  let mouse = { x: -1000, y: -1000, radius: 150 };

  // Responsive Canvas Resize
  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initNodes();
  }

  // Node Object Construction
  class CyberNode {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.radius = Math.random() * 1.5 + 0.8;
      this.pulse = Math.random() * Math.PI * 2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.pulse += 0.03;

      // Bounce gracefully at borders
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Gentle mouse interaction
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < mouse.radius) {
        const force = (mouse.radius - dist) / mouse.radius;
        this.x -= (dx / dist) * force * 1.5;
        this.y -= (dy / dist) * force * 1.5;
      }
    }

    draw() {
      const alpha = 0.35 + Math.sin(this.pulse) * 0.25;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(15, 246, 236, ${alpha})`;
      ctx.shadowBlur = 6;
      ctx.shadowColor = '#0FF6EC';
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  function initNodes() {
    nodes = [];
    // Density calculation based on viewport area
    const count = Math.min(Math.floor((width * height) / 18000), 75);
    for (let i = 0; i < count; i++) {
      nodes.push(new CyberNode());
    }
  }

  // Draw subtle cyber grid in background
  function drawDigitalGrid() {
    const gridSize = 60;
    ctx.strokeStyle = 'rgba(14, 77, 79, 0.08)';
    ctx.lineWidth = 1;

    // Grid vertical lines
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    // Grid horizontal lines
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  }

  // Draw connecting cyber link buslines
  function drawConnections() {
    const maxDist = 130;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.18;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(14, 77, 79, ${alpha * 2})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();

          // Occasional packet pulse
          if (dist < 75 && Math.random() < 0.003) {
            ctx.strokeStyle = `rgba(15, 246, 236, ${alpha * 2.5})`;
            ctx.stroke();
          }
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    drawDigitalGrid();

    nodes.forEach((node) => {
      node.update();
      node.draw();
    });

    drawConnections();
    requestAnimationFrame(animate);
  }

  // Event Listeners
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  resize();
  animate();
})();
