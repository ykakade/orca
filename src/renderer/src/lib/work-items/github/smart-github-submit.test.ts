import { describe, expect, it } from 'vitest'
import { getSmartGitHubSubmitResolution } from './smart-github-submit'

describe('getSmartGitHubSubmitResolution', () => {
  const issue = {
    number: 42,
    title: 'Track rollout',
    type: 'issue' as const,
    url: 'https://github.com/acme/tracking/issues/42'
  }

  it('keeps a same-repository issue number for the worktree link', () => {
    const resolution = getSmartGitHubSubmitResolution(issue)
    expect(resolution.linkedIssueNumber).toBe(42)
    expect(resolution.linkedWorkItem.url).toBe('https://github.com/acme/tracking/issues/42')
  })

  it('links a cross-repository issue by URL only so the project repo never reads its number', () => {
    const resolution = getSmartGitHubSubmitResolution(issue, { crossRepository: true })
    expect(resolution.linkedIssueNumber).toBeNull()
    expect(resolution.linkedPR).toBeNull()
    expect(resolution.linkedWorkItem).toEqual({
      type: 'issue',
      number: 42,
      title: 'Track rollout',
      url: 'https://github.com/acme/tracking/issues/42'
    })
    expect(resolution.workspaceName).not.toBe('issue-42')
  })
})
