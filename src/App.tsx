import { useEffect } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { BottomNav } from './components/BottomNav'
import { ensurePlan } from './lib/store'
import { useToday } from './hooks/useLearningRecord'
import { BackupScreen } from './screens/BackupScreen'
import { FieldScreen } from './screens/FieldScreen'
import { AnalysisScreen } from './screens/AnalysisScreen'
import { FormulasScreen } from './screens/FormulasScreen'
import { MockResultScreen } from './screens/MockResultScreen'
import { MockSessionScreen } from './screens/MockSessionScreen'
import { FlashcardsScreen } from './screens/FlashcardsScreen'
import { GlossaryScreen } from './screens/GlossaryScreen'
import { HomeScreen } from './screens/HomeScreen'
import { LearnScreen } from './screens/LearnScreen'
import { LessonScreen } from './screens/LessonScreen'
import { MockExamScreen } from './screens/MockExamScreen'
import { MyPageScreen } from './screens/MyPageScreen'
import { PlanScreen } from './screens/PlanScreen'
import { PracticeFieldsScreen } from './screens/PracticeFieldsScreen'
import { PracticeScreen } from './screens/PracticeScreen'
import { QuizScreen } from './screens/QuizScreen'
import { RecordListScreen } from './screens/RecordListScreen'
import { TermScreen } from './screens/TermScreen'
import { UpdatesScreen } from './screens/UpdatesScreen'

function TabLayout() {
  return (
    <>
      <Outlet />
      <BottomNav />
    </>
  )
}

export function App() {
  const { pathname } = useLocation()
  const today = useToday()
  useEffect(ensurePlan, [today])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="app">
      <Routes>
        <Route element={<TabLayout />}>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/learn" element={<LearnScreen />} />
          <Route path="/learn/:fieldId" element={<FieldScreen />} />
          <Route path="/practice" element={<PracticeScreen />} />
          <Route path="/practice/fields" element={<PracticeFieldsScreen />} />
          <Route path="/practice/mock" element={<MockExamScreen />} />
          <Route path="/glossary" element={<GlossaryScreen />} />
          <Route path="/glossary/:termId" element={<TermScreen />} />
          <Route path="/me" element={<MyPageScreen />} />
          <Route path="/plan" element={<PlanScreen />} />
          <Route path="/practice/formulas" element={<FormulasScreen />} />
          <Route path="/me/analysis" element={<AnalysisScreen />} />
          <Route path="/me/mock/:at" element={<MockResultScreen />} />
          <Route path="/me/backup" element={<BackupScreen />} />
          <Route path="/me/:kind" element={<RecordListScreen />} />
          <Route path="/updates" element={<UpdatesScreen />} />
        </Route>
        {/* 学習に集中する画面では、下部ナビを出さない */}
        <Route path="/learn/:fieldId/:lessonId" element={<LessonScreen />} />
        <Route path="/mock" element={<MockSessionScreen />} />
        <Route path="/quiz" element={<QuizScreen />} />
        <Route path="/cards" element={<FlashcardsScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
