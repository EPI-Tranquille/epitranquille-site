import clsx from 'clsx'

/**
 * Lightweight CSS device frames used to present product screenshots on the
 * homepage. Purely decorative: the screenshot passed as children carries the
 * meaningful `alt` text.
 */

export function BrowserFrame({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={clsx(
        'overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_30px_80px_rgba(8,60,35,0.14)]',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="flex h-8 items-center gap-1.5 border-b border-gray-100 bg-gray-50 px-3.5"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
        <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
        <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
        <span className="ml-4 hidden text-xs text-gray-500 sm:inline">
          app.epitranquille.com
        </span>
      </div>
      {children}
    </div>
  )
}

/**
 * Phone bezel. With `cropped`, the bottom of the phone is cut off so that
 * only the top of the screen shows (used where vertical space is tight).
 */
export function PhoneMockup({
  className,
  cropped = false,
  children,
}: {
  className?: string
  cropped?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={clsx(
        'bg-gray-950 shadow-[0_24px_60px_rgba(0,0,0,0.25)]',
        cropped
          ? 'overflow-hidden rounded-t-[2.5rem] px-2 pt-2'
          : 'rounded-[2.25rem] p-2',
        className,
      )}
    >
      <div
        className={clsx(
          'overflow-hidden',
          cropped ? 'rounded-t-[2rem]' : 'rounded-[1.75rem]',
        )}
      >
        {children}
      </div>
    </div>
  )
}
