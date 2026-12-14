import { cn } from '@/lib/cn'
import type { ArchStage } from '@/types'
import { FlowConnector } from './FlowConnector'
import { FlowNode, type NodeState } from './FlowNode'

type Props = {
  flow: ArchStage[]
  /** Nodes belonging to the selected highlight; null when nothing is selected. */
  activeNodes: ReadonlySet<string> | null
}

/**
 * Request flow as a list of stages: stacked vertically on small screens,
 * left-to-right from lg. A stage may have a side branch (e.g. a cache).
 */
export function ArchitectureDiagram({ flow, activeNodes }: Props) {
  const stateOf = (id: string): NodeState => (!activeNodes ? 'idle' : activeNodes.has(id) ? 'active' : 'dim')
  const linked = (a: string, b: string) => !!activeNodes && activeNodes.has(a) && activeNodes.has(b)
  // Long flows get narrower nodes so connectors (and their labels) keep room.
  const nodeWidth = flow.length > 4 ? 'lg:w-30 xl:w-32' : 'lg:w-44 xl:w-48'

  return (
    <ol aria-label="Architecture flow" className="flex flex-col lg:flex-row lg:items-start">
      {flow.map((stage, i) => {
        const next = flow[i + 1]
        return (
          <li key={stage.node.id} className={cn('flex flex-col lg:flex-row lg:items-start', next && 'lg:flex-1')}>
            <div className={cn('flex items-center lg:flex-col lg:items-stretch', nodeWidth)}>
              <div className="min-w-0 flex-1 lg:flex-none">
                <FlowNode node={stage.node} state={stateOf(stage.node.id)} stacked={!!stage.branch} />
              </div>
              {stage.branch && (
                <>
                  <FlowConnector axis="branch" label={stage.branch.linkLabel} active={linked(stage.node.id, stage.branch.node.id)} />
                  <div className="min-w-0 flex-1 lg:flex-none">
                    <FlowNode node={stage.branch.node} state={stateOf(stage.branch.node.id)} stacked />
                  </div>
                </>
              )}
            </div>
            {next && <FlowConnector axis="main" label={stage.linkLabel} active={linked(stage.node.id, next.node.id)} />}
          </li>
        )
      })}
    </ol>
  )
}
