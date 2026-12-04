document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("vector-map-container");
  const yearSlider = document.getElementById("yearSlider");
  const yearLabel = document.getElementById("selectedYearLabel");
  const filterButtons = document.querySelectorAll(".filter-chip");

  const eventYearEl = document.getElementById("mapEventYear");
  const eventTitleEl = document.getElementById("mapEventTitle");
  const eventRegionEl = document.getElementById("mapEventRegion");
  const eventDescEl = document.getElementById("mapEventDesc");

  let selectedRuler = "all";
  let maxYear = 1530;

  const width = container.clientWidth || 820;
  const height = 520;

  const svg = d3
    .select("#vector-map-container")
    .append("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .style("width", "100%")
    .style("height", "100%");

  // Проекция с центром на Центральную Азию, Евразию и Индию
  const projection = d3
    .geoMercator()
    .center([74, 38])
    .scale(width * 0.62)
    .translate([width / 2, height / 2]);

  const pathGenerator = d3.geoPath().projection(projection);

  // Сетка координат (гратикула) для академического вида карты
  const graticule = d3.geoGraticule().step([10, 10]);
  svg
    .append("path")
    .datum(graticule())
    .attr("d", pathGenerator)
    .attr("fill", "none")
    .attr("stroke", "rgba(28, 169, 201, 0.12)")
    .attr("stroke-width", 0.8);

  const countriesGroup = svg.append("g").attr("class", "countries-layer");
  const routesGroup = svg.append("g").attr("class", "routes-layer");
  const nodesGroup = svg.append("g").attr("class", "nodes-layer");

  // Загрузка векторной геометрии мира (TopoJSON -> GeoJSON, 0 растровых картинок)
  try {
    const worldData = await d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json");
    const countries = topojson.feature(worldData, worldData.objects.countries).features;

    countriesGroup
      .selectAll("path")
      .data(countries)
      .enter()
      .append("path")
      .attr("d", pathGenerator)
      .attr("fill", "#101b38")
      .attr("stroke", "rgba(212, 175, 55, 0.25)")
      .attr("stroke-width", 0.8);
  } catch (err) {
    // Резервный векторный контур, если нет подключения к сети
    countriesGroup
      .append("rect")
      .attr("width", width)
      .attr("height", height)
      .attr("fill", "#0b132b");
  }

  // Подписи ключевых городов
  const keyCities = [
    { name: "Samarqand", coords: [66.97, 39.65] },
    { name: "Buxoro", coords: [64.42, 39.77] },
    { name: "Farg‘ona", coords: [71.78, 40.38] },
    { name: "Qoraqurum", coords: [102.84, 47.19] },
    { name: "Kobul", coords: [69.20, 34.55] },
    { name: "Agra / Dehli", coords: [78.00, 27.17] }
  ];

  svg
    .append("g")
    .selectAll("text")
    .data(keyCities)
    .enter()
    .append("text")
    .attr("x", (d) => projection(d.coords)[0] + 8)
    .attr("y", (d) => projection(d.coords)[1] + 4)
    .text((d) => d.name)
    .attr("fill", "#a6b1cc")
    .attr("font-size", "11px")
    .attr("font-weight", "600");

  function updateMap() {
    const filteredEvents = MAP_EVENTS.filter((ev) => {
      const matchRuler = selectedRuler === "all" || ev.rulerId === selectedRuler;
      const matchYear = ev.year <= maxYear;
      return matchRuler && matchYear;
    });

    // Векторные линии связи между событиями
    routesGroup.selectAll("*").remove();
    if (filteredEvents.length > 1) {
      const lineCoords = filteredEvents.map((e) => projection(e.coords));
      const lineGen = d3.line().curve(d3.curveCatmullRom.alpha(0.5));

      routesGroup
        .append("path")
        .attr("d", lineGen(lineCoords))
        .attr("fill", "none")
        .attr("stroke", "rgba(243, 213, 118, 0.45)")
        .attr("stroke-width", 2)
        .attr("stroke-dasharray", "6 5");
    }

    // Пульсирующие зоны влияния
    const nodes = nodesGroup.selectAll("g.event-node").data(filteredEvents, (d) => d.title);
    nodes.exit().remove();

    const enterNodes = nodes
      .enter()
      .append("g")
      .attr("class", "event-node")
      .style("cursor", "pointer")
      .on("click", (event, d) => {
        showEventDetails(d);
      });

    enterNodes
      .append("circle")
      .attr("class", "influence-halo")
      .attr("cx", (d) => projection(d.coords)[0])
      .attr("cy", (d) => projection(d.coords)[1])
      .attr("r", 0)
      .attr("fill", (d) => HISTORICAL_FIGURES[d.rulerId].color)
      .attr("fill-opacity", 0.22)
      .attr("stroke", (d) => HISTORICAL_FIGURES[d.rulerId].color)
      .attr("stroke-width", 1.5)
      .transition()
      .duration(450)
      .attr("r", (d) => d.radius);

    enterNodes
      .append("circle")
      .attr("cx", (d) => projection(d.coords)[0])
      .attr("cy", (d) => projection(d.coords)[1])
      .attr("r", 6)
      .attr("fill", (d) => HISTORICAL_FIGURES[d.rulerId].color)
      .attr("stroke", "#ffffff")
      .attr("stroke-width", 1.5);

    if (filteredEvents.length > 0) {
      showEventDetails(filteredEvents[filteredEvents.length - 1]);
    }
  }

  function showEventDetails(ev) {
    const ruler = HISTORICAL_FIGURES[ev.rulerId];
    eventYearEl.textContent = `${ev.year}-yil • ${ruler.name}`;
    eventTitleEl.textContent = ev.title;
    eventRegionEl.textContent = `Hudud: ${ev.region}`;
    eventDescEl.textContent = ev.desc;
  }

  yearSlider.addEventListener("input", (e) => {
    maxYear = parseInt(e.target.value, 10);
    yearLabel.textContent = `${maxYear}-yilgacha`;
    updateMap();
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedRuler = btn.dataset.ruler;
      updateMap();
    });
  });

  updateMap();
});