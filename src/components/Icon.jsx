// Line icons in the style of the brand banner (thin white strokes).
const paths = {
  tee: <path d="M8 6l4-2c1 2 2.5 3 4 3s3-1 4-3l4 2 4 6-4 2.5-1.5-1.5V28H9.5V13L8 14.5 4 12z" />,
  hoodie: (
    <>
      <path d="M11 6c0-2 2.2-3 5-3s5 1 5 3l5 3 3 9-3 1.5V28H6v-8.5L3 18l3-9z" />
      <path d="M11 6c0 3 2 5.5 5 5.5S21 9 21 6M14 11.5V16M18 11.5V16M10 22h12" />
    </>
  ),
  shirt: (
    <>
      <path d="M11 4h10l6 3 2 7-4 1v13H7V15l-4-1 2-7z" />
      <path d="M11 4l5 5 5-5M16 9v19M19 14h3v3h-3z" />
    </>
  ),
  cargo: (
    <>
      <path d="M9 3h14l1.5 25H18l-2-15-2 15H7.5z" />
      <path d="M9 7h14M8 15h4v5H8.4M24 15h-4v5h3.6" />
    </>
  ),
  jeans: (
    <>
      <path d="M9 3h14l2 25h-6l-3-16-3 16H7z" />
      <path d="M9 7h14M16 7v5M11 7c0 2-1 3-2.5 3.5M21 7c0 2 1 3 2.5 3.5" />
    </>
  ),
  cotton: (
    <>
      <path d="M10 17a5 5 0 0 1 1-9.9A6 6 0 0 1 22.5 9 4.5 4.5 0 0 1 22 18H10z" />
      <path d="M16 18v10M16 23l-4-3M16 21l4-3" />
    </>
  ),
  feather: (
    <>
      <path d="M26 4C14 6 8 14 8 24l-3 4" />
      <path d="M26 4c0 10-6 18-18 20M13 19h7M16 14h6" />
    </>
  ),
  diamond: (
    <>
      <path d="M9 5h14l5 7-12 16L4 12z" />
      <path d="M4 12h24M13 5l-2 7 5 16 5-16-2-7" />
    </>
  ),
  pin: (
    <>
      <path d="M16 29s9-8.4 9-15a9 9 0 0 0-18 0c0 6.6 9 15 9 15z" />
      <circle cx="16" cy="14" r="3.2" />
    </>
  ),
  phone: <path d="M7 4h5l2 7-3 2a17 17 0 0 0 8 8l2-3 7 2v5a3 3 0 0 1-3 3C14 28 4 18 4 7a3 3 0 0 1 3-3z" />,
  arrow: <path d="M5 16h21M18 8l8 8-8 8" />,
  instagram: (
    <>
      <rect x="4" y="4" width="24" height="24" rx="7" />
      <circle cx="16" cy="16" r="5.5" />
      <circle cx="23" cy="9" r="1" fill="currentColor" />
    </>
  ),
  facebook: <path d="M19 29V17.5h4l.6-4.6H19V10c0-1.3.4-2.2 2.3-2.2H24V3.7A33 33 0 0 0 20.4 3.5c-3.5 0-6 2.2-6 6.1v3.3h-4v4.6h4V29" />,
  whatsapp: (
    <>
      <path d="M5.5 26.5l1.6-5.8A11.5 11.5 0 1 1 11.4 25z" />
      <path d="M12 10.5c.4-.6 1.4-.7 1.7 0l1.2 2.7c.2.4 0 .9-.3 1.2l-.8.8c.9 1.9 2.4 3.4 4.3 4.3l.8-.8c.3-.3.8-.5 1.2-.3l2.7 1.2c.6.3.6 1.3 0 1.7-1.2 1-2.8 1.4-4.3.8a13.5 13.5 0 0 1-7.2-7.2c-.6-1.5-.3-3.1.7-4.4z" />
    </>
  ),
}

export default function Icon({ name, size = 32, className = '', strokeWidth = 1.6 }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
