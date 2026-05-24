// Todos los datos son ficticios, generados para la demo

export type Center = {
  id: string; name: string; slug: string; city: string; province: string
  is_active: boolean; created_at: string
  cases_count: number; hearings_count: number; users_count: number
}

export type Case = {
  id: string; case_number: string; title: string; center_id: string; center_name: string
  created_at: string; hearings_count: number; next_hearing: string | null; docs_count: number
}

export type Hearing = {
  id: string; case_id: string; case_number: string; case_title: string
  starts_at: string; ends_at: string; type: 'joint' | 'separate'
  notification_status: 'not_sent' | 'sent' | 'returned' | 'notified_at_hearing'
  center_name: string
}

export type User = {
  id: string; first_name: string; last_name: string; email: string
  role: 'platform_owner' | 'super_admin' | 'center_admin' | 'center_user'
  center_id: string | null; center_name: string | null
  approval_status: 'approved' | 'pending'
}

export type Holiday = {
  id: string; name: string; date: string; center_id: string | null; type: 'national' | 'custom'
}

export type ActivityLog = {
  id: string; user_name: string; action: string; entity_label: string
  center_name: string | null; created_at: string
}

// ─── Centros ───────────────────────────────────────────────────────────────────

export const CENTERS: Center[] = [
  {
    id: 'c1', name: 'Centro Munic. de Mediación', slug: 'guemes',
    city: 'General Güemes', province: 'Salta',
    is_active: true, created_at: '2025-03-15',
    cases_count: 28, hearings_count: 54, users_count: 6,
  },
  {
    id: 'c2', name: 'Centro Munic. de Mediación', slug: 'oran',
    city: 'Orán', province: 'Salta',
    is_active: true, created_at: '2025-07-01',
    cases_count: 12, hearings_count: 21, users_count: 4,
  },
  {
    id: 'c3', name: 'Centro Munic. de Mediación', slug: 'tartagal',
    city: 'Tartagal', province: 'Salta',
    is_active: false, created_at: '2025-11-20',
    cases_count: 7, hearings_count: 9, users_count: 3,
  },
]

// ─── Expedientes ──────────────────────────────────────────────────────────────

export const CASES: Case[] = [
  { id: 'case-1',  case_number: 'EXP-2026-001', title: 'Régimen de visitas — García c/ Molina',          center_id: 'c1', center_name: 'General Güemes', created_at: '2026-01-08', hearings_count: 3, next_hearing: '2026-05-28T10:00:00', docs_count: 2 },
  { id: 'case-2',  case_number: 'EXP-2026-002', title: 'Cobro de alquileres — Fernández c/ López',       center_id: 'c1', center_name: 'General Güemes', created_at: '2026-01-15', hearings_count: 2, next_hearing: '2026-06-03T15:30:00', docs_count: 1 },
  { id: 'case-3',  case_number: 'EXP-2026-003', title: 'Conflicto de medianería — Ruiz c/ Sánchez',     center_id: 'c1', center_name: 'General Güemes', created_at: '2026-01-22', hearings_count: 1, next_hearing: null,                  docs_count: 0 },
  { id: 'case-4',  case_number: 'EXP-2026-004', title: 'División de bienes — Herrera c/ Vargas',        center_id: 'c1', center_name: 'General Güemes', created_at: '2026-02-05', hearings_count: 4, next_hearing: '2026-05-30T11:00:00', docs_count: 3 },
  { id: 'case-5',  case_number: 'EXP-2026-005', title: 'Cuota alimentaria — Díaz c/ Romero',            center_id: 'c1', center_name: 'General Güemes', created_at: '2026-02-18', hearings_count: 2, next_hearing: '2026-06-05T09:30:00', docs_count: 0 },
  { id: 'case-6',  case_number: 'EXP-2026-006', title: 'Daños y perjuicios — Acuña c/ Municipio',       center_id: 'c2', center_name: 'Orán',           created_at: '2026-03-01', hearings_count: 1, next_hearing: '2026-06-10T14:00:00', docs_count: 1 },
  { id: 'case-7',  case_number: 'EXP-2026-007', title: 'Conflicto laboral — Martínez c/ Empresa',       center_id: 'c2', center_name: 'Orán',           created_at: '2026-03-10', hearings_count: 3, next_hearing: null,                  docs_count: 2 },
  { id: 'case-8',  case_number: 'EXP-2026-008', title: 'Tenencia de menores — Flores c/ Cruz',          center_id: 'c2', center_name: 'Orán',           created_at: '2026-03-22', hearings_count: 2, next_hearing: '2026-06-12T10:30:00', docs_count: 0 },
  { id: 'case-9',  case_number: 'EXP-2026-009', title: 'Locación comercial — Torres c/ Inversora SA',   center_id: 'c2', center_name: 'Orán',           created_at: '2026-04-03', hearings_count: 1, next_hearing: null,                  docs_count: 1 },
  { id: 'case-10', case_number: 'EXP-2026-010', title: 'Sucesión — Medina Hnos.',                       center_id: 'c2', center_name: 'Orán',           created_at: '2026-04-15', hearings_count: 2, next_hearing: '2026-05-29T16:00:00', docs_count: 4 },
  { id: 'case-11', case_number: 'EXP-2026-011', title: 'Deuda comercial — Chávez c/ Distribuidora',     center_id: 'c3', center_name: 'Tartagal',       created_at: '2026-04-20', hearings_count: 1, next_hearing: '2026-06-02T09:00:00', docs_count: 0 },
  { id: 'case-12', case_number: 'EXP-2026-012', title: 'Conflicto de propiedad — Ríos c/ Nieto',       center_id: 'c3', center_name: 'Tartagal',       created_at: '2026-04-25', hearings_count: 2, next_hearing: null,                  docs_count: 1 },
  { id: 'case-13', case_number: 'EXP-2026-013', title: 'Alimentos — Guerrero c/ Pardo',                 center_id: 'c1', center_name: 'General Güemes', created_at: '2026-05-02', hearings_count: 1, next_hearing: '2026-06-18T11:30:00', docs_count: 0 },
  { id: 'case-14', case_number: 'EXP-2026-014', title: 'Daños vehiculares — Sosa c/ Seguros XYZ',      center_id: 'c1', center_name: 'General Güemes', created_at: '2026-05-08', hearings_count: 0, next_hearing: null,                  docs_count: 0 },
  { id: 'case-15', case_number: 'EXP-2026-015', title: 'Contrato de obra — Villalba c/ Constructora',   center_id: 'c2', center_name: 'Orán',           created_at: '2026-05-12', hearings_count: 1, next_hearing: '2026-06-20T15:00:00', docs_count: 2 },
]

// ─── Audiencias ───────────────────────────────────────────────────────────────

export const HEARINGS: Hearing[] = [
  // Próximas (desde hoy 2026-05-24)
  { id: 'h1', case_id: 'case-4',  case_number: 'EXP-2026-004', case_title: 'División de bienes — Herrera c/ Vargas',      starts_at: '2026-05-28T09:00:00', ends_at: '2026-05-28T10:00:00', type: 'joint',    notification_status: 'sent',    center_name: 'General Güemes' },
  { id: 'h2', case_id: 'case-1',  case_number: 'EXP-2026-001', case_title: 'Régimen de visitas — García c/ Molina',        starts_at: '2026-05-28T10:00:00', ends_at: '2026-05-28T11:00:00', type: 'joint',    notification_status: 'not_sent', center_name: 'General Güemes' },
  { id: 'h3', case_id: 'case-10', case_number: 'EXP-2026-010', case_title: 'Sucesión — Medina Hnos.',                     starts_at: '2026-05-29T16:00:00', ends_at: '2026-05-29T17:00:00', type: 'separate', notification_status: 'sent',    center_name: 'Orán' },
  { id: 'h4', case_id: 'case-4',  case_number: 'EXP-2026-004', case_title: 'División de bienes — Herrera c/ Vargas',      starts_at: '2026-05-30T11:00:00', ends_at: '2026-05-30T12:00:00', type: 'separate', notification_status: 'not_sent', center_name: 'General Güemes' },
  { id: 'h5', case_id: 'case-11', case_number: 'EXP-2026-011', case_title: 'Deuda comercial — Chávez c/ Distribuidora',  starts_at: '2026-06-02T09:00:00', ends_at: '2026-06-02T10:00:00', type: 'joint',    notification_status: 'not_sent', center_name: 'Tartagal' },
  { id: 'h6', case_id: 'case-2',  case_number: 'EXP-2026-002', case_title: 'Cobro de alquileres — Fernández c/ López',   starts_at: '2026-06-03T15:30:00', ends_at: '2026-06-03T16:30:00', type: 'joint',    notification_status: 'not_sent', center_name: 'General Güemes' },
  { id: 'h7', case_id: 'case-5',  case_number: 'EXP-2026-005', case_title: 'Cuota alimentaria — Díaz c/ Romero',         starts_at: '2026-06-05T09:30:00', ends_at: '2026-06-05T10:30:00', type: 'joint',    notification_status: 'not_sent', center_name: 'General Güemes' },
  { id: 'h8', case_id: 'case-6',  case_number: 'EXP-2026-006', case_title: 'Daños y perjuicios — Acuña c/ Municipio',    starts_at: '2026-06-10T14:00:00', ends_at: '2026-06-10T15:00:00', type: 'joint',    notification_status: 'not_sent', center_name: 'Orán' },
  { id: 'h9', case_id: 'case-8',  case_number: 'EXP-2026-008', case_title: 'Tenencia de menores — Flores c/ Cruz',       starts_at: '2026-06-12T10:30:00', ends_at: '2026-06-12T11:30:00', type: 'joint',    notification_status: 'not_sent', center_name: 'Orán' },
  { id: 'h10',case_id: 'case-13', case_number: 'EXP-2026-013', case_title: 'Alimentos — Guerrero c/ Pardo',              starts_at: '2026-06-18T11:30:00', ends_at: '2026-06-18T12:30:00', type: 'separate', notification_status: 'not_sent', center_name: 'General Güemes' },
  { id: 'h11',case_id: 'case-15', case_number: 'EXP-2026-015', case_title: 'Contrato de obra — Villalba c/ Constructora',starts_at: '2026-06-20T15:00:00', ends_at: '2026-06-20T16:00:00', type: 'joint',    notification_status: 'not_sent', center_name: 'Orán' },
  // Pasadas
  { id: 'h12',case_id: 'case-1',  case_number: 'EXP-2026-001', case_title: 'Régimen de visitas — García c/ Molina',      starts_at: '2026-04-10T10:00:00', ends_at: '2026-04-10T11:00:00', type: 'joint',    notification_status: 'notified_at_hearing', center_name: 'General Güemes' },
  { id: 'h13',case_id: 'case-7',  case_number: 'EXP-2026-007', case_title: 'Conflicto laboral — Martínez c/ Empresa',    starts_at: '2026-04-15T14:00:00', ends_at: '2026-04-15T15:00:00', type: 'joint',    notification_status: 'notified_at_hearing', center_name: 'Orán' },
  { id: 'h14',case_id: 'case-3',  case_number: 'EXP-2026-003', case_title: 'Conflicto de medianería — Ruiz c/ Sánchez',  starts_at: '2026-05-06T11:00:00', ends_at: '2026-05-06T12:00:00', type: 'joint',    notification_status: 'returned', center_name: 'General Güemes' },
  { id: 'h15',case_id: 'case-9',  case_number: 'EXP-2026-009', case_title: 'Locación comercial — Torres c/ Inversora SA',starts_at: '2026-05-14T10:00:00', ends_at: '2026-05-14T11:00:00', type: 'joint',    notification_status: 'notified_at_hearing', center_name: 'Orán' },
  { id: 'h16',case_id: 'case-12', case_number: 'EXP-2026-012', case_title: 'Conflicto de propiedad — Ríos c/ Nieto',    starts_at: '2026-05-20T09:00:00', ends_at: '2026-05-20T10:00:00', type: 'separate', notification_status: 'returned', center_name: 'Tartagal' },
]

// ─── Usuarios ─────────────────────────────────────────────────────────────────

export const USERS: User[] = [
  { id: 'u1', first_name: 'Andrés',  last_name: 'Haitit',    email: 'andreshaitit99@gmail.com',      role: 'platform_owner', center_id: null, center_name: null,             approval_status: 'approved' },
  { id: 'u2', first_name: 'María',   last_name: 'González',  email: 'mgonzalez@guemes.gob.ar',       role: 'center_admin',   center_id: 'c1', center_name: 'General Güemes', approval_status: 'approved' },
  { id: 'u3', first_name: 'Carlos',  last_name: 'Pérez',     email: 'cperez@guemes.gob.ar',          role: 'center_user',    center_id: 'c1', center_name: 'General Güemes', approval_status: 'approved' },
  { id: 'u4', first_name: 'Laura',   last_name: 'Rodríguez', email: 'lrodriguez@guemes.gob.ar',      role: 'center_user',    center_id: 'c1', center_name: 'General Güemes', approval_status: 'approved' },
  { id: 'u5', first_name: 'Pablo',   last_name: 'Martínez',  email: 'pmartinez@oran.gob.ar',         role: 'center_admin',   center_id: 'c2', center_name: 'Orán',           approval_status: 'approved' },
  { id: 'u6', first_name: 'Ana',     last_name: 'López',     email: 'alopez@oran.gob.ar',            role: 'center_user',    center_id: 'c2', center_name: 'Orán',           approval_status: 'approved' },
  { id: 'u7', first_name: 'Juan',    last_name: 'Morales',   email: 'jmorales@tartagal.gob.ar',      role: 'center_admin',   center_id: 'c3', center_name: 'Tartagal',       approval_status: 'approved' },
  { id: 'u8', first_name: 'Sofía',   last_name: 'Vargas',    email: 'svargas@tartagal.gob.ar',       role: 'center_user',    center_id: 'c3', center_name: 'Tartagal',       approval_status: 'pending' },
]

// ─── Feriados ─────────────────────────────────────────────────────────────────

export const HOLIDAYS: Holiday[] = [
  { id: 'f1',  name: 'Año Nuevo',                                   date: '2026-01-01', center_id: null, type: 'national' },
  { id: 'f2',  name: 'Carnaval',                                    date: '2026-02-16', center_id: null, type: 'national' },
  { id: 'f3',  name: 'Carnaval',                                    date: '2026-02-17', center_id: null, type: 'national' },
  { id: 'f4',  name: 'Día de la Memoria',                           date: '2026-03-24', center_id: null, type: 'national' },
  { id: 'f5',  name: 'Viernes Santo',                               date: '2026-04-03', center_id: null, type: 'national' },
  { id: 'f6',  name: 'Día de las Malvinas',                         date: '2026-04-02', center_id: null, type: 'national' },
  { id: 'f7',  name: 'Día del Trabajador',                          date: '2026-05-01', center_id: null, type: 'national' },
  { id: 'f8',  name: 'Día de la Revolución de Mayo',                date: '2026-05-25', center_id: null, type: 'national' },
  { id: 'f9',  name: 'Aniversario de Güemes',                       date: '2026-06-17', center_id: 'c1', type: 'custom' },
  { id: 'f10', name: 'Día de la Bandera',                           date: '2026-06-20', center_id: null, type: 'national' },
  { id: 'f11', name: 'Día de la Independencia',                     date: '2026-07-09', center_id: null, type: 'national' },
  { id: 'f12', name: 'Feria judicial de invierno',                  date: '2026-07-20', center_id: 'c1', type: 'custom' },
  { id: 'f13', name: 'Aniversario de la ciudad de Tartagal',        date: '2026-08-14', center_id: 'c3', type: 'custom' },
  { id: 'f14', name: 'Día del Libertador San Martín',               date: '2026-08-17', center_id: null, type: 'national' },
]

// ─── Actividad reciente ───────────────────────────────────────────────────────

const now = Date.now()
export const ACTIVITY_LOGS: ActivityLog[] = [
  { id: 'log1', user_name: 'María González',  action: 'case.created',    entity_label: 'EXP-2026-015',                      center_name: 'General Güemes', created_at: new Date(now - 25 * 60 * 1000).toISOString() },
  { id: 'log2', user_name: 'Carlos Pérez',    action: 'hearing.created', entity_label: 'EXP-2026-002 · 03/06/2026',         center_name: 'General Güemes', created_at: new Date(now - 2 * 3600 * 1000).toISOString() },
  { id: 'log3', user_name: 'Pablo Martínez',  action: 'hearing.updated', entity_label: 'EXP-2026-010 · 29/05/2026',         center_name: 'Orán',           created_at: new Date(now - 5 * 3600 * 1000).toISOString() },
  { id: 'log4', user_name: 'Andrés Haitit',   action: 'user.invited',    entity_label: 'svargas@tartagal.gob.ar',           center_name: null,             created_at: new Date(now - 24 * 3600 * 1000).toISOString() },
  { id: 'log5', user_name: 'Juan Morales',    action: 'case.created',    entity_label: 'EXP-2026-012',                      center_name: 'Tartagal',       created_at: new Date(now - 48 * 3600 * 1000).toISOString() },
  { id: 'log6', user_name: 'Ana López',       action: 'hearing.deleted', entity_label: 'EXP-2026-009 · audiencia anterior', center_name: 'Orán',           created_at: new Date(now - 72 * 3600 * 1000).toISOString() },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('es-AR', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function fmtShortDate(iso: string) {
  return new Date(iso).toLocaleDateString('es-AR', { day: '2-digit', month: 'short' })
}

export function fmtTime(iso: string) {
  return new Date(iso).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })
}

export function relativeTime(iso: string) {
  const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000)
  if (mins < 1)  return 'Ahora'
  if (mins < 60) return `Hace ${mins} min`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24)  return `Hace ${hrs}h`
  return `Hace ${Math.floor(hrs / 24)}d`
}

export const ACTION_LABELS: Record<string, string> = {
  'hearing.created': 'creó una audiencia',
  'hearing.updated': 'modificó una audiencia',
  'hearing.deleted': 'eliminó una audiencia',
  'case.created':    'creó un expediente',
  'case.updated':    'modificó un expediente',
  'user.invited':    'invitó a un usuario',
  'user.deleted':    'eliminó un usuario',
}

export const NOTIF_CHIP: Record<string, { label: string; bg: string; color: string }> = {
  not_sent:            { label: 'Sin notificar', bg: 'rgba(255,149,0,0.12)',   color: '#B86A00' },
  sent:                { label: 'Enviada',        bg: 'rgba(37,99,235,0.10)',   color: '#2563EB' },
  returned:            { label: 'Devuelta',       bg: 'rgba(212,43,50,0.12)',   color: '#D42B32' },
  notified_at_hearing: { label: 'Notificada',     bg: 'rgba(16,185,129,0.12)', color: '#058A2A' },
}

export const ROLE_LABELS: Record<string, string> = {
  platform_owner: 'Propietario',
  super_admin:    'Ministerio',
  center_admin:   'Admin del centro',
  center_user:    'Mediador / Asistente',
}
