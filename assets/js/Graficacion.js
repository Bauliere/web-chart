// Graficacion.js — Controla la creación y redibujado de gráficas
import { DatosChart }    from "./datos.js";
import { OpcionesChart } from "./opciones.js";

export class Graficacion {
  #elementId;
  #chart;
  #datos;
  #opciones;
  #chartType;

  constructor(elementId) {
    this.#elementId = elementId;
    this.#datos     = new DatosChart();
    this.#opciones  = new OpcionesChart();
    this.#chart     = null;
    this.#chartType = "column";
  }

  set tipo(type) {
    this.#chartType = type;
    this.#chart = null; // Forzar recreación
  }

  #crearChart() {
    const el = document.getElementById(this.#elementId);
    switch (this.#chartType) {
      case "line":
        this.#chart = new google.visualization.LineChart(el);
        break;
      case "area":
        this.#chart = new google.visualization.AreaChart(el);
        break;
      case "scatter":
        this.#chart = new google.visualization.ScatterChart(el);
        break;
      default:
        this.#chart = new google.visualization.ColumnChart(el);
    }
  }

  dibujar(numPuntos, colors) {
    this.#crearChart();
    const { data, ticks, stats } = this.#datos.obtener(numPuntos);
    this.#chart.draw(data, this.#opciones.obtener(ticks, colors, this.#chartType));
    return stats;
  }
}
