import { useState } from 'react'
import { Segment } from '../ui'

const cases = {
  child: { spouse: ['1/2', 50], other: ['1/2'], name: '子', rank: '第1順位' },
  parent: { spouse: ['2/3', 66.67], other: ['1/3'], name: '直系尊属', rank: '第2順位・子がいないとき' },
  sibling: { spouse: ['3/4', 75], other: ['1/4'], name: '兄弟姉妹', rank: '第3順位・子も直系尊属もいないとき' },
} as const
type Case = keyof typeof cases

export function LegalShare() {
  const [id, setId] = useState<Case>('child')
  const c = cases[id]
  return (
    <>
      <Segment label="配偶者と一緒に相続する人" value={id} onChange={setId} options={[['child', '子'], ['parent', '父母など'], ['sibling', '兄弟姉妹']]} />
      <div className="share" role="img" aria-label={`配偶者${c.spouse[0]}、${c.name}${c.other[0]}`}>
        <div className="share-spouse" style={{ width: `${c.spouse[1]}%` }}>
          <b>{c.spouse[0]}</b>
          配偶者
        </div>
        <div className="share-other">
          <b>{c.other[0]}</b>
          {c.name}
        </div>
      </div>
      <p className="diagram-note">
        {c.name}は{c.rank}。同じ順位の人が複数いるときは、この割合を等しく分けます。
      </p>
    </>
  )
}
