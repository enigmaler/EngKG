'use client'

import { BookOpen } from 'lucide-react'
import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-primary-600" />
            <span className="text-2xl font-bold text-gray-900">
              Kyrgyz-English Learning
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">🇰🇬 → 🇬🇧</span>
          </div>
        </div>
      </div>
    </header>
  )
}

