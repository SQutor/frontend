import Mascot from './Mascot'

export default function SqutorLogo({
  className = 'h-8 w-8',
  animated = false,
}: {
  className?: string
  animated?: boolean
}) {
  return (
    <div className={`shrink-0 ${className}`}>
      <Mascot className="h-full w-full" animated={animated} />
    </div>
  )
}
