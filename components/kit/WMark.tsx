/**
 * The WeThink mark, drawn rather than served as a raster, so it stays
 * sharp, recolours, and can be stroked on by the curtain later. The PNGs
 * stay where they are for the wallet passes and the print scripts.
 */
export default function WMark({
  size = 34,
  variant = 'ramp',
  className = '',
  id = 'wm',
}: {
  size?: number
  variant?: 'ramp' | 'current'
  className?: string
  id?: string
}) {
  const stroke = variant === 'ramp' ? `url(#${id})` : 'currentColor'
  return (
    <svg
      viewBox="0 0 50 38"
      width={size}
      height={(size * 38) / 50}
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {variant === 'ramp' && (
        <defs>
          <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#03CFF2" />
            <stop offset="0.48" stopColor="#108FFC" />
            <stop offset="1" stopColor="#983CFC" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M6 8 L15 30 L24 15 L33 30 L42 8"
        stroke={stroke}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
