function renderAdmin(app) {
  app.innerHTML = "<h2>🛠 Админ-панель</h2>";

  startups.filter(s => s.status === 'pending').forEach(s => {
    app.innerHTML += `
      <div class="card">
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <button onclick="approve(${s.id})">Принять</button>
        <button onclick="reject(${s.id})">Отклонить</button>
      </div>
    `;
  });
}

function approve(id) {
  startups.find(s => s.id === id).status = "approved";
  save(); render();
}

function reject(id) {
  startups.find(s => s.id === id).status = "rejected";
  save(); render();
}
