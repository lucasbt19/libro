document.addEventListener("DOMContentLoaded", () => {
  // Inicializar PageFlip
  const pageFlip = new St.PageFlip(document.getElementById("book"), {
    width: 400,       // ancho de cada página
    height: 600,      // alto de cada página
    size: "stretch",  // ajusta a contenedor
    showCover: true,
    maxShadowOpacity: 0.5,
    mobileScrollSupport: false
  });

  // Cargar páginas
  pageFlip.loadFromHTML(document.querySelectorAll(".page"));

  // Música
  const bgMusic = document.getElementById("bgMusic");
  const musicToggle = document.getElementById("musicToggle");
  let isPlaying = false;

  musicToggle.addEventListener("click", () => {
    if (isPlaying) {
      bgMusic.pause();
      musicToggle.textContent = "🔇";
    } else {
      bgMusic.play();
      musicToggle.textContent = "🔊";
    }
    isPlaying = !isPlaying;
  });
});