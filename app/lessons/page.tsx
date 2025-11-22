import Link from 'next/link'
import { BookOpen, GraduationCap, MessageSquare, Award } from 'lucide-react'

export default function LessonsPage() {
  const lessonCategories = [
    {
      icon: BookOpen,
      title: 'Beginner Vocabulary',
      description: 'Start with essential words for daily communication',
      href: '/vocabulary?difficulty=beginner',
      count: '50+ words',
      color: 'bg-blue-500',
    },
    {
      icon: GraduationCap,
      title: 'Beginner Grammar',
      description: 'Learn basic English grammar rules',
      href: '/grammar?difficulty=beginner',
      count: '5 lessons',
      color: 'bg-green-500',
    },
    {
      icon: BookOpen,
      title: 'Intermediate Vocabulary',
      description: 'Expand your vocabulary with more complex words',
      href: '/vocabulary?difficulty=intermediate',
      count: '30+ words',
      color: 'bg-yellow-500',
    },
    {
      icon: GraduationCap,
      title: 'Intermediate Grammar',
      description: 'Master intermediate grammar concepts',
      href: '/grammar?difficulty=intermediate',
      count: '3 lessons',
      color: 'bg-orange-500',
    },
    {
      icon: BookOpen,
      title: 'Advanced Vocabulary',
      description: 'Learn advanced words for professional use',
      href: '/vocabulary?difficulty=advanced',
      count: '20+ words',
      color: 'bg-red-500',
    },
    {
      icon: GraduationCap,
      title: 'Advanced Grammar',
      description: 'Complex grammar for advanced learners',
      href: '/grammar?difficulty=advanced',
      count: '2 lessons',
      color: 'bg-purple-500',
    },
    {
      icon: MessageSquare,
      title: 'Common Phrases',
      description: 'Essential phrases for everyday conversations',
      href: '/phrases',
      count: '22 phrases',
      color: 'bg-pink-500',
    },
    {
      icon: Award,
      title: 'Practice Quizzes',
      description: 'Test your knowledge with interactive quizzes',
      href: '/quizzes',
      count: '3 quizzes',
      color: 'bg-indigo-500',
    },
  ]

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">All Lessons</h1>
      <p className="text-xl text-gray-600 mb-8">
        Choose a category to start learning
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessonCategories.map((category, index) => {
          const Icon = category.icon
          return (
            <Link
              key={index}
              href={category.href}
              className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`${category.color} w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className="text-white w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {category.title}
              </h3>
              <p className="text-gray-600 mb-3">
                {category.description}
              </p>
              <div className="text-sm text-primary-600 font-medium">
                {category.count}
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

