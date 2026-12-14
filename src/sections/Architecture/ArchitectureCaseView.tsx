import { useMemo, useState } from 'react'
import { ArrowUpRight, Check, CircleCheck, CircleDashed } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Badge, Button, GlassCard } from '@/components/ui'
import { GithubIcon } from '@/components/icons/BrandIcons'
import type { ArchitectureCase } from '@/types'
import { ArchitectureDiagram } from './ArchitectureDiagram'

/** One case study: header, live diagram, shipped highlights, results, roadmap. */
export function ArchitectureCaseView({ data }: { data: ArchitectureCase }) {
  const [selected, setSelected] = useState<string | null>(null)
  const [preview, setPreview] = useState<string | null>(null)

  const activeId = preview ?? selected
  const active = data.highlights.find((h) => h.id === activeId) ?? null
  const activeNodes = useMemo(() => (active ? new Set(active.nodes) : null), [active])

  return (
    <GlassCard className="flex flex-col gap-8 p-5 sm:p-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <h3 className="text-2xl font-semibold text-white">{data.name}</h3>
          <p className="text-sm text-electric-300">{data.context}</p>
          <p className="text-sm text-muted">
            {data.role} · {data.organisation} · {data.period}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone={data.status.kind === 'production' ? 'blue' : 'purple'} dot>
            {data.status.label}
          </Badge>
          {data.link && (
            <Button
              href={data.link.href}
              target="_blank"
              rel="noreferrer"
              size="sm"
              variant="outline"
              leftIcon={<GithubIcon />}
              rightIcon={<ArrowUpRight />}
            >
              {data.link.label}
            </Button>
          )}
        </div>
      </div>

      <p className="max-w-3xl leading-relaxed text-muted">{data.summary}</p>

      {/* Diagram */}
      <div className="bg-grid rounded-2xl border border-white/5 bg-navy-950/50 p-4 sm:p-6 lg:pt-10">
        <ArchitectureDiagram flow={data.flow} activeNodes={activeNodes} />
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
        {/* Shipped highlights */}
        <div className="flex flex-col gap-4">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
            <CircleCheck aria-hidden className="size-4 text-electric-400" />
            Built and shipped
          </h4>
          <ul className="flex flex-wrap gap-2">
            {data.highlights.map((h) => {
              const pressed = selected === h.id
              return (
                <li key={h.id}>
                  <button
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => setSelected((s) => (s === h.id ? null : h.id))}
                    onMouseEnter={() => setPreview(h.id)}
                    onMouseLeave={() => setPreview(null)}
                    onFocus={() => setPreview(h.id)}
                    onBlur={() => setPreview(null)}
                    className={cn(
                      'flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium',
                      'transition-[border-color,background-color,color] duration-200',
                      pressed
                        ? 'border-electric-400/60 bg-electric-500/15 text-white'
                        : 'border-white/15 bg-white/[0.03] text-ink hover:border-electric-400/40 hover:bg-electric-500/10',
                    )}
                  >
                    <Check aria-hidden className="size-3.5 text-electric-400" />
                    {h.label}
                  </button>
                </li>
              )
            })}
          </ul>
          <div aria-live="polite" className="min-h-24 rounded-2xl border border-white/5 bg-white/[0.02] p-4 text-sm leading-relaxed">
            {active ? (
              <>
                <p className="font-medium text-white">{active.label}</p>
                <p className="mt-1 text-muted">{active.detail}</p>
              </>
            ) : (
              <p className="text-muted">Select a highlight to see where it lives in the architecture.</p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          {/* Results */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold text-white">Results</h4>
            <ul className="flex flex-col gap-3">
              {data.outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-electric-500/15 text-electric-300">
                    <Check aria-hidden className="size-3" />
                  </span>
                  {outcome}
                </li>
              ))}
            </ul>
          </div>

          {/* Roadmap: visually distinct (dashed, muted) and labelled as not built */}
          {data.roadmap && (
            <div className="flex flex-col gap-4">
              <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
                <CircleDashed aria-hidden className="size-4 text-plasma-400" />
                Roadmap
                <span className="font-normal text-subtle">(planned, not built yet)</span>
              </h4>
              <ul className="flex flex-wrap gap-2">
                {data.roadmap.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-dashed border-plasma-400/40 px-3 py-1.5 text-xs text-plasma-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </GlassCard>
  )
}
