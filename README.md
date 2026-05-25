# 🏛️ Mediación SaaS — Sistema de Gestión para Centros de Mediación Municipal

> Plataforma SaaS multi-tenant para la gestión integral de Centros de Mediación de la Provincia de Salta. Desarrollada de forma independiente y actualmente en proceso de negociación con el Gobierno de la Provincia de Salta.

**[→ Ver demo en vivo](https://mediacion-saas-demo.vercel.app/demo/dashboard)**

---

## ¿Qué es?

Un sistema de gestión diseñado para los Centros de Mediación Municipal de la Provincia de Salta. Permite que cada municipio opere su propio centro de forma aislada y segura (multi-tenant), con un panel centralizado para el administrador provincial.

Resuelve un problema real: los centros de mediación gestionaban expedientes, audiencias y notificaciones en papel o planillas. Este sistema digitaliza todo el flujo.

---

## Funcionalidades principales

### 📁 Gestión de expedientes
- Alta, seguimiento y cierre de expedientes por caso (ej: `EXP-2026-001`)
- Registro de partes intervinientes
- Adjunto de documentación por expediente
- Historial completo de movimientos

### 📅 Calendario de audiencias
- Programación y reprogramación de audiencias por expediente
- Vista mensual con todas las audiencias del centro
- Control de feriados provinciales y locales
- Alertas de próximas audiencias en el dashboard

### 🏢 Multi-tenant por municipio
- Cada municipio opera su propio Centro de Mediación de forma aislada
- Row Level Security (RLS) en Supabase: ningún centro ve datos de otro
- Un administrador provincial puede ver todos los centros desde un panel unificado
- Alta y baja de centros sin afectar a los demás

### 👥 Gestión de personal y roles
- Roles diferenciados: Propietario / Administrador / Mediador
- Invitación de usuarios por email con asignación de rol
- Control de acceso por centro

### 📊 Dashboard y actividad
- Métricas en tiempo real: expedientes activos, audiencias del mes, usuarios
- Log de actividad completo: quién hizo qué y cuándo
- Vista de últimos expedientes y próximas audiencias

---

## Stack técnico

| Capa | Tecnología |
|------|-----------|
| Frontend | Next.js 14 (App Router), TypeScript |
| Estilos | Tailwind CSS |
| Backend / DB | Supabase (PostgreSQL) |
| Auth | Supabase Auth con RLS |
| Deploy | Vercel |

---

## Arquitectura multi-tenant

Cada registro en la base de datos pertenece a un `centro_id`. Las políticas de Row Level Security de Supabase garantizan que cada usuario autenticado solo accede a los datos de su propio centro. El administrador provincial tiene una política diferenciada que le permite leer todos los centros.

```
Usuario autenticado
    └── centro_id (tenant)
            ├── expedientes
            ├── audiencias
            ├── personal
            └── documentos
```

---

## Demo

La demo es pública y accesible sin registro. Los datos son ficticios.

**[→ Abrir demo](https://mediacion-saas-demo.vercel.app/demo/dashboard)**

Secciones disponibles:
- `/demo/dashboard` — Panel de control general
- `/demo/expedientes` — Listado y gestión de expedientes
- `/demo/calendario` — Calendario de audiencias
- `/demo/centros` — Centros municipales activos
- `/demo/admin` — Gestión de personal y roles
- `/demo/logs` — Log de actividad del sistema
- `/demo/feriados` — Gestión de feriados

---

## Estado del proyecto

- ✅ MVP en producción (sistema real, no demo)
- ✅ Demo pública disponible
- 🔄 En proceso de negociación con el Gobierno de la Provincia de Salta
- 🔒 Código fuente en repositorio privado por confidencialidad durante la negociación

---

## Autor

**Andrés Nicolás Haitit** — Desarrollador Full Stack  
Salta, Argentina · Disponible para trabajo remoto

[LinkedIn](https://www.linkedin.com/in/andrés-haitit) · [GitHub](https://github.com/andreshaitit) · [andreshaitit99@gmail.com](mailto:andreshaitit99@gmail.com)
