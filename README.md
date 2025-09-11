# Signal-watcher-frontend

## 🚀 Descripción
Este proyecto corresponde a la configuración y desarrollo del **frontend** para _Signal Watcher_.  
Está construido con **Next.js** y utiliza **ESLint** para garantizar calidad y consistencia en el código.

## 📦 Requisitos previos
- Node.js >= 18
- npm >= 9

## ⚙️ Instalación
```bash
git clone <url-del-repo>
cd signal-watcher-frontend
npm install
```

## ▶️ Uso
### Entorno de desarrollo
```bash
npm run dev
```

### Construcción para producción
```bash
npm run build
```

### Iniciar en producción
```bash
npm run start
```

### Linter (ESLint)
```bash
npm run lint
```

## 🛠️ Configuración incluida
- **Next.js** como framework principal.
- **TypeScript** para tipado estático.
- **ESLint** para estandarización del código.
- **PostCSS** para estilos.

## 📂 Estructura del proyecto
```
.
├── app/                # Código principal de la aplicación
├── public/             # Archivos estáticos
├── eslint.config.mjs   # Configuración de ESLint
├── tsconfig.json       # Configuración de TypeScript
├── next.config.ts      # Configuración de Next.js
├── postcss.config.mjs  # Configuración de PostCSS
├── docker-compose.yml  # Orquestación con Docker
├── Dockerfile          # Imagen del contenedor
└── package.json        # Dependencias y scripts
```

## 🐳 Docker
Construir y correr con Docker:
```bash
docker build -t signal-watcher-frontend .
docker-compose up
```

## 🤝 Contribución
1. Haz un fork del repositorio.
2. Crea una rama para tu feature/bugfix.
3. Abre un Pull Request.

## 📄 Licencia
Este proyecto se distribuye bajo la licencia MIT.
