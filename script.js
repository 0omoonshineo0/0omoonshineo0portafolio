const $ = s => document.querySelector(s);
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* FOTOS: carrusel */
const fila = $('#fila');
const moverFotos = d => fila.scrollBy({ left: d * fila.clientWidth });
$('#fotoPrev').onclick = () => moverFotos(-1);
$('#fotoNext').onclick = () => moverFotos(1);

/* FOTOS: ampliar al hacer clic */
const ampliada = $('#ampliada');
const cerrar = () => { ampliada.hidden = true; document.body.style.overflow = ''; };

fila.querySelectorAll('figure').forEach(foto => {
  const abrir = () => {
    const img = foto.querySelector('img');
    $('#grande').src = img.src;
    $('#grande').alt = img.alt;
    $('#pie').textContent = foto.querySelector('figcaption').textContent;
    ampliada.hidden = false;
    document.body.style.overflow = 'hidden';
    $('#cerrar').focus();
  };
  foto.onclick = abrir;
  foto.onkeydown = e => { if (e.key === 'Enter') abrir(); };
});

$('#cerrar').onclick = cerrar;
ampliada.onclick = e => { if (e.target === ampliada) cerrar(); };
addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });

/* VIDEOS: uno a la vez, con su información */
const videos = [...document.querySelectorAll('#listaVideos li')];
let actual = 0;

function mostrarVideo(n) {
  actual = (n + videos.length) % videos.length;
  const v = videos[actual].dataset;
  $('#vMarco').src = v.video;
  $('#vTitulo').textContent = v.titulo;
  $('#vInfo').textContent = v.info;
  $('#vNumero').textContent = `Video ${actual + 1} de ${videos.length}`;
}
$('#videoPrev').onclick = () => mostrarVideo(actual - 1);
$('#videoNext').onclick = () => mostrarVideo(actual + 1);
mostrarVideo(0);

/* CURSOR: estela de estrellas */
let ultima = 0;
addEventListener('pointermove', e => {
  if (quieto || e.pointerType !== 'mouse' || e.timeStamp - ultima < 60) return;
  ultima = e.timeStamp;
  const s = document.createElement('span');
  s.className = 'chispa';
  s.textContent = '✦';
  s.style.left = e.clientX + 8 + 'px';
  s.style.top = e.clientY + 8 + 'px';
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 800);
});

/* MÚSICA: volumen suave */
$('#musica').volume = 0.08;
