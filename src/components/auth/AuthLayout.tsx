import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SqutorLogo from '../ui/SqutorLogo'

export default function AuthLayout({
  title,
  subtitle,
  icon,
  children,
  footer,
  wide,
}: {
  title: string
  subtitle: string
  icon: ReactNode
  children: ReactNode
  footer?: ReactNode
  wide?: boolean
}) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className={`app-card w-full ${wide ? 'max-w-lg' : 'max-w-sm'} p-7`}
      >
        <Link to="/" className="mb-6 flex items-center gap-2">
          <SqutorLogo className="h-8 w-8" />
          <span className="font-display font-semibold text-white">SQA AI Study Tutor</span>
        </Link>

        <div className="mb-6 flex flex-col items-center text-center">
          <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-brand-pink">
            {icon}
          </div>
          <h1 className="font-display mt-4 text-xl font-bold text-white">{title}</h1>
          <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
        </div>

        {children}

        {footer && <div className="mt-6 text-center text-sm text-slate-400">{footer}</div>}
      </motion.div>
    </div>
  )
}
