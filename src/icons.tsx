/* Line icons, 24×24, drawn with currentColor so they take the text colour. */
const paths: Record<string, string> = {
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  expand: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  download: 'M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 20h14',
  mail: 'M3.5 6.5h17v11h-17zM3.5 7l8.5 6.5L20.5 7',
  phone:
    'M5 4h3.5l1.5 4.5-2.2 1.4a11 11 0 006.3 6.3l1.4-2.2L20 15.5V19a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z',
  pin: 'M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  linkedin: 'M4.5 9.5h3v10h-3zM6 4.5a1.6 1.6 0 110 3.2 1.6 1.6 0 010-3.2zM10.5 9.5h2.9v1.5c.5-.9 1.7-1.8 3.4-1.8 3 0 3.7 2 3.7 4.6v5.7h-3v-5c0-1.3-.1-2.8-1.8-2.8s-2.2 1.3-2.2 2.7v5.1h-3z',
  send: 'M4 12l16-8-6 16-2.5-6.5zM11.5 13.5L20 4',
  close: 'M6 6l12 12M18 6L6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  arrow: 'M5 12h14m-5-5l5 5-5 5',
  pharmacy: 'M9 3.5h6v5h5v6h-5v5H9v-5H4v-6h5z',
  code: 'M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15',
  support: 'M4 13v-1a8 8 0 0116 0v1M4 13h3v5H5a1 1 0 01-1-1zM20 13h-3v5h2a1 1 0 001-1zM17 18c0 1.5-2 2.5-5 2.5',
  warehouse: 'M3 20V9l9-5 9 5v11M7 20v-7h10v7M7 16.5h10',
  flow: 'M4 6.5h6M14 6.5h6M10 6.5a2 2 0 104 0 2 2 0 10-4 0M7 6.5v6a3 3 0 003 3h7M14 12.5l3 3-3 3',
  apps: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  automate: 'M4 7h9l-3-3M20 17h-9l3 3M13 7a4 4 0 014 4M11 17a4 4 0 01-4-4',
  pages: 'M4 5h16v14H4zM4 9h16M7 7h.01M9.5 7h.01M8 12.5h8M8 15.5h5',
  sharepoint: 'M9 9a4 4 0 100-.01M16 14.5a3 3 0 100-.01M15 6a2.5 2.5 0 100-.01M12.2 10.8l1.6 1.6M11.6 7.4l1.2-.6',
  globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c2.5 2.6 3.5 5.6 3.5 9s-1 6.4-3.5 9c-2.5-2.6-3.5-5.6-3.5-9s1-6.4 3.5-9z',
  mobile: 'M7 3h10v18H7zM10.5 18h3',
  school: 'M2.5 9L12 4.5 21.5 9 12 13.5zM6 11v5c3.5 2.5 8.5 2.5 12 0v-5M21.5 9v5',
  doc: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 15.5h6M9 8.5h2',
  check: 'M4.5 12.5l5 5 10-11',
  cash: 'M3 7h18v10H3zM12 9.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM6 10v4M18 10v4',
  clock: 'M12 3.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17zM12 7.5V12l3 2',
  bell: 'M6 16v-5a6 6 0 0112 0v5l1.5 2h-15zM10 20.5h4',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18',
}

export function Icon({ name, className = '' }: { name: string; className?: string }) {
  const filled = name === 'linkedin'
  return (
    <svg
      viewBox="0 0 24 24"
      className={`ic ${className}`}
      aria-hidden="true"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}

/** Flutter's mark, drawn here because the repo has no image for it. */
export function FlutterMark() {
  return (
    <svg viewBox="0 0 24 24" className="logo" aria-hidden="true">
      <path d="M14.6 2 4.4 12.2l3.1 3.1L20.8 2z" fill="#54C5F8" />
      <path d="M14.6 11.3 9.1 16.8l3.2 3.1 2.3-2.3L20.8 11.3z" fill="#54C5F8" />
      <path d="M12.3 19.9 14.6 22h6.2l-6.2-6.2z" fill="#01579B" />
    </svg>
  )
}
