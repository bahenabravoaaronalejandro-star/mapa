Atlas Social de México · Mapa Interactivo

Mapa web interactivo con datos abiertos de México que permite visualizar y comparar indicadores sociales por entidad federativa, junto con la ubicación de universidades y hospitales.

Autor

Aaron Alejandro Bahena Bravo Carrera: Ingeniería en Sistemas Computacionales

Objetivo

Desarrollar un mapa web interactivo de México con Leaflet y datos abiertos en GeoJSON que permita visualizar y comparar la población, la pobreza y la escolaridad por estado (2020 y 2024), junto con la ubicación de universidades y hospitales, para identificar brechas regionales entre el norte, el centro y el sur del país.

Características
Mapa coroplético de los 32 estados con una escala de color distinta para cada indicador.
Selector de indicador: población (millones), pobreza (%) y escolaridad (años).
Selector de año: 2020 y 2024.
Capa de universidades y hospitales con agrupamiento (clusters) y marcadores diferenciados.
Ficha de detalle al seleccionar un estado, con su clave y su cambio respecto a 2020.
Ranking Top 5 según el indicador y el año elegidos.
Leyenda dinámica y diseño adaptable a pantallas pequeñas.
Tecnologías
HTML5, CSS3 y JavaScript
Leaflet 1.9.4
Leaflet.markercluster 1.5.3
GeoJSON de estados de México
Mapa base de OpenStreetMap / CARTO
Estructura del proyecto
├── index.html   # Estructura de la página
├── mapa.css     # Estilos
├── mapa.js      # Lógica del mapa y datos
└── README.md

Cómo ejecutarlo
Clona el repositorio:
bash
git clone https://github.com/<tu-usuario>/<tu-repositorio>.git
Abre la carpeta del proyecto.


Proyecto académico con fines educativos.
