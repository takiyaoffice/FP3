import { BookOpen, Check, ChevronRight, ClipboardCheck, PencilLine, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { MenuItem } from '../types/learning'

const icons = { lesson: BookOpen, quiz: PencilLine, review: RotateCcw, mock: ClipboardCheck }

export function TodayMenu({ items }: { items: MenuItem[] }) {
  return (
    <div className="card list">
      {items.map((m) => {
        const Icon = m.done ? Check : icons[m.kind]
        return (
          <Link key={m.id} to={m.to} className="row" data-done={m.done}>
            <span className="icon-tile">
              <Icon size={22} strokeWidth={m.done ? 2.6 : 1.8} aria-hidden />
            </span>
            <span className="row-main">
              <span className="row-title">{m.title}</span>
              <span className="row-detail">{m.done ? '完了' : m.detail}</span>
            </span>
            <ChevronRight size={18} className="row-chevron" aria-hidden />
          </Link>
        )
      })}
    </div>
  )
}
