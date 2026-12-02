import '@/styles/preloader.css'

const lines = [
  [{ text: 'revv', accent: true }, { text: 'knew' }],
  [{ text: 'me' }, { text: 'dia', accent: true }, { text: '.' }],
]

// flatten to characters; `i` is continuous across both lines so the stagger flows
let n = 0
const rows = lines.map((segments) =>
  segments.flatMap(({ text, accent }) =>
    [...text].map((char) => ({ char, accent, i: n++ })),
  ),
)

export function Preloader({ onComplete }) {
  return (
    <div
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) onComplete?.()
      }}
      className="preloader-exit fixed inset-0 z-100 flex items-center justify-center bg-foreground"
    >
      <div
        role="img"
        aria-label="revvknew media"
        className="relative z-10 flex flex-col items-start text-5xl leading-[0.95] font-semibold tracking-wide text-background select-none"
      >
        {rows.map((row, r) => (
          <div key={r} className="flex" aria-hidden="true">
            {row.map(({ char, accent, i }) => (
              <span
                key={i}
                style={{ '--i': i }}
                className={`preloader-char inline-block ${accent ? 'text-primary' : ''}`}
              >
                {char}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="preloader-curve absolute top-full left-0 h-37.5 w-full rounded-[0_0_50%_50%/0_0_100%_100%] bg-foreground"
      />
    </div>
  )
}
