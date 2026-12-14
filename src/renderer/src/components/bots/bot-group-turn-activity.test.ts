import { describe, expect, it } from 'vitest'
import { botGroupTurnActivityText } from './bot-group-turn-activity'

const retrying = {
  turnId: 'turn-2',
  turnActivity: { kind: 'description' as const, text: 'Pi is retrying: Request timed out.' }
}

describe('botGroupTurnActivityText', () => {
  it('shows the running turn’s activity on that turn’s row', () => {
    expect(botGroupTurnActivityText(retrying, { turnId: 'turn-2', working: true })).toBe(
      'Pi is retrying: Request timed out.'
    )
  })

  it('keeps an earlier turn of the same member clear', () => {
    expect(botGroupTurnActivityText(retrying, { turnId: 'turn-1', working: true })).toBeNull()
  })

  it('clears once the turn stops running', () => {
    expect(botGroupTurnActivityText(retrying, { turnId: 'turn-2', working: false })).toBeNull()
  })

  it('shows nothing without a reported activity or session', () => {
    expect(
      botGroupTurnActivityText(
        { turnId: 'turn-2', turnActivity: null },
        { turnId: 'turn-2', working: true }
      )
    ).toBeNull()
    expect(botGroupTurnActivityText(undefined, { turnId: 'turn-2', working: true })).toBeNull()
    expect(botGroupTurnActivityText(retrying, null)).toBeNull()
  })
})
