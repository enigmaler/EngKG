import { Quiz } from '@/types'

export const quizzesData: Quiz[] = [
  {
    id: '1',
    title: 'Beginner Vocabulary Quiz',
    difficulty: 'beginner',
    questions: [
      {
        id: '1',
        question: 'What is the English word for "Салам"?',
        questionKyrgyz: '"Салам" деген англисче сөз кандай?',
        options: ['Hello', 'Goodbye', 'Thank you', 'Please'],
        correctAnswer: 0,
        explanation: 'Hello means "Салам" in Kyrgyz.',
        explanationKyrgyz: 'Hello кыргызча "Салам" дегенди билдирет.',
      },
      {
        id: '2',
        question: 'What is the English word for "Рахмат"?',
        questionKyrgyz: '"Рахмат" деген англисче сөз кандай?',
        options: ['Please', 'Thank you', 'Yes', 'No'],
        correctAnswer: 1,
        explanation: 'Thank you means "Рахмат" in Kyrgyz.',
        explanationKyrgyz: 'Thank you кыргызча "Рахмат" дегенди билдирет.',
      },
      {
        id: '3',
        question: 'What is the English word for "Эне"?',
        questionKyrgyz: '"Эне" деген англисче сөз кандай?',
        options: ['Father', 'Mother', 'Brother', 'Sister'],
        correctAnswer: 1,
        explanation: 'Mother means "Эне" in Kyrgyz.',
        explanationKyrgyz: 'Mother кыргызча "Эне" дегенди билдирет.',
      },
      {
        id: '4',
        question: 'What is the English word for "Ата"?',
        questionKyrgyz: '"Ата" деген англисче сөз кандай?',
        options: ['Mother', 'Father', 'Brother', 'Sister'],
        correctAnswer: 1,
        explanation: 'Father means "Ата" in Kyrgyz.',
        explanationKyrgyz: 'Father кыргызча "Ата" дегенди билдирет.',
      },
    ],
  },
  {
    id: '2',
    title: 'Present Simple Tense Quiz',
    difficulty: 'beginner',
    questions: [
      {
        id: '1',
        question: 'Choose the correct form: I ___ to work every day.',
        questionKyrgyz: 'Туура форманы тандаңыз: Мен ар күнү жумушка ___.',
        options: ['go', 'goes', 'going', 'went'],
        correctAnswer: 0,
        explanation: 'With "I", we use the base form "go".',
        explanationKyrgyz: '"I" менен биз негизги форма "go" колдонот.',
      },
      {
        id: '2',
        question: 'Choose the correct form: She ___ English well.',
        questionKyrgyz: 'Туура форманы тандаңыз: Ал англис тилин жакшы ___.',
        options: ['speak', 'speaks', 'speaking', 'spoke'],
        correctAnswer: 1,
        explanation: 'With "she", we add "s" to the verb: "speaks".',
        explanationKyrgyz: '"she" менен биз этишке "s" кошобуз: "speaks".',
      },
      {
        id: '3',
        question: 'Choose the correct form: They ___ football every weekend.',
        questionKyrgyz: 'Туура форманы тандаңыз: Алар ар дем алыш күнү футбол ___.',
        options: ['play', 'plays', 'playing', 'played'],
        correctAnswer: 0,
        explanation: 'With "they", we use the base form "play".',
        explanationKyrgyz: '"they" менен биз негизги форма "play" колдонот.',
      },
    ],
  },
  {
    id: '3',
    title: 'Common Phrases Quiz',
    difficulty: 'intermediate',
    questions: [
      {
        id: '1',
        question: 'How do you say "Кутмандуу таң" in English?',
        questionKyrgyz: '"Кутмандуу таң" дегенди англисче кантип айтасыз?',
        options: ['Good morning', 'Good afternoon', 'Good evening', 'Good night'],
        correctAnswer: 0,
        explanation: 'Good morning means "Кутмандуу таң".',
        explanationKyrgyz: 'Good morning кыргызча "Кутмандуу таң" дегенди билдирет.',
      },
      {
        id: '2',
        question: 'How do you say "Бул канча турат?" in English?',
        questionKyrgyz: '"Бул канча турат?" дегенди англисче кантип айтасыз?',
        options: ['How much is this?', 'What is this?', 'Where is this?', 'When is this?'],
        correctAnswer: 0,
        explanation: 'How much is this? means "Бул канча турат?".',
        explanationKyrgyz: 'How much is this? кыргызча "Бул канча турат?" дегенди билдирет.',
      },
    ],
  },
]

export const getQuizzesByDifficulty = (difficulty: 'beginner' | 'intermediate' | 'advanced') => {
  return quizzesData.filter(quiz => quiz.difficulty === difficulty)
}

