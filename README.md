# NOC - Network Operations Center

Sistema de monitoreo de servicios con arquitectura limpia desarrollado en Node.js y TypeScript.

## Descripcion

NOC es una aplicacion de monitoreo que verifica periodicamente la disponibilidad de servicios web, registra logs con diferentes niveles de severidad y permite la persistencia de datos mediante un sistema de archivos.

## Arquitectura

El proyecto implementa **Clean Architecture** con separacion clara de responsabilidades:

```
src/
├── config/          # Configuracion y plugins
├── domain/          # Logica de negocio
│   ├── entities/    # Entidades del dominio
│   ├── datasources/ # Interfaces de fuentes de datos
│   ├── repository/  # Interfaces de repositorios
│   └── use-cases/   # Casos de uso
├── infrastructure/  # Implementaciones concretas
│   └── datasources/
│       └── repositories/
└── presentation/    # Capa de presentacion
    └── cron/        # Servicios de tareas programadas
```

## Tecnologias

- **Node.js** - Entorno de ejecucion
- **TypeScript** - Lenguaje tipado
- **Cron** - Tareas programadas
- **Dotenv** - Variables de entorno
- **Env-var** - Validacion de variables de entorno

## Requisitos

- Node.js 18+
- npm o yarn

## Instalacion

1. Clonar el repositorio:
```bash
git clone <url-del-repositorio>
cd 05-NOC
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:
```bash
cp .env.template .env
```

4. Editar el archivo `.env` con tus valores:
```env
PORT=3000
MAILER_EMAIL=tu-email@ejemplo.com
MAILER_SECRET_KEY=tu-secret-key
```

## Uso

### Desarrollo
```bash
npm run dev
```

### Produccion
```bash
npm run start
```

### Compilar
```bash
npm run build
```

## Funcionalidades

### Sistema de Logs

El sistema genera tres archivos de log:

| Archivo | Contenido |
|---------|-----------|
| `logs/logs-all.log` | Todos los logs |
| `logs/logs-medium.log` | Logs de severidad media y alta |
| `logs/logs-high.log` | Solo logs de severidad alta |

### Niveles de Severidad

- **low**: Informacion general
- **medium**: Advertencias
- **high**: Errores criticos

### Monitoreo de Servicios

El servicio `CheckService` verifica la disponibilidad de URLs mediante tareas cron programadas.

```typescript
// Ejemplo de uso
new CronService().createJob('*/5 * * * * *', () => {
  new CheckService(
    logRepository,
    () => console.log('Servicio disponible'),
    (error) => console.log('Servicio caido')
  ).execute('https://mi-servicio.com');
});
```

### Expresiones Cron

| Expresion | Descripcion |
|-----------|-------------|
| `*/5 * * * * *` | Cada 5 segundos |
| `0 * * * * *` | Cada minuto |
| `0 0 * * * *` | Cada hora |
| `0 0 0 * * *` | Cada dia a medianoche |

## Estructura de Entidades

### LogEntity

```typescript
{
  level: 'low' | 'medium' | 'high',
  message: string,
  origin: string,
  createdAt: Date
}
```

## Extensibilidad

El proyecto esta disenado para ser facilmente extensible:

- **Nuevos DataSources**: Implementar la interfaz `LogDatasource` para agregar bases de datos, APIs, etc.
- **Nuevos Repositorios**: Crear implementaciones de `LogRepository` para diferentes estrategias de persistencia.
- **Nuevos Casos de Uso**: Agregar funcionalidades en `domain/use-cases/`.

## Scripts Disponibles

| Script | Descripcion |
|--------|-------------|
| `npm run dev` | Inicia el servidor en modo desarrollo con hot-reload |
| `npm run build` | Compila TypeScript a JavaScript en `/dist` |
| `npm run start` | Compila y ejecuta en modo produccion |

## Licencia

ISC
