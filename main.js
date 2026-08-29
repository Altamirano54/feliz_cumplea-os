/* =========================================================
     CONFIGURACIÓN: EDITA AQUÍ TU CANCIÓN Y TUS FOTOS
     - "cancion": ruta al archivo de audio (relativa a este HTML)
     - "fotos": lista de rutas a las imágenes (relativas a este HTML)
     Ejemplo de estructura de carpetas:
       /feliz-cumpleanos.html
       /musica/cancion.mp3
       /fotos/foto1.jpg
       /fotos/foto2.jpg
     ========================================================= */
  const CONFIG = {
    cancion: "Que_Los_Cumplas_Feliz.mp3",
    fotos: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoRQhAh8Yca8qGakoQ32yDQ7CJM_Z_w2VIIoKSfiXD0Q&s=10",
      "https://www.shutterstock.com/image-vector/birthday-party-horn-confetti-isolated-260nw-2446674489.jpg",
      "https://images.prod.boo.dating/IQxhAyh4vYPZBEtVyNBrFCCyAqF2/1786672564826ff53d32ea4a93267afaa269f594e576f.jpg/lg.webp",
      "https://img.magnific.com/vector-gratis/fiesta-corneta-confeti_24877-81848.jpg?semt=ais_hybrid&w=740&q=80",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZZh8KgcQLIzbNwY6yEPwDaGNSZxLggp_eIKufbFrcRg&s=10"
    ]
  };
  /* ========================================================= */

  // ---- Cargar canción configurada ----
  const reproductor = document.getElementById('reproductor');
  reproductor.src = CONFIG.cancion;
  reproductor.volume = 0.5; // 50% de volumen
 
  // ---- Reproducir automáticamente al abrir la página ----
  // Nota: los navegadores suelen bloquear el autoplay con sonido hasta que
  // el usuario interactúe con la página. Por eso intentamos reproducir de
  // inmediato, y si el navegador lo bloquea, la reproducimos apenas el
  // usuario haga clic en cualquier parte de la página (solo la primera vez).
  function intentarReproducir(){
    reproductor.play().catch(() => {
      // Autoplay bloqueado: se reproducirá con el primer clic del usuario
    });
  }
  intentarReproducir();
 
  document.addEventListener('click', function iniciarConClic(){
    if(reproductor.paused){
      reproductor.play();
    }
    document.removeEventListener('click', iniciarConClic);
  }, { once: true });
 

  // ---- Confeti decorativo ----
  const coloresConfeti = ['#ff8fab','#c8f4de','#e0c3fc','#ffe0b5','#fff6b7'];
  for(let i=0;i<40;i++){
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.left = Math.random()*100 + 'vw';
    c.style.background = coloresConfeti[Math.floor(Math.random()*coloresConfeti.length)];
    c.style.animationDuration = (5 + Math.random()*6) + 's';
    c.style.animationDelay = (Math.random()*8) + 's';
    document.body.appendChild(c);
  }

  // ---- Globos decorativos ----
  const coloresGlobo = ['#ffb3c6','#c8f4de','#d9c3fc','#ffe0b5'];
  for(let i=0;i<8;i++){
    const g = document.createElement('div');
    g.className = 'globo';
    g.style.left = (Math.random()*90) + 'vw';
    g.style.background = coloresGlobo[Math.floor(Math.random()*coloresGlobo.length)];
    g.style.animationDuration = (10 + Math.random()*8) + 's';
    g.style.animationDelay = (Math.random()*10) + 's';
    document.body.appendChild(g);
  }

  // ---- Construir la baraja de cartas ----
  const baraja = document.getElementById('baraja');
  const btnAbrir = document.getElementById('btnAbrir');
  const cartas = [];

  CONFIG.fotos.forEach((ruta, i) => {
    const carta = document.createElement('div');
    carta.className = 'carta';
    // Apilado inicial: ligera rotación aleatoria para efecto de mazo
    const rotInicial = (Math.random()*10 - 5);
    carta.style.transform = `rotate(${rotInicial}deg)`;

    carta.innerHTML = `
      <div class="carta-interior">
        <div class="carta-dorso">🎁</div>
        <div class="carta-cara"><img src="${ruta}" alt="Foto ${i+1}"></div>
      </div>
    `;
    baraja.appendChild(carta);
    cartas.push(carta);
  });

  let abierta = false;

  btnAbrir.addEventListener('click', () => {
    if(abierta) return;
    abierta = true;
    btnAbrir.textContent = "✨ ¡Baraja repartida!";
    btnAbrir.disabled = true;

    const n = cartas.length;
    const anguloTotal = Math.min(70, n*14); // grados totales del abanico
    const inicio = -anguloTotal/2;
    const paso = n > 1 ? anguloTotal/(n-1) : 0;

    cartas.forEach((carta, i) => {
      const angulo = inicio + paso*i;
      setTimeout(() => {
        carta.style.zIndex = i;
        carta.style.transform = `rotate(${angulo}deg)`;
        carta.querySelector('.carta-interior').style.transform = 'rotateY(180deg)';
        carta.classList.add('volteada');
      }, i * 180);
    });
  });

  // ---- Click en carta individual: agrandar ----
  baraja.addEventListener('click', (e) => {
    const carta = e.target.closest('.carta');
    if(!carta || !abierta) return;

    const yaGrande = carta.classList.contains('agrandada');
    cartas.forEach(c => c.classList.remove('agrandada'));
    if(!yaGrande){
      carta.classList.add('agrandada');
    }
  });