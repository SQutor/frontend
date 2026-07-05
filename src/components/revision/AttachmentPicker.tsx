import { useRef, useState } from 'react'
import type { Attachment } from '../../types'
import { CrossIcon, FileIcon, ImageIcon, UploadIcon } from '../ui/icons'

const MAX_BYTES = 3 * 1024 * 1024

export default function AttachmentPicker({
  attachments,
  onChange,
}: {
  attachments: Attachment[]
  onChange: (next: Attachment[]) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState('')

  function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return
    const file = files[0]
    setError('')
    const isImage = file.type.startsWith('image/')
    const isPdf = file.type === 'application/pdf'
    if (!isImage && !isPdf) {
      setError('Only images and PDFs are accepted.')
      return
    }
    if (file.size > MAX_BYTES) {
      setError('File must be under 3MB.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange([
          ...attachments,
          { id: crypto.randomUUID(), name: file.name, kind: isImage ? 'image' : 'pdf', dataUrl: reader.result },
        ])
      }
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="flex flex-col gap-2">
      <button type="button" onClick={() => inputRef.current?.click()} className="btn-secondary w-fit !py-2 text-sm">
        <UploadIcon className="h-4 w-4" /> Attach image or PDF
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*,application/pdf"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      {error && <p className="text-xs text-rose-400">{error}</p>}
      {attachments.length > 0 && (
        <ul className="flex flex-col gap-1.5">
          {attachments.map((a) => (
            <li
              key={a.id}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-slate-300"
            >
              {a.kind === 'image' ? <ImageIcon className="h-3.5 w-3.5" /> : <FileIcon className="h-3.5 w-3.5" />}
              <span className="truncate">{a.name}</span>
              <button
                type="button"
                onClick={() => onChange(attachments.filter((x) => x.id !== a.id))}
                className="ml-auto text-slate-500 hover:text-rose-400"
              >
                <CrossIcon className="h-3 w-3" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
