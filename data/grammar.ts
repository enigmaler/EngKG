import { GrammarLesson } from '@/types'

export const grammarLessons: GrammarLesson[] = [
  {
    id: '1',
    title: 'Present Simple Tense',
    titleKyrgyz: 'Жөнөкөй учур чак',
    description: 'Learn how to use the present simple tense for habits, routines, and general truths.',
    descriptionKyrgyz: 'Жөнөкөй учур чакты кайталануучу иш-аракеттер, күнүмдүк жүрүм-турум жана жалпы чындыктар үчүн колдонууну үйрөнүңүз.',
    content: 'The present simple is used to describe habits, routines, facts, and general truths. Use it with "I/you/we/they" + base verb, and "he/she/it" + verb + s/es.',
    contentKyrgyz: 'Жөнөкөй учур чак кайталануучу иш-аракеттер, күнүмдүк жүрүм-турум, фактылар жана жалпы чындыктарды сүрөттөө үчүн колдонулат. "I/you/we/they" + негизги этиш, жана "he/she/it" + этиш + s/es менен колдонуңуз.',
    examples: [
      {
        english: 'I go to work every day.',
        kyrgyz: 'Мен ар күнү жумушка барам.',
      },
      {
        english: 'She speaks English well.',
        kyrgyz: 'Ал англис тилин жакшы сүйлөйт.',
      },
      {
        english: 'The sun rises in the east.',
        kyrgyz: 'Күн чыгыштан чыгат.',
      },
    ],
    difficulty: 'beginner',
  },
  {
    id: '2',
    title: 'Present Continuous Tense',
    titleKyrgyz: 'Учурдагы чак',
    description: 'Learn how to use the present continuous tense for actions happening now.',
    descriptionKyrgyz: 'Азыр болуп жаткан иш-аракеттер үчүн учурдагы чакты колдонууну үйрөнүңүз.',
    content: 'The present continuous is used for actions happening right now or around the present time. Form: "am/is/are" + verb + "ing".',
    contentKyrgyz: 'Учурдагы чак азыр болуп жаткан же учурдагы убакытка жакын иш-аракеттер үчүн колдонулат. Форма: "am/is/are" + этиш + "ing".',
    examples: [
      {
        english: 'I am studying English now.',
        kyrgyz: 'Мен азыр англис тилин окуп жатам.',
      },
      {
        english: 'She is cooking dinner.',
        kyrgyz: 'Ал кечки ашты бышырып жатат.',
      },
      {
        english: 'They are playing football.',
        kyrgyz: 'Алар футбол ойношуп жатышат.',
      },
    ],
    difficulty: 'beginner',
  },
  {
    id: '3',
    title: 'Past Simple Tense',
    titleKyrgyz: 'Өткөн чак',
    description: 'Learn how to use the past simple tense for completed actions in the past.',
    descriptionKyrgyz: 'Өткөндө бүткөн иш-аракеттер үчүн өткөн чакты колдонууну үйрөнүңүз.',
    content: 'The past simple is used for completed actions in the past. Regular verbs add "-ed", irregular verbs have special forms.',
    contentKyrgyz: 'Өткөн чак өткөндө бүткөн иш-аракеттер үчүн колдонулат. Кадимки этиштер "-ed" кошушат, кадимки эмес этиштер атайын формаларга ээ.',
    examples: [
      {
        english: 'I went to the store yesterday.',
        kyrgyz: 'Мен кечээ дүкөнгө бардым.',
      },
      {
        english: 'She studied English last year.',
        kyrgyz: 'Ал өткөн жылы англис тилин окуган.',
      },
      {
        english: 'They played football yesterday.',
        kyrgyz: 'Алар кечээ футбол ойношту.',
      },
    ],
    difficulty: 'intermediate',
  },
  {
    id: '4',
    title: 'Future Simple Tense',
    titleKyrgyz: 'Келечек чак',
    description: 'Learn how to use "will" and "going to" for future actions.',
    descriptionKyrgyz: 'Келечектеги иш-аракеттер үчүн "will" жана "going to" колдонууну үйрөнүңүз.',
    content: 'The future simple uses "will" + base verb for predictions and spontaneous decisions, or "am/is/are going to" + base verb for planned actions.',
    contentKyrgyz: 'Келечек чак болжолдор жана спонтандык чечимдер үчүн "will" + негизги этиш, же пландалган иш-аракеттер үчүн "am/is/are going to" + негизги этиш колдонот.',
    examples: [
      {
        english: 'I will call you tomorrow.',
        kyrgyz: 'Мен сени эртең чалам.',
      },
      {
        english: 'She is going to study medicine.',
        kyrgyz: 'Ал медицинаны окуйт.',
      },
      {
        english: 'They will arrive at 5 PM.',
        kyrgyz: 'Алар саат 17:00дө келишет.',
      },
    ],
    difficulty: 'intermediate',
  },
  {
    id: '5',
    title: 'Present Perfect Tense',
    titleKyrgyz: 'Перфект учур чак',
    description: 'Learn how to use the present perfect for actions that happened at an unspecified time.',
    descriptionKyrgyz: 'Белгиленбеген убакытта болгон иш-аракеттер үчүн перфект учур чакты колдонууну үйрөнүңүз.',
    content: 'The present perfect uses "have/has" + past participle. It connects the past to the present and is used for experiences, changes, and continuing situations.',
    contentKyrgyz: 'Перфект учур чак "have/has" + өткөн чактын причастиясын колдонот. Ал өткөндү учур менен байланыштырат жана тажрыйбалар, өзгөрүүлөр жана улануучу абалдар үчүн колдонулат.',
    examples: [
      {
        english: 'I have visited London.',
        kyrgyz: 'Мен Лондонго барганмын.',
      },
      {
        english: 'She has finished her homework.',
        kyrgyz: 'Ал үй тапшырмасын бүтүрдү.',
      },
      {
        english: 'They have lived here for five years.',
        kyrgyz: 'Алар бул жерде беш жылдан бери жашашат.',
      },
    ],
    difficulty: 'advanced',
  },
]

export const getGrammarByDifficulty = (difficulty: 'beginner' | 'intermediate' | 'advanced') => {
  return grammarLessons.filter(lesson => lesson.difficulty === difficulty)
}

