import { Star } from 'lucide-react'
import { useToast } from './Toast'

/** お気に入りの保存は STEP 3 で実装する。それまでは登録されたように見せない。 */
export function FavoriteButton() {
  const toast = useToast()
  return (
    <button className="icon-btn" onClick={() => toast('お気に入り登録は準備中です')} aria-label="お気に入りに登録（準備中）">
      <Star size={22} strokeWidth={1.8} aria-hidden />
    </button>
  )
}
