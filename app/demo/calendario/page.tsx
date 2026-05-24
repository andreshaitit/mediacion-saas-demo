'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Calendar, X } from 'lucide-react'
import { HEARINGS, HOLIDAYS, fmtTime, NOTIF_CHIP } from '@/lib/mock-data'

const DAYS_ES = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do']
const MONTHS_ES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year: number, month: number) {
  const d = new Date(year, month, 1).getDay()
  return d === 0 ? 6 : d - 1 // Monday-based
}

export default function CalendarioPage() {
  const today = new Date()
  const [current, setCurrent] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [selected, setSelected] = useState<number | null>(null)

  const year  = current.getFullYear()
  const month = current.getMonth()

  const daysInMonth  = getDaysInMonth(year, month)
  const firstDayIdx  = getFirstDayOfMonth(year, month)
  const totalCells   = Math.ceil((firstDayIdx + daysInMonth) / 7) * 7

  const prevMonth = () => { setCurrent(new Date(year, month - 1, 1)); setSelected(null) }
  const nextMonth = () => { setCurrent(new Date(year, month + 1, 1)); setSelected(null) }

  const hearingsForDay = (day: number) => {
    const dayStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return HEARINGS.filter(h => h.starts_at.startsWith(dayStr))
  }

  const holidaysForDay = (day: number) => {
    const dayStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return HOLIDAYS.filter(h => h.date === dayStr)
  }

  const selectedHearings = selected ? hearingsForDay(selected) : []
  const selectedHolidays = selected ? holidaysForDay(selected) : []

  const isToday = (day: number) =>
    day === today.getDate() && month === today.getMonth() && year === today.getFullYear()

  const isPast = (day: number) => new Date(year, month, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate())

  return (
    <div className="max-w-5xl w-full">
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.025em', margin: 0 }}>Calendario</h1>
        <p style={{ color: 'var(--muted-foreground)', fontSize: 14, marginTop: 4 }}>Audiencias programadas por mes.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected !== null ? '1fr 320px' : '1fr', gap: 16, alignItems: 'start' }}>

        {/* Calendar card */}
        <div style={{ background: 'var(--card)', borderRadius: 16, border: '1px solid var(--border-soft)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>

          {/* Month nav */}
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-soft)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <button onClick={prevMonth} style={{ width: 32, height: 32, borderRadius: 8, border: '1px solid var(--border-soft)', background: 'transparent', color: 'var(--muted-foreground)', cursor: 'pointer', display: 'grid', placeItems: 'center' }}>
              <ChevronLeft size={16} />
            </button>
            <h2 style={{ fontSize: 16, fontWeight: 700, letterSpacing: '-0.01em' }}>
              {MONTHS_ES[month]} {year}
            </h2>
            <button onClick={nextMonth} style={{ width: 32, height: 32, borderRadius: 8, border: '1px solid var(--border-soft)', background: 'transparent', color: 'var(--muted-foreground)', cursor: 'pointer', display: 'grid', placeItems: 'center' }}>
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Day headers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', borderBottom: '1px solid var(--border-soft)' }}>
            {DAYS_ES.map(d => (
              <div key={d} style={{ textAlign: 'center', padding: '10px 0', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--muted-foreground)' }}>
                {d}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)' }}>
            {Array.from({ length: totalCells }, (_, i) => {
              const day = i - firstDayIdx + 1
              const valid = day >= 1 && day <= daysInMonth
              if (!valid) {
                return <div key={i} style={{ minHeight: 72, borderBottom: '1px solid var(--border-soft)', borderRight: '1px solid var(--border-soft)', opacity: 0.3 }} />
              }
              const dayHearings = hearingsForDay(day)
              const dayHolidays = holidaysForDay(day)
              const isSelected  = selected === day
              const today_      = isToday(day)
              const past        = isPast(day)
              const hasAny      = dayHearings.length > 0 || dayHolidays.length > 0

              return (
                <div
                  key={i}
                  onClick={() => hasAny ? setSelected(isSelected ? null : day) : setSelected(null)}
                  style={{
                    minHeight: 72, padding: '8px 8px 6px',
                    borderBottom: '1px solid var(--border-soft)',
                    borderRight: '1px solid var(--border-soft)',
                    cursor: hasAny ? 'pointer' : 'default',
                    background: isSelected
                      ? 'var(--primary-tint)'
                      : past
                      ? 'color-mix(in srgb, var(--surface-2) 60%, transparent)'
                      : 'transparent',
                    transition: 'background 100ms ease',
                    position: 'relative',
                  }}
                >
                  <div style={{
                    width: 26, height: 26, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: today_ ? 700 : 500,
                    background: today_ ? 'var(--primary)' : 'transparent',
                    color: today_ ? '#fff' : past ? 'var(--muted-foreground)' : 'var(--foreground)',
                    marginBottom: 4,
                  }}>
                    {day}
                  </div>

                  {/* Holiday chip */}
                  {dayHolidays.map(h => (
                    <div key={h.id} style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#B86A00', background: 'rgba(255,149,0,0.10)', borderRadius: 4, padding: '1px 5px', marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {h.name.length > 14 ? h.name.slice(0, 13) + '…' : h.name}
                    </div>
                  ))}

                  {/* Hearing dots */}
                  {dayHearings.length > 0 && (
                    <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                      {dayHearings.slice(0, 3).map(h => (
                        <span key={h.id} style={{
                          width: 7, height: 7, borderRadius: '50%',
                          background: h.type === 'joint' ? '#2563EB' : '#AF52DE',
                          display: 'inline-block',
                        }} />
                      ))}
                      {dayHearings.length > 3 && (
                        <span style={{ fontSize: 9, fontWeight: 700, color: 'var(--muted-foreground)' }}>+{dayHearings.length - 3}</span>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Legend */}
          <div style={{ padding: '12px 20px', borderTop: '1px solid var(--border-soft)', display: 'flex', gap: 20, fontSize: 12, color: 'var(--muted-foreground)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#2563EB', display: 'inline-block' }} /> Conjunta
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#AF52DE', display: 'inline-block' }} /> Por separado
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: 2, background: 'rgba(255,149,0,0.5)', display: 'inline-block' }} /> Feriado
            </span>
          </div>
        </div>

        {/* Detail panel */}
        {selected !== null && (
          <div style={{ background: 'var(--card)', borderRadius: 16, border: '1px solid var(--border-soft)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
            <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--border-soft)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>
                  {selected} de {MONTHS_ES[month].toLowerCase()}
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted-foreground)', marginTop: 2 }}>
                  {selectedHearings.length} audiencia{selectedHearings.length !== 1 ? 's' : ''}
                </div>
              </div>
              <button onClick={() => setSelected(null)} style={{ width: 28, height: 28, borderRadius: 8, border: 'none', background: 'transparent', color: 'var(--muted-foreground)', cursor: 'pointer', display: 'grid', placeItems: 'center' }}>
                <X size={14} />
              </button>
            </div>

            {/* Holidays */}
            {selectedHolidays.map(h => (
              <div key={h.id} style={{ padding: '12px 18px', borderBottom: '1px solid var(--border-soft)', background: 'rgba(255,149,0,0.05)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, background: 'rgba(255,149,0,0.12)', color: '#B86A00', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <Calendar size={15} />
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#B86A00' }}>{h.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted-foreground)', marginTop: 1 }}>
                    {h.type === 'national' ? 'Feriado nacional' : 'Feriado del centro'}
                  </div>
                </div>
              </div>
            ))}

            {/* Hearings */}
            {selectedHearings.length === 0 && selectedHolidays.length === 0 && (
              <div style={{ padding: '36px 18px', textAlign: 'center', fontSize: 13, color: 'var(--muted-foreground)' }}>
                Sin audiencias ni feriados este día.
              </div>
            )}

            {selectedHearings.sort((a, b) => a.starts_at.localeCompare(b.starts_at)).map((h, i) => {
              const notif = NOTIF_CHIP[h.notification_status]
              const isJoint = h.type === 'joint'
              return (
                <div key={h.id} style={{ padding: '14px 18px', borderBottom: i < selectedHearings.length - 1 ? '1px solid var(--border-soft)' : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 9, flexShrink: 0, display: 'grid', placeItems: 'center', background: isJoint ? 'rgba(37,99,235,0.10)' : 'rgba(175,82,222,0.12)', color: isJoint ? '#2563EB' : '#AF52DE' }}>
                      <Calendar size={15} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.4, marginBottom: 4 }}>{h.case_title}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--muted-foreground)' }}>{h.case_number}</span>
                        <span style={{ fontSize: 11, color: 'var(--muted-foreground)' }}>·</span>
                        <span style={{ fontSize: 11, fontWeight: 600, fontFamily: 'monospace', color: isJoint ? '#2563EB' : '#AF52DE' }}>
                          {fmtTime(h.starts_at)}
                        </span>
                      </div>
                      <div style={{ marginTop: 6, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 10, fontWeight: 500, padding: '2px 7px', borderRadius: 999, background: isJoint ? 'rgba(37,99,235,0.10)' : 'rgba(175,82,222,0.12)', color: isJoint ? '#2563EB' : '#AF52DE' }}>
                          {isJoint ? 'Conjunta' : 'Por separado'}
                        </span>
                        <span style={{ fontSize: 10, fontWeight: 500, padding: '2px 7px', borderRadius: 999, background: notif.bg, color: notif.color }}>
                          {notif.label}
                        </span>
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--muted-foreground)', marginTop: 5 }}>{h.center_name}</div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
