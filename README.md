# Star Trek Chatbot — Ten Forward

# https://proyecto-m3martincocchinan.vercel.app/

Un chatbot interactivo con temática de *Star Trek* (Ten Forward) desarrollado con Vite, Express y la API de Groq. Cuenta con un diseño *mobile-first* inspirado en la estética del espacio profundo y está preparado para desplegarse fácilmente en Vercel.

## Características

* **Interfaz SPA**: Navegación fluida sin recargas con vistas de Inicio (`/`), Chat (`/chat`), Acerca de (`/about`) y página 404.
* **Diseño Responsivo (*Mobile-first*)**: Adaptado para dispositivos móviles (`< 768px`), tablets (`768px - 1023px`) y escritorio (`>= 1024px`) utilizando Flexbox y CSS Grid.
* **Experiencia de Chat**: Panel interactivo con avatar/anfitrión, sugerencias rápidas (*prompts*), indicador de estado y manejo visual de errores.
* **API integrada**: Backend ligero con Express montado como middleware en `/api` durante el desarrollo y la vista previa de Vite.
* **Integración con IA**: Conectado al SDK oficial de Groq (`groq-sdk`) para generar respuestas rápidas.
* **Accesibilidad**: Soporte para `prefers-reduced-motion` y estilos de enfoque visibles (`:focus-visible`).

## Estructura del proyecto

```text
├── index.html          # Punto de entrada HTML (SPA)
├── styles.css          # Estilos globales mobile-first y temas
├── vite.config.js      # Configuración de Vite y middleware de Express (/api)
├── vercel.json         # Reglas de enrutamiento para despliegue en Vercel
├── package.json        # Dependencias y scripts del proyecto
├── server/
│   └── chat.routes.js  # Rutas de la API del chatbot
└── src/
    └── main.js         # Lógica del frontend y enrutamiento de vistas
```

## Tecnologías

* **Frontend**: HTML5, CSS3, JavaScript (ES Modules)
* **Bundler / Dev Server**: Vite 8
* **Backend**: Express 5
* **IA**: `groq-sdk`
* **Variables de entorno**: `dotenv`
* **Testing**: Vitest 5
* **Despliegue**: Vercel (`vercel.json`)

## Requisitos previos

* [Node.js](https://nodejs.org/) (v20.19+ o v22.12+ recomendado)
* [npm](https://www.npmjs.com/)
* Una clave de API de [Groq](https://console.groq.com/)

## Instalación y uso

1. Clona el repositorio:
   ```bash
   git clone <url-del-repositorio>
   cd <nombre-del-proyecto>
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Configura tus variables de entorno creando un archivo `.env` en la raíz del proyecto:
   ```env
   GROQ_API_KEY=tu_api_key_aqui
   ```

4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

5. Abre la URL que te muestra Vite en la terminal (por defecto `http://localhost:5173`).

## Scripts disponibles

* `npm run dev`: Inicia el servidor de desarrollo con Vite y monta la API en `/api`.
* `npm run build`: Compila el proyecto para producción en la carpeta `dist/`.
* `npm run preview`: Previsualiza la compilación de producción junto con el middleware de la API.
* `npm test`: Ejecuta las pruebas con Vitest.

## Despliegue en Vercel

El proyecto incluye un archivo `vercel.json` configurado para redirigir todas las rutas que no sean `/api/*` hacia `index.html`, asegurando que el enrutamiento SPA del frontend funcione correctamente:

```json
{
    "$schema": "https://openapi.vercel.sh/vercel.json",
    "rewrites": [
        { "source": "/((?!api/).*)", "destination": "/index.html" }
    ]
}
```

Asegúrate de agregar la variable `GROQ_API_KEY` (y cualquier otra necesaria) en la configuración de **Environment Variables** de tu proyecto en Vercel antes de desplegar.

