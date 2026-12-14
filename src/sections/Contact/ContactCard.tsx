import { ArrowUpRight, Check, Copy, Download } from 'lucide-react'
import { cn } from '@/lib/cn'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
import type { ContactMethod } from '@/types'

/**
 * Contact method card. The whole card is one link (stretched over the card);
 * a copy button, when offered, sits above it as a separate control.
 */
export function ContactCard({ method, className }: { method: ContactMethod; className?: string }) {
  const { icon: Icon, tone } = method
  const blue = tone === 'blue'
  const { status, copy } = useCopyToClipboard()
  const ActionIcon = method.download ? Download : ArrowUpRight

  return (
    <article
      className={cn(
        'group glass relative isolate flex h-full flex-col gap-5 overflow-hidden rounded-2xl p-6',
        'transition-[transform,box-shadow,border-color] duration-300 ease-out-expo hover:-translate-y-1',
        'has-[a:focus-visible]:-translate-y-1',
        blue ? 'hover:border-electric-400/40 hover:shadow-glow-blue' : 'hover:border-plasma-400/40 hover:shadow-glow-purple',
        className,
      )}
    >
      {/* corner glow on hover */}
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute -top-16 -right-16 -z-10 size-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100',
          blue ? 'bg-electric-500/30' : 'bg-plasma-500/30',
        )}
      />

      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            'flex size-12 items-center justify-center rounded-xl border transition-transform duration-500 ease-out-expo group-hover:scale-110',
            blue ? 'border-electric-400/25 bg-electric-500/10 text-electric-300' : 'border-plasma-400/25 bg-plasma-500/10 text-plasma-300',
          )}
        >
          <Icon aria-hidden className="size-5" />
        </span>
        <ActionIcon
          aria-hidden
          className="size-5 text-subtle transition-[color,transform] duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <h3 className="text-lg font-semibold text-white">
          <a
            href={method.href}
            download={method.download}
            {...(method.external && { target: '_blank', rel: 'noreferrer' })}
            className="focus-visible:outline-none after:absolute after:inset-0 after:z-10 after:rounded-2xl after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-electric-400"
          >
            {method.label}
            <span className="sr-only">
              : {method.action}
              {method.external && ' (opens in a new tab)'}
            </span>
          </a>
        </h3>
        <p className={cn('font-mono text-sm [overflow-wrap:anywhere]', blue ? 'text-electric-300' : 'text-plasma-300')}>{method.value}</p>
        <p className="text-sm leading-relaxed text-muted">{method.description}</p>
      </div>

      {method.copyable && (
        <div className="relative z-20 mt-auto flex items-center gap-3">
          <button
            type="button"
            onClick={() => copy(method.value)}
            className={cn(
              'inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors',
              status === 'copied'
                ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
                : 'border-white/10 text-ink hover:border-white/20 hover:bg-white/5 hover:text-white',
            )}
          >
            {status === 'copied' ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
            {status === 'copied' ? 'Copied' : `Copy ${method.label.toLowerCase()}`}
          </button>
          <span role="status" aria-live="polite" className="text-xs text-subtle">
            {status === 'copied' && <span className="sr-only">{method.value} copied to clipboard</span>}
            {status === 'error' && 'Copy failed. Select the address above instead.'}
          </span>
        </div>
      )}
    </article>
  )
}
