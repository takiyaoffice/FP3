import { ChevronLeft, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

/** 主要5画面の見出し */
export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="page-title">
      <h1>{title}</h1>
      {children}
    </header>
  )
}

/** 履歴があれば1つ戻り、直接開かれたときは親画面へ移動する */
export function useBack(parent: string) {
  const navigate = useNavigate()
  const { key } = useLocation()
  return () => (key === 'default' ? navigate(parent, { replace: true }) : navigate(-1))
}

export function BackBar({ title, parent, close, children }: { title: string; parent: string; close?: boolean; children?: ReactNode }) {
  const back = useBack(parent)
  const Icon = close ? X : ChevronLeft
  return (
    <header className="back-bar">
      <button className="icon-btn" onClick={back} aria-label={close ? '閉じる' : '戻る'}>
        <Icon size={24} aria-hidden />
      </button>
      <h1>{title}</h1>
      <div className="back-bar-end">{children}</div>
    </header>
  )
}
