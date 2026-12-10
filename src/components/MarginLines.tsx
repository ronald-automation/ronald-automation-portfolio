// One thin ember line per side gutter of a white reading section. A brightness
// pulse travels down each line so it reads as a live status indicator.
// Decorative only: no pointer input, hidden from assistive tech.
export function MarginLines() {
  return (
    <div className="margin-lines" aria-hidden="true">
      <span className="margin-line margin-line--left">
        <span className="margin-line-pulse">
          <span className="margin-line-pulse-core" />
        </span>
      </span>
      <span className="margin-line margin-line--right">
        <span className="margin-line-pulse">
          <span className="margin-line-pulse-core" />
        </span>
      </span>
    </div>
  )
}
