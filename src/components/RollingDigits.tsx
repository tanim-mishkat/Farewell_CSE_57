import { useState } from 'react'

function RollingDigit({ value }: { value: string }) {
  const [pair, setPair] = useState({ current: value, previous: value })
  if (pair.current !== value) setPair({ current: value, previous: pair.current })
  const changed = pair.previous !== pair.current

  return (
    <span className="digit">
      {changed && (
        <span key={`out-${pair.previous}-${pair.current}`} className="digit-out">
          {pair.previous}
        </span>
      )}
      <span key={`in-${pair.current}`} className={changed ? 'digit-in' : undefined}>
        {pair.current}
      </span>
    </span>
  )
}

/** A number whose digits roll when they change. */
export function RollingDigits({ value }: { value: string }) {
  return (
    <span className="inline-flex tabular-nums">
      {[...value].map((digit, i) => (
        <RollingDigit key={value.length - i} value={digit} />
      ))}
    </span>
  )
}
