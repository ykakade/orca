import type { TuiAgent } from '../../../../../shared/agent-launch/catalog/tui-agent'
import { isTuiAgent } from '../../../../../shared/agent-launch/catalog/tui-agent-config'
import { isStructuredOnlyWorkerLaunchPreferences } from '../../../../../shared/agent-launch/choices/agent-launch-model-preferences'
import { sourceControlActionAgentPicksModel } from '../../../../../shared/source-control/ai/recipes/source-control-action-options'

/** Agents whose Settings default can name a model: CLI-flag agents, plus chat-only ones such as DSH. */
export function agentSettingsPicksModel(agent: string | null | undefined): agent is TuiAgent {
  return (
    sourceControlActionAgentPicksModel(agent) ||
    (isTuiAgent(agent) && isStructuredOnlyWorkerLaunchPreferences(agent))
  )
}
