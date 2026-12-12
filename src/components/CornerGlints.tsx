/**
 * Subtle spatial glass corner specular rim glints inspired by refractive visionOS glass cards.
 */
export function CornerGlints({ accent = 'blue' }: { accent?: 'blue' | 'violet' }) {
  const accentLine =
    accent === 'violet'
      ? 'via-violet-300/55'
      : 'via-sky-300/55';

  return (
    <div className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden="true">
      {/* Top-left crisp specular hairline */}
      <span className="absolute top-0 left-8 w-24 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent" />
      <span className="absolute top-6 left-0 w-px h-14 bg-gradient-to-b from-transparent via-white/35 to-transparent" />

      {/* Bottom-right crisp specular hairline */}
      <span className={`absolute bottom-0 right-8 w-24 h-px bg-gradient-to-r from-transparent ${accentLine} to-transparent`} />
      <span className="absolute bottom-6 right-0 w-px h-14 bg-gradient-to-t from-transparent via-white/30 to-transparent" />
    </div>
  );
}
