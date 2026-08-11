import React from 'react'
import { Calendar, Cloud, CloudOff, RefreshCw } from 'lucide-react'

const SYNC_BADGES = {
  connecting: {
    icon: RefreshCw,
    label: '연결 중...',
    className: 'text-gray-500 bg-gray-100',
    spin: true,
  },
  synced: {
    icon: Cloud,
    label: '클라우드 동기화',
    className: 'text-primary-600 bg-primary-50',
    spin: false,
  },
  local: {
    icon: CloudOff,
    label: '로컬 저장',
    className: 'text-gray-500 bg-gray-100',
    spin: false,
  },
}

function Header({ totalCount, completedCount, syncState }) {
  const today = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  })

  const badge = SYNC_BADGES[syncState] || SYNC_BADGES.local
  const BadgeIcon = badge.icon

  return (
    <header className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">SimpleTask</h1>
            <span
              className={`flex items-center gap-1 px-2 py-1 text-xs rounded-full ${badge.className}`}
              title={syncState === 'local' ? '클라우드에 연결하지 못해 이 브라우저에만 저장됩니다' : undefined}
            >
              <BadgeIcon size={12} className={badge.spin ? 'animate-spin' : ''} />
              {badge.label}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-2 text-gray-600">
            <Calendar size={18} />
            <p className="text-sm">{today}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 mt-4 sm:mt-0">
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <span className="text-primary-600 font-semibold">{totalCount}</span>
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
