import { BookOpen, House, Library, PencilLine, UserRound } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const items = [
  { to: '/', label: 'ホーム', Icon: House },
  { to: '/learn', label: '教材', Icon: BookOpen },
  { to: '/practice', label: '問題演習', Icon: PencilLine },
  { to: '/glossary', label: '用語集', Icon: Library },
  { to: '/me', label: 'マイページ', Icon: UserRound },
]

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="メインメニュー">
      {items.map(({ to, label, Icon }) => (
        <NavLink key={to} to={to} end={to === '/'}>
          <span className="nav-icon">
            <Icon size={22} strokeWidth={1.8} aria-hidden />
          </span>
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
