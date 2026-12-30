export const WEEKDAYS = ['月', '火', '水', '木', '金', '土', '日']

/** 端末のローカル日付を YYYY-MM-DD にする（toISOString はUTCになるため使わない） */
export function toISO(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function fromISO(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(iso: string, n: number): string {
  const d = fromISO(iso)
  d.setDate(d.getDate() + n)
  return toISO(d)
}

export const today = () => toISO(new Date())

export const daysBetween = (from: string, to: string) =>
  Math.round((fromISO(to).getTime() - fromISO(from).getTime()) / 86_400_000)

/** 月曜始まりの曜日番号（月=0） */
export const weekdayIndex = (iso: string) => (fromISO(iso).getDay() + 6) % 7

export function weekOf(iso: string): string[] {
  const monday = addDays(iso, -weekdayIndex(iso))
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i))
}

export function formatDate(iso: string, withYear = true): string {
  const d = fromISO(iso)
  return `${withYear ? `${d.getFullYear()}年` : ''}${d.getMonth() + 1}月${d.getDate()}日`
}

export function formatMinutes(min: number): string {
  const h = Math.floor(min / 60)
  const m = min % 60
  if (h === 0) return `${m}分`
  return m === 0 ? `${h}時間` : `${h}時間${m}分`
}
