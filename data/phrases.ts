import { Phrase } from '@/types'

export const phrasesData: Phrase[] = [
  // Greetings
  {
    id: '1',
    english: 'Good morning',
    kyrgyz: 'Кутмандуу таң',
    category: 'Greetings',
    pronunciation: 'ɡʊd ˈmɔːrnɪŋ',
  },
  {
    id: '2',
    english: 'Good afternoon',
    kyrgyz: 'Кутмандуу күн',
    category: 'Greetings',
    pronunciation: 'ɡʊd ˌæftərˈnuːn',
  },
  {
    id: '3',
    english: 'Good evening',
    kyrgyz: 'Кутмандуу кеч',
    category: 'Greetings',
    pronunciation: 'ɡʊd ˈiːvnɪŋ',
  },
  {
    id: '4',
    english: 'Good night',
    kyrgyz: 'Кутмандуу түн',
    category: 'Greetings',
    pronunciation: 'ɡʊd naɪt',
  },
  {
    id: '5',
    english: 'How are you?',
    kyrgyz: 'Кандайсың?',
    category: 'Greetings',
    pronunciation: 'haʊ ɑːr juː',
  },
  {
    id: '6',
    english: 'I\'m fine, thank you',
    kyrgyz: 'Мен жакшы, рахмат',
    category: 'Greetings',
    pronunciation: 'aɪm faɪn θæŋk juː',
  },
  // Shopping
  {
    id: '7',
    english: 'How much does this cost?',
    kyrgyz: 'Бул канча турат?',
    category: 'Shopping',
    pronunciation: 'haʊ mʌtʃ dʌz ðɪs kɔːst',
  },
  {
    id: '8',
    english: 'I would like to buy this',
    kyrgyz: 'Мен муну сатып алгым келет',
    category: 'Shopping',
    pronunciation: 'aɪ wʊd laɪk tuː baɪ ðɪs',
  },
  {
    id: '9',
    english: 'Do you accept credit cards?',
    kyrgyz: 'Сиз кредит карталарды кабыл аласызбы?',
    category: 'Shopping',
    pronunciation: 'duː juː əkˈsept ˈkredɪt kɑːrdz',
  },
  {
    id: '10',
    english: 'Can I try this on?',
    kyrgyz: 'Мен муну кийип көрө аламбы?',
    category: 'Shopping',
    pronunciation: 'kæn aɪ traɪ ðɪs ɔːn',
  },
  // Restaurant
  {
    id: '11',
    english: 'I would like a table for two',
    kyrgyz: 'Мен эки киши үчүн стол каалайм',
    category: 'Restaurant',
    pronunciation: 'aɪ wʊd laɪk ə ˈteɪbəl fɔːr tuː',
  },
  {
    id: '12',
    english: 'What do you recommend?',
    kyrgyz: 'Эмнени сунуштайсыз?',
    category: 'Restaurant',
    pronunciation: 'wʌt duː juː ˌrekəˈmend',
  },
  {
    id: '13',
    english: 'The bill, please',
    kyrgyz: 'Эсеп, өтүнөмүн',
    category: 'Restaurant',
    pronunciation: 'ðə bɪl pliːz',
  },
  {
    id: '14',
    english: 'Is this dish spicy?',
    kyrgyz: 'Бул тамак ачуубу?',
    category: 'Restaurant',
    pronunciation: 'ɪz ðɪs dɪʃ ˈspaɪsi',
  },
  // Directions
  {
    id: '15',
    english: 'Where is the bathroom?',
    kyrgyz: 'Даараткана кайда?',
    category: 'Directions',
    pronunciation: 'wer ɪz ðə ˈbæθruːm',
  },
  {
    id: '16',
    english: 'How do I get to...?',
    kyrgyz: 'Мен кантип...га жетем?',
    category: 'Directions',
    pronunciation: 'haʊ duː aɪ ɡet tuː',
  },
  {
    id: '17',
    english: 'Turn left',
    kyrgyz: 'Солго бурул',
    category: 'Directions',
    pronunciation: 'tɜːrn left',
  },
  {
    id: '18',
    english: 'Turn right',
    kyrgyz: 'Оңго бурул',
    category: 'Directions',
    pronunciation: 'tɜːrn raɪt',
  },
  {
    id: '19',
    english: 'Go straight',
    kyrgyz: 'Түз барып кет',
    category: 'Directions',
    pronunciation: 'ɡoʊ streɪt',
  },
  // Emergency
  {
    id: '20',
    english: 'Help!',
    kyrgyz: 'Жардам!',
    category: 'Emergency',
    pronunciation: 'help',
  },
  {
    id: '21',
    english: 'Call the police',
    kyrgyz: 'Полицияны чакыр',
    category: 'Emergency',
    pronunciation: 'kɔːl ðə pəˈliːs',
  },
  {
    id: '22',
    english: 'I need a doctor',
    kyrgyz: 'Мага дарыгер керек',
    category: 'Emergency',
    pronunciation: 'aɪ niːd ə ˈdɒktər',
  },
]

export const getPhrasesByCategory = (category: string) => {
  return phrasesData.filter(phrase => phrase.category === category)
}

export const getPhraseCategories = () => {
  return Array.from(new Set(phrasesData.map(phrase => phrase.category)))
}

