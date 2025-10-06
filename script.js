async function updateScanCount() {
  try {
    const res = await fetch("/api/scan");
    const data = await res.json();
    document.getElementById("scanCount").textContent = data.count;
  } catch (err) {
    console.error("Error al actualizar contador:", err);
  }
}

updateScanCount();
