(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (id) => document.getElementById(id);

  // ===== Davra (dial) =====
  const people = [
    {
      era: "Dasht imperiyasi",
      name: "Chingizxon",
      years: "1162–1227",
      text: "Mo‘g‘ul qabilalarini birlashtirib, «Yaso» qonunlariga tayangan saltanat qurgan.",
      color: "#c2603a",
      href: "shaxslar.html?person=chingiz",
    },
    {
      era: "Temuriylar renessansi",
      name: "Amir Temur",
      years: "1336–1405",
      text: "Movarounnahrni ozod qilib, Samarqandni davlat poytaxtiga aylantirgan Sohibqiron.",
      color: "#d4af37",
      href: "shaxslar.html?person=temur",
    },
    {
      era: "Ilm-fan cho‘qqisi",
      name: "Mirzo Ulug‘bek",
      years: "1394–1449",
      text: "Rasadxona qurdirib, 1018 ta yulduz jadvalini tuzgan olim-sulton.",
      color: "#1ca9c9",
      href: "shaxslar.html?person=ulugbek",
    },
    {
      era: "Boburiylar sulolasi",
      name: "Zahiriddin Bobur",
      years: "1483–1530",
      text: "Farg‘ona shahzodasi, Buyuk Hindiston imperiyasi asoschisi va «Boburnoma» muallifi.",
      color: "#34b58a",
      href: "shaxslar.html?person=bobur",
    },
  ];

  const dial = $("dial");
  const prog = $("progress");
  const ticks = $("ticks");

  if (dial && prog) {
    const core = dial.querySelector(".dial-core");
    const pills = dial.querySelectorAll(".pill");
    const NS = "http://www.w3.org/2000/svg";
    let cur = 0;

    if (ticks) {
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 96; i++) {
        const a = (i / 96) * Math.PI * 2;
        const r2 = i % 8 === 0 ? 232 : 240;
        const line = document.createElementNS(NS, "line");
        line.setAttribute("x1", (260 + Math.cos(a) * 248).toFixed(2));
        line.setAttribute("y1", (260 + Math.sin(a) * 248).toFixed(2));
        line.setAttribute("x2", (260 + Math.cos(a) * r2).toFixed(2));
        line.setAttribute("y2", (260 + Math.sin(a) * r2).toFixed(2));
        frag.appendChild(line);
      }
      ticks.appendChild(frag);
    }

    const restartProgress = () => {
      prog.classList.remove("run");
      if (reduce) return;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          prog.classList.add("run");
        });
      });
    };

    const show = (index) => {
      const safeIndex = ((index % people.length) + people.length) % people.length;
      cur = safeIndex;
      const p = people[cur];

      dial.style.setProperty("--accent", p.color);
      if ($("d-era")) $("d-era").textContent = p.era;
      if ($("d-name")) $("d-name").textContent = p.name;
      if ($("d-years")) $("d-years").textContent = p.years;
      if ($("d-text")) $("d-text").textContent = p.text;
      if ($("d-link")) $("d-link").href = p.href;

      pills.forEach((btn, k) => btn.classList.toggle("on", k === cur));

      if (core) {
        core.classList.remove("swap");
        void core.offsetWidth;
        if (!reduce) core.classList.add("swap");
      }

      restartProgress();
    };

    pills.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.i);
        if (!Number.isNaN(idx)) show(idx);
      });
    });

    prog.addEventListener("animationend", () => {
      if (!dial.classList.contains("paused")) {
        show(cur + 1);
      }
    });

    ["mouseenter", "focusin"].forEach((ev) => {
      dial.addEventListener(ev, () => dial.classList.add("paused"));
    });

    ["mouseleave", "focusout"].forEach((ev) => {
      dial.addEventListener(ev, () => {
        dial.classList.remove("paused");
        if (!reduce && !prog.classList.contains("run")) {
          restartProgress();
        }
      });
    });

    show(0);
  }

  // ===== Besh asr, to'rt umr (avtomatik hisoblangan xronologiya) =====
  const timelineBody = $("timelineBody");
  if (timelineBody) {
    const START_YEAR = 1100;
    const END_YEAR = 1600;
    const SPAN = END_YEAR - START_YEAR;
    const toPct = (year) => (((year - START_YEAR) / SPAN) * 100).toFixed(2);

    const rowsData = [
      {
        type: "ruler",
        cls: "c1",
        name: "Chingizxon",
        start: 1162,
        end: 1227,
        href: "shaxslar.html?person=chingiz",
      },
      {
        type: "gap",
        from: 1227,
        to: 1336,
        label: "109 yil oraliq",
      },
      {
        type: "ruler",
        cls: "c2",
        name: "Amir Temur",
        start: 1336,
        end: 1405,
        href: "shaxslar.html?person=temur",
      },
      {
        type: "ruler",
        cls: "c3",
        name: "Mirzo Ulug‘bek",
        start: 1394,
        end: 1449,
        href: "shaxslar.html?person=ulugbek",
      },
      {
        type: "gap",
        from: 1449,
        to: 1483,
        label: "34 yil oraliq",
      },
      {
        type: "ruler",
        cls: "c4",
        name: "Bobur",
        start: 1483,
        end: 1530,
        href: "shaxslar.html?person=bobur",
      },
    ];

    const frag = document.createDocumentFragment();

    // Пересечение 1394–1405 (Амир Темур и Мирзо Улугбек)
    const overlapLeft = Math.max(1336, 1394);
    const overlapRight = Math.min(1405, 1449);
    const overlapEl = document.createElement("div");
    overlapEl.className = "t-overlap";
    overlapEl.style.setProperty("--s", `${toPct(overlapLeft)}%`);
    overlapEl.style.setProperty("--w", `${toPct(overlapRight) - toPct(overlapLeft)}%`);
    overlapEl.innerHTML = `<em>1394–1405: bobo va nabira bir davrda</em>`;
    frag.appendChild(overlapEl);

    rowsData.forEach((item) => {
      if (item.type === "ruler") {
        const leftPct = Number(toPct(item.start));
        const widthPct = Math.max(4, Number(toPct(item.end)) - leftPct);
        const lifeSpan = item.end - item.start;

        const a = document.createElement("a");
        a.className = `t-row ${item.cls}`;
        a.href = item.href;
        a.style.setProperty("--s", `${leftPct}%`);
        a.style.setProperty("--w", `${widthPct}%`);
        a.innerHTML = `
          <span class="t-label">
            <b>${item.name}</b>
            <span>${item.start}–${item.end} (${lifeSpan} yil)</span>
          </span>
          <span class="t-bar"><i></i></span>
        `;
        frag.appendChild(a);
      } else if (item.type === "gap") {
        const leftPct = Number(toPct(item.from));
        const widthPct = Math.max(4, Number(toPct(item.to)) - leftPct);

        const gapWrap = document.createElement("div");
        gapWrap.className = "t-gap-row";
        gapWrap.innerHTML = `
          <p class="t-gap" style="--s:${leftPct}%;--w:${widthPct}%">${item.label}</p>
        `;
        frag.appendChild(gapWrap);
      }
    });

    timelineBody.appendChild(frag);
  }

  // ===== Timeline va hisoblagichlar ko'rinishga kelganda =====
  const count = (el) => {
    const end = Number(el.dataset.count) || 0;
    if (reduce) {
      el.textContent = String(end);
      return;
    }
    const duration = 1000;
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - k, 3);
      el.textContent = String(Math.round(end * eased));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          entry.target.querySelectorAll("[data-count]").forEach(count);
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );

    const timelineEl = $("timeline");
    const cardsEl = document.querySelector(".h-cards");
    if (timelineEl) io.observe(timelineEl);
    if (cardsEl) io.observe(cardsEl);
  } else {
    const timelineEl = $("timeline");
    if (timelineEl) timelineEl.classList.add("in");
    document.querySelectorAll("[data-count]").forEach(count);
  }

  // ===== Faktlar =====
  const facts = [
    "«Ipak yo‘li» atamasini 1877-yilda nemis geografi Ferdinand fon Rixtgofen muomalaga kiritgan.",
    "Mirzo Ulug‘bek rasadxonasida tuzilgan yulduzlar jadvalida 1018 ta yulduz bor.",
    "Bobur o‘z hayotini «Boburnoma» asarida o‘zi yozib qoldirgan.",
    "Amir Temur Samarqandni imperiyaning poytaxtiga aylantirib, usta va olimlarni shu yerga to‘plagan.",
    "Chingizxon davlatida «Yaso» qonunlari yagona tartib o‘rnatgan.",
  ];

  let fi = -1;
  const ft = $("fact-text");
  const factBtn = $("fact-btn");

  const nextFact = () => {
    if (!ft || facts.length === 0) return;
    let r = 0;
    if (facts.length === 1) {
      r = 0;
    } else {
      do {
        r = Math.floor(Math.random() * facts.length);
      } while (r === fi);
    }
    fi = r;
    ft.style.opacity = "0.35";
    ft.textContent = facts[r];
    requestAnimationFrame(() => {
      ft.style.opacity = "1";
    });
  };

  if (factBtn) {
    factBtn.addEventListener("click", nextFact);
  }
  nextFact();
})();