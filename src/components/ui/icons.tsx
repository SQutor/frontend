import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const base = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export const HomeIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M3 11.5 12 4l9 7.5" />
    <path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9" />
  </svg>
)

export const BookIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 0 4 22z" />
    <path d="M4 5.5v13A2.5 2.5 0 0 0 6.5 21H19" />
  </svg>
)

export const SparklesIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M11 3 12.5 8 18 9.5 12.5 11 11 16 9.5 11 4 9.5 9.5 8Z" />
    <path d="M18.5 15 19.3 17.2 21.5 18 19.3 18.8 18.5 21 17.7 18.8 15.5 18 17.7 17.2Z" />
  </svg>
)

export const PenIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 20.5 4.7 17 15.5 6.2a1.5 1.5 0 0 1 2.1 0l1.2 1.2a1.5 1.5 0 0 1 0 2.1L8 20.5z" />
    <path d="M14 8 17 11" />
  </svg>
)

export const TimerIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l3 2" />
    <path d="M9.5 2h5" />
  </svg>
)

export const ChartIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 20V10M11 20V4M18 20v-7" />
    <path d="M2 20h20" />
  </svg>
)

export const CardsIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="4" y="7" width="13" height="14" rx="2" />
    <path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h9A1.5 1.5 0 0 1 20 5.5v10a1.5 1.5 0 0 1-1.5 1.5H17" />
  </svg>
)

export const FireIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 2c1 3-3 4-3 8a3 3 0 0 0 6 0c1.2 1 2 2.6 2 4.2A5.2 5.2 0 0 1 11.8 22 5.6 5.6 0 0 1 6 16.4C6 11 12 8 12 2Z" />
  </svg>
)

export const CheckIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7" />
  </svg>
)

export const AlertIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 3 21.5 20H2.5Z" />
    <path d="M12 10v4" />
    <path d="M12 17.5v.1" />
  </svg>
)

export const CrossIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)

export const ArrowLeftIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M19 12H5" />
    <path d="m11 18-6-6 6-6" />
  </svg>
)

export const ChevronRightIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m9 6 6 6-6 6" />
  </svg>
)

export const LightbulbIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M9 18h6" />
    <path d="M10 21h4" />
    <path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1.1 2h5c.1-.8.5-1.5 1.1-2A6 6 0 0 0 12 3Z" />
  </svg>
)

export const WandIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m4 20 11-11" />
    <path d="M14 9.5 15.5 8 20 12.5 18.5 14Z" />
    <path d="M6 5V2M4.5 3.5h3M18 5v3M16.5 6.5h3" />
  </svg>
)

export const RefreshIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5" />
    <path d="M20.5 3.5v5h-5" />
    <path d="M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5" />
    <path d="M3.5 20.5v-5h5" />
  </svg>
)

export const ShieldIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 3 5 5.5v5.2c0 4.5 3 7.7 7 8.8 4-1.1 7-4.3 7-8.8V5.5Z" />
    <path d="m9 12 2 2 4-4.5" />
  </svg>
)

export const TrophyIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M7 4h10v5a5 5 0 0 1-10 0Z" />
    <path d="M7 5H4v1.5A3.5 3.5 0 0 0 7.5 10" />
    <path d="M17 5h3v1.5A3.5 3.5 0 0 1 16.5 10" />
    <path d="M12 14v3" />
    <path d="M9 20.5h6" />
    <path d="M9.5 17.5h5l.5 3h-6Z" />
  </svg>
)

export const LogOutIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M9 4H5.5A1.5 1.5 0 0 0 4 5.5v13A1.5 1.5 0 0 0 5.5 20H9" />
    <path d="M15.5 16 20 12l-4.5-4" />
    <path d="M20 12H9" />
  </svg>
)

export const UserIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
  </svg>
)

export const LockIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="5" y="10.5" width="14" height="9.5" rx="1.8" />
    <path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" />
  </svg>
)

export const EyeIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="2.7" />
  </svg>
)

export const EyeOffIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M3 3l18 18" />
    <path d="M10.6 5.7A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a15 15 0 0 1-3.3 4.1M6.3 6.9C4 8.5 2.5 12 2.5 12s3.5 6.5 9.5 6.5a9.6 9.6 0 0 0 3.4-.6" />
    <path d="M9.6 9.6a2.7 2.7 0 0 0 3.8 3.8" />
  </svg>
)

export const MedalIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="14.5" r="6" />
    <path d="m9 3 3 6 3-6" />
    <path d="M12 11.5v6" />
  </svg>
)

export const SettingsIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 3.5v2.2M12 18.3v2.2M4.6 6.6l1.6 1.6M17.8 15.8l1.6 1.6M3.5 12h2.2M18.3 12h2.2M4.6 17.4l1.6-1.6M17.8 8.2l1.6-1.6" />
  </svg>
)

export const UploadIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 15V4" />
    <path d="m7.5 8.5 4.5-4.5 4.5 4.5" />
    <path d="M5 16v2.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V16" />
  </svg>
)

export const CalendarIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="5" width="17" height="15" rx="2" />
    <path d="M3.5 9.5h17" />
    <path d="M8 3v3.5M16 3v3.5" />
  </svg>
)

export const ImageIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
    <circle cx="9" cy="10" r="2" />
    <path d="m4.5 17 5-5 3 3 3.5-3.5 4 4" />
  </svg>
)

export const FileIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M6 3.5h8l4.5 4.5V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
    <path d="M14 3.5V8h4.5" />
  </svg>
)

export const UsersIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="8.5" cy="9" r="3.2" />
    <path d="M2.8 19a5.7 5.7 0 0 1 11.4 0" />
    <circle cx="16.8" cy="9.5" r="2.6" />
    <path d="M15 12.2a5 5 0 0 1 6.2 4.8" />
  </svg>
)

export const GitHubIcon = (p: IconProps) => (
  <svg {...base} fill="currentColor" stroke="none" {...p}>
    <path d="M12 2.2a9.8 9.8 0 0 0-3.1 19.1c.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.2-3.3-1.2-.4-1-1-1.3-1-1.3-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.4-2.2-.2-4.5-1.1-4.5-4.8 0-1 .4-1.9 1-2.6-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.6 0 3.7-2.3 4.6-4.5 4.8.4.3.7 1 .7 2v2.9c0 .3.2.6.7.5A9.8 9.8 0 0 0 12 2.2Z" />
  </svg>
)

export const DiscordIcon = (p: IconProps) => (
  <svg {...base} fill="currentColor" stroke="none" {...p}>
    <path d="M18.9 5.5a16.6 16.6 0 0 0-4.1-1.3l-.2.4c1.4.3 2.2.8 3 1.4-1.6-.7-3.1-1-4.6-1s-3 .3-4.6 1c.8-.6 1.7-1.1 3-1.4l-.2-.4c-1.5.2-2.9.7-4.1 1.3C1 8.7.4 11.8.6 14.9c1.5 1.1 3 1.8 4.4 2.2l.6-1c-.7-.3-1.4-.6-2-1.1.2.1.4.3.6.4 2.7 1.3 5.7 1.3 8.4 0l.6-.4c-.6.4-1.3.8-2 1 .2.4.4.7.6 1.1 1.4-.4 2.9-1.1 4.4-2.2.3-3.6-.5-6.6-2.3-9.4ZM8.7 12.9c-.8 0-1.5-.8-1.5-1.7 0-1 .6-1.8 1.5-1.8s1.5.8 1.5 1.8c0 .9-.6 1.7-1.5 1.7Zm6.6 0c-.8 0-1.5-.8-1.5-1.7 0-1 .6-1.8 1.5-1.8s1.5.8 1.5 1.8c0 .9-.6 1.7-1.5 1.7Z" />
  </svg>
)

export const LinkIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M9.5 14.5 14.5 9.5" />
    <path d="M11 7l1.4-1.4a3.5 3.5 0 0 1 5 5L16 12" />
    <path d="M13 17l-1.4 1.4a3.5 3.5 0 0 1-5-5L8 12" />
  </svg>
)
