document.getElementById("anio").textContent = new Date().getFullYear();

const contenedor = document.getElementById("nieve");
const simbolos = ["❄", "❅", "❆", "✻"];
const CANTIDAD = window.innerWidth < 600 ? 35 : 60;

for (let i = 0; i < CANTIDAD; i++) {
  const copo = document.createElement("span");
  copo.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
  copo.style.fontSize = (Math.random() * 18 + 10) + "px";
  copo.style.left = Math.random() * 100 + "%";
  copo.style.setProperty("--vaiven", (Math.random() * 60 - 30) + "px");
  copo.style.animationDuration = (Math.random() * 8 + 8) + "s";
  copo.style.animationDelay = (Math.random() * -16) + "s";
  copo.style.opacity = Math.random() * 0.5 + 0.5;
  contenedor.appendChild(copo);
}