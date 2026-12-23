// VARIABLES GLOBALES
let catVideoActual = "Todos";
let etapaCodigoActual = "Todas";
let etapaInverterActual = "Todas";
let tipoChecklistActual = "instalacion";
let ultimaTempSatCalculada = 4.5;
let nuevoWorkerEsperando = null;

// DATOS DEL CHECKLIST
const CHECKLIST_BASE = {
  instalacion: [
    "Verificar voltaje de alimentación (110V o 220V) y pastilla termomagnética independiente",
    "Nivelar placa de montaje interior y asegurar pendiente negativa hacia el drenaje",
    "Revisar que la tubería de cobre no esté estrangulada y realizar abocardado limpio",
    "Apretar tuercas flare usando dos llaves (contrapalanca) sin barrer la rosca",
    "Conectar cableado de señal respetando numeración exacta (1, 2, 3, 4 / L, N, S) y tierra física",
    "Hacer vacío profundo con bomba hasta llegar por debajo de 500 micrones",
    "Cerrar maneral y dejar en reposo 15 min para verificar estanqueidad (que no suba la aguja)",
    "Abrir completamente válvulas de servicio (alta y baja) con llave Allen de 5 mm",
    "Aplicar espuma con jabón en las 4 tuercas flare para descartar microfugas",
    "Encender equipo en modo Frío (17°C), verificar drenaje y medir amperaje de trabajo"
  ],
  mantenimiento: [
    "Encender equipo antes de desarmar y medir amperaje, presiones y salto térmico (Delta T)",
    "Bajar pastilla termomagnética (desconectar energía eléctrica antes de abrir)",
    "Retirar filtros, carcasa frontal, charola de condensado y proteger tarjeta electrónica con plástico",
    "Lavar serpentín evaporador y turbina con hidrolavadora/químico usando bolsa recolectora",
    "Sopletear o lavar con agua a presión la manguera de drenaje para evitar obstrucciones",
    "Lavar serpentín del condensador exterior de adentro hacia afuera sin doblar aletas",
    "Medir capacitores de marcha/ventilador con capacitómetro (tolerancia ±5%)",
    "Verificar resistencia de sensores NTC de ambiente y de pozo",
    "Reapretar terminales eléctricas en bornera de evaporador y condensador",
    "Armar, encender y confirmar caída de amperaje y mejora en temperatura de inyección"
  ]
};

// 1. NAVEGACIÓN ENTRE PESTAÑAS PRINCIPALES
function cambiarPestana(nombrePestana, boton) {
  document.querySelectorAll(".tab-content").forEach(sec => sec.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));

  document.getElementById("tab-" + nombrePestana).classList.add("active");
  boton.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// 2. VIDEOS DE YOUTUBE Y MODAL INTEGRADO
function obtenerIdYouTube(url) {
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.match(regExp);
  return match ? match[1] : null;
}

function seleccionarCatVideo(categoria, boton) {
  catVideoActual = categoria;
  document.querySelectorAll("#filtros-videos .chip").forEach(c => c.classList.remove("active"));
  boton.classList.add("active");
  filtrarVideos();
}

function filtrarVideos() {
  const texto = document.getElementById("buscador-videos").value.toLowerCase();
  const contenedor = document.getElementById("lista-videos");
  contenedor.innerHTML = "";

  const filtrados = VIDEOS_DATA.filter(v => {
    const coincideCat = catVideoActual === "Todos" || v.categoria === catVideoActual;
    const coincideTexto = v.titulo.toLowerCase().includes(texto) || v.descripcion.toLowerCase().includes(texto);
    return coincideCat && coincideTexto;
  });

  if (filtrados.length === 0) {
    contenedor.innerHTML = `<div class="card"><p>No se encontraron videos con ese filtro.</p></div>`;
    return;
  }

  filtrados.forEach(video => {
    const videoId = obtenerIdYouTube(video.url);
    const ytHost = "img.youtube" + ".com/vi/";
    const thumbUrl = videoId ? "https://" + ytHost + videoId + "/hqdefault.jpg" : "./icono.png";
    const urlSegura = video.url.startsWith("http") ? video.url : "https://" + video.url;
    const tituloLimpio = video.titulo.replace(/'/g, "\\'");

    contenedor.innerHTML += `
      <article class="video-card">
        <div class="video-thumb-wrapper" onclick="abrirModalVideo('${videoId}', '${tituloLimpio}', '${urlSegura}')">
          <img src="${thumbUrl}" alt="${video.titulo}" loading="lazy">
          <div class="play-overlay">▶</div>
          <span class="video-badge">${video.categoria}</span>
        </div>
        <div class="video-info">
          <h3>${video.titulo}</h3>
          <p>${video.descripcion}</p>
          <div class="video-actions">
            <button class="btn-youtube" onclick="abrirModalVideo('${videoId}', '${tituloLimpio}', '${urlSegura}')">
              ▶ Ver aquí
            </button>
            <a href="${urlSegura}" target="_blank" rel="noopener noreferrer" class="btn-ext" title="Abrir en app de YouTube">
              ↗
            </a>
          </div>
        </div>
      </article>
    `;
  });
}

function abrirModalVideo(videoId, titulo, urlOriginal) {
  if (!videoId || videoId === "null") {
    window.open(urlOriginal, "_blank");
    return;
  }
  const embedHost = "www.youtube" + ".com/embed/";
  document.getElementById("modal-video-titulo").textContent = titulo;
  document.getElementById("iframe-youtube").src = "https://" + embedHost + videoId + "?autoplay=1&rel=0";
  document.getElementById("modal-link-externo").href = urlOriginal;
  document.getElementById("modal-video").style.display = "flex";
}

function cerrarModalVideo(event, forzar = false) {
  if (forzar || (event && event.target.id === "modal-video")) {
    document.getElementById("iframe-youtube").src = "";
    document.getElementById("modal-video").style.display = "none";
  }
}

// 3. CHECKLIST INTERACTIVO CON MEMORIA LOCAL
function obtenerEstadoChecklist() {
  try {
    const guardado = JSON.parse(localStorage.getItem("minisplit_checklist_v3"));
    if (guardado && Array.isArray(guardado.instalacion) && Array.isArray(guardado.mantenimiento)) {
      return guardado;
    }
  } catch (e) {}
  return { instalacion: [], mantenimiento: [] };
}

function guardarEstadoChecklist(estado) {
  localStorage.setItem("minisplit_checklist_v3", JSON.stringify(estado));
}

function cambiarSubChecklist(tipo, boton) {
  tipoChecklistActual = tipo;
  document.querySelectorAll("#tab-checklist .sub-btn").forEach(b => b.classList.remove("active"));
  boton.classList.add("active");
  renderizarChecklist();
}

function toggleCheckItem(indice) {
  const estado = obtenerEstadoChecklist();
  const lista = estado[tipoChecklistActual] || [];
  const pos = lista.indexOf(indice);
  if (pos > -1) lista.splice(pos, 1);
  else lista.push(indice);

  estado[tipoChecklistActual] = lista;
  guardarEstadoChecklist(estado);
  renderizarChecklist();
}

function reiniciarChecklist() {
  const estado = obtenerEstadoChecklist();
  estado[tipoChecklistActual] = [];
  guardarEstadoChecklist(estado);
  renderizarChecklist();
}

function renderizarChecklist() {
  const items = CHECKLIST_BASE[tipoChecklistActual];
  const estado = obtenerEstadoChecklist()[tipoChecklistActual] || [];
  const contenedor = document.getElementById("contenedor-checklist");
  contenedor.innerHTML = "";

  items.forEach((texto, idx) => {
    const marcado = estado.includes(idx);
    contenedor.innerHTML += `
      <label class="check-item ${marcado ? "checked" : ""}">
        <input type="checkbox" ${marcado ? "checked" : ""} onchange="toggleCheckItem(${idx})">
        <span>${texto}</span>
      </label>
    `;
  });

  const porcentaje = Math.round((estado.length / items.length) * 100);
  document.getElementById("checklist-progreso").style.width = porcentaje + "%";
  document.getElementById("checklist-contador").textContent = `${estado.length} de ${items.length} completados (${porcentaje}%)`;
}

// 4. FALLAS (CÓDIGOS E INVERTER)
function cambiarSubFallas(vista, boton) {
  document.querySelectorAll("#tab-fallas .sub-btn").forEach(b => b.classList.remove("active"));
  boton.classList.add("active");

  if (vista === "codigos") {
    document.getElementById("sub-codigos").style.display = "block";
    document.getElementById("lista-codigos").style.display = "block";
    document.getElementById("sub-inverter").style.display = "none";
    document.getElementById("lista-inverter").style.display = "none";
  } else {
    document.getElementById("sub-codigos").style.display = "none";
    document.getElementById("lista-codigos").style.display = "none";
    document.getElementById("sub-inverter").style.display = "block";
    document.getElementById("lista-inverter").style.display = "block";
  }
}

function seleccionarEtapaCodigo(etapa, boton) {
  etapaCodigoActual = etapa;
  document.querySelectorAll("#filtros-codigos .chip").forEach(c => c.classList.remove("active"));
  boton.classList.add("active");
  filtrarCodigos();
}

function filtrarCodigos() {
  const texto = document.getElementById("buscador-codigos").value.toLowerCase();
  const contenedor = document.getElementById("lista-codigos");
  contenedor.innerHTML = "";

  const filtrados = CODIGOS_DATA.filter(c => {
    const coincideEtapa = etapaCodigoActual === "Todas" || c.etapa === etapaCodigoActual;
    const coincideTexto =
      c.codigo.toLowerCase().includes(texto) ||
      (c.marca && c.marca.toLowerCase().includes(texto)) ||
      c.titulo.toLowerCase().includes(texto) ||
      c.revision.toLowerCase().includes(texto) ||
      c.solucion.toLowerCase().includes(texto);
    return coincideEtapa && coincideTexto;
  });

  if (filtrados.length === 0) {
    contenedor.innerHTML = `<div class="card"><p>No se encontraron códigos con ese criterio.</p></div>`;
    return;
  }

  filtrados.forEach(item => {
    const marcaTexto = item.marca ? `<div class="codigo-section"><strong>Marcas:</strong> ${item.marca}</div>` : "";
    contenedor.innerHTML += `
      <div class="codigo-card">
        <div class="codigo-header">
          <span class="codigo-badge">${item.codigo}</span>
          <span class="etapa-tag">${item.etapa}</span>
        </div>
        <h3>${item.titulo}</h3>
        ${marcaTexto}
        <div class="codigo-section"><strong>Paso a paso:</strong> ${item.revision}</div>
        <div class="codigo-section"><strong>Solución:</strong> ${item.solucion}</div>
        <div class="codigo-section"><strong>Herramientas:</strong> ${item.herramientas}</div>
      </div>
    `;
  });
}


function seleccionarEtapaInverter(etapa, boton) {
  etapaInverterActual = etapa;
  document.querySelectorAll("#filtros-inverter .chip").forEach(c => c.classList.remove("active"));
  boton.classList.add("active");
  filtrarInverter();
}

function filtrarInverter() {
  const contenedor = document.getElementById("lista-inverter");
  contenedor.innerHTML = "";

  const filtrados = INVERTER_DATA.filter(item =>
    etapaInverterActual === "Todas" || item.etapa === etapaInverterActual
  );

  filtrados.forEach(item => {
    const listaHtml = item.pasos.map(p => `<li>${p}</li>`).join("");
    contenedor.innerHTML += `
      <div class="codigo-card">
        <div class="codigo-header">
          <span class="etapa-tag">${item.etapa}</span>
          <span class="etapa-tag">🔧 ${item.herramienta}</span>
        </div>
        <h3>${item.titulo}</h3>
        <ul class="inverter-list">${listaHtml}</ul>
      </div>
    `;
  });
}

// 5. CALCULADORAS (INCLUYE CONVERSOR PSI -> TEMPERATURA)
function calcularPT() {
  const gas = document.getElementById("pt-gas").value;
  const psi = parseFloat(document.getElementById("pt-psi").value);
  const resDiv = document.getElementById("resultado-pt");

  if (isNaN(psi) || psi < 0) {
    resDiv.innerHTML = "Ingresa una presión válida en PSI.";
    return;
  }

  // Tablas de saturación [PSI, °C]
  const tablas = {
    R410A: [
      [50, -14.2], [70, -5.8], [90, 0.8], [105, 4.9], [118, 8.2],
      [130, 11.0], [145, 14.2], [160, 17.1], [250, 31.3], [350, 42.8], [450, 52.0]
    ],
    R32: [
      [50, -15.0], [70, -6.5], [90, 0.1], [105, 4.2], [120, 7.9],
      [135, 11.3], [150, 14.3], [165, 17.1], [260, 31.8], [360, 43.1], [460, 52.2]
    ],
    R22: [
      [30, -14.0], [45, -4.8], [58, 1.6], [68, 5.8], [76, 8.9],
      [85, 12.1], [95, 15.4], [150, 30.1], [210, 42.2], [275, 52.5]
    ]
  };

  const puntos = tablas[gas];
  let tempC = 0;

  if (psi <= puntos[0][0]) {
    tempC = puntos[0][1];
  } else if (psi >= puntos[puntos.length - 1][0]) {
    tempC = puntos[puntos.length - 1][1];
  } else {
    for (let i = 0; i < puntos.length - 1; i++) {
      const [p1, t1] = puntos[i];
      const [p2, t2] = puntos[i + 1];
      if (psi >= p1 && psi <= p2) {
        tempC = t1 + ((psi - p1) / (p2 - p1)) * (t2 - t1);
        break;
      }
    }
  }

  ultimaTempSatCalculada = parseFloat(tempC.toFixed(1));
  let alertaCongelamiento = tempC < 0
    ? "<br>⚠️ <strong>Alerta:</strong> Evaporación bajo 0 °C (riesgo de congelamiento en serpentín)."
    : "";

  resDiv.innerHTML = `<strong>Temperatura de saturación (${gas}):</strong> ${ultimaTempSatCalculada} °C ${alertaCongelamiento}`;
}

function pasarTemperaturaASH() {
  document.getElementById("frigo-tipo").value = "SH";
  document.getElementById("frigo-sat").value = ultimaTempSatCalculada;
  calcularFrigo();
  document.getElementById("card-frigo").scrollIntoView({ behavior: "smooth" });
}

function calcularFrigo() {
  const tipo = document.getElementById("frigo-tipo").value;
  const tSat = parseFloat(document.getElementById("frigo-sat").value);
  const tTub = parseFloat(document.getElementById("frigo-tub").value);
  const resDiv = document.getElementById("resultado-frigo");

  if (isNaN(tSat) || isNaN(tTub)) {
    resDiv.innerHTML = "Ingresa ambas temperaturas.";
    return;
  }

  if (tipo === "SH") {
    const shNum = tTub - tSat;
    const sh = shNum.toFixed(1);
    let estado = "✅ Rango óptimo (5 °C a 8 °C). Carga correcta.";
    if (shNum > 10) estado = "⚠️ SH Alto (> 10 °C): Posible falta de gas u obstrucción.";
    else if (shNum < 3) estado = "⚠️ SH Bajo (< 3 °C): Exceso de gas o evaporador sucio/sin flujo.";

    resDiv.innerHTML = `<strong>Sobrecalentamiento (SH):</strong> ${sh} °C<br>${estado}`;
  } else {
    const scNum = tSat - tTub;
    const sc = scNum.toFixed(1);
    let estado = "✅ Rango óptimo (4 °C a 7 °C).";
    if (scNum > 9) estado = "⚠️ SC Alto (> 9 °C): Sobrecarga de gas u obstrucción en línea líquida.";
    else if (scNum < 3) estado = "⚠️ SC Bajo (< 3 °C): Falta de refrigerante.";

    resDiv.innerHTML = `<strong>Subenfriamiento (SC):</strong> ${sc} °C<br>${estado}`;
  }
}

function calcularNTC() {
  const r25 = parseFloat(document.getElementById("ntc-nominal").value);
  const tempC = parseFloat(document.getElementById("ntc-temp").value);
  const resDiv = document.getElementById("resultado-ntc");

  if (isNaN(tempC)) {
    resDiv.innerHTML = "Ingresa una temperatura válida.";
    return;
  }

  const beta = 3950;
  const t25 = 298.15;
  const tK = tempC + 273.15;
  const resistencia = r25 * Math.exp(beta * ((1 / tK) - (1 / t25)));

  const min = (resistencia * 0.95).toFixed(2);
  const max = (resistencia * 1.05).toFixed(2);

  resDiv.innerHTML = `<strong>Resistencia esperada:</strong> ${resistencia.toFixed(2)} kΩ<br><strong>Rango aceptable (±5%):</strong> ${min} kΩ – ${max} kΩ`;
}

function calcularAmperaje() {
  const btu = parseInt(document.getElementById("amp-btu").value);
  const volt = parseInt(document.getElementById("amp-volt").value);
  const medido = parseFloat(document.getElementById("amp-medido").value);
  const resDiv = document.getElementById("resultado-amp");

  const wattsMap = { 12000: 1150, 18000: 1750, 24000: 2350 };
  const nominalNum = wattsMap[btu] / volt;
  const maxNum = nominalNum * 1.15;

  let diagnostico = "✅ Consumo dentro de rango normal.";
  if (!isNaN(medido)) {
    if (medido > maxNum) diagnostico = "⚠️ Amperaje elevado: Revisa condensador sucio, capacitor débil o exceso de gas.";
    else if (medido < nominalNum * 0.6) diagnostico = "ℹ️ Amperaje bajo: Equipo Inverter modulando baja frecuencia o falta de gas.";
  }

  resDiv.innerHTML = `<strong>Amperaje nominal aprox.:</strong> ${nominalNum.toFixed(1)} A (Máx: ${maxNum.toFixed(1)} A)<br>${diagnostico}`;
}

// 6. COMPARTIR APP Y ACTUALIZACIÓN DE SERVICE WORKER
function compartirApp() {
  const urlApp = window.location.href;
  const texto = "❄️ Te comparto mi Guía de Diagnóstico y Calculadoras para Minisplit:";

  if (navigator.share) {
    navigator.share({
      title: "Guía Diagnóstico Minisplit",
      text: texto,
      url: urlApp
    }).catch(() => {});
  } else {
    const waHost = "api.whatsapp" + ".com/send?text=";
    window.open("https://" + waHost + encodeURIComponent(texto + " " + urlApp), "_blank");
  }
}


function aplicarActualizacion() {
  if (nuevoWorkerEsperando) {
    nuevoWorkerEsperando.postMessage({ action: "skipWaiting" });
  }
  window.location.reload();
}

// INICIALIZAR TODO AL CARGAR
window.addEventListener("DOMContentLoaded", () => {
  filtrarVideos();
  renderizarChecklist();
  filtrarCodigos();
  filtrarInverter();
  calcularPT();
  calcularFrigo();
  calcularNTC();
  calcularAmperaje();

  const avisoOffline = document.getElementById("aviso-offline");
  function actualizarEstadoRed() {
    avisoOffline.style.display = navigator.onLine ? "none" : "block";
  }
  window.addEventListener("online", actualizarEstadoRed);
  window.addEventListener("offline", actualizarEstadoRed);
  actualizarEstadoRed();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").then(reg => {
      reg.addEventListener("updatefound", () => {
        nuevoWorkerEsperando = reg.installing;
        nuevoWorkerEsperando.addEventListener("statechange", () => {
          if (nuevoWorkerEsperando.state === "installed" && navigator.serviceWorker.controller) {
            document.getElementById("banner-update").style.display = "block";
          }
        });
      });
    }).catch(err => console.log("SW error:", err));
  }
});

