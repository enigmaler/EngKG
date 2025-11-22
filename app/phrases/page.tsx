'use client'

import { useState } from 'react'
import { phrasesData, getPhrasesByCategory, getPhraseCategories } from '@/data/phrases'
import { Phrase } from '@/types'
import { Volume2 } from 'lucide-react'

export default function PhrasesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = ['All', ...getPhraseCategories()]
  
  let filteredPhrases = phrasesData

  if (selectedCategory !== 'All') {
    filteredPhrases = getPhrasesByCategory(selectedCategory)
  }

  if (searchTerm) {
    filteredPhrases = filteredPhrases.filter(phrase =>
      phrase.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
      phrase.kyrgyz.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }

  const playPronunciation = (phrase: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(phrase)
      utterance.lang = 'en-US'
      window.speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Common Phrases</h1>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-md mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search phrases..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Phrases Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPhrases.map((phrase) => (
          <PhraseCard key={phrase.id} phrase={phrase} onPlayPronunciation={playPronunciation} />
        ))}
      </div>

      {filteredPhrases.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No phrases found. Try adjusting your filters.
        </div>
      )}
    </div>
  )
}

function PhraseCard({ phrase, onPlayPronunciation }: { phrase: Phrase; onPlayPronunciation: (phrase: string) => void }) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div
      className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          {phrase.category}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation()
            onPlayPronunciation(phrase.english)
          }}
          className="p-2 hover:bg-gray-100 rounded-full"
        >
          <Volume2 className="w-4 h-4 text-primary-600" />
        </button>
      </div>

      {!isFlipped ? (
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">{phrase.english}</h3>
          {phrase.pronunciation && (
            <p className="text-sm text-gray-500 mb-2">/{phrase.pronunciation}/</p>
          )}
        </div>
      ) : (
        <div>
          <h3 className="text-xl font-bold text-primary-600">{phrase.kyrgyz}</h3>
        </div>
      )}

      <div className="mt-4 text-xs text-gray-400 text-center">
        Click to flip
      </div>
    </div>
  )
}

