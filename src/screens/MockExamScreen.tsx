import { BackBar } from '../components/Header'
import { SoonTag } from '../components/ui'
import { examFormats } from '../content/exam'

export function MockExamScreen() {
  return (
    <main className="screen">
      <BackBar title="模擬試験" parent="/practice" />
      <p className="lead">本番と同じ問題数・制限時間で挑戦できる機能を準備しています。</p>
      <div className="stack">
        {Object.values(examFormats).map((e) => (
          <section key={e.name} className="card pad mock">
            <h2>
              {e.name}模擬試験 <SoonTag />
            </h2>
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
          </section>
        ))}
      </div>
      <p className="fine">
        出典：<a href="https://www.jafp.or.jp/exam/outline/3fp.shtml">日本FP協会 試験要綱</a>（2026年7月1日版）
      </p>
    </main>
  )
}
