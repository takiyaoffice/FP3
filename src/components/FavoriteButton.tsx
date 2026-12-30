import { Star } from 'lucide-react'
import { useStudyData } from '../hooks/useLearningRecord'
import { toggleFavorite } from '../lib/progress'
import { updateData } from '../lib/store'
import { useToast } from './Toast'

export function FavoriteButton({ kind, id }: { kind: 'question' | 'term'; id: string }) {
  const toast = useToast()
  const { data } = useStudyData()
  const on = (kind === 'question' ? data.favoriteQuestionIds : data.favoriteTermIds).includes(id)
  return (
    <button
      className="icon-btn favorite"
      aria-pressed={on}
      aria-label="お気に入り"
      onClick={() => {
        updateData((d) => toggleFavorite(d, kind, id))
        toast(on ? 'お気に入りから外しました' : 'お気に入りに追加しました')
      }}
    >
      <Star size={22} strokeWidth={1.8} fill={on ? 'currentColor' : 'none'} aria-hidden />
    </button>
  )
}
