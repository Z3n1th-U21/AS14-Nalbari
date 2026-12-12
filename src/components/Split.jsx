// Wraps each character in a span so GSAP can animate letters individually.
export default function Split({ text, className = 'ch' }) {
  return (
    <>
      {[...text].map((c, i) => (
        <span key={i} className={className} aria-hidden="true">
          {c === ' ' ? ' ' : c}
        </span>
      ))}
    </>
  )
}
