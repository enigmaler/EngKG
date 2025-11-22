'use client'

import { useState } from 'react'
import { grammarLessons, getGrammarByDifficulty } from '@/data/grammar'
import { GrammarLesson } from '@/types'
import { ChevronRight, BookOpen } from 'lucide-react'
import Link from 'next/link'

export default function GrammarPage() {
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all')

  let filteredLessons = grammarLessons
  if (selectedDifficulty !== 'all') {
    filteredLessons = getGrammarByDifficulty(selectedDifficulty)
  }

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Grammar Lessons</h1>

      {/* Filter */}
      <div className="bg-white rounded-xl p-6 shadow-md mb-8">
        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value as any)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All Levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredLessons.map((lesson) => (
          <GrammarLessonCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </div>
  )
}

function GrammarLessonCard({ lesson }: { lesson: GrammarLesson }) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{lesson.title}</h3>
          <h4 className="text-lg text-primary-600 mb-2">{lesson.titleKyrgyz}</h4>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          lesson.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
          lesson.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {lesson.difficulty}
        </span>
      </div>

      <p className="text-gray-600 mb-2">{lesson.description}</p>
      <p className="text-gray-500 text-sm mb-4">{lesson.descriptionKyrgyz}</p>

      {isExpanded && (
        <div className="mt-4 space-y-4">
          <div>
            <h5 className="font-semibold text-gray-900 mb-2">Explanation:</h5>
            <p className="text-gray-700 mb-2">{lesson.content}</p>
            <p className="text-gray-600 text-sm">{lesson.contentKyrgyz}</p>
          </div>

          <div>
            <h5 className="font-semibold text-gray-900 mb-2">Examples:</h5>
            <div className="space-y-2">
              {lesson.examples.map((example, idx) => (
                <div key={idx} className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-gray-900 font-medium">{example.english}</p>
                  <p className="text-gray-600 text-sm">{example.kyrgyz}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-4 text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
      >
        {isExpanded ? 'Show Less' : 'Show More'}
        <ChevronRight className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
      </button>
    </div>
  )
}

