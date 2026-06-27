# 🇻🇪 TasaVES

Aplicación web de una sola página (SPA) construida con React y Vite. Su objetivo principal es manejar tasas de cambio, conversiones en tiempo real y visualización de datos históricos (30 días) teniendo como foco principal el Bolívar Venezolano (VES) y utilizando la API de [FastForex](https://www.fastforex.io).

## 📋 Requisitos Previos

Asegúrate de tener instalados en tu sistema:
- [Node.js](https://nodejs.org/) (Versión 16 o superior)
- Un gestor de paquetes como `npm` (viene con Node.js), `yarn` o `pnpm`

---

## 🚀 Guía de Inicio Rápido

Sigue estos pasos para configurar y levantar el proyecto en tu entorno local.

### 1. Obtener la API Key de FastForex

Para que la aplicación pueda consultar las tasas de cambio, necesitas una clave de acceso (API Key) gratuita:

1. Ve a [https://www.fastforex.io](https://www.fastforex.io).
2. Haz clic en el botón **"Get Started"** o **"Sign Up"**.
3. Completa el formulario de registro y verifica tu correo electrónico si es necesario.
4. Inicia sesión en tu panel de control (Dashboard).
5. Copia tu **API Key** (suele ser una cadena alfanumérica larga).

### 2. Configurar Variables de Entorno

Vite requiere que las variables de entorno personalizadas comiencen con el prefijo `VITE_`.

1. En la raíz del proyecto (al mismo nivel que los archivos `package.json` y `vite.config.js`), crea un archivo vacío llamado **exactamente** `.env`.
2. Abre el archivo `.env` en tu editor de código e inserta la siguiente línea, reemplazando el texto de ejemplo con tu clave real copiada en el paso anterior:

```env
VITE_FASTFOREX_API_KEY=pega_tu_api_key_aqui
```
*(Nota: El archivo `.env` no debe subirse a repositorios públicos por seguridad. Asegúrate de que esté incluido en tu `.gitignore`).*

### 3. Instalar Dependencias

Abre tu terminal, navega hasta la carpeta raíz del proyecto y ejecuta el siguiente comando para descargar las librerías necesarias (como `axios`, `chart.js` y `react-chartjs-2`):

```bash
npm install
```

### 4. Arrancar el Proyecto en Desarrollo

Una vez instaladas las dependencias, levanta el servidor de desarrollo de Vite ejecutando:

```bash
npm run dev
```

En la terminal verás un mensaje indicando que el servidor está corriendo (usualmente en `http://localhost:5173`). Abre esa URL en tu navegador web para ver TasaVES en funcionamiento.

---

## 🛠️ Estructura del Proyecto

```text
src/
├── api/
│   └── fastForexService.js   # Configuración de Axios y llamadas a la API
├── components/
│   ├── Converter.jsx         # Componente de conversión en tiempo real
│   └── HistoricalChart.jsx   # Gráfico de fluctuación de los últimos 30 días
├── App.jsx                   # Componente principal que maneja los estados (Lifting State Up)
├── main.jsx                  # Punto de entrada de la app React
└── index.css                 # Estilos globales
```