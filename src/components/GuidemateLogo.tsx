import clsx from 'clsx'
import Image from 'next/image'

import { guidemate } from '@/lib/guidemate'

/** Logo de Guidemate, ou son nom en logo texte tant que le fichier manque. */
export function GuidemateLogo({ className }: { className?: string }) {
  if (guidemate.logo) {
    return (
      <Image
        src={guidemate.logo}
        alt={`Logo ${guidemate.name}`}
        className={clsx('w-auto', className)}
      />
    )
  }
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 font-bold tracking-tight text-gray-900',
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-[1.1em] w-[1.1em] flex-none"
      >
        <path
          d="M2 20 9 7l4 7 3-4 6 10H2Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
      {guidemate.name}
    </span>
  )
}
