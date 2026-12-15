import clsx from 'clsx'

/**
 * Pill-shaped two-or-more option switch (feature explorer web/mobile,
 * pricing monthly/annually).
 */
export function SegmentedSwitch<T extends string>({
  value,
  options,
  onChange,
  className,
}: {
  value: T
  options: ReadonlyArray<{ value: T; label: React.ReactNode }>
  onChange: (value: T) => void
  className?: string
}) {
  return (
    <div
      className={clsx(
        'inline-flex gap-1 rounded-full bg-green-100/70 p-1.5',
        className,
      )}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={clsx(
            'rounded-full px-4 py-2.5 text-[0.9375rem] font-semibold transition-colors sm:px-5',
            value === option.value
              ? 'bg-gray-950 text-white'
              : 'text-gray-700 hover:text-gray-950',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
