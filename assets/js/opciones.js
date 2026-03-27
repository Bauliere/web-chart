// opciones.js — Configura las opciones visuales de Google Charts
export class OpcionesChart {

  #getViewWindow(ticks) {
    const margen = 30 * 60 * 1000;
    return {
      min: new Date(ticks[0].getTime() - margen),
      max: new Date(ticks[ticks.length - 1].getTime() + margen)
    };
  }

  #hAxis(ticks) {
    return {
      title: "Hora del día",
      format: "h:mm a",
      ticks,
      slantedText:      ticks.length > 8,
      slantedTextAngle: 45,
      textStyle:      { fontSize: ticks.length > 12 ? 11 : 13, color: "#555" },
      titleTextStyle: { fontSize: 14, italic: true, color: "#666" },
      viewWindow: this.#getViewWindow(ticks)
    };
  }

  #vAxis() {
    return {
      title: "Valoración (escala 1-10)",
      minValue: 0,
      maxValue: 10,
      titleTextStyle: { fontSize: 14, italic: true, color: "#666" },
      textStyle:      { fontSize: 13, color: "#555" }
    };
  }

  #trendlines(chartType) {
    // Trendlines solo aplican para column, scatter, line
    if (chartType === "area") return {};
    return {
      0: { type: "linear",       color: "#3366cc", lineWidth: 5, opacity: 0.25, visibleInLegend: false },
      1: { type: "exponential",  color: "#dc3912", lineWidth: 5, opacity: 0.22, visibleInLegend: false }
    };
  }

  obtener(ticks, colors, chartType = "column") {
    const opts = {
      title: "Motivación y Energía a lo largo del día",
      height: "100%",
      backgroundColor: "transparent",
      colors: colors,
      legend: { position: "bottom", alignment: "center", textStyle: { fontSize: 13 } },
      hAxis:      this.#hAxis(ticks),
      vAxis:      this.#vAxis(),
      trendlines: this.#trendlines(chartType),
      chartArea:  { left: 80, top: 60, width: "82%", height: "62%" },
      animation:  { startup: true, duration: 600, easing: "out" },
      tooltip:    { textStyle: { fontSize: 13 }, showColorCode: true }
    };

    if (chartType === "column") {
      opts.bar = { groupWidth: "64%" };
    }

    if (chartType === "line" || chartType === "area") {
      opts.curveType = "function";
      opts.pointSize = 6;
      opts.lineWidth = 3;
    }

    if (chartType === "scatter") {
      opts.pointSize = 8;
    }

    if (chartType === "area") {
      opts.areaOpacity = 0.25;
    }

    return opts;
  }
}
