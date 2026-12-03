/** Text where `**text**` marks a key detail. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/).map((part, i) =>
        i % 2 ? (
          <strong key={i} className="hl">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  )
}
