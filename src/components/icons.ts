import { ChartCandlestick, Compass, House, ReceiptText, Umbrella, UsersRound, type LucideIcon } from 'lucide-react'
import type { FieldId } from '../types/content'

export const fieldIcons: Record<FieldId, LucideIcon> = {
  life: Compass,
  risk: Umbrella,
  asset: ChartCandlestick,
  tax: ReceiptText,
  estate: House,
  inherit: UsersRound,
}
