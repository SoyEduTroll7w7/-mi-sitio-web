// JavaScript educativo: interacción mínima y comentada para estudiantes

document.addEventListener('DOMContentLoaded', function(){
  const themeBtn = document.getElementById('themeBtn');
  const body = document.body;
  const navToggle = document.getElementById('navToggle');
  const navList = document.querySelector('.nav-list');
  const showHintBtn = document.getElementById('showHint');

  // Noticias / Próximos estrenos
const newsData = {
  news1: {
    title: "Dragon Ball Super: Nueva Saga",
    date: "20 de diciembre, 2025",
    desc: "Goku y sus amigos enfrentarán nuevos enemigos que desafiarán sus límites."
  },
  news2: {
    title: "Dragon Ball Super: Goku Se Rebela",
    date: "5 de enero, 2026",
    desc: "Tras ser encerrado y traicionado en la habitación del tiempo, Goku obtuvo un poder monstruoso con el que logró plantar cara hasta a los más fuertes del universo."
  },
  news3: {
    title: "Dragon Ball Super: El Reencuentro",
    date: "12 de febrero, 2026",
    desc: "Goku y Bardock finalmente se reencuentran tras un deseo con las esferas del dragon, dispuestos a acabar con el que destruyo su planeta natal."
  }
};

window.showNews = function(id){
  const data = newsData[id];
  if(!data) return alert("Noticia no encontrada");

  document.getElementById('newsTitle').textContent = data.title;
  document.getElementById('newsDate').textContent = data.date;
  document.getElementById('newsDescription').textContent = data.desc;

  const modal = document.getElementById('newsModal');
  modal.style.display = "flex";
  modal.classList.add('fade-in');
  setTimeout(()=> modal.classList.remove('fade-in'), 300);
};

window.closeNewsModal = function(){
  document.getElementById('newsModal').style.display = "none";
};

document.getElementById('newsModal').addEventListener('click', function(e){
  if(e.target === this){
    this.style.display = "none";
  }
});


  // Tema: persistir elección en localStorage
  const currentTheme = localStorage.getItem('animelab-theme');
  if (currentTheme === 'light') body.classList.add('light');

  themeBtn.addEventListener('click', function(){
    body.classList.toggle('light');
    const isLight = body.classList.contains('light');
    localStorage.setItem('animelab-theme', isLight ? 'light' : 'dark');
    themeBtn.textContent = isLight ? '☀️' : '🌙';
  });

  // Navegación en móvil
  navToggle.addEventListener('click', function() {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true' || false;
    navToggle.setAttribute('aria-expanded', !expanded);
    navList.classList.toggle('show');
    navToggle.classList.toggle('open'); // hamburguesa -> X
  });

  // Cerrar menú automáticamente al hacer click en un link (solo en móvil)
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if(window.innerWidth <= 720){
        navList.classList.remove('show');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', false);
      }
    });
  });

  // Lightbox funciones
  window.openLightbox = function(src){
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    img.src = src;
    lightbox.style.display = 'flex';
  };
  window.closeLightbox = function(e){
    if (e.target.id === 'lightbox' || e.target.id === 'lightboxImg') {
      document.getElementById('lightbox').style.display = 'none';
      document.getElementById('lightboxImg').src = '';
    } else if (e.target.id === 'lightbox') {
      document.getElementById('lightbox').style.display = 'none';
    }
  };
  const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const successMessage = document.getElementById('successMessage');

contactForm.addEventListener('submit', function(e){
  e.preventDefault(); // evita envío real

  let valid = true;

  // Resetear errores
  [nameError, emailError, messageError, successMessage].forEach(el => el.textContent = '');
  [nameInput, emailInput, messageInput].forEach(el => el.classList.remove('input-error', 'input-success'));

  // Validar nombre
  if(nameInput.value.trim() === ''){
    nameError.textContent = 'Por favor ingresa tu nombre';
    nameInput.classList.add('input-error');
    valid = false;
  } else {
    nameInput.classList.add('input-success');
  }

  // Validar email
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if(emailInput.value.trim() === ''){
    emailError.textContent = 'Por favor ingresa tu correo';
    emailInput.classList.add('input-error');
    valid = false;
  } else if(!emailInput.value.match(emailPattern)){
    emailError.textContent = 'Correo no válido';
    emailInput.classList.add('input-error');
    valid = false;
  } else {
    emailInput.classList.add('input-success');
  }

  // Validar mensaje
  if(messageInput.value.trim() === ''){
    messageError.textContent = 'Por favor ingresa tu mensaje';
    messageInput.classList.add('input-error');
    valid = false;
  } else {
    messageInput.classList.add('input-success');
  }

  if(valid){
    successMessage.textContent = 'Formulario enviado correctamente ✅';
    contactForm.reset();
    [nameInput, emailInput, messageInput].forEach(el => el.classList.remove('input-success'));
  }
});


  // Perfil simple (demuestra uso de alert / DOM)
  // Perfil simple con modal
window.showProfile = function(name){
  const profiles = {
    'Bulma': {
      desc: 'Bulma — Usa su inteligencia y tecnología para ayudar a los héroes y explorar el universo.'
    },
    'Broly': {
      desc: 'Broly — Su fuerza lo hace casi imparable, pero lucha por controlar su ira y proteger a quienes le importan.'
    },
    'Kefla': {
      desc: 'Kefla — Guerrera audaz y poderosa, siempre lista para desafiar a cualquier enemigo y superar sus límites.'
    },
    'Goku': {
      desc: 'Goku — Lucha para protegerla de villanos y superarse constantemente.'
    }
  };

  const data = profiles[name];

  if (!data) return alert("Perfil no encontrado");

  // Insertar datos en el modal
  document.getElementById('modalName').textContent = name;
  document.getElementById('modalDescription').textContent = data.desc;

  // Mostrar modal con efecto
  const modal = document.getElementById('profileModal');
  modal.style.display = "flex";
  modal.classList.add('fade-in');

  // Animación temporal
  setTimeout(() => modal.classList.remove('fade-in'), 300);
};

// Cerrar modal
window.closeProfileModal = function(){
  document.getElementById('profileModal').style.display = "none";
};

// Cerrar modal al dar click fuera del contenido
document.getElementById('profileModal').addEventListener('click', function(e){
  if(e.target === this){
    this.style.display = "none";
  }
});

  // Ejemplo de validación de formulario simple
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', function(ev){
    ev.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if (!name || !email || !message) {
      alert('Completa todos los campos antes de enviar.');
      return;
    }
    // Aquí normalmente enviaríamos por fetch a un backend; en este proyecto solo mostramos confirmación
    alert('¡Gracias, ' + name + '! Tu mensaje ha sido recibido (simulado).');
    form.reset();
  });

  const music = document.getElementById("backgroundMusic");
const musicBtn = document.getElementById("musicBtn");
const muteBtn = document.getElementById("muteBtn");

musicBtn.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    musicBtn.textContent = "⏸ Pausar";
  } else {
    music.pause();
    musicBtn.textContent = "🎵 Reproducir";
  }
});

muteBtn.addEventListener("click", () => {
  music.muted = !music.muted;
  muteBtn.textContent = music.muted ? "🔇" : "🔊";
});


  // Botón pista que demuestra manipulación del DOM
  showHintBtn.addEventListener('click', function(){
    const hint = document.createElement('div');
    hint.className = 'hint';
    hint.textContent = 'Pista: Revisa css/style.css para encontrar variables y layout. Revisa js/main.js para ver eventos.';
    document.querySelector('.hero').appendChild(hint);
    setTimeout(()=> hint.remove(), 6000);
  });
  // Actualiza el año automáticamente en el footer
document.getElementById("currentYear").textContent = new Date().getFullYear();

});
const aboutBtn = document.getElementById('aboutBtn');
const aboutModal = document.getElementById('aboutModal');
const closeAbout = document.getElementById('closeAbout');

aboutBtn.addEventListener('click', () => aboutModal.style.display = 'flex');
closeAbout.addEventListener('click', () => aboutModal.style.display = 'none');
aboutModal.addEventListener('click', (e) => {
  if(e.target === aboutModal) aboutModal.style.display = 'none';
});

