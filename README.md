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
│   ├── fastForexService.js       # Configuración de Axios y llamadas a la API
│   └── fastForexService.test.js  # Pruebas unitarias del servicio
├── components/
│   ├── Converter.jsx             # Componente de conversión en tiempo real
│   ├── Converter.test.jsx        # Pruebas de UI del conversor
│   └── HistoricalChart.jsx       # Gráfico de fluctuación de los últimos 7 días
├── App.jsx                       # Componente principal que maneja los estados (Lifting State Up)
├── App.test.jsx                  # Prueba de integración principal
├── main.jsx                      # Punto de entrada de la app React
└── index.css                     # Estilos globales y tema oscuro/claro
```


### 5. 🧪 Entorno de Pruebas (Testing)
El proyecto cuenta con un entorno robusto de pruebas automatizadas configurado para ejecutarse en Node.js, simulando el comportamiento del navegador.

#### Librerías Utilizadas

1. Jest: Framework principal de pruebas (Test Runner). Proporciona el entorno de aserciones (expect), la estructura funcional (describe, it) y las utilidades esenciales para crear "mocks" (simulaciones) de funciones externas.
2. React Testing Library (RTL): Ecosistema de herramientas (@testing-library/react, @testing-library/jest-dom, @testing-library/user-event) diseñado para probar componentes de React desde la perspectiva del usuario. En lugar de probar la lógica interna (detalles de implementación), busca interactuar con el DOM emulando a un humano.
3. Babel & Plugins: Herramientas de transpilación (babel-jest, babel-plugin-transform-vite-meta-env). Dado que el proyecto usa Vite (ES Modules), Babel traduce la sintaxis moderna de JavaScript, el JSX y las variables de entorno (import.meta.env) a un formato que Jest (basado en CommonJS) pueda interpretar correctamente al vuelo.

#### Cómo Ejecutar las Pruebas
Para correr la suite completa de pruebas unitarias y de interfaz, asegúrate de haber instalado todas las dependencias y ejecuta el siguiente comando en la raíz del proyecto:

```bash
npm run test
```

### 6. 📄 Descripción de las Pruebas
1. Pruebas Unitarias (Servicios de Red)
    Archivo principal: src/api/fastForexService.test.js
    
    Estas pruebas aíslan la lógica de conexión con el backend de FastForex. Para evitar consumir la cuota gratuita de la API durante cada prueba, se realiza un "mock" del cliente Axios.
    
    Caso de Éxito: Verifica que el código invoque la URL correcta con los parámetros requeridos (moneda base y destino) y sea capaz de retornar adecuadamente la estructura de datos que procesa de la respuesta falsa.
    
    Caso de Error: Simula un fallo de red o un código de rechazo del servidor (ej. límite de peticiones excedido). Esto garantiza que el bloque try/catch implementado sea efectivo y la aplicación atrape la excepción en lugar de crashear abruptamente.

2. Pruebas de Interfaz (Componentes UI)
    Archivo principal: src/components/Converter.test.jsx
    Estas pruebas validan el comportamiento visual y la correcta interacción humana con el componente de conversión.
    
    Renderizado Inicial: 
    
    Comprueba que al inyectar el componente en el DOM virtual, existan todos los campos vitales accesibles (inputs numéricos, menús desplegables) y que su estado por defecto sea el esperado.
    
    Simulación Dinámica (User Event): Utiliza la librería userEvent para emular a un humano borrando datos y tecleando en tiempo real. Mediante la función asíncrona waitFor, la prueba verifica que el componente respete el mecanismo de "Debounce" (retraso de 500ms para no saturar la red) y que, al finalizar el lapso, el resultado numérico en la pantalla se actualice correctamente basado en el mock de la tasa de cambio.