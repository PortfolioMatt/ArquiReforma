# ArquiReforma

Landing page moderna para una empresa de arquitectura y reformas. Desarrollada con React, TypeScript, Tailwind CSS y Vite. Puede visitar el sitio desplegado en [arquireforma.netlify.app](arquireforma.netlify.app)

## 📋 Descripción

ArquiReforma es una aplicación web de una sola página (SPA) que presenta los servicios de una empresa especializada en reformas integrales, diseño interior y soluciones arquitectónicas. El sitio incluye animaciones suaves al hacer scroll, un diseño responsive y una interfaz de usuario moderna.

## ✨ Características

- **Diseño Responsive**: Adaptado para móviles, tablets y escritorio
- **Animaciones de Scroll**: Efectos visuales al desplazarse por la página
- **Secciones Completas**:
  - Hero con llamada a la acción
  - Servicios ofrecidos
  - Portafolio de proyectos
  - Sección "Sobre Nosotros"
  - Formulario de contacto
- **Optimizado para SEO**
- **Rendimiento óptimo** con Vite

## 🛠️ Tecnologías

- **React 18.3.1** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite 5.4.2** - Build tool y dev server
- **Tailwind CSS 3.4.1** - Framework de CSS
- **Lucide React** - Iconos
- **React Intersection Observer** - Detección de scroll para animaciones

## 📦 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 16 o superior)
- **npm** o **yarn**

## 🚀 Instalación y Configuración Local

Sigue estos pasos para levantar el proyecto localmente:

### 1. Clonar el repositorio

```bash
git clone https://github.com/MattArias2226/ArquiReforma.git
cd ArquiReforma
```

### 2. Instalar dependencias

```bash
npm install
```

o si usas yarn:

```bash
yarn install
```

### 3. Iniciar el servidor de desarrollo

```bash
npm run dev
```

o con yarn:

```bash
yarn dev
```

El servidor se iniciará en `http://localhost:5173` por defecto. La aplicación se recargará automáticamente cuando hagas cambios en el código.

## 📜 Scripts Disponibles

- **`npm run dev`** - Inicia el servidor de desarrollo
- **`npm run build`** - Compila el proyecto para producción
- **`npm run preview`** - Previsualiza la build de producción localmente
- **`npm run lint`** - Ejecuta ESLint para verificar el código

## 📁 Estructura del Proyecto

```
ArquiReforma/
├── src/
│   ├── components/         # Componentes de React
│   │   ├── Header.tsx      # Barra de navegación
│   │   ├── Hero.tsx        # Sección principal
│   │   ├── Services.tsx    # Servicios ofrecidos
│   │   ├── Portfolio.tsx   # Proyectos realizados
│   │   ├── About.tsx       # Sobre nosotros
│   │   ├── Contact.tsx     # Formulario de contacto
│   │   └── Footer.tsx      # Pie de página
│   ├── hooks/              # Hooks personalizados
│   │   └── useScrollAnimation.ts
│   ├── App.tsx             # Componente principal
│   ├── main.tsx            # Punto de entrada
│   └── index.css           # Estilos globales
├── public/                 # Archivos estáticos
├── index.html              # HTML principal
├── package.json            # Dependencias y scripts
├── vite.config.ts          # Configuración de Vite
├── tailwind.config.js      # Configuración de Tailwind
├── tsconfig.json           # Configuración de TypeScript
└── README.md               # Este archivo
```

## 🎨 Personalización

### Modificar colores

Los colores principales se pueden modificar en `tailwind.config.js` o directamente en los componentes usando las clases de Tailwind.

### Agregar nuevas secciones

1. Crea un nuevo componente en `src/components/`
2. Impórtalo en `src/App.tsx`
3. Agrégalo dentro del elemento `<main>`

### Modificar el contenido

El contenido de cada sección se encuentra en sus respectivos componentes dentro de `src/components/`. Simplemente edita el texto, imágenes o estructura según tus necesidades.

## 🚀 Despliegue

### Build para producción

```bash
npm run build
```

Esto generará una carpeta `dist/` con los archivos optimizados listos para desplegar.

### Plataformas recomendadas

- **Vercel**: Conexión directa con GitHub, despliegue automático
- **Netlify**: Drag & drop o conexión con Git
- **GitHub Pages**: Ideal para proyectos estáticos
- **Railway**: Para aplicaciones full-stack

## 📝 Licencia

Este proyecto está bajo la Licencia MIT.

## 👤 Autor

**MattArias2226**

- GitHub: [@MattArias2226](https://github.com/MattArias2226)

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---
