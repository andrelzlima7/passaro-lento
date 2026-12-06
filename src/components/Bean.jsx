export default function Bean({ size = 28, color = 'var(--roast)', style, className = '' }) {
  return (
    <svg viewBox="0 0 40 52" width={size} height={size * 1.3} style={style} className={className} aria-hidden="true">
      <ellipse cx="20" cy="26" rx="17" ry="23" fill={color} />
      <path d="M20 5 C12 18 28 32 20 47" fill="none" stroke="var(--cream)" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
