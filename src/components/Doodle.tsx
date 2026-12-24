import type { Doodle as Name } from '../content'

/* Little hand-drawn things. Decoration only, so screen readers skip them. */
const paths: Record<Name, string> = {
  car: 'M3.5 14.5l1.7-4a2 2 0 0 1 1.8-1.2h9.6a2 2 0 0 1 1.8 1.1l2 4.1M2.6 14.6h18.8v2.6a1 1 0 0 1-1 1H3.6a1 1 0 0 1-1-1zM6.4 20a1.7 1.7 0 1 0 .1 0zM17.4 20a1.7 1.7 0 1 0 .1 0z',
  bag: 'M4 8.5h16v10.6a1.4 1.4 0 0 1-1.4 1.4H5.4A1.4 1.4 0 0 1 4 19.1zM9 8.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2.5M8 8.6v11.8M16 8.6v11.8',
  plate: 'M14 5.2a6.8 6.8 0 1 1-.1 0zM14 8.6a3.4 3.4 0 1 1-.1 0zM3 3.6v4.6c0 1.2.6 1.9 1.4 1.9s1.4-.7 1.4-1.9V3.6M4.4 3.6v16.8',
  camera: 'M3.5 8h3.1L8 5.6h8L17.4 8h3.1a1 1 0 0 1 1 1v9.2a1 1 0 0 1-1 1h-17a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM12 9.6a3.6 3.6 0 1 1-.1 0zM18.5 10.4h.1',
  cake: 'M4 20.6h16M5.2 20.6v-6.8h13.6v6.8M5.2 16.6c1.5 1 3 1 4.5 0s3-1 4.5 0 3.1 1 4.6 0M12 13.6V10M12 6.4c1 1 1 2 0 2.6-1-.6-1-1.6 0-2.6z',
  sun: 'M2.8 17.4h18.4M6.8 17.3a5.2 5.2 0 0 1 10.4 0M12 8.6V5.6M6.4 11.2 4.4 9.3M17.6 11.2l2-1.9M5.5 20.5h13',
  sparkle: 'M11 3.5c.6 4.6 2.4 6.5 7 7.1-4.6.6-6.4 2.5-7 7.1-.6-4.6-2.4-6.5-7-7.1 4.6-.6 6.4-2.5 7-7.1zM19.2 3.2v3.4M17.5 4.9h3.4',
  cloud: 'M7.3 18.6h10.3a3.6 3.6 0 0 0 .4-7.2 5.1 5.1 0 0 0-9.8-1.1 4.1 4.1 0 0 0-.9 8.3zM15.5 4.2h2.6l-2.6 2.6h2.6',
  clapper: 'M3.6 10.2h16.8v8.8a1 1 0 0 1-1 1H4.6a1 1 0 0 1-1-1zM3.6 10.2 3 7.3a1 1 0 0 1 .8-1.2l14.6-2.8a1 1 0 0 1 1.2.8l.6 2.9zM7.6 5.4l1.8 3.5M12.2 4.5 14 8M10 13.4v4l3.4-2z',
  pin: 'M12 21.2s-6.4-6.1-6.4-11a6.4 6.4 0 0 1 12.8 0c0 4.9-6.4 11-6.4 11zM12 7.8a2.4 2.4 0 1 1-.1 0z',
  cup: 'M5 9.6h11v5.6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 11.2h1.4a2.3 2.3 0 0 1 0 4.6H16M8.6 3.6c-.9 1 .9 1.9 0 3.1M12.2 3.6c-.9 1 .9 1.9 0 3.1',
  star: 'M12 3.4l2.5 5.3 5.8.7-4.3 4 1.1 5.8L12 16.4l-5.1 2.8 1.1-5.8-4.3-4 5.8-.7z',
  heart: 'M12 19.8s-7.4-4.5-7.4-9.9A4.1 4.1 0 0 1 12 7.5a4.1 4.1 0 0 1 7.4 2.4c0 5.4-7.4 9.9-7.4 9.9z',
  flower: 'M12 10a2 2 0 1 1-.1 0zM12 3.6a3.1 3.1 0 0 1 0 6.2 3.1 3.1 0 0 1 0-6.2zM18.4 8.3a3.1 3.1 0 0 1-3 5.4 3.1 3.1 0 0 1 3-5.4zM15.9 15.9a3.1 3.1 0 0 1-5.3 2.8 3.1 3.1 0 0 1 5.3-2.8zM8.1 15.9a3.1 3.1 0 0 1 5.3 2.8 3.1 3.1 0 0 1-5.3-2.8zM5.6 8.3a3.1 3.1 0 0 1 3 5.4 3.1 3.1 0 0 1-3-5.4z',
  sprig: 'M6 21.2C9 16 12 11.5 18.2 4.8M9.6 15.6c-2.6-.2-4.2-1.9-4.5-4.5 2.6.2 4.2 1.9 4.5 4.5zM12.6 11.6c-.2-2.6 1-4.4 3.4-5.4.2 2.6-1 4.4-3.4 5.4zM13 13.6c2.5-.8 4.5 0 5.9 2.2-2.5.8-4.5 0-5.9-2.2z',
  envelope: 'M3.5 6.5h17v11.2a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1zM3.8 7l8.2 6.4L20.2 7',
  ticket: 'M3.5 7h17v3.1a1.9 1.9 0 0 0 0 3.8V17h-17v-3.1a1.9 1.9 0 0 0 0-3.8zM15 7.4v1.6M15 11.2v1.6M15 15v1.6',
}

export function Doodle({ name, className = '' }: { name: Name; className?: string }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={paths[name]} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Arrow({ back, className = '' }: { back?: boolean; className?: string }) {
  return (
    <svg className={`arrow ${className}`} viewBox="0 0 40 14" aria-hidden="true" focusable="false" style={back ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M1 7.5c9-1.2 22-.9 36-.4M31 2.2c2 2 4 3.6 6.4 4.9-2.6 1.3-4.6 2.9-6.6 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
