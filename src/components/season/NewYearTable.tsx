/** Original 새해 밥상: 떡국, 전, 나물. Drawn for this site, not copied from the web. */
export function NewYearTable({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 280 180" aria-hidden="true">
      <ellipse cx="140" cy="158" rx="108" ry="12" fill="rgba(80, 28, 18, 0.18)" />
      <rect x="28" y="118" width="224" height="28" rx="8" fill="#8a4b2f" />
      <rect x="36" y="112" width="208" height="16" rx="6" fill="#a85a38" />

      {/* 떡국 */}
      <ellipse cx="92" cy="108" rx="46" ry="16" fill="#f4efe4" />
      <ellipse cx="92" cy="100" rx="40" ry="18" fill="#fffdf8" stroke="#e4d3b0" strokeWidth="2" />
      <ellipse cx="92" cy="98" rx="32" ry="12" fill="#f3e2c4" />
      <ellipse cx="80" cy="96" rx="7" ry="3.2" fill="#fff8ea" stroke="#e6d3ae" />
      <ellipse cx="96" cy="100" rx="7" ry="3.2" fill="#fff8ea" stroke="#e6d3ae" />
      <ellipse cx="104" cy="94" rx="6.5" ry="3" fill="#fff8ea" stroke="#e6d3ae" />
      <circle cx="86" cy="102" r="2.2" fill="#3f7a3a" />
      <circle cx="100" cy="93" r="2" fill="#3f7a3a" />

      {/* 전 */}
      <ellipse cx="188" cy="112" rx="38" ry="12" fill="#efe4cf" />
      <ellipse cx="188" cy="104" rx="32" ry="14" fill="#e2b15a" />
      <ellipse cx="188" cy="102" rx="26" ry="10" fill="#d39a3c" />
      <path d="M172 102 Q188 96 204 103" fill="none" stroke="#b57a28" strokeWidth="1.4" />
      <circle cx="180" cy="104" r="2" fill="#7a9a3a" />
      <circle cx="196" cy="100" r="1.8" fill="#7a9a3a" />

      {/* 나물 */}
      <ellipse cx="148" cy="128" rx="22" ry="8" fill="#f7f1e6" stroke="#e4d3b0" />
      <path d="M136 126 Q148 118 160 126" fill="none" stroke="#3f7a3a" strokeWidth="2.2" />
      <path d="M138 128 Q148 122 158 129" fill="none" stroke="#6a9a45" strokeWidth="2" />
      <ellipse cx="214" cy="128" rx="18" ry="7" fill="#f7f1e6" stroke="#e4d3b0" />
      <path d="M204 127 Q214 120 224 127" fill="none" stroke="#c45c26" strokeWidth="2" />

      {/* chopsticks */}
      <rect x="232" y="86" width="3" height="42" rx="1.5" fill="#6b3b24" transform="rotate(18 233 107)" />
      <rect x="238" y="86" width="3" height="42" rx="1.5" fill="#6b3b24" transform="rotate(18 239 107)" />
    </svg>
  );
}
