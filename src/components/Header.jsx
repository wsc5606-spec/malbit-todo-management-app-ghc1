import React from 'react'
import { Calendar, CheckCircle2 } from 'lucide-react'

function Header({ totalCount, completedCount }) {
  const today = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  })

  return (
    <header className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">SimpleTask</h1>
          <div className="flex items-center gap-2 mt-2 text-gray-600">
            <Calendar size={18} />
            <p className="text-sm">{today}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 mt-4 sm:mt-0">
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-semibold">{totalCount}</span>
            </div>
            <span className="text-sm text-gray-600">전체</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-green-600 font-semibold">{completedCount}</span>
            </div>
            <span className="text-sm text-gray-600">완료</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header