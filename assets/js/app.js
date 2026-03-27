// app.js — Punto de entrada, controla tema, favicon dinámico e interactividad

import { Graficacion } from "./Graficacion.js";

// ---- Favicon dinámico ----
(function setFavicon() {
  const link = document.createElement("link");
  link.rel  = "icon";
  link.type = "image/jpeg";
  link.href = "assets/img/charcos.jpeg";
  document.head.appendChild(link);
})();

// ---- Theme toggle ----
const themes = ["pink", "purple"];
let currentThemeIndex = 0;

function applyTheme(index) {
  document.body.setAttribute("data-theme", themes[index]);
}

document.querySelectorAll("#themeToggle").forEach(btn => {
  btn.addEventListener("click", () => {
    currentThemeIndex = (currentThemeIndex + 1) % themes.length;
    applyTheme(currentThemeIndex);

    // Si la gráfica existe, redibujar con los colores del nuevo tema
    if (typeof redrawChart === "function") redrawChart();
  });
});


// ---- Colores por tema para las gráficas ----
function getChartColors() {
  const theme = themes[currentThemeIndex];
  if (theme === "purple") return ["#7b1fa2", "#66bb6a"];
  return ["#e91e63", "#f48fb1"];
}


// ---- Stats rendering ----
function renderStats(stats) {
  const container = document.getElementById("statsRow");
  if (!container) return;

  container.innerHTML = `
    <div class="stat-item">
      <div class="stat-value">${stats.avgMotivation}</div>
      <div class="stat-label">Motivación Promedio</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">${stats.avgEnergy}</div>
      <div class="stat-label">Energía Promedio</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">${stats.maxMotivation}</div>
      <div class="stat-label">Motivación Máxima</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">${stats.maxEnergy}</div>
      <div class="stat-label">Energía Máxima</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">${stats.totalPuntos}</div>
      <div class="stat-label">Puntos de Datos</div>
    </div>
  `;
}


// ---- Google Charts init (only on index.html) ----
const chartDiv = document.getElementById("chart_div");

if (chartDiv) {
  google.charts.load("current", { packages: ["corechart"] });
  google.charts.setOnLoadCallback(() => {
    const grafica   = new Graficacion("chart_div");
    const slider    = document.getElementById("numPuntos");
    const label     = document.getElementById("valorSlider");
    const selectType = document.getElementById("chartType");
    const btnRefresh = document.getElementById("btnRefresh");

    // Función global de redibujo (usada por el theme toggle)
    window.redrawChart = function() {
      const stats = grafica.dibujar(parseInt(slider.value), getChartColors());
      renderStats(stats);
    };

    // Dibujo inicial
    redrawChart();

    // Slider: cambia la cantidad de puntos
    slider.addEventListener("input", () => {
      label.textContent = slider.value;
      redrawChart();
    });

    // Select: cambia el tipo de gráfica
    selectType.addEventListener("change", () => {
      grafica.tipo = selectType.value;
      redrawChart();
    });

    // Botón regenerar
    btnRefresh.addEventListener("click", () => {
      redrawChart();
    });

    // Redimensionar gráfica al cambiar tamaño de ventana
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => redrawChart(), 200);
    });
  });
}
