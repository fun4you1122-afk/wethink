import Link from 'next/link'

/**
 * One button, four voices. The fill is its own layer so it can animate
 * independently of the label, which is what lets a solid button wash with
 * the brand ramp without the text moving.
 */
type Variant = 'solid' | 'outline' | 'ghost' | 'arrow'

type Props = {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: Variant
  external?: boolean
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  'aria-label'?: string
}

export default function Button({
  children,
  href,
  onClick,
  variant = 'solid',
  external = false,
  className = '',
  type = 'button',
  disabled,
  ...rest
}: Props) {
  const cls = `btn btn-${variant} ${className}`.trim()
  const inner = (
    <>
      <span className="btn-bg" aria-hidden="true" />
      <span className="btn-inner">
        {children}
        {variant === 'arrow' && (
          <svg className="btn-chev" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M5.5 3.5 10 8l-4.5 4.5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
    </>
  )

  if (href) {
    if (external) {
      return (
        <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>
          {inner}
        </a>
      )
    }
    return (
      <Link href={href} className={cls} {...rest}>
        {inner}
      </Link>
    )
  }
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled} {...rest}>
      {inner}
    </button>
  )
}
