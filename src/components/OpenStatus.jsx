import { useOpenStatus } from '../hooks/useOpenStatus.js'

export default function OpenStatus({ className = '' }) {
  const { open, text } = useOpenStatus()

  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <span className="relative flex h-2 w-2">
        {open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-vine opacity-75" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${open ? 'bg-vine' : 'bg-red-400'}`} />
      </span>
      {text}
    </span>
  )
}