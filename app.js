const COLORS = {
  0: { bg:'var(--r)', light:'rgba(232,88,10,0.12)', badge:'#E8580A', tip:'rgba(232,88,10,0.15)', tipBorder:'var(--r)', stepBg:'var(--r)' },
  1: { bg:'var(--o)', light:'rgba(26,122,74,0.12)', badge:'#1A7A4A', tip:'rgba(26,122,74,0.15)', tipBorder:'var(--o)', stepBg:'var(--o)' },
  2: { bg:'var(--p)', light:'rgba(123,47,190,0.12)', badge:'#7B2FBE', tip:'rgba(123,47,190,0.15)', tipBorder:'var(--p)', stepBg:'var(--p)' },
  3: { bg:'var(--y3)', light:'rgba(217,119,6,0.12)', badge:'#D97706', tip:'rgba(217,119,6,0.15)', tipBorder:'var(--y3)', stepBg:'var(--y3)' }
};

const DATA = [
  {
    id:0, name:'Bucaramanga Recrea', icon:'🏃', colorIdx:0, label:'Bucaramanga Recrea',
    bgImage:'images/bg_recrea.webp',
    games:[
      { id:'r1', icon:'🎈', name:'El Globo Viajero', time:'25–30 min', group:'8–20 personas', space:'Área abierta',
        image:'images/ilustraciones/j1_globo.webp',
        desc:'Juego de pase grupal con globos de colores. Cada color representa una emoción o tema de bienestar que el grupo comenta al recibir el globo.',
        materials:['🎈 Globos (5 colores)','📋 Tarjetas de preguntas','💺 Sillas en círculo'],
        steps:['Forma un círculo con sillas. Reparte globos inflados de 5 colores distintos.',
               'Asigna a cada color una categoría: rojo=emoción, azul=cuerpo, verde=alimento, amarillo=gratitud, naranja=recuerdo feliz.',
               'Suena la música. Los participantes pasan los globos. Al parar, quien tenga uno responde una pregunta de su color.',
               'Se aplaude cada respuesta y se continúa la ronda.'],
        tip:'Para personas con movilidad reducida, el pase puede ser rodando el globo suavemente por el suelo en vez de por el aire.'
      },
      { id:'r2', icon:'🧩', name:'Carrera de Saberes', time:'30–40 min', group:'10–24 personas', space:'Salón o parque',
        image:'images/ilustraciones/j2_saberes.webp',
        desc:'Competencia colaborativa donde las preguntas son de experiencia de vida: hábitos saludables, recetas caseras, plantas medicinales y autocuidado.',
        materials:['📇 Tarjetas de preguntas','🎯 Tablero de puntos','🔔 Campanilla','🏅 Premios simbólicos'],
        steps:['Divide el grupo en 3 equipos mixtos. Cada equipo elige un nombre de la naturaleza.',
               'El monitor lee una pregunta de vida cotidiana. El primer equipo en levantar la mano responde.',
               'Respuestas correctas suman 1 punto. Un recuerdo adicional suma un punto extra.',
               'Al final, el equipo ganador elige una canción para bailar 2 minutos. ¡Todos participan!'],
        tip:'No existen respuestas incorrectas en saberes de vida. Valida todas las respuestas con entusiasmo y alegría.'
      },
      { id:'r3', icon:'🌀', name:'La Telaraña de la Confianza', time:'20–30 min', group:'8–18 personas', space:'Círculo en piso',
        image:'images/ilustraciones/j3_telarana.webp',
        desc:'Un ovillo de lana conecta al grupo formando una telaraña humana mientras cada persona comparte algo de sí misma. Ideal para iniciar o recibir nuevos integrantes.',
        materials:['🧶 Ovillo de lana gruesa','💺 Sillas o cojines'],
        steps:['El grupo se sienta en círculo. El monitor inicia: dice su nombre y algo que le gusta hacer para sentirse bien.',
               'Sin soltar el hilo, lanza el ovillo a otra persona con cuidado. Esa persona hace lo mismo.',
               'Al final se forma una telaraña. El monitor reflexiona: "Así como este hilo, cada uno de ustedes es importante."',
               'Para desarmar: cada uno devuelve el ovillo mencionando el nombre de quien se lo pasó. Refuerza memoria y vínculo.'],
        tip:'Ideal para sesiones inaugurales o cuando llegan nuevos integrantes al semillero. Genera pertenencia desde el primer minuto.'
      }
    ]
  },
  {
    id:1, name:'Expresa · Oral', icon:'🗣️', colorIdx:1, label:'Bucaramanga Expresa · Oral',
    bgImage:'images/bg_oral.webp',
    games:[
      { id:'o1', icon:'🎙️', name:'El Duelo de Coplas', time:'30–40 min', group:'10–25 personas', space:'Cualquier espacio',
        image:'images/ilustraciones/j4_coplas.webp',
        desc:'Dos participantes improvisan o recitan coplas populares de manera alternada. El grupo acompaña con palmas. Rescata la tradición oral de la región y fortalece la memoria.',
        materials:['📄 Hoja de coplas de apoyo','🎶 Música de fondo (opcional)'],
        steps:['El monitor presenta 5–8 coplas regionales en cartulina grande. Las leen en voz alta juntos.',
               'Se forman parejas voluntarias. Cada pareja recita una copla alternadamente (pueden leer del papel).',
               'El grupo acompaña con palmas y una exclamación (¡Ay! o ¡Bien!) al final de cada estrofa.',
               'Invita a quien recuerde alguna copla propia. Se registra en el cuaderno de memoria cultural.'],
        tip:'Prepara coplas de temáticas diversas: amor, campo, humor y consejos de vida. Evita las que puedan resultar irrespetuosas.'
      },
      { id:'o2', icon:'📻', name:'El Radio Teatro', time:'35–45 min', group:'8–16 personas', space:'Salón cómodo',
        image:'images/ilustraciones/j5_radioteatro.webp',
        desc:'Los participantes crean y narran una historia breve en voz alta, como si fueran actores de una radionovela. Estimula la imaginación, la memoria y la proyección de voz.',
        materials:['🎙️ "Micrófono" de juguete o rollo de papel','📋 Tarjetas de personajes','🔔 Señal inicio/fin'],
        steps:['El monitor propone un inicio de historia (ej. "Era un martes de mercado y apareció algo inesperado...").',
               'Cada participante recibe una tarjeta con un personaje (vendedor, médico, abuelita...). Tienen 1 minuto para pensar.',
               'El monitor "abre el micrófono". Cada uno narra un fragmento con su personaje, continuando la historia del anterior.',
               'Al final, el grupo decide el desenlace en votación y lo narra juntos en coro.'],
        tip:'Usa historias ambientadas en Bucaramanga o el barrio para generar identidad y pertenencia local. El humor es bienvenido.'
      },
      { id:'o3', icon:'🌿', name:'La Tertulia del Saber', time:'45–60 min', group:'8–20 personas', space:'Círculo de sillas',
        image:'images/ilustraciones/j6_tertulia.webp',
        desc:'Espacio mensual donde los participantes comparten recetas, remedios, mitos y juegos de su infancia, preservando la memoria colectiva del barrio.',
        materials:['📓 Cuaderno de memoria cultural','☕ Bebida caliente (opcional)','📷 Cámara para registro'],
        steps:['El monitor propone un tema del mes: gastronomía, plantas medicinales, juegos tradicionales, etc.',
               'Cada persona toma el "objeto del turno" para hablar sin interrupciones por 2 minutos.',
               'El grupo puede hacer preguntas respetuosas al terminar cada turno.',
               'El monitor o un voluntario anota los saberes en el cuaderno de memoria cultural del semillero.'],
        tip:'Guarda las fichas del cuaderno de memoria cultural. Al final del año puedes hacer una pequeña exposición comunitaria.'
      }
    ]
  },
  {
    id:2, name:'Expresa · Corporal', icon:'💃', colorIdx:2, label:'Bucaramanga Expresa · Corporal',
    bgImage:'images/bg_corporal.webp',
    games:[
      { id:'p1', icon:'🪞', name:'El Espejo Parlanchín', time:'20–25 min', group:'6–20 personas', space:'Área despejada',
        image:'images/ilustraciones/j7_espejo.webp',
        desc:'Juego de imitación en parejas donde uno lidera movimientos lentos y el otro los refleja como un espejo. Estimula la atención, coordinación y vínculo afectivo.',
        materials:['🎵 Música suave instrumental','📢 Parlante'],
        steps:['Forma parejas frente a frente a 60 cm. Uno es el "original", el otro el "espejo".',
               'Suena música suave. El "original" hace movimientos muy lentos con brazos, cabeza o expresiones. El "espejo" imita.',
               'A los 3 minutos, el monitor da señal y cambian roles sin hablar. La transición debe ser suave.',
               'Al final, cada pareja muestra su movimiento favorito al grupo y todos lo repiten juntos.'],
        tip:'Invita movimientos desde la silla si hay participantes con dificultad para estar de pie. Enfócate en la parte superior del cuerpo.'
      },
      { id:'p2', icon:'🎭', name:'El Cuento con el Cuerpo', time:'25–35 min', group:'8–20 personas', space:'Espacio abierto',
        image:'images/ilustraciones/j8_cuento.webp',
        desc:'El monitor narra un cuento breve y los participantes lo actúan corporalmente en tiempo real, sin hablar. Potencia la expresión no verbal y la escucha activa.',
        materials:['📖 Cuento breve preparado','🎵 Efectos de sonido opcionales'],
        steps:['El monitor explica: "Voy a contar un cuento. Ustedes lo actúan con su cuerpo, sin hablar."',
               'Narra despacio: "Amanecía en el campo... salías a regar las matas... el viento soplaba... llegó un vecino..."',
               'El monitor observa y nombra lo que ve: "Miren cómo doña Ana riega con tanto cuidado" — esto valida y anima.',
               'Al terminar, cada uno dice con UNA palabra cómo sintió su cuerpo durante el cuento.'],
        tip:'Prepara cuentos cortos (5–7 min) ambientados en la vida cotidiana del barrio o el campo. Que sean alegres y familiares.'
      },
      { id:'p3', icon:'🕺', name:'La Orquesta del Cuerpo', time:'20–30 min', group:'8–25 personas', space:'Semicírculo',
        image:'images/ilustraciones/j9_orquesta.webp',
        desc:'Cada participante "toca un instrumento" con su cuerpo: palmadas, chasquidos, pisadas, voz. El monitor dirige como maestro de orquesta creando ritmos colectivos.',
        materials:['🥁 Panderetas o maracas (opcional)','📢 Sin música externa necesaria'],
        steps:['El grupo en semicírculo. Asigna 4 instrumentos: A=palmadas, B=chasquidos, C=golpe rodillas, D=pisadas suaves.',
               'El monitor practica cada instrumento por separado (30 seg c/u) con ritmo constante.',
               'Como director de orquesta, señala con las manos qué grupo entra y qué grupo para. Va combinando.',
               'Un voluntario puede tomar el rol de director. Pueden proponer el ritmo de una canción popular conocida.'],
        tip:'Ideal para sesiones donde el grupo llegue con tensión o cansancio. El ritmo compartido genera energía y alegría muy rápido.'
      }
    ]
  },
  {
    id:3, name:'Bucaramanga Crea', icon:'🎨', colorIdx:3, label:'Bucaramanga Crea',
    bgImage:'images/bg_crea.webp',
    games:[
      { id:'c1', icon:'🪁', name:'El Juguete de mi Infancia', time:'45–60 min', group:'8–15 personas', space:'Mesa de trabajo',
        image:'images/ilustraciones/j10_juguete.webp',
        desc:'Cada participante recrea con materiales reciclados un juguete que tenía o hubiera querido tener de niño/a, comparte su historia y lo dona al semillero.',
        materials:['📦 Cajas de cartón','🧵 Lana y tela','✂️ Tijeras punta roma','🖍️ Vinilos y pinceles','🔗 Pegamento','♻️ Material reciclado'],
        steps:['Cada persona piensa en un juguete de su niñez y lo describe al grupo antes de comenzar.',
               'Con los materiales disponibles, intenta recrearlo libremente, sin presión de perfección.',
               'Al terminar, presenta su creación y cuenta un recuerdo: ¿Dónde jugabas? ¿Con quién?',
               'Los juguetes se exhiben en un "Museo del Juguete" improvisado y pueden usarse en sesiones futuras.'],
        tip:'Fotografía cada juguete con el nombre de su creador/a. Con el tiempo formarás una colección que cuenta la historia del barrio.'
      },
      { id:'c2', icon:'🌺', name:'Flores de Papel Periódico', time:'40–50 min', group:'8–20 personas', space:'Mesa cubierta',
        image:'images/ilustraciones/j11_flores.webp',
        desc:'Técnica de papiroflexia adaptada donde se elaboran flores coloridas con papel periódico y pintura. El producto decora el espacio comunitario o se regala.',
        materials:['📰 Papel periódico','🎨 Vinilos de colores','🖌️ Pinceles gruesos','📏 Palos de bambú','🟢 Cinta verde'],
        steps:['El monitor demuestra paso a paso cómo enrollar y doblar el papel para formar pétalos (técnica simplificada).',
               'Cada participante hace 5–6 pétalos y los une alrededor de un centro de papel arrugado.',
               'Pegan la flor a un palo-tallo envuelto en cinta verde.',
               'Pintan y decoran su flor. Conversan: ¿Qué flor te recuerda tu jardín? ¿A quién te la vas a regalar?'],
        tip:'Las flores pueden regalarse a un vecino, familiar o quedarse en el salón comunal. El acto de regalar potencia el bienestar emocional.'
      },
      { id:'c3', icon:'🗺️', name:'El Mapa de mi Barrio', time:'50–70 min', group:'8–16 personas', space:'Mesa grande o piso',
        image:'images/ilustraciones/j12_mapa.webp',
        desc:'Creación colectiva de un mapa afectivo del barrio donde cada participante dibuja los lugares importantes de su vida: la tienda, el parque, la iglesia, la casa familiar.',
        materials:['🗒️ Pliego de papel kraft','🖍️ Marcadores gruesos','✂️ Revistas para recortar','🔗 Pegamento','🎨 Colores varios'],
        steps:['Extiende una cartulina grande. El monitor dibuja los ejes principales del barrio como guía básica.',
               'Cada persona agrega UN lugar especial: lo dibuja, lo pega con recortes o lo rotula con su nombre y una frase.',
               'Cada uno presenta su lugar al grupo: "Este es el parque donde jugaba con mis hijos..."',
               'El mapa se cuelga en el salón comunal como obra colectiva. El grupo le da un título juntos.'],
        tip:'Este mapa puede actualizarse cada semestre. Compara los mapas anteriores con los nuevos para ver cómo cambia la percepción del barrio.'
      }
    ]
  }
];

let currentLin = 0, currentGame = 0, completed = new Set();

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-'+id).classList.add('active');
  window.scrollTo(0,0);
}

function updateProgress() {
  const pct = (completed.size / 12) * 100;
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('done-count').textContent = completed.size;
}

function openLineamiento(idx) {
  currentLin = idx;
  const lin = DATA[idx];
  const c = COLORS[lin.colorIdx];
  const badge = document.getElementById('games-lin-badge');
  badge.textContent = lin.label;
  badge.style.background = c.badge;
  document.getElementById('games-lin-title').textContent = '';

  const gamesTop = document.querySelector('#screen-games .games-top');
  gamesTop.style.background = `linear-gradient(135deg, ${c.badge}CC 0%, ${c.badge}88 100%), url('${lin.bgImage}') center/cover`;

  const container = document.getElementById('games-list-container');
  container.innerHTML = '';
  lin.games.forEach((g, i) => {
    const isDone = completed.has(g.id);
    const row = document.createElement('div');
    row.className = 'game-row' + (isDone ? ' completed' : '');
    row.innerHTML = `
      <img class="game-row-thumb" src="${g.image}" alt="${g.name}">
      <div class="game-row-info">
        <div class="game-row-num">Juego ${(idx*3+i+1).toString().padStart(2,'0')}</div>
        <div class="game-row-name">${g.name}</div>
        <div class="game-row-meta">
          <span class="game-meta-pill">⏱ ${g.time}</span>
          <span class="game-meta-pill">👥 ${g.group}</span>
        </div>
      </div>
      <div class="game-row-check">${isDone ? '✓' : ''}</div>
    `;
    row.onclick = () => openGame(idx, i);
    container.appendChild(row);
  });
  showScreen('games');
}

function openGame(linIdx, gameIdx) {
  currentLin = linIdx;
  currentGame = gameIdx;
  const lin = DATA[linIdx];
  const g = lin.games[gameIdx];
  const c = COLORS[lin.colorIdx];

  document.getElementById('detail-hero').style.background =
    `linear-gradient(135deg, ${c.badge}CC 0%, ${c.badge}88 100%), url('${lin.bgImage}') center/cover`;

  const badge = document.getElementById('detail-lin-badge');
  badge.textContent = lin.label;
  badge.style.background = c.badge;

  document.getElementById('detail-icon').textContent = g.icon;
  document.getElementById('detail-title').textContent = g.name;
  document.getElementById('detail-desc').textContent = g.desc;
  document.getElementById('d-time').textContent = g.time;
  document.getElementById('d-group').textContent = g.group;
  document.getElementById('d-space').textContent = g.space;

  const gameImg = document.getElementById('detail-game-img');
  gameImg.src = g.image;
  gameImg.alt = g.name;

  document.getElementById('d-materials').innerHTML =
    g.materials.map(m => `<div class="mat-tag">${m}</div>`).join('');

  document.getElementById('d-steps').innerHTML =
    g.steps.map((s,i) => `
      <div class="step-item">
        <div class="step-bubble" style="background:${c.badge}">${i+1}</div>
        <div class="step-text">${s}</div>
      </div>`).join('');

  const tipBox = document.getElementById('d-tip-box');
  tipBox.style.background = c.tip;
  tipBox.style.borderColor = c.tipBorder;
  document.getElementById('d-tip-label').style.color = c.badge;
  document.getElementById('d-tip').textContent = g.tip;

  document.getElementById('btn-back-detail').onclick = () => openLineamiento(linIdx);

  const isDone = completed.has(g.id);
  const btnDone = document.getElementById('btn-mark-done');
  btnDone.style.background = isDone ? '#22C55E' : c.badge;
  btnDone.style.color = '#fff';
  document.getElementById('done-icon').textContent = isDone ? '✓' : '○';
  document.getElementById('done-text').textContent = isDone ? '¡Completado!' : 'Marcar como completado';

  showScreen('detail');
}

function markDone() {
  const lin = DATA[currentLin];
  const g = lin.games[currentGame];
  const c = COLORS[lin.colorIdx];
  if (completed.has(g.id)) return;
  completed.add(g.id);
  const btn = document.getElementById('btn-mark-done');
  btn.style.background = '#22C55E';
  document.getElementById('done-icon').textContent = '✓';
  document.getElementById('done-text').textContent = '¡Completado!';
  updateProgress();
  launchParticles(c.badge);
  showToast('🎉 ¡Juego completado!');
  if (completed.size === 12) {
    setTimeout(() => showScreen('celebrate'), 1600);
  }
}

function nextGame() {
  const lin = DATA[currentLin];
  if (currentGame < lin.games.length - 1) {
    openGame(currentLin, currentGame + 1);
  } else {
    const nextLin = (currentLin + 1) % DATA.length;
    openGame(nextLin, 0);
  }
}

function restart() {
  completed.clear();
  updateProgress();
  showScreen('home');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2400);
}

// Particles
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];
function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resize(); window.addEventListener('resize', resize);

function launchParticles(color) {
  for (let i = 0; i < 60; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: canvas.height + 10,
      vx: (Math.random() - 0.5) * 4,
      vy: -(Math.random() * 8 + 4),
      size: Math.random() * 8 + 4,
      color: [color,'#22C55E','#FACC15','#F472B6','#60A5FA'][Math.floor(Math.random()*5)],
      life: 1, decay: Math.random() * 0.02 + 0.012
    });
  }
  requestAnimationFrame(animParticles);
}

function animParticles() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles = particles.filter(p => p.life > 0);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.18; p.life -= p.decay;
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  if (particles.length > 0) requestAnimationFrame(animParticles);
}

updateProgress();
