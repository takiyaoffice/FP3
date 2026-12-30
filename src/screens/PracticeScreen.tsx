import {
  Calculator, CalendarCheck, ChartNoAxesColumn, CircleDot, ClipboardList, FileSearch, ListChecks, NotebookPen, RotateCcw, Shuffle, Sigma, SquareStack, Star,
} from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { PageTitle } from '../components/Header'
import { IconTile, Row, Section, Segment } from '../components/ui'
import { findQuestion } from '../content'
import { useLearningRecord } from '../hooks/useLearningRecord'
import { countQuestions, quizUrl, type QuizParams } from '../lib/quiz'
import type { Track } from '../types/content'

const menus: Record<Track, { title: string; detail: string; Icon: typeof Star; params: QuizParams }[]> = {
  gakka: [
    { title: '一問一答', detail: '全分野・10問ずつ', Icon: ListChecks, params: { track: 'gakka', limit: 10, title: '一問一答' } },
    { title: '正誤問題', detail: '○か×・10問ずつ', Icon: CircleDot, params: { track: 'gakka', format: 'truefalse', limit: 10, title: '正誤問題' } },
    { title: '選択問題', detail: '三択・10問ずつ', Icon: ClipboardList, params: { track: 'gakka', format: 'choice', limit: 10, title: '選択問題' } },
  ],
  jitsugi: [
    { title: '計算問題', detail: '公式・10問ずつ', Icon: Calculator, params: { track: 'jitsugi', kind: 'calc', limit: 10 } },
    { title: '資料読み取り', detail: '資料・10問ずつ', Icon: FileSearch, params: { track: 'jitsugi', kind: 'document', limit: 10 } },
    { title: '実践形式', detail: '事例・10問ずつ', Icon: NotebookPen, params: { track: 'jitsugi', kind: 'case', limit: 10 } },
  ],
}

export function PracticeScreen() {
  const [search, setSearch] = useSearchParams()
  const track: Track = search.get('track') === 'jitsugi' ? 'jitsugi' : 'gakka'
  const { record, data } = useLearningRecord()
  const inTrack = (id: string) => findQuestion(id)?.track === track
  const due = record.dueQuestionIds.filter(inTrack)
  const wrong = record.wrongQuestions.map((w) => w.questionId).filter(inTrack)
  const favorites = data.favoriteQuestionIds.filter(inTrack)
  const reviews = [
    { title: '今日の復習', detail: '復習のタイミングが来た問題', Icon: CalendarCheck, ids: due },
    { title: '間違えた問題', detail: '自動で保存された問題', Icon: RotateCcw, ids: wrong },
    { title: 'お気に入りの問題', detail: '星を付けた問題', Icon: Star, ids: favorites },
  ]

  return (
    <main className="screen">
      <PageTitle title="問題演習" />
      <Segment
        label="試験の種類"
        value={track}
        onChange={(t) => setSearch({ track: t }, { replace: true })}
        options={[['gakka', '学科'], ['jitsugi', '実技']]}
      />
      {track === 'jitsugi' && <p className="lead">日本FP協会「資産設計提案業務」に対応した問題です。</p>}

      <Section title="問題を解く">
        <div className="card list">
          {menus[track].map((m) => (
            <Row
              key={m.title}
              icon={<IconTile Icon={m.Icon} />}
              title={m.title}
              detail={m.detail}
              end={<span className="count">収録{countQuestions(m.params)}問</span>}
              to={quizUrl(m.params)}
            />
          ))}
          {track === 'gakka' && (
            <Row icon={<IconTile Icon={SquareStack} />} title="分野別演習" detail="6分野から選ぶ・20問ずつ" to="/practice/fields" />
          )}
          <Row icon={<IconTile Icon={Shuffle} />} title="ランダム演習" detail={`収録している全${countQuestions({ track })}問から20問`} to={quizUrl({ track, random: true, limit: 20, title: 'ランダム演習' })} />
        </div>
      </Section>

      <Section title="復習する">
        <div className="card list">
          {reviews.map(({ title, detail, Icon, ids }) => (
            <Row
              key={title}
              icon={<IconTile Icon={Icon} />}
              title={title}
              detail={detail}
              end={<span className="count">{ids.length}問</span>}
              to={ids.length > 0 ? quizUrl({ ids, title }) : undefined}
            />
          ))}
        </div>
      </Section>

      <Section title="試験対策">
        <div className="card list">
          <Row icon={<IconTile Icon={ChartNoAxesColumn} />} title="模擬試験" detail="本番と同じ問題数・制限時間" to="/practice/mock" />
          <Row icon={<IconTile Icon={Sigma} />} title="重要公式一覧" detail="公式の意味と使い方" to="/practice/formulas" />
        </div>
      </Section>
    </main>
  )
}
