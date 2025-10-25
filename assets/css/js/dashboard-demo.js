const ctx = document.getElementById("chartDemo").getContext("2d");
const labels = [];
const tempData = [];
const humData = [];

const chart = new Chart(ctx, {
  type: "line",
  data: {
    labels,
    datasets: [
      {
        label: "Suhu (°C)",
        borderColor: "#00796b",
        data: tempData,
        tension: 0.3,
      },
      {
        label: "Kelembapan (%)",
        borderColor: "#26a69a",
        data: humData,
        tension: 0.3,
      },
    ],
  },
  options: {
    responsive: true,
    plugins: { legend: { position: "bottom" } },
    scales: {
      y: { beginAtZero: true },
    },
  },
});

// Ambil data dari server setiap 5 detik
async function updateChart() {
  const res = await fetch("http://192.168.1.10:3000/api/chart-data");
  const data = await res.json();

  const now = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  labels.push(now);
  tempData.push(data.temperature);
  humData.push(data.humidity);

  if (labels.length > 10) {
    labels.shift();
    tempData.shift();
    humData.shift();
  }

  chart.update();
}

setInterval(updateChart, 5000);
