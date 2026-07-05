import { motion } from 'framer-motion'
import SiteHeader from '../layout/SiteHeader'
import SiteFooter from '../layout/SiteFooter'
import Avatar from '../ui/Avatar'
import { teamSections, credits } from '../../data/team'
import type { TeamMember } from '../../types'
import { DiscordIcon, GitHubIcon, LinkIcon, UsersIcon } from '../ui/icons'

function MemberCard({ member, delay }: { member: TeamMember; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      className="app-card flex w-60 flex-col items-center gap-2.5 p-5 text-center"
    >
      <Avatar
        avatar={member.avatarPreset ? { type: 'preset', value: member.avatarPreset } : undefined}
        username={member.name}
        size="lg"
        shape="square"
      />
      <div className="flex items-center gap-1.5">
        <span
          className={`h-2 w-2 shrink-0 rounded-full ${
            member.status === 'online' ? 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]' : 'bg-slate-600'
          }`}
        />
        <span className="font-display font-semibold text-white">{member.name}</span>
      </div>
      <span className="badge border-brand-blue/30 bg-brand-blue/10 text-brand-blue">{member.role}</span>
      {member.comment && <p className="text-xs leading-relaxed text-slate-400">{member.comment}</p>}
      {member.socials && (member.socials.github || member.socials.discord || member.socials.website) && (
        <div className="mt-1 flex items-center gap-3 text-slate-500">
          {member.socials.github && (
            <a href={member.socials.github} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
              <GitHubIcon className="h-4 w-4" />
            </a>
          )}
          {member.socials.discord && (
            <a href={member.socials.discord} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
              <DiscordIcon className="h-4 w-4" />
            </a>
          )}
          {member.socials.website && (
            <a href={member.socials.website} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
              <LinkIcon className="h-4 w-4" />
            </a>
          )}
        </div>
      )}
    </motion.div>
  )
}

export default function Team() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <SiteHeader />

      <div className="mx-auto flex max-w-4xl flex-col gap-16 px-4 py-16 md:px-8 md:py-20">
        <div className="text-center">
          <span className="badge mx-auto w-fit border-brand-pink/30 bg-brand-pink/10 text-brand-pink">
            <UsersIcon className="h-3.5 w-3.5" /> The people behind it
          </span>
          <h1 className="font-display mt-5 text-3xl font-bold text-white sm:text-4xl">Meet the team</h1>
          <p className="mx-auto mt-3 max-w-lg text-slate-400">
            Everyone who keeps SQA AI Study Tutor running, moderated and improving.
          </p>
        </div>

        {teamSections.map((section) => (
          <section key={section.section} className="flex flex-col items-center gap-6 text-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold text-white">{section.section}</h2>
              {section.description && <p className="mt-2 text-sm leading-relaxed text-slate-400">{section.description}</p>}
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {section.members.map((member, i) => (
                <MemberCard key={member.name} member={member} delay={i * 0.05} />
              ))}
            </div>
          </section>
        ))}

        <section className="flex flex-col items-center gap-6">
          <div className="max-w-xl text-center">
            <h2 className="font-display text-2xl font-bold text-white">Credits &amp; thanks</h2>
            <p className="mt-2 text-sm text-slate-400">The tools, ideas and people this project leans on.</p>
          </div>
          <div className="app-card flex w-full max-w-2xl flex-col divide-y divide-white/[0.06] p-2">
            {credits.map((c) => (
              <div
                key={c.label}
                className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="shrink-0 text-sm font-semibold text-white">{c.label}</span>
                <span className="text-sm text-slate-400 sm:text-right">{c.detail}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <SiteFooter />
    </div>
  )
}
