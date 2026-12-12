const btn = document.getElementById("test-btn");
const statusEl = document.getElementById("status");

btn.addEventListener("click", async () => {
  statusEl.textContent = "Checking backend...";
  try {
    const res = await fetch("http://127.0.0.1:8000/health");
    const data = await res.json();
    statusEl.textContent = "Backend connected: " + JSON.stringify(data);
  } catch (err) {
    statusEl.textContent = "Could not reach backend yet (make sure FastAPI is running).";
  }
});