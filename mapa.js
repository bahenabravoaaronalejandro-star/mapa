// ===== Configuración de indicadores =====
const INDICADORES = {
  poblacion: {
    nombre: 'Población',
    unidad: 'millones',
    cortes: [3, 6, 10],
    paleta: ['#e0f2fe', '#7dd3fc', '#0ea5e9', '#075985'],
    texto: v => `${v.toFixed(2)} M`,
    mayorEsPeor: false
  },
  pobreza: {
    nombre: 'Pobreza',
    unidad: '%',
    cortes: [25, 40, 55],
    paleta: ['#fef3c7', '#fdba74', '#f97316', '#9a3412'],
    texto: v => `${v.toFixed(1)} %`,
    mayorEsPeor: true
  },
  escolaridad: {
    nombre: 'Escolaridad',
    unidad: 'años',
    cortes: [9.0, 9.8, 10.5],
    paleta: ['#ede9fe', '#c4b5fd', '#8b5cf6', '#5b21b6'],
    texto: v => `${v.toFixed(1)} años`,
    mayorEsPeor: false
  }
};

// ===== Datos: [clave, pob2020, pob2024, pob%2020, pob%2024, esc2020, esc2024] =====
const TABLA = {
  "Aguascalientes": ["01", 1.43, 1.51, 27.6, 23.8, 10.3, 10.6],
  "Baja California": ["02", 3.77, 3.98, 22.5, 13.4, 10.2, 10.5],
  "Baja California Sur": ["03", 0.80, 0.88, 27.6, 13.3, 10.3, 10.6],
  "Campeche": ["04", 0.93, 0.97, 50.5, 45.1, 9.6, 9.9],
  "Coahuila": ["05", 3.15, 3.31, 25.6, 18.2, 10.4, 10.7],
  "Colima": ["06", 0.73, 0.77, 26.7, 20.5, 10.0, 10.3],
  "Chiapas": ["07", 5.54, 5.82, 75.5, 67.4, 7.8, 8.1],
  "Chihuahua": ["08", 3.74, 3.91, 25.3, 17.6, 10.0, 10.3],
  "Ciudad de México": ["09", 9.21, 9.35, 32.6, 24.0, 11.5, 11.8],
  "Durango": ["10", 1.83, 1.91, 38.7, 34.3, 9.7, 10.0],
  "Guanajuato": ["11", 6.17, 6.42, 42.7, 33.0, 9.0, 9.4],
  "Guerrero": ["12", 3.54, 3.63, 66.4, 60.4, 8.4, 8.7],
  "Hidalgo": ["13", 3.08, 3.22, 50.8, 41.0, 9.4, 9.7],
  "Jalisco": ["14", 8.35, 8.73, 31.4, 21.8, 9.9, 10.2],
  "México": ["15", 16.99, 17.65, 48.9, 42.9, 10.1, 10.4],
  "Michoacán": ["16", 4.75, 4.92, 44.5, 41.7, 8.6, 8.9],
  "Morelos": ["17", 1.97, 2.05, 50.9, 41.1, 9.8, 10.1],
  "Nayarit": ["18", 1.24, 1.30, 30.4, 29.3, 9.7, 10.0],
  "Nuevo León": ["19", 5.78, 6.18, 24.3, 16.0, 10.7, 11.0],
  "Oaxaca": ["20", 4.13, 4.25, 61.7, 58.4, 8.1, 8.4],
  "Puebla": ["21", 6.58, 6.84, 62.4, 54.0, 9.2, 9.5],
  "Querétaro": ["22", 2.37, 2.55, 31.3, 21.7, 10.5, 10.8],
  "Quintana Roo": ["23", 1.86, 2.04, 47.5, 27.0, 10.2, 10.5],
  "San Luis Potosí": ["24", 2.82, 2.93, 42.8, 35.5, 9.6, 9.9],
  "Sinaloa": ["25", 3.03, 3.14, 28.1, 21.6, 10.2, 10.5],
  "Sonora": ["26", 2.94, 3.07, 29.9, 21.7, 10.4, 10.7],
  "Tabasco": ["27", 2.40, 2.48, 54.5, 46.5, 9.7, 10.0],
  "Tamaulipas": ["28", 3.53, 3.65, 34.9, 26.8, 10.1, 10.4],
  "Tlaxcala": ["29", 1.34, 1.40, 59.3, 52.5, 9.8, 10.1],
  "Veracruz": ["30", 8.06, 8.22, 58.6, 51.7, 8.7, 9.0],
  "Yucatán": ["31", 2.32, 2.44, 49.5, 38.8, 9.6, 9.9],
  "Zacatecas": ["32", 1.62, 1.67, 45.8, 44.2, 9.2, 9.5]
};

const COLUMNA = { poblacion: 1, pobreza: 3, escolaridad: 5 };

function leerValor(estado, indicador, anio) {
  const fila = TABLA[estado];
  if (!fila) return null;
  return fila[COLUMNA[indicador] + (anio === '2024' ? 1 : 0)];
}

// ===== Puntos de interés =====
const LUGARES = [
  ['ITSLP', 'universidad', 22.0967, -100.8925],
  ['UASLP', 'universidad', 22.1446, -101.0147],
  ['Hospital Central SLP', 'hospital', 22.1419, -101.0036],
  ['UNAM', 'universidad', 19.3322, -99.1870],
  ['IPN Zacatenco', 'universidad', 19.5045, -99.1469],
  ['Hospital General de México', 'hospital', 19.4133, -99.1528],
  ['UANL', 'universidad', 25.7250, -100.3134],
  ['Hospital Universitario MTY', 'hospital', 25.6897, -100.3489],
  ['UdeG', 'universidad', 20.6748, -103.3592],
  ['Hospital Civil Guadalajara', 'hospital', 20.6869, -103.3414]
];

// ===== Estado de la aplicación =====
const estado = {
  indicador: 'poblacion',
  anio: '2024',
  geo: null,
  capa: null,
  seleccionado: null
};

// ===== Mapa base =====
const mapa = L.map('lienzo', { zoomControl: false }).setView([23.6, -102.5], 5);
L.control.zoom({ position: 'topright' }).addTo(mapa);

L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; OpenStreetMap &copy; CARTO',
  maxZoom: 18
}).addTo(mapa);

// ===== Utilidades =====
function limpiarNombre(n) {
  if (n.includes('Coahuila')) return 'Coahuila';
  if (n.includes('Michoac')) return 'Michoacán';
  if (n.includes('Veracruz')) return 'Veracruz';
  if (n === 'Distrito Federal') return 'Ciudad de México';
  return n;
}

function colorDe(valor) {
  const { cortes, paleta } = INDICADORES[estado.indicador];
  const pos = cortes.findIndex(c => valor <= c);
  return paleta[pos === -1 ? paleta.length - 1 : pos];
}

// ===== Leyenda =====
const leyenda = L.control({ position: 'bottomright' });
leyenda.onAdd = () => {
  const caja = L.DomUtil.create('div', 'caja-leyenda');
  caja.id = 'caja-leyenda';
  return caja;
};
leyenda.addTo(mapa);

function pintarLeyenda() {
  const cfg = INDICADORES[estado.indicador];
  const { cortes, paleta, unidad } = cfg;
  const etiquetas = [
    `≤ ${cortes[0]}`,
    `${cortes[0]} – ${cortes[1]}`,
    `${cortes[1]} – ${cortes[2]}`,
    `> ${cortes[2]}`
  ];
  const filas = paleta
    .map((c, i) => `<div><span class="muestra" style="background:${c}"></span>${etiquetas[i]} ${unidad}</div>`)
    .join('');
  document.getElementById('caja-leyenda').innerHTML =
    `<strong>${cfg.nombre} · ${estado.anio}</strong>${filas}`;
}

// ===== Ranking lateral =====
function pintarRanking() {
  const cfg = INDICADORES[estado.indicador];
  const orden = Object.keys(TABLA)
    .map(n => ({ n, v: leerValor(n, estado.indicador, estado.anio) }))
    .sort((a, b) => b.v - a.v)
    .slice(0, 5);

  document.getElementById('titulo-ranking').textContent =
    `Top 5 · ${cfg.nombre} (${estado.anio})`;

  const lista = document.getElementById('ranking');
  lista.innerHTML = '';
  orden.forEach(({ n, v }) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${n}</span><span>${cfg.texto(v)}</span>`;
    li.addEventListener('click', () => mostrarFicha(n));
    lista.appendChild(li);
  });
}

// ===== Ficha del estado =====
function mostrarFicha(nombre) {
  const fila = TABLA[nombre];
  if (!fila) return;
  estado.seleccionado = nombre;

  const a = estado.anio;
  const cambio = (ind) => {
    const d = leerValor(nombre, ind, '2024') - leerValor(nombre, ind, '2020');
    return `${d >= 0 ? '+' : ''}${d.toFixed(2)} vs 2020`;
  };

  const ficha = document.getElementById('ficha');
  ficha.classList.remove('vacia');
  ficha.innerHTML = `
    <h4>${nombre}</h4>
    <div class="clave">Clave INEGI ${fila[0]} · datos ${a}</div>
    ${['poblacion', 'pobreza', 'escolaridad'].map(ind => `
      <div class="metrica">
        <span>${INDICADORES[ind].nombre}</span>
        <span><b>${INDICADORES[ind].texto(leerValor(nombre, ind, a))}</b>${a === '2024' ? `<small>${cambio(ind)}</small>` : ''}</span>
      </div>`).join('')}
  `;
}

// ===== Capa de estados =====
function estilo(feature) {
  const n = limpiarNombre(feature.properties.name);
  const v = leerValor(n, estado.indicador, estado.anio);
  return {
    fillColor: v === null ? '#e5e7eb' : colorDe(v),
    fillOpacity: 0.88,
    color: '#ffffff',
    weight: 1.2
  };
}

function enlazarEventos(feature, layer) {
  const n = limpiarNombre(feature.properties.name);
  if (!TABLA[n]) return;

  layer.bindTooltip(() => {
    const v = leerValor(n, estado.indicador, estado.anio);
    return `<b>${n}</b><br>${INDICADORES[estado.indicador].texto(v)}`;
  }, { sticky: true });

  layer.on({
    mouseover: e => {
      e.target.setStyle({ weight: 3, color: '#f59e0b' });
      e.target.bringToFront();
    },
    mouseout: e => estado.capa.resetStyle(e.target),
    click: () => mostrarFicha(n)
  });
}

function renderizar() {
  if (estado.capa) mapa.removeLayer(estado.capa);
  estado.capa = L.geoJSON(estado.geo, { style: estilo, onEachFeature: enlazarEventos }).addTo(mapa);
  pintarLeyenda();
  pintarRanking();
  if (estado.seleccionado) mostrarFicha(estado.seleccionado);
}

fetch('https://raw.githubusercontent.com/angelnmara/geojson/master/mexicoHigh.json')
  .then(r => r.json())
  .then(json => {
    estado.geo = json;
    renderizar();
  })
  .catch(() => {
    document.getElementById('ficha').textContent = 'No se pudo cargar el GeoJSON.';
  });

// ===== Marcadores agrupados =====
const grupo = L.markerClusterGroup({ showCoverageOnHover: false });

LUGARES.forEach(([nombre, tipo, lat, lng]) => {
  const icono = L.divIcon({ className: '', html: `<div class="pin ${tipo}"></div>`, iconSize: [16, 16] });
  const etiqueta = tipo === 'universidad' ? 'Universidad' : 'Hospital';
  grupo.addLayer(L.marker([lat, lng], { icon: icono }).bindPopup(`<b>${nombre}</b><br>${etiqueta}`));
});
mapa.addLayer(grupo);

// ===== Controles =====
function activarGrupoBotones(idGrupo, alCambiar) {
  const contenedor = document.getElementById(idGrupo);
  contenedor.addEventListener('click', ev => {
    const btn = ev.target.closest('.seg');
    if (!btn) return;
    contenedor.querySelectorAll('.seg').forEach(b => b.classList.remove('activo'));
    btn.classList.add('activo');
    alCambiar(btn.dataset.valor);
    if (estado.geo) renderizar();
  });
}

activarGrupoBotones('grupo-indicador', v => { estado.indicador = v; });
activarGrupoBotones('grupo-anio', v => { estado.anio = v; });

document.getElementById('chk-puntos').addEventListener('change', ev => {
  ev.target.checked ? mapa.addLayer(grupo) : mapa.removeLayer(grupo);
});