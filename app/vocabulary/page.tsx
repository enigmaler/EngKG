'use client'

import { useState } from 'react'
import { vocabularyData, getCategories, getVocabularyByCategory, getVocabularyByDifficulty } from '@/data/vocabulary'
import { VocabularyWord } from '@/types'
import { Volume2, Filter } from 'lucide-react'

export default function VocabularyPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = ['All', ...getCategories()]
  
  let filteredWords = vocabularyData

  if (selectedCategory !== 'All') {
    filteredWords = getVocabularyByCategory(selectedCategory)
  }

  if (selectedDifficulty !== 'all') {
    filteredWords = filteredWords.filter(word => word.difficulty === selectedDifficulty)
  }

  if (searchTerm) {
    filteredWords = filteredWords.filter(word =>
      word.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
      word.kyrgyz.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }

  const playPronunciation = (word: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word)
      utterance.lang = 'en-US'
      window.speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Vocabulary Lessons</h1>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-md mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search words..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-4">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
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
        </div>
      </div>

      {/* Words Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWords.map((word) => (
          <WordCard key={word.id} word={word} onPlayPronunciation={playPronunciation} />
        ))}
      </div>

      {filteredWords.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No words found. Try adjusting your filters.
        </div>
      )}
    </div>
  )
}

function WordCard({ word, onPlayPronunciation }: { word: VocabularyWord; onPlayPronunciation: (word: string) => void }) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div
      className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className="flex items-start justify-between mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          word.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
          word.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {word.difficulty}
        </span>
        <span className="text-xs text-gray-500">{word.category}</span>
      </div>

      {!isFlipped ? (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-2xl font-bold text-gray-900">{word.english}</h3>
            {word.pronunciation && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onPlayPronunciation(word.english)
                }}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <Volume2 className="w-4 h-4 text-primary-600" />
              </button>
            )}
          </div>
          {word.pronunciation && (
            <p className="text-sm text-gray-500 mb-4">/{word.pronunciation}/</p>
          )}
          {word.exampleEnglish && (
            <p className="text-gray-600 italic mb-2">"{word.exampleEnglish}"</p>
          )}
        </div>
      ) : (
        <div>
          <h3 className="text-2xl font-bold text-primary-600 mb-2">{word.kyrgyz}</h3>
          {word.exampleKyrgyz && (
            <p className="text-gray-600 italic">"{word.exampleKyrgyz}"</p>
          )}
        </div>
      )}

      <div className="mt-4 text-xs text-gray-400 text-center">
        Click to flip
      </div>
    </div>
  )
}

