'use client'

import { useState, useEffect } from 'react'
import { vocabularyData, grammarLessons, quizzesData } from '@/data'
import { TrendingUp, BookOpen, GraduationCap, Award, Flame } from 'lucide-react'

export default function ProgressPage() {
  const [progress, setProgress] = useState({
    vocabularyLearned: 0,
    grammarLessonsCompleted: 0,
    quizzesCompleted: 0,
    currentStreak: 0,
    totalWords: vocabularyData.length,
    totalLessons: grammarLessons.length,
    totalQuizzes: quizzesData.length,
  })

  // Load progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('learningProgress')
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress))
    }
  }, [])

  const vocabularyPercentage = Math.round((progress.vocabularyLearned / progress.totalWords) * 100)
  const grammarPercentage = Math.round((progress.grammarLessonsCompleted / progress.totalLessons) * 100)
  const quizzesPercentage = Math.round((progress.quizzesCompleted / progress.totalQuizzes) * 100)
  const overallPercentage = Math.round(
    (vocabularyPercentage + grammarPercentage + quizzesPercentage) / 3
  )

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Your Progress</h1>

      {/* Overall Progress */}
      <div className="bg-gradient-to-r from-primary-500 to-purple-600 rounded-2xl p-8 text-white mb-8 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Overall Progress</h2>
          <div className="text-4xl font-bold">{overallPercentage}%</div>
        </div>
        <div className="w-full bg-white/20 rounded-full h-4 mb-2">
          <div
            className="bg-white rounded-full h-4 transition-all duration-500"
            style={{ width: `${overallPercentage}%` }}
          />
        </div>
        <p className="text-white/90">Keep learning to improve your score!</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={Flame}
          title="Current Streak"
          value={progress.currentStreak}
          subtitle="days"
          color="bg-orange-500"
        />
        <StatCard
          icon={BookOpen}
          title="Words Learned"
          value={progress.vocabularyLearned}
          subtitle={`of ${progress.totalWords}`}
          color="bg-blue-500"
        />
        <StatCard
          icon={GraduationCap}
          title="Lessons Completed"
          value={progress.grammarLessonsCompleted}
          subtitle={`of ${progress.totalLessons}`}
          color="bg-green-500"
        />
        <StatCard
          icon={Award}
          title="Quizzes Completed"
          value={progress.quizzesCompleted}
          subtitle={`of ${progress.totalQuizzes}`}
          color="bg-purple-500"
        />
      </div>

      {/* Detailed Progress */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProgressCard
          title="Vocabulary"
          icon={BookOpen}
          current={progress.vocabularyLearned}
          total={progress.totalWords}
          percentage={vocabularyPercentage}
          color="bg-blue-500"
        />
        <ProgressCard
          title="Grammar Lessons"
          icon={GraduationCap}
          current={progress.grammarLessonsCompleted}
          total={progress.totalLessons}
          percentage={grammarPercentage}
          color="bg-green-500"
        />
        <ProgressCard
          title="Quizzes"
          icon={Award}
          current={progress.quizzesCompleted}
          total={progress.totalQuizzes}
          percentage={quizzesPercentage}
          color="bg-purple-500"
        />
        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-6 h-6 text-primary-600" />
            <h3 className="text-xl font-bold text-gray-900">Learning Tips</h3>
          </div>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-primary-600">•</span>
              <span>Practice vocabulary daily for better retention</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-600">•</span>
              <span>Complete grammar lessons in order</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-600">•</span>
              <span>Take quizzes regularly to test your knowledge</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-600">•</span>
              <span>Review previous lessons to reinforce learning</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

function StatCard({
  icon: Icon,
  title,
  value,
  subtitle,
  color,
}: {
  icon: any
  title: string
  value: number
  subtitle: string
  color: string
}) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md">
      <div className={`${color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
        <Icon className="text-white w-6 h-6" />
      </div>
      <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
      <div className="text-sm text-gray-600 mb-1">{title}</div>
      <div className="text-xs text-gray-500">{subtitle}</div>
    </div>
  )
}

function ProgressCard({
  title,
  icon: Icon,
  current,
  total,
  percentage,
  color,
}: {
  title: string
  icon: any
  current: number
  total: number
  percentage: number
  color: string
}) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`${color} w-10 h-10 rounded-lg flex items-center justify-center`}>
            <Icon className="text-white w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        </div>
        <div className="text-2xl font-bold text-gray-900">{percentage}%</div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
        <div
          className={`${color} rounded-full h-3 transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-sm text-gray-600">
        {current} of {total} completed
      </p>
    </div>
  )
}

