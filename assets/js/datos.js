// datos.js — Genera los datos aleatorios para la gráfica
export class DatosChart {
  #horaInicio = 6;

  #getFecha(i) {
    const hora = (this.#horaInicio + i) % 24;
    const dia  = hora < this.#horaInicio ? 25 : 24;
    return new Date(2026, 2, dia, hora, 0, 0);
  }

  #randomValor(min, max) {
    return parseFloat((Math.random() * (max - min) + min).toFixed(1));
  }

  obtener(numPuntos) {
    const data = new google.visualization.DataTable();
    data.addColumn("datetime", "Time of Day");
    data.addColumn("number", "Motivation Level");
    data.addColumn("number", "Energy Level");

    const rows  = [];
    const ticks = [];
    let sumMotivation = 0;
    let sumEnergy = 0;
    let maxMotivation = 0;
    let maxEnergy = 0;

    for (let i = 0; i < numPuntos; i++) {
      const t     = numPuntos > 1 ? i / (numPuntos - 1) : 0;
      const fecha = this.#getFecha(i);

      const mot = this.#randomValor(Math.max(1, t * 7), Math.min(10, 2 + t * 8.5));
      const ene = this.#randomValor(Math.max(0.5, t * 5), Math.min(10, 1 + t * 7.5));

      rows.push([fecha, mot, ene]);
      ticks.push(fecha);

      sumMotivation += mot;
      sumEnergy += ene;
      maxMotivation = Math.max(maxMotivation, mot);
      maxEnergy = Math.max(maxEnergy, ene);
    }

    data.addRows(rows);

    // Estadísticas para mostrar debajo de la gráfica
    const stats = {
      avgMotivation: (sumMotivation / numPuntos).toFixed(1),
      avgEnergy:     (sumEnergy / numPuntos).toFixed(1),
      maxMotivation: maxMotivation.toFixed(1),
      maxEnergy:     maxEnergy.toFixed(1),
      totalPuntos:   numPuntos
    };

    return { data, ticks, stats };
  }
}
