document.addEventListener("DOMContentLoaded", () => {
  // =================================================================
  // 1. 3D-ГЛОБУС ШЁЛКОВОГО ПУТИ И ИМПЕРИЙ (Globe.gl)
  // =================================================================
  // =================================================================
  // 1. 3D-ГЛОБУС ШЁЛКОВОГО ПУТИ И ИМПЕРИЙ (Globe.gl)
  // =================================================================
  const globeContainer = document.getElementById("globeViz");
  const globeButtonsWrap = document.getElementById("globeCityButtons");
  const clearPinsBtn = document.getElementById("globeClearPinsBtn");
  const pinsCountEl = document.getElementById("globePinsCount");
  const pinsListEl = document.getElementById("globePinsList");

  // Основные узлы Buyuk Ipak yo'li и связанных империй
  const citiesData = [
    {
      id: "samarqand",
      name: "Samarqand",
      lat: 39.6542,
      lng: 66.9749,
      era: "Buyuk Ipak yo‘li markazi • XIV–XV asrlar",
      ruler: "Amir Temur va Mirzo Ulug‘bek",
      color: "#b81d3d",
      desc: "Ipak, qog‘oz, ziravor va hunarmandchilik karvonlari chorrahasi. Sohibqiron davlatining poytaxti va Mirzo Ulug‘bek ilmiy maktabi markazi.",
    },
    {
      id: "buxoro",
      name: "Buxoro",
      lat: 39.7681,
      lng: 64.4556,
      era: "Ipak yo‘li savdo va madaniyat shahri",
      ruler: "Movarounnahr va Temuriylar davri",
      color: "#d4af37",
      desc: "Karvonsaroylar, savdo gumbazlari va madrasalari bilan mashhur qadimiy markaz; Xitoy, Eron va Dasht yo‘llarini bog‘lagan.",
    },
    {
      id: "qoraqurum",
      name: "Qoraqurum",
      lat: 47.197,
      lng: 102.842,
      era: "Dasht imperiyasi • XIII asr",
      ruler: "Chingizxon va vorislari",
      color: "#c2603a",
      desc: "Mo‘g‘ullar imperiyasi markazi va «Yam» aloqa tarmog‘i tuguni; Yevroosiyo bo‘ylab savdo xavfsizligini kuchaytirgan.",
    },
    {
      id: "qashqar",
      name: "Qashqar",
      lat: 39.4677,
      lng: 75.9938,
      era: "Pomir va Taklamakon darvozasi",
      ruler: "Buyuk Ipak yo‘li shimoliy va janubiy yo‘llari tutashuvi",
      color: "#e5a9b4",
      desc: "Tarim havzasi va Farg‘ona/Movarounnahr o‘rtasidagi asosiy savdo va bojxona-karvon nuqtasi.",
    },
    {
      id: "sian",
      name: "Sian (Chanan)",
      lat: 34.3416,
      lng: 108.9398,
      era: "Buyuk Ipak yo‘lining Sharqiy boshi",
      ruler: "Sharqiy savdo markazi",
      color: "#f3c65f",
      desc: "Ipak, choy va chinni mahsulotlari G‘arb tomon yo‘l olgan tarixiy boshlang‘ich savdo nuqtalaridan biri.",
    },
    {
      id: "kobul",
      name: "Kobul",
      lat: 34.5553,
      lng: 69.2075,
      era: "Tog‘ yo‘llari chorrahasi • XVI asr boshlari",
      ruler: "Zahiriddin Muhammad Bobur",
      color: "#28a9b8",
      desc: "Markaziy Osiyo va Hindiston savdo-harbiy yo‘llarini bog‘lagan strategik shahar; Bobur davlatining muhim tayanchi.",
    },
    {
      id: "agra",
      name: "Agra va Dehli",
      lat: 27.1767,
      lng: 78.0081,
      era: "Boburiylar saltanati • 1526–1530",
      ruler: "Zahiriddin Muhammad Bobur",
      color: "#34b58a",
      desc: "Hindiston yarimorolidagi yirik savdo va hokimiyat markazi; Markaziy Osiyo va Hind okeani aloqalarini mustahkamlagan.",
    },
    {
      id: "istanbul",
      name: "Konstantinopol (Istanbul)",
      lat: 41.0082,
      lng: 28.9784,
      era: "Buyuk Ipak yo‘lining G‘arbiy yakuniy tugunlari",
      ruler: "Sharq–G‘arb savdo ko‘prigi",
      color: "#e5a9b4",
      desc: "Qora dengiz va O‘rta dengiz orqali Yevropa savdogarlari bilan bog‘langan muhim yakuniy savdo nuqtasi.",
    },
  ];

  // Выделенный коридор Buyuk Ipak yo'li (несколько ветвей: основная, северная, южная в Индию)
  const silkRoadPaths = [
    // Основная ветка: Сиань -> Дуньхуан -> Кашгар -> Самарканд -> Бухара -> Мерв -> Багдад -> Стамбул
    [
      [34.3416, 108.9398],
      [40.1425, 94.662],
      [39.4677, 75.9938],
      [41.3111, 69.2797], // Toshkent
      [39.6542, 66.9749], // Samarqand
      [39.7681, 64.4556], // Buxoro
      [37.606, 62.186], // Marv
      [33.3152, 44.3661], // Bag'dod
      [41.0082, 28.9784], // Istanbul
    ],
    // Дашна-степная ветка: Каракорум -> Алматы/Семиречье -> Самарканд
    [
      [47.197, 102.842],
      [43.222, 76.8512],
      [41.3111, 69.2797],
      [39.6542, 66.9749],
    ],
    // Южная ветка в сторону Кабула и Агры/Дели
    [
      [39.6542, 66.9749],
      [37.49, 66.28], // Termiz
      [34.5553, 69.2075], // Kobul
      [28.6139, 77.209], // Dehli
      [27.1767, 78.0081], // Agra
    ],
  ];

  const arcsData = [
    {
      startLat: 34.3416,
      startLng: 108.9398,
      endLat: 39.4677,
      endLng: 75.9938,
      color: ["#f3c65f", "#d4af37"],
    },
    {
      startLat: 39.4677,
      startLng: 75.9938,
      endLat: 39.6542,
      endLng: 66.9749,
      color: ["#d4af37", "#b81d3d"],
    },
    {
      startLat: 39.6542,
      startLng: 66.9749,
      endLat: 39.7681,
      endLng: 64.4556,
      color: ["#b81d3d", "#f3c65f"],
    },
    {
      startLat: 39.7681,
      startLng: 64.4556,
      endLat: 41.0082,
      endLng: 28.9784,
      color: ["#f3c65f", "#e5a9b4"],
    },
    {
      startLat: 47.197,
      startLng: 102.842,
      endLat: 39.6542,
      endLng: 66.9749,
      color: ["#c2603a", "#b81d3d"],
    },
    {
      startLat: 39.6542,
      startLng: 66.9749,
      endLat: 34.5553,
      endLng: 69.2075,
      color: ["#b81d3d", "#28a9b8"],
    },
    {
      startLat: 34.5553,
      startLng: 69.2075,
      endLat: 27.1767,
      endLng: 78.0081,
      color: ["#28a9b8", "#34b58a"],
    },
  ];

  if (globeContainer && typeof Globe !== "undefined") {
    let customPins = [];

    const world = Globe()(globeContainer)
      .globeImageUrl("https://unpkg.com/three-globe/example/img/earth-dark.jpg")
      .bumpImageUrl(
        "https://unpkg.com/three-globe/example/img/earth-topology.png",
      )
      .backgroundColor("rgba(0,0,0,0)")
      .atmosphereColor("#800020")
      .atmosphereAltitude(0.24)
      // Выделенный коридор Buyuk Ipak yo'li на поверхности глобуса
      .pathsData(silkRoadPaths)
      .pathPoints((p) => p)
      .pathPointLat((p) => p[0])
      .pathPointLng((p) => p[1])
      .pathColor(() => "rgba(243, 198, 95, 0.72)")
      .pathStroke(3.2)
      .pathDashLength(0.08)
      .pathDashGap(0.02)
      .pathDashAnimateTime(4500)
      // Исторические точки
      .pointsData(citiesData)
      .pointLat("lat")
      .pointLng("lng")
      .pointColor("color")
      .pointAltitude(0.05)
      .pointRadius(0.62)
      // Пульсирующие кольца вокруг ключевых узлов
      .ringsData(citiesData)
      .ringLat("lat")
      .ringLng("lng")
      .ringColor("color")
      .ringMaxRadius(4.2)
      .ringPropagationSpeed(2.0)
      .ringRepeatPeriod(1200)
      // Дуги движения караванов
      .arcsData(arcsData)
      .arcColor("color")
      .arcDashLength(0.45)
      .arcDashGap(0.25)
      .arcDashAnimateTime(2400)
      .arcStroke(0.75)
      // 3D-метки (подписи + поставленные пользователем булавки)
      .labelsData([])
      .labelLat("lat")
      .labelLng("lng")
      .labelText("label")
      .labelSize("size")
      .labelDotRadius("dotRadius")
      .labelColor("color")
      .labelResolution(2)
      .onPointClick((city) => {
        focusCity(city);
        addPin(city.lat, city.lng, city.name, "#28a9b8");
      })
      .onGlobeClick(({ lat, lng }) => {
        if (typeof lat !== "number" || typeof lng !== "number") return;
        const nearest = findNearestSilkCity(lat, lng);
        addPin(
          lat,
          lng,
          nearest ? `Belgi (${nearest.name} yaqini)` : "Tarixiy belgi",
          "#28a9b8",
        );
        showCustomCoordInfo(lat, lng, nearest);
      });

    const controls = world.controls();
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.55;
    controls.enableZoom = true;

    const resizeGlobe = () => {
      if (!globeContainer.clientWidth) return;
      world.width(globeContainer.clientWidth);
      world.height(440);
    };
    resizeGlobe();
    window.addEventListener("resize", resizeGlobe);

    function syncGlobeLabels() {
      const baseLabels = citiesData.map((c) => ({
        lat: c.lat,
        lng: c.lng,
        label: c.name,
        size: 1.05,
        dotRadius: 0.35,
        color: "rgba(255, 244, 214, 0.92)",
      }));
      const pinLabels = customPins.map((pin) => ({
        lat: pin.lat,
        lng: pin.lng,
        label: `📍 #${pin.num} ${pin.title}`,
        size: 1.15,
        dotRadius: 0.55,
        color: "#7ee8f5",
      }));
      world.labelsData([...baseLabels, ...pinLabels]);
    }

    function renderPinsSummary() {
      if (pinsCountEl) pinsCountEl.textContent = String(customPins.length);
      if (!pinsListEl) return;
      if (!customPins.length) {
        pinsListEl.innerHTML =
          "<span>Hali belgi qo‘yilmagan — globusga bosing.</span>";
        return;
      }
      pinsListEl.innerHTML = customPins
        .map(
          (p) =>
            `<span class="pin-chip">#${p.num} ${p.title} (${p.lat.toFixed(1)}°, ${p.lng.toFixed(1)}°)</span>`,
        )
        .join("");
    }

    function addPin(lat, lng, title, color = "#28a9b8") {
      const pin = {
        num: customPins.length + 1,
        lat,
        lng,
        title,
        color,
      };
      customPins.push(pin);
      syncGlobeLabels();
      renderPinsSummary();
    }

    function findNearestSilkCity(lat, lng) {
      let best = null;
      let bestDist = Infinity;
      for (const c of citiesData) {
        const d = Math.hypot(c.lat - lat, c.lng - lng);
        if (d < bestDist) {
          bestDist = d;
          best = c;
        }
      }
      return bestDist < 18 ? best : null;
    }

    function showCustomCoordInfo(lat, lng, nearest) {
      const latDir = lat >= 0 ? "N" : "S";
      const lngDir = lng >= 0 ? "E" : "W";
      document.getElementById("globeCityEra").textContent = nearest
        ? `Buyuk Ipak yo‘li hududi • ${nearest.name} yo‘nalishi`
        : "Globusda qo‘yilgan yangi belgi";
      document.getElementById("globeCityName").textContent = nearest
        ? `${nearest.name} mintaqasi`
        : `Nuqta #${customPins.length}`;
      document.getElementById("globeCityRuler").textContent = nearest
        ? `Yaqin markaz: ${nearest.name} (${nearest.ruler})`
        : "Erkin geografik nuqta";
      document.getElementById("globeCityDesc").textContent = nearest
        ? `Siz belgilagan nuqta ${nearest.name} tarixiy yo‘nalishiga yaqin joylashgan. ${nearest.desc}`
        : "Globus sirtiga yangi belgi qo‘yildi. Batafsil ma’lumot olish uchun yuqoridagi shahar tugmalaridan birini tanlang.";
      document.getElementById("globeCityCoords").textContent =
        `Koordinatalar: ${Math.abs(lat).toFixed(2)}° ${latDir}, ${Math.abs(lng).toFixed(2)}° ${lngDir}`;
    }

    function focusCity(city) {
      world.pointOfView({ lat: city.lat, lng: city.lng, altitude: 1.55 }, 1100);
      const latDir = city.lat >= 0 ? "N" : "S";
      const lngDir = city.lng >= 0 ? "E" : "W";
      document.getElementById("globeCityEra").textContent = city.era;
      document.getElementById("globeCityName").textContent = city.name;
      document.getElementById("globeCityRuler").textContent =
        `Tarixiy bog‘liqlik: ${city.ruler}`;
      document.getElementById("globeCityDesc").textContent = city.desc;
      document.getElementById("globeCityCoords").textContent =
        `Koordinatalar: ${Math.abs(city.lat).toFixed(2)}° ${latDir}, ${Math.abs(city.lng).toFixed(2)}° ${lngDir}`;

      document.querySelectorAll(".globe-city-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.id === city.id);
      });
    }

    clearPinsBtn?.addEventListener("click", () => {
      customPins = [];
      syncGlobeLabels();
      renderPinsSummary();
    });

    citiesData.forEach((city, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `globe-city-btn ${idx === 0 ? "active" : ""}`;
      btn.dataset.id = city.id;
      btn.textContent = city.name;
      btn.addEventListener("click", () => {
        focusCity(city);
        addPin(city.lat, city.lng, city.name, "#28a9b8");
      });
      globeButtonsWrap.appendChild(btn);
    });

    syncGlobeLabels();
    renderPinsSummary();
    focusCity(citiesData[0]);
  }

  // =================================================================
  // 2. 3D-КОЛЬЦО ПОРТРЕТОВ В ПРОСТРАНСТВЕ (CSS 3D Cylinder)
  // =================================================================
  const ringStage = document.getElementById("ringStage");
  const ringViewport = document.getElementById("ringViewport");
  const ringCaption = document.getElementById("ringCaption");
  const ringPrevBtn = document.getElementById("ringPrevBtn");
  const ringNextBtn = document.getElementById("ringNextBtn");
  const ringAutoBtn = document.getElementById("ringAutoBtn");

  if (ringStage && typeof HISTORICAL_FIGURES !== "undefined") {
    const ringItems = [];
    Object.values(HISTORICAL_FIGURES).forEach((person) => {
      [person.stages[1], person.stages[2]].forEach((st) => {
        if (!st) return;
        ringItems.push({
          name: person.name,
          age: st.age,
          years: st.years,
          stageName: st.stageName,
          image: st.image,
        });
      });
    });

    const total = ringItems.length;
    if (total > 0) {
      const stepAngle = 360 / total;
      const radius = 320;
      let currentAngle = 0;
      let autoSpin = true;

      ringItems.forEach((item, i) => {
        const card = document.createElement("div");
        card.className = "ring-card";
        card.style.transform = `rotateY(${i * stepAngle}deg) translateZ(${radius}px)`;
        card.innerHTML = `
          <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
          <div class="ring-card-fallback" style="display:none;">
            <strong>${item.name}</strong>
            <span>${item.age}</span>
            <small style="opacity:0.7; margin-top:6px;">${item.image}</small>
          </div>
          <div class="ring-card-badge">${item.name} • ${item.age}</div>
        `;
        card.addEventListener("click", () => {
          currentAngle = -i * stepAngle;
          updateRing();
        });
        ringStage.appendChild(card);
      });

      function updateRing() {
        ringStage.style.transform = `rotateY(${currentAngle}deg)`;
        const normalized =
          ((-Math.round(currentAngle / stepAngle) % total) + total) % total;
        const activeItem = ringItems[normalized];

        ringStage.querySelectorAll(".ring-card").forEach((c, idx) => {
          c.classList.toggle("is-front", idx === normalized);
        });

        if (ringCaption && activeItem) {
          ringCaption.textContent = `${activeItem.name} — ${activeItem.stageName} (${activeItem.years})`;
        }
      }

      ringPrevBtn?.addEventListener("click", () => {
        currentAngle += stepAngle;
        updateRing();
      });

      ringNextBtn?.addEventListener("click", () => {
        currentAngle -= stepAngle;
        updateRing();
      });

      ringAutoBtn?.addEventListener("click", () => {
        autoSpin = !autoSpin;
        ringAutoBtn.textContent = autoSpin ? "⏸ Pauza" : "▶ Davom etish";
      });

      let dragStartX = null;
      ringViewport?.addEventListener("pointerdown", (e) => {
        dragStartX = e.clientX;
      });
      window.addEventListener("pointerup", (e) => {
        if (dragStartX === null) return;
        const delta = e.clientX - dragStartX;
        if (Math.abs(delta) > 25) {
          currentAngle += delta > 0 ? stepAngle : -stepAngle;
          updateRing();
        }
        dragStartX = null;
      });

      setInterval(() => {
        if (autoSpin && dragStartX === null) {
          currentAngle -= stepAngle;
          updateRing();
        }
      }, 3400);

      updateRing();
    }
  }

  // =================================================================
  // 3. 3D-MODELLAR (<model-viewer> + yaxshilangan Canvas 3D fallback)
  // =================================================================
  const artifacts = [
    {
      id: "astrolabe",
      tabName: "Usturlob (Astrolyabiya)",
      era: "XV asr • Samarqand rasadxonasi",
      title: "Mirzo Ulug‘bek Usturlobi",
      modelSrc: "models/astrolabe.glb",
      desc: "Yulduzlar balandligi, geografik kenglik va aniq vaqtni o‘lchash uchun qo‘llanilgan o‘rta asr astronomik asbobi.",
      specs:
        "Aniqlik darajasi: 1 yoy daqiqasigacha • Material: quyma jez va o‘yma naqshlar.",
      h1: "Osmon sferasi halqasi",
      h2: "Gradus va burjlar shkalasi",
    },
    {
      id: "sword",
      tabName: "Sohibqiron Qilichi",
      era: "XIV asr • Temuriylar qo‘shini",
      title: "Samarqand Po‘lat Qilichi",
      modelSrc: "models/sword.glb",
      desc: "Markaziy Osiyo ustalarining eng oliy sifatli po‘latidan yasalgan, oltin qadama naqshlar bilan bezatilgan sarkarda quroli.",
      specs:
        "Turi: egri otliq qilich • Bezak: oltin qadama, yoqut ko‘z va arabiy xattotlik.",
      h1: "Oltin qadama dasta",
      h2: "O‘yiqli (fuller) po‘lat tig‘",
    },
    {
      id: "chess",
      tabName: "Shatranj Taxtasi",
      era: "XIV–XVI asrlar • Saroy madaniyati",
      title: "Tarixiy Shatranj Taxtasi",
      modelSrc: "models/chess.glb",
      desc: "Amir Temur va Zahiriddin Muhammad Bobur saroylarida harbiy strategiya va mantiqiy tafakkurni charxlash uchun o‘ynalgan 8×8 taxta va boshlang‘ich qo‘yilma.",
      specs:
        "Maydon: 64 katak • Hoshiya: yong‘oq yog‘ochi va oltin ichma • Donalar: 32 ta.",
      h1: "Oltin ichma hoshiya",
      h2: "8×8 jang maydoni",
    },
  ];

  const artifactTabsEl = document.getElementById("artifactTabs");
  const artifactViewer = document.getElementById("artifactViewer");
  const fallbackWrap = document.getElementById("fallback3dWrap");
  const fallbackCanvas = document.getElementById("fallback3dCanvas");

  let fallbackAnimId = null;
  let FOV = 520;

  function rotate3D(x, y, z, rotX, rotY) {
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const x1 = x * cosY + z * sinY;
    const z1 = -x * sinY + z * cosY;

    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const y2 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;

    return { x: x1, y: y2, z: z2 };
  }

  function projectPoint(x, y, z, cx, cy, scale, rotX, rotY) {
    const p = rotate3D(x * scale, y * scale, z * scale, rotX, rotY);
    const factor = FOV / (FOV + p.z);
    return {
      x: cx + p.x * factor,
      y: cy + p.y * factor,
      z: p.z,
      rx: p.x,
      ry: p.y,
      rz: p.z,
    };
  }

  const hex = (h) => [
    parseInt(h.slice(1, 3), 16),
    parseInt(h.slice(3, 5), 16),
    parseInt(h.slice(5, 7), 16),
  ];
  const vnorm = (v) => {
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
  };
  const LIGHT = vnorm([-0.45, -0.75, -0.55]);
  const HALF = vnorm([LIGHT[0], LIGHT[1], LIGHT[2] - 1]);

  function litColor(base, n, spec, shine) {
    let nx = n[0],
      ny = n[1],
      nz = n[2];
    if (nz > 0) {
      nx = -nx;
      ny = -ny;
      nz = -nz;
    }
    const diff = Math.max(0, nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]);
    const fill = Math.max(0, nx * 0.6 + ny * 0.1 - nz * 0.5) * 0.18;
    const k = 0.3 + 0.72 * diff + fill;
    const s = spec
      ? spec *
        Math.pow(Math.max(0, nx * HALF[0] + ny * HALF[1] + nz * HALF[2]), shine)
      : 0;
    const c = base.map((v) =>
      Math.max(0, Math.min(255, Math.round(v * k + 255 * s))),
    );
    return `rgb(${c[0]},${c[1]},${c[2]})`;
  }

  function pushPoly3D(faces, pts, base, o = {}) {
    if (typeof base === "string") base = hex(base);
    const n = pts.length;
    let nx = 0,
      ny = 0,
      nz = 0,
      zs = 0;
    for (let i = 0; i < n; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % n];
      nx += (a.ry - b.ry) * (a.rz + b.rz);
      ny += (a.rz - b.rz) * (a.rx + b.rx);
      nz += (a.rx - b.rx) * (a.ry + b.ry);
      zs += a.z;
    }
    const fill = litColor(
      base,
      vnorm([nx, ny, nz]),
      o.spec || 0,
      o.shine || 30,
    );
    faces.push({
      points: pts,
      fill,
      stroke: o.stroke === undefined ? fill : o.stroke,
      lineWidth: o.lw || 0.8,
      avgZ: zs / n - (o.bias || 0),
    });
  }

  function renderSortedFaces(ctx, faces) {
    faces.sort((a, b) => b.avgZ - a.avgZ);
    ctx.lineJoin = "round";
    for (const face of faces) {
      if (!face.points.length) continue;
      ctx.beginPath();
      face.points.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.closePath();
      ctx.fillStyle = face.fill;
      ctx.fill();
      if (face.stroke) {
        ctx.strokeStyle = face.stroke;
        ctx.lineWidth = face.lineWidth;
        ctx.stroke();
      }
    }
  }

  function lathe(faces, p, prof, o = {}) {
    const segs = o.segs || 16;
    const ox = o.ox || 0,
      oz = o.oz || 0,
      sx = o.sx || 1,
      sz = o.sz || 1;
    const pt = (y, r, a) =>
      p(ox + Math.cos(a) * r * sx, y, oz + Math.sin(a) * r * sz);
    for (let i = 0; i < prof.length - 1; i++) {
      const [y0, r0] = prof[i];
      const [y1, r1] = prof[i + 1];
      for (let s = 0; s < segs; s++) {
        const a0 = (s / segs) * Math.PI * 2;
        const a1 = ((s + 1) / segs) * Math.PI * 2;
        pushPoly3D(
          faces,
          [pt(y0, r0, a0), pt(y0, r0, a1), pt(y1, r1, a1), pt(y1, r1, a0)],
          o.base,
          o,
        );
      }
    }
    if (o.caps === false) return;
    [prof[0], prof[prof.length - 1]].forEach(([y, r]) => {
      if (r <= 0) return;
      const ring = [];
      for (let s = 0; s < segs; s++)
        ring.push(pt(y, r, (s / segs) * Math.PI * 2));
      pushPoly3D(faces, ring, o.base, o);
    });
  }

  function sphere(faces, p, cx, cy, cz, r, base, o = {}) {
    const prof = [];
    const n = 8;
    for (let i = 0; i <= n; i++) {
      const a = (Math.PI * i) / n;
      prof.push([cy - Math.cos(a) * r, Math.sin(a) * r]);
    }
    lathe(faces, p, prof, { ...o, base, ox: cx, oz: cz, caps: false });
  }

  function box(faces, p, cx, cy, cz, hx, hy, hz, base, o = {}) {
    const v = (a, b, c) => p(cx + a * hx, cy + b * hy, cz + c * hz);
    const c = [
      v(-1, -1, -1),
      v(1, -1, -1),
      v(1, 1, -1),
      v(-1, 1, -1),
      v(-1, -1, 1),
      v(1, -1, 1),
      v(1, 1, 1),
      v(-1, 1, 1),
    ];
    [
      [0, 1, 2, 3],
      [4, 5, 6, 7],
      [0, 1, 5, 4],
      [3, 2, 6, 7],
      [0, 3, 7, 4],
      [1, 2, 6, 5],
    ].forEach((f) =>
      pushPoly3D(
        faces,
        f.map((i) => c[i]),
        base,
        o,
      ),
    );
  }

  function extrude(faces, p, outline, z0, z1, base, o = {}) {
    const f = outline.map(([x, y]) => p(x, y, z1));
    const b = outline.map(([x, y]) => p(x, y, z0));
    pushPoly3D(faces, f, base, o);
    pushPoly3D(faces, b, base, o);
    for (let i = 0; i < outline.length; i++) {
      const j = (i + 1) % outline.length;
      pushPoly3D(faces, [f[i], f[j], b[j], b[i]], base, o);
    }
  }

  function drawAstrolabe3D(ctx, cx, cy, R, rotX, rotY) {
    const rings = 5;
    for (let r = 0; r < rings; r++) {
      ctx.beginPath();
      const tilt = rotX + r * 0.55;
      const spin = rotY + r * 0.7;

      for (let a = 0; a <= Math.PI * 2 + 0.05; a += 0.08) {
        const x = Math.cos(a) * R * (1 - r * 0.11);
        const y = Math.sin(a) * R * (1 - r * 0.11);
        const z = Math.sin(a + spin) * 45;

        const p = rotate3D(x, y, z, tilt, spin);
        const px = cx + p.x;
        const py = cy + p.y;
        if (a === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }

      ctx.strokeStyle = r % 2 === 0 ? "#b81d3d" : "#e5a9b4";
      ctx.lineWidth = r === 0 ? 3 : 1.8;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx.fillStyle = "#800020";
    ctx.fill();
    ctx.strokeStyle = "#e5a9b4";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  function drawSword3D(ctx, cx, cy, scale, rotX, rotY) {
    const faces = [];
    const p = (x, y, z) =>
      projectPoint(x, y + 0.18, z, cx, cy, scale, rotX, rotY);

    const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, scale * 1.9);
    glow.addColorStop(0, "rgba(229,169,180,0.16)");
    glow.addColorStop(1, "rgba(229,169,180,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, cx * 2, cy * 2);

    const GOLD = [214, 172, 56];
    const RUBY = [196, 22, 58];

    const N = 18,
      yB = 0.34,
      yT = -1.5,
      yTip = -1.72;
    const st = (u) => ({
      y: yB + (yT - yB) * u,
      c: Math.pow(u, 1.6) * 0.27,
      w: 0.125 * (1 - 0.5 * u),
      t: 0.036 * (1 - 0.45 * u),
    });
    const SEC = [
      [-1, 0],
      [-0.35, 1],
      [-0.18, 0.5],
      [0.3, 0.5],
      [0.5, 1],
      [0.95, 0.6],
      [0.95, -0.6],
      [0.5, -1],
      [0.3, -0.5],
      [-0.18, -0.5],
      [-0.35, -1],
    ];
    const BC = [
      "#f4f7fb",
      "#d7dee8",
      "#9fabbd",
      "#d7dee8",
      "#c3ccd8",
      "#8e99aa",
      "#c3ccd8",
      "#d7dee8",
      "#9fabbd",
      "#d7dee8",
      "#f4f7fb",
    ].map(hex);
    const bladeRing = (s) =>
      SEC.map(([a, b]) => p(s.c + a * s.w, s.y, b * s.t));

    let prev = bladeRing(st(0));
    for (let i = 1; i <= N; i++) {
      const cur = bladeRing(st(i / N));
      for (let j = 0; j < SEC.length; j++) {
        const k = (j + 1) % SEC.length;
        pushPoly3D(faces, [prev[j], prev[k], cur[k], cur[j]], BC[j], {
          spec: 0.95,
          shine: 45,
        });
      }
      prev = cur;
    }

    const sEnd = st(1);
    const tip = p(sEnd.c + 0.045, yTip, 0);
    for (let j = 0; j < SEC.length; j++) {
      pushPoly3D(faces, [prev[j], prev[(j + 1) % SEC.length], tip], BC[j], {
        spec: 0.95,
        shine: 45,
      });
    }

    for (let i = 1; i < N - 2; i += 2) {
      const a = st(i / N),
        b = st((i + 1) / N);
      [1, -1].forEach((sgn) => {
        const z = sgn * (a.t * 0.5 + 0.003);
        const zb = sgn * (b.t * 0.5 + 0.003);
        pushPoly3D(
          faces,
          [
            p(a.c + 0.0 * a.w, a.y, z),
            p(a.c + 0.18 * a.w, a.y, z),
            p(b.c + 0.18 * b.w, b.y, zb),
            p(b.c + 0.0 * b.w, b.y, zb),
          ],
          GOLD,
          { spec: 0.9, shine: 30, bias: 1 },
        );
      });
    }

    box(faces, p, 0, 0.3, 0, 0.14, 0.04, 0.05, GOLD, { spec: 0.9, shine: 28 });

    const gY = 0.43,
      gW = 0.52,
      M = 16;
    const gs = [];
    for (let k = 0; k <= M; k++) {
      const a = -1 + (2 * k) / M;
      const aa = Math.abs(a);
      gs.push({
        x: a * gW,
        y: gY - 0.13 * Math.pow(aa, 2.4),
        hh: 0.028 + 0.034 * (1 - Math.pow(aa, 1.4)),
        hd: 0.04 + 0.055 * (1 - Math.pow(aa, 1.2)),
      });
    }
    const gq = (s, sy, sz) => p(s.x, s.y + sy * s.hh, sz * s.hd);
    const GR = [
      [-1, -1],
      [-1, 1],
      [1, 1],
      [1, -1],
    ];
    for (let k = 0; k < M; k++) {
      for (let e = 0; e < 4; e++) {
        const c0 = GR[e],
          c1 = GR[(e + 1) % 4];
        pushPoly3D(
          faces,
          [
            gq(gs[k], c0[0], c0[1]),
            gq(gs[k + 1], c0[0], c0[1]),
            gq(gs[k + 1], c1[0], c1[1]),
            gq(gs[k], c1[0], c1[1]),
          ],
          GOLD,
          { spec: 0.9, shine: 32 },
        );
      }
    }

    [-1, 1].forEach((sgn) => {
      const s = gs[sgn < 0 ? 0 : M];
      sphere(faces, p, s.x, s.y, 0, 0.062, GOLD, {
        segs: 10,
        spec: 0.9,
        shine: 36,
      });
    });
    sphere(faces, p, 0, gY, 0.1, 0.04, RUBY, { segs: 10, spec: 1, shine: 60 });
    sphere(faces, p, 0, gY, -0.1, 0.04, RUBY, { segs: 10, spec: 1, shine: 60 });

    const gripProf = [[0.46, 0.06]];
    for (let i = 0; i <= 12; i++) {
      const y = 0.5 + i * 0.046;
      gripProf.push([
        y,
        0.07 + (i % 2 ? 0.014 : 0) + 0.012 * Math.sin((Math.PI * i) / 12),
      ]);
    }
    gripProf.push([1.08, 0.07]);
    lathe(faces, p, gripProf, {
      base: [124, 14, 40],
      spec: 0.25,
      shine: 12,
      segs: 12,
      sz: 0.85,
    });
    [0.48, 1.07].forEach((y) =>
      lathe(
        faces,
        p,
        [
          [y - 0.026, 0.088],
          [y - 0.014, 0.104],
          [y + 0.014, 0.104],
          [y + 0.026, 0.088],
        ],
        { base: GOLD, spec: 0.9, shine: 30, segs: 12, sz: 0.85 },
      ),
    );

    lathe(
      faces,
      p,
      [
        [1.1, 0.09],
        [1.14, 0.14],
        [1.2, 0.155],
        [1.26, 0.11],
        [1.3, 0.06],
        [1.32, 0.0],
      ],
      { base: GOLD, spec: 0.9, shine: 30, segs: 10, sz: 0.85 },
    );
    sphere(faces, p, 0, 1.34, 0, 0.05, RUBY, { segs: 10, spec: 1, shine: 60 });

    renderSortedFaces(ctx, faces);
  }

  const PIECE_PROFILES = {
    P: [
      [0, 0.3],
      [0.05, 0.33],
      [0.12, 0.26],
      [0.22, 0.15],
      [0.46, 0.11],
      [0.56, 0.16],
      [0.6, 0.19],
      [0.64, 0.11],
      [0.72, 0.15],
      [0.84, 0.19],
      [0.96, 0.14],
      [1.04, 0.06],
      [1.07, 0],
    ],
    R: [
      [0, 0.36],
      [0.06, 0.39],
      [0.16, 0.3],
      [0.28, 0.21],
      [0.76, 0.2],
      [0.84, 0.31],
      [1.04, 0.32],
      [1.04, 0.24],
      [0.94, 0.24],
      [0.94, 0],
    ],
    B: [
      [0, 0.33],
      [0.06, 0.36],
      [0.16, 0.27],
      [0.28, 0.17],
      [0.64, 0.12],
      [0.72, 0.2],
      [0.8, 0.14],
      [0.88, 0.21],
      [1.1, 0.19],
      [1.26, 0.12],
      [1.36, 0.06],
      [1.4, 0],
    ],
    Q: [
      [0, 0.38],
      [0.06, 0.41],
      [0.18, 0.3],
      [0.32, 0.19],
      [0.82, 0.13],
      [0.92, 0.25],
      [1.0, 0.17],
      [1.08, 0.28],
      [1.34, 0.29],
      [1.44, 0.19],
      [1.5, 0.1],
      [1.54, 0],
    ],
    K: [
      [0, 0.4],
      [0.06, 0.43],
      [0.18, 0.31],
      [0.34, 0.2],
      [0.9, 0.14],
      [1.0, 0.27],
      [1.08, 0.18],
      [1.16, 0.3],
      [1.46, 0.31],
      [1.56, 0.2],
      [1.62, 0.1],
      [1.66, 0],
    ],
    N: [
      [0, 0.36],
      [0.06, 0.39],
      [0.16, 0.3],
      [0.3, 0.24],
      [0.38, 0.22],
      [0.38, 0],
    ],
  };
  const KNIGHT_OUTLINE = [
    [-0.2, 0.38],
    [0.2, 0.38],
    [0.18, 0.66],
    [0.34, 0.9],
    [0.38, 1.0],
    [0.24, 1.05],
    [0.2, 1.2],
    [0.08, 1.04],
    [-0.1, 1.0],
    [-0.26, 0.8],
    [-0.28, 0.56],
  ];
  const BACK_RANK = ["R", "N", "B", "Q", "K", "B", "N", "R"];

  function addPiece(faces, p, type, col, row, side, bias) {
    const ox = col - 3.5,
      oz = row - 3.5;
    const base = side === 0 ? [238, 226, 198] : [62, 30, 38];
    const o = { base, spec: 0.55, shine: 30, segs: 12, ox, oz, bias };
    const prof = PIECE_PROFILES[type].map(([h, r]) => [-h, r]);
    lathe(faces, p, prof, o);

    if (type === "B") sphere(faces, p, ox, -1.45, oz, 0.06, base, o);
    if (type === "Q") sphere(faces, p, ox, -1.62, oz, 0.075, base, o);
    if (type === "K") {
      const gold = [214, 172, 56];
      const go = { spec: 0.9, shine: 30, bias };
      box(faces, p, ox, -1.84, oz, 0.04, 0.19, 0.04, gold, go);
      box(faces, p, ox, -1.88, oz, 0.13, 0.04, 0.04, gold, go);
    }
    if (type === "N") {
      const dir = side === 0 ? 1 : -1;
      const outline = KNIGHT_OUTLINE.map(([x, h]) => [ox + dir * x, -h]);
      extrude(faces, p, outline, oz - 0.13, oz + 0.13, base, o);
    }
  }

  function drawChessBoard3D(ctx, cx, cy, scale, rotX, rotY) {
    const faces = [];
    const p = (x, y, z) =>
      projectPoint(x, y + 0.35, z, cx, cy, scale, rotX, rotY);

    ctx.beginPath();
    for (let s = 0; s < 40; s++) {
      const a = (s / 40) * Math.PI * 2;
      const q = p(Math.cos(a) * 5.7, 0.55, Math.sin(a) * 5.7);
      if (s === 0) ctx.moveTo(q.x, q.y);
      else ctx.lineTo(q.x, q.y);
    }
    ctx.closePath();
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fill();

    const LIGHT_SQ = hex("#ecd9b0");
    const DARK_SQ = hex("#7a0c26");
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const x0 = c - 4,
          z0 = r - 4;
        pushPoly3D(
          faces,
          [
            p(x0, 0, z0),
            p(x0 + 1, 0, z0),
            p(x0 + 1, 0, z0 + 1),
            p(x0, 0, z0 + 1),
          ],
          (r + c) % 2 === 0 ? LIGHT_SQ : DARK_SQ,
          { spec: 0.35, shine: 24 },
        );
      }
    }

    const D = [
      [4.0, 0],
      [4.0, -0.12],
      [4.08, -0.12],
      [4.4, -0.12],
      [4.56, -0.04],
      [4.56, 0.42],
    ];
    const FC = ["#4a2616", "#d6af46", "#74402a", "#8e5634", "#5a301c"].map(hex);
    const FS = [
      null,
      { spec: 0.9, shine: 30 },
      { spec: 0.4, shine: 20 },
      { spec: 0.4, shine: 20 },
      { spec: 0.2, shine: 14 },
    ];
    const SEG = 8;
    const mapSide = (s, a, d) =>
      [
        [a, d],
        [d, -a],
        [-a, -d],
        [-d, a],
      ][s];
    for (let s = 0; s < 4; s++) {
      for (let k = 0; k < D.length - 1; k++) {
        const [dA, yA] = D[k],
          [dB, yB] = D[k + 1];
        const P = (t, d, y) => {
          const m = mapSide(s, t * d, d);
          return p(m[0], y, m[1]);
        };
        for (let i = 0; i < SEG; i++) {
          const t0 = (i / SEG) * 2 - 1,
            t1 = ((i + 1) / SEG) * 2 - 1;
          pushPoly3D(
            faces,
            [P(t0, dA, yA), P(t1, dA, yA), P(t1, dB, yB), P(t0, dB, yB)],
            FC[k],
            FS[k] || { spec: 0.1, shine: 10 },
          );
        }
      }
    }

    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 2; j++) {
        const x0 = -4.56 + i * 4.56,
          z0 = -4.56 + j * 4.56;
        pushPoly3D(
          faces,
          [
            p(x0, 0.42, z0),
            p(x0 + 4.56, 0.42, z0),
            p(x0 + 4.56, 0.42, z0 + 4.56),
            p(x0, 0.42, z0 + 4.56),
          ],
          "#3a1d10",
          { bias: rotX >= 0 ? -1e5 : 1e5 },
        );
      }
    }

    const bias = scale * 0.06;
    for (let c = 0; c < 8; c++) {
      addPiece(faces, p, BACK_RANK[c], c, 0, 0, bias);
      addPiece(faces, p, "P", c, 1, 0, bias);
      addPiece(faces, p, "P", c, 6, 1, bias);
      addPiece(faces, p, BACK_RANK[c], c, 7, 1, bias);
    }

    renderSortedFaces(ctx, faces);
  }

  function startFallback3D(modeId) {
    if (!fallbackWrap || !fallbackCanvas) return;
    artifactViewer.style.display = "none";
    fallbackWrap.style.display = "flex";

    const view =
      modeId === "chess"
        ? { rx: 0.85, ry: 0.6, fov: 1500, spin: 0.007 }
        : modeId === "sword"
          ? { rx: 0.1, ry: 0.55, fov: 620, spin: 0.011 }
          : { rx: 0.24, ry: 0.55, fov: 520, spin: 0.011 };

    const ctx = fallbackCanvas.getContext("2d");
    let rotY = view.ry;
    let rotX = view.rx;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    fallbackCanvas.style.touchAction = "none";
    fallbackCanvas.style.cursor = "grab";
    fallbackCanvas.onpointerdown = (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      if (fallbackCanvas.setPointerCapture)
        fallbackCanvas.setPointerCapture(e.pointerId);
    };
    fallbackCanvas.onpointerup = fallbackCanvas.onpointercancel = () =>
      (isDragging = false);
    fallbackCanvas.onpointermove = (e) => {
      if (!isDragging) return;
      rotY += (e.clientX - lastX) * 0.01;
      rotX = Math.max(-1.45, Math.min(1.45, rotX + (e.clientY - lastY) * 0.01));
      lastX = e.clientX;
      lastY = e.clientY;
    };

    if (fallbackAnimId) cancelAnimationFrame(fallbackAnimId);

    function drawFrame() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = fallbackWrap.clientWidth || 520;
      const h = 430;
      if (
        fallbackCanvas.width !== w * dpr ||
        fallbackCanvas.height !== h * dpr
      ) {
        fallbackCanvas.width = w * dpr;
        fallbackCanvas.height = h * dpr;
        fallbackCanvas.style.width = w + "px";
        fallbackCanvas.style.height = h + "px";
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      if (!isDragging) rotY += view.spin;
      FOV = view.fov;

      const cx = w / 2;
      const cy = h / 2 + (modeId === "sword" ? 14 : modeId === "chess" ? 6 : 0);
      const baseScale = Math.min(w, h) * 0.3;

      if (modeId === "sword") {
        drawSword3D(ctx, cx, cy, baseScale * 0.86, rotX, rotY);
      } else if (modeId === "chess") {
        drawChessBoard3D(ctx, cx, cy, Math.min(w / 10.8, h / 9.4), rotX, rotY);
      } else {
        drawAstrolabe3D(ctx, cx, cy - 10, baseScale, rotX, rotY);
      }

      fallbackAnimId = requestAnimationFrame(drawFrame);
    }

    drawFrame();
  }

  function selectArtifact(art) {
    document.getElementById("artifactEra").textContent = art.era;
    document.getElementById("artifactTitle").textContent = art.title;
    document.getElementById("artifactDesc").textContent = art.desc;
    document.getElementById("artifactSpecs").textContent = art.specs;
    document.getElementById("hotspotText1").textContent = art.h1;
    document.getElementById("hotspotText2").textContent = art.h2;
    document.getElementById("modelFileTip").innerHTML =
      `📁 3D fayl manzili: <code>${art.modelSrc}</code>`;

    document.querySelectorAll(".artifact-tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.id === art.id);
    });

    fetch(art.modelSrc, { method: "HEAD" })
      .then((res) => {
        if (res.ok) {
          if (fallbackAnimId) cancelAnimationFrame(fallbackAnimId);
          fallbackWrap.style.display = "none";
          artifactViewer.style.display = "block";
          artifactViewer.src = art.modelSrc;
        } else {
          startFallback3D(art.id);
        }
      })
      .catch(() => startFallback3D(art.id));
  }

  if (artifactTabsEl) {
    artifacts.forEach((art, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `artifact-tab-btn ${idx === 0 ? "active" : ""}`;
      btn.dataset.id = art.id;
      btn.textContent = art.tabName;
      btn.addEventListener("click", () => selectArtifact(art));
      artifactTabsEl.appendChild(btn);
    });

    selectArtifact(artifacts[0]);
  }

  // =================================================================
  // 4. KOSMOSDAGI 8 TA SAYYORANING 3D MODELLARI
  // =================================================================
  const planetsCanvas = document.getElementById("planets3dCanvas");
  const planetTabsEl = document.getElementById("planetTabs");
  const toggleOrbitsBtn = document.getElementById("toggleOrbitsBtn");
  const togglePlanetsSpinBtn = document.getElementById("togglePlanetsSpinBtn");

  if (planetsCanvas) {
    const pctx = planetsCanvas.getContext("2d");

    // 8 ta sayyora: 3D hajmli sfera (yorug'lik + soya + chiziqlar/halqa), orbitalar va ma'lumotlar
    const planetsData = [
      {
        id: "mercury",
        name: "Merkuriy",
        order: 1,
        subtitle: "1-sayyora • Quyoshga eng yaqin sayyora",
        desc: "Kichik toshloq sayyora. O‘rta asr astronomlari uni «Utarid» deb atagan va Samarqand rasadxonasida uning harakat jadvallari kuzatuvlar asosida aniqlashtirilgan.",
        year: "88 Yer kuni",
        fact: "Eng qisqa yil davri",
        radius: 9,
        orbitR: 56,
        speed: 0.018,
        angle: 0.4,
        baseColor: "#9e9a95",
        bandColor: "#6e6a66",
        tilt: 0.04,
      },
      {
        id: "venus",
        name: "Venera",
        order: 2,
        subtitle: "2-sayyora • Osmonning eng yorqin sayyoralaridan biri",
        desc: "Qalin bulut qatlami bilan o‘ralgan sayyora. Qadimdan va Ulug‘bek davrida «Zuhro» yulduzi nomi bilan mashhur bo‘lgan.",
        year: "225 Yer kuni",
        fact: "Zuhro yulduzi nomi bilan ma’lum",
        radius: 13,
        orbitR: 82,
        speed: 0.013,
        angle: 1.7,
        baseColor: "#e2b878",
        bandColor: "#c49452",
        tilt: -0.15,
      },
      {
        id: "earth",
        name: "Yer",
        order: 3,
        subtitle: "3-sayyora • Biz yashayotgan sayyora",
        desc: "Samarqand rasadxonasida osmon jismlarining balandligi va kengligi aynan Yer sirtidagi kuzatuv nuqtasiga nisbatan hisoblangan.",
        year: "365.25 kun",
        fact: "1 ta tabiiy yo‘ldosh (Oy)",
        radius: 14,
        orbitR: 112,
        speed: 0.01,
        angle: 3.1,
        baseColor: "#2b7ec2",
        bandColor: "#3ca370",
        tilt: 0.35,
      },
      {
        id: "mars",
        name: "Mars",
        order: 4,
        subtitle: "4-sayyora • Qizg‘ish sayyora",
        desc: "Temir oksidiga boy qizg‘ish sirtli sayyora. Tarixda «Mirrix» nomi bilan tanilgan va astronomik jadvallarda muntazam qayd etilgan.",
        year: "687 Yer kuni",
        fact: "Qizg‘ish changli sirt",
        radius: 11,
        orbitR: 142,
        speed: 0.008,
        angle: 4.5,
        baseColor: "#c95338",
        bandColor: "#8c3320",
        tilt: 0.25,
      },
      {
        id: "jupiter",
        name: "Yupiter",
        order: 5,
        subtitle: "5-sayyora • Eng katta gaz giganti",
        desc: "Quyosh tizimidagi eng yirik sayyora; sirtida gaz bulutlarining keng kamarlari ko‘rinadi. Qadimdan «Mushtariy» deb ham atalgan.",
        year: "11.86 Yer yili",
        fact: "Eng ulkan sayyora",
        radius: 23,
        orbitR: 182,
        speed: 0.005,
        angle: 0.9,
        baseColor: "#d6a472",
        bandColor: "#9e5b38",
        tilt: 0.08,
      },
      {
        id: "saturn",
        name: "Saturn",
        order: 6,
        subtitle: "6-sayyora • Muz va tosh halqali gigant",
        desc: "Atrofidagi nafis halqalari bilan ajralib turadigan sayyora. Qadimgi va o‘rta asr astronomlari bilgan eng uzoq sayyora («Zuhal»).",
        year: "29.45 Yer yili",
        fact: "Maxsus 3D halqa tizimi",
        radius: 19,
        orbitR: 224,
        speed: 0.0036,
        angle: 2.4,
        baseColor: "#dfc088",
        bandColor: "#b38d52",
        tilt: 0.42,
        hasRings: true,
      },
      {
        id: "uranus",
        name: "Uran",
        order: 7,
        subtitle: "7-sayyora • Muz giganti",
        desc: "Moviy-feruza rangli muz giganti. Zamonaviy astronomiyada 8 ta asosiy sayyoradan biri hisoblanadi (teleskop orqali keyinchalik kashf etilgan).",
        year: "84 Yer yili",
        fact: "Moviy-firuza muz giganti",
        radius: 15,
        orbitR: 262,
        speed: 0.0024,
        angle: 3.8,
        baseColor: "#6ec5d6",
        bandColor: "#4698ab",
        tilt: 1.15,
      },
      {
        id: "neptune",
        name: "Neptun",
        order: 8,
        subtitle: "8-sayyora • Quyoshdan eng uzoq sayyora",
        desc: "To‘q ko‘k rangli uzoq muz giganti va kuchli shamollar sayyorasi. Quyosh tizimidagi sakkizinchi sayyora.",
        year: "164.8 Yer yili",
        fact: "Eng uzoq 8-sayyora",
        radius: 15,
        orbitR: 298,
        speed: 0.0018,
        angle: 5.3,
        baseColor: "#3a5fc4",
        bandColor: "#233c85",
        tilt: 0.48,
      },
    ];

    // Kosmos fonidagi yulduzlar
    const spaceStars = Array.from({ length: 180 }, (_, i) => {
      const a = (((Math.sin(i * 19.37) * 43758.5453) % 1) + 1) % 1;
      const b = (((Math.sin(i * 47.91) * 29413.123) % 1) + 1) % 1;
      return {
        nx: a,
        ny: b,
        r: 0.7 + (i % 3) * 0.55,
        phase: i * 0.6,
      };
    });

    let selectedPlanet = planetsData[0];
    let showOrbits = true;
    let planetsSpin = true;
    let camRotX = 0.92; // kosmosdagi orbital tekislikka qiya 3D qarash
    let camRotY = 0.25;
    let camZoom = 0.76;
    let pDragging = false;
    let pLastX = 0;
    let pLastY = 0;
    let hitPlanets = [];

    function selectPlanet(pl) {
      selectedPlanet = pl;
      document.getElementById("planetBadge").textContent =
        `3D Sayyora • ${pl.order}-sayyora`;
      document.getElementById("planetName").textContent = pl.name;
      document.getElementById("planetSubtitle").textContent = pl.subtitle;
      document.getElementById("planetDesc").textContent = pl.desc;
      document.getElementById("planetYear").textContent = pl.year;
      document.getElementById("planetFact").textContent = pl.fact;

      document.querySelectorAll(".constellation-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.id === pl.id);
      });
    }

    if (planetTabsEl) {
      planetsData.forEach((pl, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `constellation-btn ${idx === 0 ? "active" : ""}`;
        btn.dataset.id = pl.id;
        btn.textContent = pl.name;
        btn.addEventListener("click", () => selectPlanet(pl));
        planetTabsEl.appendChild(btn);
      });
    }

    toggleOrbitsBtn?.addEventListener("click", () => {
      showOrbits = !showOrbits;
      toggleOrbitsBtn.textContent = showOrbits
        ? "🛸 Orbitalar: Yoqilgan"
        : "🛸 Orbitalar: O‘chirilgan";
    });

    togglePlanetsSpinBtn?.addEventListener("click", () => {
      planetsSpin = !planetsSpin;
      togglePlanetsSpinBtn.textContent = planetsSpin
        ? "⏸ Pauza"
        : "▶ Davom etish";
    });

    planetsCanvas.style.touchAction = "none";
    planetsCanvas.onpointerdown = (e) => {
      pDragging = true;
      pLastX = e.clientX;
      pLastY = e.clientY;
    };

    window.addEventListener("pointerup", () => {
      pDragging = false;
    });

    planetsCanvas.onpointermove = (e) => {
      if (!pDragging) return;
      camRotY += (e.clientX - pLastX) * 0.007;
      camRotX = Math.max(
        0.25,
        Math.min(1.42, camRotX + (e.clientY - pLastY) * 0.007),
      );
      pLastX = e.clientX;
      pLastY = e.clientY;
    };

    planetsCanvas.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        camZoom = Math.max(0.5, Math.min(1.35, camZoom - e.deltaY * 0.0007));
      },
      { passive: false },
    );

    planetsCanvas.addEventListener("click", (e) => {
      const rect = planetsCanvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      for (const hp of hitPlanets) {
        if (Math.hypot(hp.x - mx, hp.y - my) <= Math.max(14, hp.r + 6)) {
          selectPlanet(hp.planet);
          break;
        }
      }
    });

    function projectSpace(x, y, z, cx, cy, scale) {
      const p = rotate3D(x * scale, y * scale, z * scale, camRotX, camRotY);
      const fov = 760;
      const f = fov / (fov + p.z);
      return { x: cx + p.x * f, y: cy + p.y * f, z: p.z, f };
    }

    // 3D sayyora sferasini yorug'lik va soya bilan chizish
    function draw3DSpherePlanet(ctx, sx, sy, sr, pl, isSelected) {
      ctx.save();

      // Sayyora 3D hajmli gradienti (yorug'lik yuqori-chapdan)
      const grad = ctx.createRadialGradient(
        sx - sr * 0.35,
        sy - sr * 0.35,
        sr * 0.1,
        sx,
        sy,
        sr,
      );
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.18, pl.baseColor);
      grad.addColorStop(0.72, pl.bandColor);
      grad.addColorStop(1, "#0b0b10");

      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Sayyora ichidagi kamar/chiziqlar (3D sfera kesimi bo'ylab)
      ctx.save();
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.clip();
      ctx.translate(sx, sy);
      ctx.rotate(pl.tilt);
      ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
      ctx.fillRect(-sr, -sr * 0.22, sr * 2, sr * 0.14);
      ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
      ctx.fillRect(-sr, sr * 0.15, sr * 2, sr * 0.16);
      ctx.restore();

      // Saturn uchun 3D halqa
      if (pl.hasRings) {
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(pl.tilt - 0.25);
        ctx.beginPath();
        ctx.ellipse(0, 0, sr * 1.95, sr * 0.52, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(235, 206, 148, 0.72)";
        ctx.lineWidth = Math.max(2.2, sr * 0.22);
        ctx.stroke();
        ctx.restore();
      }

      // Tanlangan sayyorani ajratib ko'rsatuvchi halqa
      if (isSelected) {
        ctx.beginPath();
        ctx.arc(sx, sy, sr + 5.5, 0, Math.PI * 2);
        ctx.strokeStyle = "#f3d576";
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      ctx.restore();
    }

    function drawPlanetsScene(now) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = planetsCanvas.parentElement?.clientWidth || 560;
      const h = 460;
      if (planetsCanvas.width !== w * dpr || planetsCanvas.height !== h * dpr) {
        planetsCanvas.width = w * dpr;
        planetsCanvas.height = h * dpr;
        planetsCanvas.style.width = w + "px";
        planetsCanvas.style.height = h + "px";
      }
      pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pctx.clearRect(0, 0, w, h);

      // Kosmos yulduzlari
      const t = now * 0.002;
      for (const st of spaceStars) {
        const alpha = 0.35 + 0.55 * Math.abs(Math.sin(t + st.phase));
        pctx.beginPath();
        pctx.arc(st.nx * w, st.ny * h, st.r, 0, Math.PI * 2);
        pctx.fillStyle = `rgba(255, 248, 235, ${alpha.toFixed(2)})`;
        pctx.fill();
      }

      const cx = w / 2;
      const cy = h / 2;
      const scale = (Math.min(w, h) / 620) * camZoom * 1.65;

      // Markazdagi 3D Quyosh (yo'nalish nuqtasi)
      const sunCenter = projectSpace(0, 0, 0, cx, cy, scale);
      const sunR = Math.max(14, 24 * scale * sunCenter.f);
      const sunGlow = pctx.createRadialGradient(
        sunCenter.x,
        sunCenter.y,
        sunR * 0.2,
        sunCenter.x,
        sunCenter.y,
        sunR * 2.6,
      );
      sunGlow.addColorStop(0, "rgba(255, 214, 102, 0.95)");
      sunGlow.addColorStop(0.45, "rgba(214, 110, 36, 0.35)");
      sunGlow.addColorStop(1, "rgba(214, 110, 36, 0)");
      pctx.fillStyle = sunGlow;
      pctx.beginPath();
      pctx.arc(sunCenter.x, sunCenter.y, sunR * 2.6, 0, Math.PI * 2);
      pctx.fill();

      pctx.beginPath();
      pctx.arc(sunCenter.x, sunCenter.y, sunR, 0, Math.PI * 2);
      pctx.fillStyle = "#ffcf56";
      pctx.fill();

      // Sayyoralar pozitsiyalarini hisoblash
      const renderList = [];
      for (const pl of planetsData) {
        if (planetsSpin && !pDragging) {
          pl.angle += pl.speed;
        }
        const ox = Math.cos(pl.angle) * pl.orbitR;
        const oz = Math.sin(pl.angle) * pl.orbitR;

        // Orbita chizig'i
        if (showOrbits) {
          const isSel = pl.id === selectedPlanet.id;
          pctx.beginPath();
          const segs = 72;
          for (let i = 0; i <= segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const pt = projectSpace(
              Math.cos(a) * pl.orbitR,
              0,
              Math.sin(a) * pl.orbitR,
              cx,
              cy,
              scale,
            );
            if (i === 0) pctx.moveTo(pt.x, pt.y);
            else pctx.lineTo(pt.x, pt.y);
          }
          pctx.strokeStyle = isSel
            ? "rgba(243, 213, 118, 0.52)"
            : "rgba(229, 169, 180, 0.14)";
          pctx.lineWidth = isSel ? 1.6 : 1;
          pctx.stroke();
        }

        const pos = projectSpace(ox, 0, oz, cx, cy, scale);
        const sr = Math.max(5.5, pl.radius * scale * pos.f);
        renderList.push({
          planet: pl,
          x: pos.x,
          y: pos.y,
          z: pos.z,
          r: sr,
        });
      }

      // Z bo'yicha tartiblash (uzoq sayyoralar oldin, yaqinlari keyin)
      renderList.sort((a, b) => b.z - a.z);
      hitPlanets = [];

      for (const item of renderList) {
        const isSel = item.planet.id === selectedPlanet.id;
        draw3DSpherePlanet(pctx, item.x, item.y, item.r, item.planet, isSel);

        pctx.font = isSel
          ? "700 12px Poppins, sans-serif"
          : "500 11px Poppins, sans-serif";
        pctx.fillStyle = isSel ? "#f3d576" : "rgba(245, 242, 240, 0.82)";
        pctx.fillText(item.planet.name, item.x + item.r + 5, item.y + 4);

        hitPlanets.push(item);
      }

      requestAnimationFrame(drawPlanetsScene);
    }

    selectPlanet(planetsData[0]);
    requestAnimationFrame(drawPlanetsScene);
  }
});
