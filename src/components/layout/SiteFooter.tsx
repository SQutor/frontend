import { Link } from 'react-router-dom'
import SqutorLogo from '../ui/SqutorLogo'

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] px-4 py-8 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
        <div className="flex items-center gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <SqutorLogo className="h-6 w-6" />
            <span>SQA AI Study Tutor</span>
          </div>
          <Link to="/team" className="text-slate-400 transition hover:text-slate-200">
            Team &amp; Credits
          </Link>
        </div>
        <p className="font-martian text-xs text-slate-500">
          made with{' '}
          <span className="inline-block cursor-default transition-all duration-200 hover:scale-110 hover:text-brand-pink hover:[filter:drop-shadow(0_0_6px_rgba(255,46,136,0.85))]">
            ❤︎
          </span>{' '}
          by{' '}
          <a
            href="https://github.com/kacphur"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block transition-all duration-200 hover:scale-110 hover:text-white hover:[filter:drop-shadow(0_0_6px_rgba(255,255,255,0.85))]"
          >
            kacp
          </a>
          , ver: v{__APP_VERSION__}
        </p>
      </div>
    </footer>
  )
}
