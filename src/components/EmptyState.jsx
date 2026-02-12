import React from 'react'
import { ClipboardList } from 'lucide-react'

function EmptyState() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-12 text-center">
      <div className="flex justify-center mb-4">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
          <ClipboardList size={40} className="text-gray-400" />
        </div>
      </div>
      <h3 className="text-lg font-medium text-gray-700 mb-2">
        할일이 없습니다
      </h3>
      <p className="text-sm text-gray-500">
        새로운 할일을 추가하여 하루를 계획해보세요!
      </p>
    </div>
  )
}

export default EmptyState