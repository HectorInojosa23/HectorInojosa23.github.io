window.addEventListener('load', function () {
  const canvas = document.getElementById('canvas1');
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  let step = 0;
  const lines = [
    { color: 'rgba(249, 115, 22, 0.7)', length: 0.008, amplitude: 90, frequency: 0.02 },
    { color: 'rgba(6, 182, 212, 0.6)', length: 0.005, amplitude: 70, frequency: 0.015 },
    { color: 'rgba(245, 158, 11, 0.5)', length: 0.012, amplitude: 50, frequency: 0.025 },
    { color: 'rgba(16, 185, 129, 0.4)', length: 0.003, amplitude: 110, frequency: 0.01 }
  ];

  function animate() {
    ctx.fillStyle = 'rgba(8, 11, 17, 0.12)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    lines.forEach((line, index) => {
      ctx.beginPath();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = line.color;

      for (let x = 0; x < canvas.width; x++) {
        const y = Math.sin(x * line.length + step * line.frequency + index) * 
                  line.amplitude * Math.sin(step * 0.01 + index) + 
                  canvas.height / 2;
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    });

    step++;
    requestAnimationFrame(animate);
  }

  animate();
});