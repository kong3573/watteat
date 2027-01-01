/** Original side-view 까치. Simple shapes only, drawn for this site. */
export function MagpieMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox="0 0 88 64" role={title ? 'img' : 'presentation'} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <ellipse cx="40" cy="34" rx="18" ry="12" fill="#1b1b1b" />
      <ellipse cx="38" cy="38" rx="12" ry="8" fill="#f7f1e6" />
      <circle cx="24" cy="28" r="9" fill="#1b1b1b" />
      <circle cx="21.5" cy="26.5" r="1.5" fill="#f7f1e6" />
      <path d="M15 29.5 L6 32.5 L15 34.5 Z" fill="#2a2a2a" />
      <path d="M52 30 C68 22, 82 24, 86 34 C78 32, 68 36, 54 40 Z" fill="#1f3d4a" />
      <path d="M50 36 C64 40, 76 48, 80 58 C70 52, 60 46, 50 42 Z" fill="#16323c" />
      <path d="M54 32 C66 30, 76 32, 82 38" fill="none" stroke="#7eb0b8" strokeWidth="1.4" />
      <path d="M34 46 L32 56" stroke="#1b1b1b" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M42 46 L44 56" stroke="#1b1b1b" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
