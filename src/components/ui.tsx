import { ChevronRight, FlaskConical, TriangleAlert, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function Section({ title, action, children }: { title: string; action?: { label: string; to: string }; children: ReactNode }) {
  return (
    <section className="section">
      <div className="section-head">
        <h2>{title}</h2>
        {action && (
          <Link to={action.to} className="text-link">
            {action.label}
            <ChevronRight size={16} aria-hidden />
          </Link>
        )}
      </div>
      {children}
    </section>
  )
}

export function Bar({ value, tone, label }: { value: number; tone?: 'weak' | 'light'; label: string }) {
  return (
    <div className="bar" data-tone={tone} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <span style={{ width: `${value}%` }} />
    </div>
  )
}

export function Ring({ value, label }: { value: number; label: string }) {
  const r = 34
  const c = 2 * Math.PI * r
  return (
    <div className="ring" role="img" aria-label={`${label} ${value}%`}>
      <svg viewBox="0 0 80 80" aria-hidden>
        <circle cx="40" cy="40" r={r} className="ring-track" />
        <circle cx="40" cy="40" r={r} className="ring-value" strokeDasharray={`${(c * value) / 100} ${c}`} />
      </svg>
      <span>
        {value}
        <small>%</small>
      </span>
    </div>
  )
}

export function Segment<T extends string>({ options, value, onChange, label }: { options: [T, string][]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div className="segment" role="group" aria-label={label}>
      {options.map(([v, text]) => (
        <button key={v} aria-pressed={v === value} onClick={() => onChange(v)}>
          {text}
        </button>
      ))}
    </div>
  )
}

/** 一覧の1行。to がなければ「準備中」として押せない行になる。 */
export function Row({ icon, title, detail, end, to }: { icon?: ReactNode; title: string; detail?: ReactNode; end?: ReactNode; to?: string }) {
  const body = (
    <>
      {icon}
      <span className="row-main">
        <span className="row-title">{title}</span>
        {detail && <span className="row-detail">{detail}</span>}
      </span>
      {to ? end : <SoonTag />}
      {to && <ChevronRight size={18} className="row-chevron" aria-hidden />}
    </>
  )
  return to ? (
    <Link to={to} className="row">
      {body}
    </Link>
  ) : (
    <div className="row" data-soon>
      {body}
    </div>
  )
}

export const IconTile = ({ Icon }: { Icon: LucideIcon }) => (
  <span className="icon-tile">
    <Icon size={22} strokeWidth={1.8} aria-hidden />
  </span>
)

export const SoonTag = () => <span className="tag">準備中</span>

export const WeakTag = () => (
  <span className="tag" data-tone="weak">
    <TriangleAlert size={12} aria-hidden />
    苦手
  </span>
)

export function SampleNote() {
  return (
    <p className="sample-note">
      <FlaskConical size={16} aria-hidden />
      学習記録はサンプルです。実際の記録はまだ保存されません。
    </p>
  )
}

export const Empty = ({ children }: { children: ReactNode }) => <p className="empty">{children}</p>
