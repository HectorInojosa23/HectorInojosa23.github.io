window.addEventListener('load', function () {
  const canvas = document.getElementById('canvas1');
  const ctx = canvas.getContext('2d');
  canvas.width = 800;
  canvas.height = 450;

  let score = 0;
  let gameOver = false;
  let gameSpeed = 5;

  class InputHandler {
    constructor() {
      this.keys = [];
      window.addEventListener('keydown', e => {
        if ((e.code === 'ArrowUp' || e.code === 'Space' || e.key === 'w' || e.key === 'W') && !this.keys.includes('jump')) {
          this.keys.push('jump');
        }
        if (gameOver && (e.code === 'Space' || e.code === 'Enter' || e.code === 'ArrowUp')) {
          restartGame();
        }
      });

      window.addEventListener('keyup', e => {
        if (e.code === 'ArrowUp' || e.code === 'Space' || e.key === 'w' || e.key === 'W') {
          this.keys.splice(this.keys.indexOf('jump'), 1);
        }
      });

      // Mobile Touch support
      window.addEventListener('touchstart', () => {
        if (!this.keys.includes('jump')) {
          this.keys.push('jump');
        }
        if (gameOver) {
          restartGame();
        }
      });

      window.addEventListener('touchend', () => {
        this.keys.splice(this.keys.indexOf('jump'), 1);
      });
    }
  }

  class Player {
    constructor(gameWidth, gameHeight) {
      this.gameWidth = gameWidth;
      this.gameHeight = gameHeight;
      this.width = 75;
      this.height = 60;
      this.x = 80;
      this.y = this.gameHeight - this.height - 40;
      this.image = document.getElementById('playerImage');
      this.vy = 0;
      this.weight = 1;
      this.jumpForce = -18;
      this.frame = 0;
      this.maxFrame = 5;
      this.fps = 12;
      this.frameTimer = 0;
      this.frameInterval = 1000 / this.fps;
    }

    draw(context) {
      if (this.image && this.image.complete && this.image.naturalWidth > 0) {
        context.drawImage(this.image, this.x, this.y, this.width, this.height);
      } else {
        context.fillStyle = '#f97316';
        context.fillRect(this.x, this.y, this.width, this.height);
      }
    }

    update(input, deltaTime) {
      // Jump
      if (input.keys.includes('jump') && this.onGround()) {
        this.vy = this.jumpForce;
      }

      this.y += this.vy;

      if (!this.onGround()) {
        this.vy += this.weight;
      } else {
        this.vy = 0;
        this.y = this.gameHeight - this.height - 40;
      }
    }

    onGround() {
      return this.y >= this.gameHeight - this.height - 40;
    }
  }

  class Background {
    constructor(gameWidth, gameHeight) {
      this.gameWidth = gameWidth;
      this.gameHeight = gameHeight;
      this.image = document.getElementById('backgroundImage');
      this.x = 0;
      this.y = 0;
      this.width = 800;
      this.height = 450;
      this.speed = gameSpeed;
    }

    draw(context) {
      if (this.image && this.image.complete && this.image.naturalWidth > 0) {
        context.drawImage(this.image, this.x, this.y, this.width, this.height);
        context.drawImage(this.image, this.x + this.width - 2, this.y, this.width, this.height);
      } else {
        // Fallback gradient background
        const grad = context.createLinearGradient(0, 0, 0, this.gameHeight);
        grad.addColorStop(0, '#1e293b');
        grad.addColorStop(0.8, '#0f172a');
        grad.addColorStop(1, '#334155');
        context.fillStyle = grad;
        context.fillRect(0, 0, this.gameWidth, this.gameHeight);
      }
    }

    update() {
      this.x -= gameSpeed * 0.8;
      if (this.x < -this.width) this.x = 0;
    }
  }

  class Enemy {
    constructor(gameWidth, gameHeight) {
      this.gameWidth = gameWidth;
      this.gameHeight = gameHeight;
      this.width = 50;
      this.height = 40;
      this.x = this.gameWidth;
      this.y = this.gameHeight - this.height - 40;
      this.image = document.getElementById('enemyImage');
      this.speed = gameSpeed + Math.random() * 2;
      this.markedForDeletion = false;
    }

    draw(context) {
      if (this.image && this.image.complete && this.image.naturalWidth > 0) {
        context.drawImage(this.image, this.x, this.y, this.width, this.height);
      } else {
        context.fillStyle = '#ef4444';
        context.fillRect(this.x, this.y, this.width, this.height);
      }
    }

    update() {
      this.x -= this.speed;
      if (this.x < 0 - this.width) {
        this.markedForDeletion = true;
        score += 10;
      }
    }
  }

  const input = new InputHandler();
  const player = new Player(canvas.width, canvas.height);
  const background = new Background(canvas.width, canvas.height);

  let enemies = [];
  let enemyTimer = 0;
  let enemyInterval = 1800;
  let randomEnemyInterval = Math.random() * 1000 + 1200;

  function handleEnemies(deltaTime) {
    if (enemyTimer > enemyInterval + randomEnemyInterval) {
      enemies.push(new Enemy(canvas.width, canvas.height));
      randomEnemyInterval = Math.random() * 1000 + 1000;
      enemyTimer = 0;
    } else {
      enemyTimer += deltaTime;
    }

    enemies.forEach(enemy => {
      enemy.draw(ctx);
      enemy.update();

      // Collision Detection
      const dx = (enemy.x + enemy.width / 2) - (player.x + player.width / 2);
      const dy = (enemy.y + enemy.height / 2) - (player.y + player.height / 2);
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < (enemy.width / 2 + player.width / 2) - 15) {
        gameOver = true;
      }
    });

    enemies = enemies.filter(enemy => !enemy.markedForDeletion);
  }

  function displayStatusText(context) {
    context.fillStyle = '#ffffff';
    context.font = 'bold 22px Outfit, sans-serif';
    context.fillText(`Puntuación: ${score}`, 25, 45);

    if (gameOver) {
      context.textAlign = 'center';
      context.fillStyle = 'rgba(0, 0, 0, 0.75)';
      context.fillRect(0, 0, canvas.width, canvas.height);

      context.fillStyle = '#f97316';
      context.font = 'bold 42px Outfit, sans-serif';
      context.fillText('¡JUEGO TERMINADO!', canvas.width / 2, canvas.height / 2 - 20);

      context.fillStyle = '#ffffff';
      context.font = '20px Plus Jakarta Sans, sans-serif';
      context.fillText(`Puntos obtenidos: ${score}`, canvas.width / 2, canvas.height / 2 + 25);
      context.fillText('Presiona [ESPACIO] o Toca la pantalla para reiniciar', canvas.width / 2, canvas.height / 2 + 65);
      context.textAlign = 'left';
    }
  }

  function restartGame() {
    score = 0;
    gameOver = false;
    enemies = [];
    player.x = 80;
    player.y = canvas.height - player.height - 40;
    player.vy = 0;
    enemyTimer = 0;
    animate(0);
  }

  let lastTime = 0;

  function animate(timeStamp) {
    const deltaTime = timeStamp - lastTime;
    lastTime = timeStamp;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    background.draw(ctx);
    background.update();

    player.draw(ctx);
    player.update(input, deltaTime);

    handleEnemies(deltaTime);
    displayStatusText(ctx);

    if (!gameOver) {
      requestAnimationFrame(animate);
    }
  }

  animate(0);
});