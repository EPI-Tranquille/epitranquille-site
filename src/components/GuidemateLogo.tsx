import clsx from 'clsx'
import Image from 'next/image'

import { guidemate } from '@/lib/guidemate'

/**
 * Logo de GuideMate : celui de l'en-tête de leur site (icône montagne en
 * sarcelle, puis le nom), ou le fichier fourni s'il est renseigné.
 */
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
        'inline-flex items-center gap-2 font-semibold text-gray-900',
        className,
      )}
    >
      <GuidemateIcon className="h-[1.2em] w-[1.2em]" />
      {guidemate.name}
    </span>
  )
}

/** Icône seule du logo GuideMate : la montagne en sarcelle de leur en-tête. */
export function GuidemateIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={clsx('flex-none text-teal-600', className)}
    >
      <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
    </svg>
  )
}
