document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  let currentPersonKey = urlParams.get("person") || "temur";
  if (!HISTORICAL_FIGURES[currentPersonKey]) currentPersonKey = "temur";
  let currentStageIndex = 0;
  let showEggs = false;

  const personTabsEl = document.getElementById("personTabs");
  const timelineEl = document.getElementById("horizontalTimeline");
  const portraitImg = document.getElementById("stagePortrait");
  const placeholderEl = document.getElementById("portraitPlaceholder");
  const expectedFileEl = document.getElementById("expectedFileName");
  const portraitCaptionEl = document.getElementById("portraitCaption");

  const bioTitleEl = document.getElementById("bioTitle");
  const bioSubtitleEl = document.getElementById("bioSubtitle");
  const bioDescriptionEl = document.getElementById("bioDescription");
  const skillsHeadingEl = document.getElementById("skillsBoxHeading");
  const achievementsListEl = document.getElementById("achievementsList");
  const toggleEggsBtn = document.getElementById("toggleEggsBtn");
  const easterEggsListEl = document.getElementById("easterEggsList");

  function renderPersonTabs() {
    personTabsEl.innerHTML = "";
    Object.values(HISTORICAL_FIGURES).forEach((person) => {
      const btn = document.createElement("button");
      btn.className = `person-tab-btn ${person.id === currentPersonKey ? "active" : ""}`;
      btn.textContent = person.name;
      btn.addEventListener("click", () => {
        currentPersonKey = person.id;
        currentStageIndex = 0;
        renderAll();
      });
      personTabsEl.appendChild(btn);
    });
  }

  function renderTimeline() {
    const person = HISTORICAL_FIGURES[currentPersonKey];
    timelineEl.innerHTML = "";

    person.stages.forEach((stage, index) => {
      const step = document.createElement("button");
      step.className = `timeline-step ${index === currentStageIndex ? "active" : ""}`;
      step.innerHTML = `
        <span class="timeline-years">${stage.years}-yillar</span>
        <span class="timeline-age">${stage.age}</span>
        <span class="timeline-stage-name">${stage.stageName}</span>
      `;
      step.addEventListener("click", () => {
        currentStageIndex = index;
        renderAll();
      });
      timelineEl.appendChild(step);
    });
  }

  function renderStageDetails() {
    const person = HISTORICAL_FIGURES[currentPersonKey];
    const stage = person.stages[currentStageIndex];

    // Загрузка портрета или красивой заглушки, если файл ещё не добавлен
    portraitImg.style.display = "block";
    placeholderEl.style.display = "none";
    portraitImg.src = stage.image;
    portraitImg.alt = `${person.name} (${stage.age})`;

    portraitImg.onerror = () => {
      portraitImg.style.display = "none";
      placeholderEl.style.display = "flex";
      expectedFileEl.textContent = stage.image;
    };

    portraitCaptionEl.textContent = `${person.name} • ${stage.age} (${stage.years})`;

    bioTitleEl.textContent = stage.headline;
    bioSubtitleEl.textContent = `${person.fullTitle} — ${stage.stageName}`;
    bioDescriptionEl.textContent = stage.description;

    skillsHeadingEl.textContent =
      currentStageIndex === 0
        ? "Bolalikda egallagan ko‘nikmalari va ilk qadamlari:"
        : "Ushbu davrdagi asosiy yutuqlar va tarixiy voqealar:";

    achievementsListEl.innerHTML = "";
    stage.achievements.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      achievementsListEl.appendChild(li);
    });

    easterEggsListEl.innerHTML = "";
    stage.easterEggs.forEach((egg) => {
      const card = document.createElement("div");
      card.className = "egg-item";
      card.innerHTML = `<strong>✦ ${egg.title}</strong><span>${egg.text}</span>`;
      easterEggsListEl.appendChild(card);
    });

    easterEggsListEl.style.display = showEggs ? "grid" : "none";
  }

  toggleEggsBtn.addEventListener("click", () => {
    showEggs = !showEggs;
    easterEggsListEl.style.display = showEggs ? "grid" : "none";
    toggleEggsBtn.textContent = showEggs
      ? "▲ Yashirin ramzlarni berkitish"
      : "🔍 Portretdagi yashirin ramzlarni (pasxalkalarni) ko‘rish";
  });

  function renderAll() {
    renderPersonTabs();
    renderTimeline();
    renderStageDetails();
  }

  renderAll();
});