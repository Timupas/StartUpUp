function renderProfile(app) {
  app.innerHTML = `
    <div class="card">
      <h3>👤 Профиль</h3>
      <p>Email: ${user.email}</p>
      <p>Ник: ${user.nick}</p>
    </div>

    <div class="card">
      <h3>Создать сбор</h3>
      <input id="title" placeholder="Название" />
      <textarea id="desc" placeholder="Описание"></textarea>
      <input id="img" placeholder="Ссылка на картинку" />
      <input id="donate" placeholder="DonationAlerts" />
      <button onclick="submit()">Отправить</button>
    </div>
  `;
}

function submit() {
  startups.push({
    id: Date.now(),
    owner: user.email,
    title: title.value,
    desc: desc.value,
    img: img.value,
    donate: donate.value,
    status: "pending"
  });
  save();
  alert("Отправлено на модерацию");
}
