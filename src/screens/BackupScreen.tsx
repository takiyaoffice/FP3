import { useState } from 'react'
import { BackBar } from '../components/Header'
import { useToast } from '../components/Toast'
import { SaveWarning, Section } from '../components/ui'
import { useLearningRecord } from '../hooks/useLearningRecord'
import { parseData } from '../lib/persist'
import { studyDaysOf } from '../lib/progress'
import { saveMock } from '../lib/mock'
import { saveSession } from '../lib/session'
import { ensurePlan, resetData, updateData } from '../lib/store'
import type { StudyData } from '../types/learning'

// 1ファイル版の表示環境では、ファイルのダウンロードができない
const canDownload = import.meta.env.MODE !== 'single'

const summary = (d: StudyData) =>
  `学習${studyDaysOf(d.days).length}日・回答${Object.values(d.questions).reduce((s, q) => s + q.answered, 0)}回・完了${Object.keys(d.lessons).length}単元`

export function BackupScreen() {
  const { data, saved, today } = useLearningRecord()
  const toast = useToast()
  const [text, setText] = useState('')
  const [incoming, setIncoming] = useState<StudyData | null>(null)
  const [error, setError] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)

  const download = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `fp3-backup-${today}.json`
    a.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 10_000)
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(data))
      toast('コピーしました。メモなどに貼り付けて保管してください')
    } catch {
      toast('コピーできませんでした')
    }
  }
  const check = (json: string) => {
    const parsed = parseData(json)
    setIncoming(parsed)
    setError(parsed ? '' : 'このアプリのバックアップとして読み取れませんでした。')
  }

  return (
    <main className="screen">
      <BackBar title="記録のバックアップ" parent="/me" />
      {!saved && <SaveWarning />}
      <p className="lead">学習記録は、この端末のブラウザの中だけに保存されています。ブラウザのデータを消したり、しばらく使わなかったりすると失われることがあるため、ときどき控えを取ってください。</p>

      <Section title="控えを取る">
        <p className="fine">現在の記録：{summary(data)}</p>
        {canDownload && (
          <button className="btn" onClick={download}>
            ファイルに保存する
          </button>
        )}
        <button className="btn" data-kind={canDownload ? 'sub' : undefined} onClick={copy}>
          文字としてコピーする
        </button>
      </Section>

      <Section title="控えから戻す">
        <label className="btn file-btn" data-kind="sub">
          ファイルを選ぶ
          <input
            type="file"
            accept="application/json,.json"
            onChange={async (e) => {
              const file = e.target.files?.[0]
              e.target.value = ''
              if (file) check(await file.text())
            }}
          />
        </label>
        <label htmlFor="backup-text" className="fine">
          コピーした文字を貼り付けて戻すこともできます
        </label>
        <textarea id="backup-text" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn" data-kind="sub" disabled={!text.trim()} onClick={() => check(text)}>
          貼り付けた内容を確認する
        </button>
        {error && <p className="notice" role="alert">{error}</p>}
        {incoming && (
          <div className="card pad confirm" role="alert">
            <h3>この記録に置き換えますか？</h3>
            <p>戻す記録：{summary(incoming)}</p>
            <p>今の記録：{summary(data)}</p>
            <p className="fine">今の記録は上書きされ、元に戻せません。</p>
            <div className="two-col">
              <button className="btn" data-kind="sub" onClick={() => setIncoming(null)}>
                やめる
              </button>
              <button
                className="btn"
                onClick={() => {
                  updateData(() => incoming)
                  ensurePlan()
                  saveSession(null)
                  saveMock(null)
                  setIncoming(null)
                  setText('')
                  toast('記録を戻しました')
                }}
              >
                置き換える
              </button>
            </div>
          </div>
        )}
      </Section>

      <Section title="記録を消す">
        {confirmReset ? (
          <div className="card pad confirm" role="alert">
            <h3>すべての学習記録を消しますか？</h3>
            <p className="fine">試験日、お気に入り、復習の予定も消えます。元に戻せません。</p>
            <div className="two-col">
              <button className="btn" data-kind="sub" onClick={() => setConfirmReset(false)}>
                やめる
              </button>
              <button
                className="btn"
                data-kind="danger"
                onClick={() => {
                  resetData()
                  saveSession(null)
                  saveMock(null)
                  setConfirmReset(false)
                  toast('記録を消しました')
                }}
              >
                消す
              </button>
            </div>
          </div>
        ) : (
          <button className="btn" data-kind="sub" onClick={() => setConfirmReset(true)}>
            学習記録をすべて消す
          </button>
        )}
      </Section>
    </main>
  )
}
