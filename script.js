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

/* PIEZAS QUE ENCAJAN (solo en computador) */
function recortar() {
  const celular = matchMedia('(max-width: 800px)').matches;
  document.querySelectorAll('.p-video, .p-fotos, .p-habil').forEach(p => {
    if (celular) { p.style.clipPath = ''; return; }
    const W = p.offsetWidth, H = p.offsetHeight, c = W / 2, k = 55, r = 30;
    let d;
    if (p.classList.contains('p-fotos')) {
      const S = 90;
      d = `M${c+k},0 H${W-r} Q${W},0 ${W},${r} V${H-r} Q${W},${H} ${W-r},${H} H${r} Q0,${H} 0,${H-r} V${S+r} Q0,${S} ${r},${S} H${c-k} C${c},${S} ${c},0 ${c+k},0Z`;
    } else {
      const y = p.classList.contains('p-habil') ? 110 : H - 90;
      d = `M${r},0 H${W-r} Q${W},0 ${W},${r} V${y-r} Q${W},${y} ${W-r},${y} H${c+k} C${c},${y} ${c},${H} ${c-k},${H} H${r} Q0,${H} 0,${H-r} V${r} Q0,0 ${r},0Z`;
    }
    p.style.clipPath = `path('${d}')`;
  });
}
const medidor = new ResizeObserver(recortar);
document.querySelectorAll('.pieza').forEach(p => medidor.observe(p));
addEventListener('resize', recortar);
