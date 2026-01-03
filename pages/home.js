function renderHome(app) {
  app.innerHTML = `<h2>🔥 Активные сборы</h2>`;

  startups.filter(s => s.status === 'approved').forEach(s => {
    app.innerHTML += `
      <div class="card">
        <img src="${s.img}" style="width:100%;border-radius:16px" />
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <a href="${s.donate}" target="_blank">Поддержать</a>
      </div>
    `;
  });
}
