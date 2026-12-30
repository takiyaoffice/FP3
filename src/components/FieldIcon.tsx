import type { FieldId } from '../types/content'
import { fieldIcons } from './icons'

export function FieldIcon({ id }: { id: FieldId }) {
  const Icon = fieldIcons[id]
  return (
    <span className="icon-tile">
      <Icon size={22} strokeWidth={1.8} aria-hidden />
    </span>
  )
}
