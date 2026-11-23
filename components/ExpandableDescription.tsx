'use client'

import { useState } from 'react'

interface ExpandableDescriptionProps {
  description: string
  maxLines?: number
}

export function ExpandableDescription({ description, maxLines = 10 }: ExpandableDescriptionProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  // Split description into lines
  const lines = description.split('\n')
  const shouldShowMore = lines.length > maxLines

  // Get truncated description
  const truncatedDescription = lines.slice(0, maxLines).join('\n')

  return (
    <div className="space-y-3">
      <p className="text-muted-foreground text-sm sm:text-base whitespace-pre-wrap">
        {isExpanded ? description : truncatedDescription}
      </p>
      {shouldShowMore && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="inline-block text-primary hover:text-primary/80 font-semibold text-sm transition-colors"
        >
          {isExpanded ? 'Show Less' : 'Show More'}
        </button>
      )}
    </div>
  )
}