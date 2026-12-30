import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BackBar } from '../components/Header'
import { MockResults } from '../components/MockResults'
import { Section } from '../components/ui'
import { examFormats } from '../content/exam'
import { useStudyData } from '../hooks/useLearningRecord'
import { loadMock, saveMock, startMock } from '../lib/mock'
import type { Track } from '../types/content'

export function MockExamScreen() {
  const navigate = useNavigate()
  const { data } = useStudyData()
  const [session, setSession] = useState(loadMock)
  const [discard, setDiscard] = useState(false)

  const begin = (track: Track) => {
    const s = startMock(track, data, Date.now())
    saveMock(s)
    navigate('/mock', { state: s })
  }

  return (
    <main className="screen">
      <BackBar title="模擬試験" parent="/practice" />
      {session ? (
        <section className="card pad confirm">
          <h2>{examFormats[session.track].name}模擬試験の途中です</h2>
          <p className="fine">画面を閉じている間も、残り時間は進みます。時間を過ぎている場合は、開くと採点します。</p>
          {discard ? (
            <>
              <p>これまでの回答は消えます。中止しますか？</p>
              <div className="two-col">
                <button className="btn" data-kind="sub" onClick={() => setDiscard(false)}>試験を続ける</button>
                <button className="btn" data-kind="danger" onClick={() => { saveMock(null); setSession(null) }}>中止する</button>
              </div>
            </>
          ) : (
            <>
              <button className="btn" onClick={() => navigate('/mock')}>続きから解く</button>
              <button className="btn" data-kind="sub" onClick={() => setDiscard(true)}>この試験を中止する</button>
            </>
          )}
        </section>
      ) : (
        <>
          <p className="lead">本番と同じ問題数と制限時間で挑戦します。正解と解説は、採点のあとに表示します。</p>
          <div className="stack">
            {(Object.keys(examFormats) as Track[]).map((track) => {
              const e = examFormats[track]
              return (
                <section key={track} className="card pad mock">
                  <h2>{e.name}模擬試験</h2>
                  <dl>
                    <div>
                      <dt>問題数</dt>
                      <dd>{e.questions}<small>問</small></dd>
                    </div>
                    <div>
                      <dt>制限時間</dt>
                      <dd>{e.minutes}<small>分</small></dd>
                    </div>
                    <div>
                      <dt>合格基準</dt>
                      <dd>{e.passScore}<small>/{e.fullScore}点</small></dd>
                    </div>
                  </dl>
                  <button className="btn" onClick={() => begin(track)}>{e.name}を始める</button>
                </section>
              )
            })}
          </div>
        </>
      )}
      {data.mockResults.length > 0 && (
        <Section title="これまでの結果">
          <MockResults results={data.mockResults} />
        </Section>
      )}
      <p className="fine">
        問題は、このアプリの収録問題から分野の偏りがないように選びます。実際の試験問題ではありません。形式の出典：
        <a href="https://www.jafp.or.jp/exam/outline/3fp.shtml">日本FP協会 試験要綱</a>（2026年7月1日版）
      </p>
    </main>
  )
}
