import Link from 'next/link'
import { BookOpen, GraduationCap, Award, MessageSquare, TrendingUp, Users } from 'lucide-react'

export default function Home() {
  const features = [
    {
      icon: BookOpen,
      title: 'Vocabulary Lessons',
      description: 'Learn essential English words with Kyrgyz translations and examples',
      href: '/vocabulary',
      color: 'bg-blue-500',
    },
    {
      icon: GraduationCap,
      title: 'Grammar Lessons',
      description: 'Master English grammar with clear explanations and exercises',
      href: '/grammar',
      color: 'bg-green-500',
    },
    {
      icon: MessageSquare,
      title: 'Common Phrases',
      description: 'Learn everyday English phrases for daily conversations',
      href: '/phrases',
      color: 'bg-purple-500',
    },
    {
      icon: Award,
      title: 'Practice Quizzes',
      description: 'Test your knowledge with interactive quizzes and exercises',
      href: '/quizzes',
      color: 'bg-orange-500',
    },
    {
      icon: TrendingUp,
      title: 'Progress Tracking',
      description: 'Monitor your learning progress and achievements',
      href: '/progress',
      color: 'bg-pink-500',
    },
    {
      icon: Users,
      title: 'Beginner to Advanced',
      description: 'Content for all skill levels from beginner to advanced',
      href: '/lessons',
      color: 'bg-indigo-500',
    },
  ]

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Learn English with Confidence
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          A comprehensive learning platform designed specifically for Kyrgyz speakers
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/vocabulary"
            className="px-8 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
          >
            Start Learning
          </Link>
          <Link
            href="/lessons"
            className="px-8 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-50 transition-colors shadow-lg border-2 border-primary-600"
          >
            Browse Lessons
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <Link
              key={index}
              href={feature.href}
              className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`${feature.color} w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className="text-white w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </Link>
          )
        })}
      </div>

      {/* Stats Section */}
      <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">
          Why Choose Our App?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">1000+</div>
            <div className="text-gray-600">Vocabulary Words</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">50+</div>
            <div className="text-gray-600">Grammar Lessons</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">200+</div>
            <div className="text-gray-600">Practice Exercises</div>
          </div>
        </div>
      </div>
    </div>
  )
}

