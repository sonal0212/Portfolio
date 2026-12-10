/* Renders text with **marked** parts as a highlighter stroke (<mark class="hl">). */
export default function Highlight({ text }) {
  return String(text)
    .split(/(\*\*[^*]+\*\*)/g)
    .map((part, i) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <mark key={i} className="hl">{part.slice(2, -2)}</mark>
      ) : (
        part
      )
    )
}
