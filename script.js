const floresContainer = document.getElementById("flores");
const mensajeFinal = document.getElementById("mensajeFinal");

function crearFlor() {
  const flower = document.createElement("div");
  flower.classList.add("flower");

  for (let i = 0; i < 8; i++) {
    const petalo = document.createElement("div");
    petalo.classList.add("petalo");
    flower.appendChild(petalo);
  }

  const centro = document.createElement("div");
  centro.classList.add("centro");
  flower.appendChild(centro);

  floresContainer.appendChild(flower);
  setTimeout(() => flower.classList.add("show"), 100);
}

let cantidad = 0;
const intervalo = setInterval(() => {
  crearFlor();
  cantidad++;
  if (cantidad === 7) { // cantidad de flores
    clearInterval(intervalo);
    setTimeout(() => {
      mensajeFinal.style.display = "block";
      setTimeout(() => mensajeFinal.style.opacity = "1", 100);
    }, 1500);
  }
}, 1500);

// Mejora móvil: permitir scroll si se llena la pantalla de flores
window.addEventListener('resize', () => {
  if (document.body.scrollHeight > window.innerHeight) {
    document.body.style.overflow = 'auto';
  }
});