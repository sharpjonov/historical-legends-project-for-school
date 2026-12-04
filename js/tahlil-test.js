document.addEventListener("DOMContentLoaded", () => {
  // === 1. ЛОГИКА СРАВНЕНИЯ ПРАВИТЕЛЕЙ ===
  const selectA = document.getElementById("rulerSelectA");
  const selectB = document.getElementById("rulerSelectB");
  const barsContainer = document.getElementById("comparisonBarsContainer");
  const summaryContainer = document.getElementById("comparisonSummary");

  const figuresArray = Object.values(HISTORICAL_FIGURES);

  figuresArray.forEach((fig) => {
    const optA = new Option(fig.name, fig.id);
    const optB = new Option(fig.name, fig.id);
    selectA.add(optA);
    selectB.add(optB);
  });

  selectA.value = "temur";
  selectB.value = "ulugbek";

  const metrics = [
    { key: "military", label: "Harbiy qudrat va qo‘shin intizomi" },
    { key: "strategy", label: "Harbiy strategiya va jang taktikasi" },
    { key: "territorySize", label: "Saltanat hududi ko‘lami" },
    { key: "scienceCulture", label: "Intellektual salohiyat, ilm-fan va madaniyat" },
    { key: "diplomacy", label: "Davlat boshqaruvi va diplomatiya" }
  ];

  function renderComparison() {
    const pA = HISTORICAL_FIGURES[selectA.value];
    const pB = HISTORICAL_FIGURES[selectB.value];

    barsContainer.innerHTML = "";
    metrics.forEach((m) => {
      const valA = pA.stats[m.key];
      const valB = pB.stats[m.key];

      const row = document.createElement("div");
      row.className = "stat-row";
      row.innerHTML = `
        <div class="stat-labels">
          <span style="color: #38bdf8;">${pA.name}: ${valA}%</span>
          <span style="color: var(--text-main);">${m.label}</span>
          <span style="color: var(--gold-light);">${valB}% :${pB.name}</span>
        </div>
        <div class="stat-bars">
          <div class="bar-left-wrap">
            <div class="bar-left" style="width: ${valA}%;"></div>
          </div>
          <div class="bar-right-wrap">
            <div class="bar-right" style="width: ${valB}%;"></div>
          </div>
        </div>
      `;
      barsContainer.appendChild(row);
    });

    summaryContainer.innerHTML = `
      <div style="background: rgba(28,169,201,0.08); padding: 1.2rem; border-radius: 14px; border: 1px solid rgba(28,169,201,0.3);">
        <h4 style="color: #38bdf8; margin-bottom: 0.4rem;">${pA.name} (${pA.capital})</h4>
        <p style="font-size: 0.92rem; margin-bottom: 0.5rem;"><strong>Kuchli tomoni:</strong> ${pA.summaryPros}</p>
        <p style="font-size: 0.9rem; color: var(--text-muted);"><strong>Merosi:</strong> ${pA.summaryLegacy}</p>
      </div>
      <div style="background: rgba(212,175,55,0.08); padding: 1.2rem; border-radius: 14px; border: 1px solid rgba(212,175,55,0.3);">
        <h4 style="color: var(--gold-light); margin-bottom: 0.4rem;">${pB.name} (${pB.capital})</h4>
        <p style="font-size: 0.92rem; margin-bottom: 0.5rem;"><strong>Kuchli tomoni:</strong> ${pB.summaryPros}</p>
        <p style="font-size: 0.9rem; color: var(--text-muted);"><strong>Merosi:</strong> ${pB.summaryLegacy}</p>
      </div>
    `;
  }

  selectA.addEventListener("change", renderComparison);
  selectB.addEventListener("change", renderComparison);
  renderComparison();

  // === 2. ЛОГИКА ИНТЕРАКТИВНОГО ТЕСТА ===
  const quizContainer = document.getElementById("quizContainer");
  const checkQuizBtn = document.getElementById("checkQuizBtn");
  const resetQuizBtn = document.getElementById("resetQuizBtn");
  const resultBanner = document.getElementById("quizResultBanner");

  function renderQuiz() {
    quizContainer.innerHTML = "";
    resultBanner.style.display = "none";

    QUIZ_QUESTIONS.forEach((q, qIndex) => {
      const box = document.createElement("div");
      box.className = "quiz-question-box";
      box.innerHTML = `<h4>${q.question}</h4>`;

      const optionsDiv = document.createElement("div");
      optionsDiv.className = "quiz-options";

      q.options.forEach((optText, optIndex) => {
        const label = document.createElement("label");
        label.className = "quiz-option";
        label.dataset.qIndex = qIndex;
        label.dataset.optIndex = optIndex;
        label.innerHTML = `
          <input type="radio" name="question_${qIndex}" value="${optIndex}" />
          <span>${optText}</span>
        `;
        optionsDiv.appendChild(label);
      });

      box.appendChild(optionsDiv);
      quizContainer.appendChild(box);
    });
  }

  checkQuizBtn.addEventListener("click", () => {
    let score = 0;

    QUIZ_QUESTIONS.forEach((q, qIndex) => {
      const selected = document.querySelector(`input[name="question_${qIndex}"]:checked`);
      const allLabels = document.querySelectorAll(`.quiz-option[data-q-index="${qIndex}"]`);

      allLabels.forEach((lbl) => {
        lbl.classList.remove("correct", "wrong");
        const idx = parseInt(lbl.dataset.optIndex, 10);
        if (idx === q.correctIndex) {
          lbl.classList.add("correct");
        }
      });

      if (selected) {
        const chosenIdx = parseInt(selected.value, 10);
        if (chosenIdx === q.correctIndex) {
          score++;
        } else {
          const wrongLabel = document.querySelector(
            `.quiz-option[data-q-index="${qIndex}"][data-opt-index="${chosenIdx}"]`
          );
          if (wrongLabel) wrongLabel.classList.add("wrong");
        }
      }
    });

    resultBanner.style.display = "block";
    resultBanner.textContent = `Sizning natijangiz: ${QUIZ_QUESTIONS.length} tadan ${score} ta to‘g‘ri javob! ${
      score === QUIZ_QUESTIONS.length
        ? "A’lo natija! Siz tarix bilimdonisiz!"
        : "Yaxshi urinish! Xato javoblarni yuqoridagi sahifalardan tekshirib ko‘ring."
    }`;
  });

  resetQuizBtn.addEventListener("click", renderQuiz);
  renderQuiz();
});