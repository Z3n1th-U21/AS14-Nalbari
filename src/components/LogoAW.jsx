// The crowned "AW" mark from the AS14 Nalbari Wear banner, redrawn as vector.
export function Crown({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 30" fill="currentColor" aria-hidden="true">
      <path d="M4 28L0 6l15 10L32 0l17 16L64 6l-4 22z" />
    </svg>
  )
}

export default function LogoAW({ className = '', title = 'AS14 Nalbari Wear' }) {
  return (
    <svg className={`logo-aw ${className}`} viewBox="0 0 132 100" role="img" aria-label={title}>
      <path d="M50 14l4-10 6 6 6-10 6 10 6-6 4 10z" fill="#fff" />
      <path d="M8 96L38 22h16L24 96z" fill="#fff" />
      <path d="M42 22h16l14 42 10-28h12l10 28 6-42h16L106 96H92L82 64 72 96H58z" fill="var(--red)" />
    </svg>
  )
}
