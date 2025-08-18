/**
 * For usage, visit Chart.js docs https://www.chartjs.org/docs/latest/
 */

// Función para crear el gráfico con datos dinámicos
function createLineChart(labels, data) {
  const lineConfig = {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Respuestas por fecha',
          /**
           * These colors come from Tailwind CSS palette
           * https://tailwindcss.com/docs/customizing-colors/#default-color-palette
           */
          backgroundColor: '#0694a2',
          borderColor: '#0694a2',
          data: data,
          fill: false,
          tension: 0.1,
        },
      ],
    },
    options: {
      responsive: true,
      /**
       * Default legends are ugly and impossible to style.
       * See examples in charts.html to add your own legends
       *  */
      legend: {
        display: false,
      },
      tooltips: {
        mode: 'index',
        intersect: false,
      },
      hover: {
        mode: 'nearest',
        intersect: true,
      },
      scales: {
        x: {
          display: true,
          scaleLabel: {
            display: true,
            labelString: 'Fecha',
          },
        },
        y: {
          display: true,
          scaleLabel: {
            display: true,
            labelString: 'Número de respuestas',
          },
        },
      },
    },
  }

  // change this to the id of your chart element in HMTL
  const lineCtx = document.getElementById('line')
  if (lineCtx) {
    window.myLine = new Chart(lineCtx, lineConfig)
  }
}

// Función para inicializar el gráfico con datos por defecto
function initDefaultChart() {
  const defaultLabels = ['Sin datos']
  const defaultData = [0]
  createLineChart(defaultLabels, defaultData)
}
