// Shared SVG filters: "rough" gives brush strokes their torn, painted edges.
export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <filter id="rough" x="-5%" y="-30%" width="110%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045 0.6" numOctaves="3" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  )
}

export function BrushStroke({ className = '', ...rest }) {
  return (
    <svg className={`brush ${className}`} viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true" {...rest}>
      <path
        filter="url(#rough)"
        fill="currentColor"
        d="M6 34C70 18 170 10 300 12c40 .6 70 2 94 6l-2 10c-60-4-150-2-230 8-60 7-110 14-150 20z"
      />
    </svg>
  )
}
