import type { NativeChatTurnActivity } from '../../../../shared/native-chat/transcript/turns/native-chat-turn-activity'

/** The live activity a member's session reports, shown on that member's own group row only. */
export function botGroupTurnActivityText(
  session: { turnId: string | null; turnActivity: NativeChatTurnActivity | null } | undefined,
  turn: { turnId: string; working: boolean } | null
): string | null {
  if (!session || !turn?.working || session.turnId !== turn.turnId) {
    return null
  }
  return session.turnActivity?.text || null
}
