export interface VocabularyWord {
  id: string
  english: string
  kyrgyz: string
  pronunciation?: string
  exampleEnglish?: string
  exampleKyrgyz?: string
  category: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
}

export interface GrammarLesson {
  id: string
  title: string
  titleKyrgyz: string
  description: string
  descriptionKyrgyz: string
  content: string
  contentKyrgyz: string
  examples: {
    english: string
    kyrgyz: string
  }[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
}

export interface Phrase {
  id: string
  english: string
  kyrgyz: string
  category: string
  pronunciation?: string
}

export interface Quiz {
  id: string
  title: string
  questions: QuizQuestion[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
}

export interface QuizQuestion {
  id: string
  question: string
  questionKyrgyz: string
  options: string[]
  correctAnswer: number
  explanation?: string
  explanationKyrgyz?: string
}

export interface UserProgress {
  vocabularyLearned: number
  grammarLessonsCompleted: number
  quizzesCompleted: number
  currentStreak: number
  totalWords: number
}

