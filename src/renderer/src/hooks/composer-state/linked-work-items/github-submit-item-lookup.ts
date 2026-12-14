import type { GitHubWorkItem } from '../../../../../shared/github/work-items/work-item-types'
import type { TaskSourceContext } from '../../../../../shared/work-items/task-source-context'
import { resolveGitHubWorkItemIdentity } from '../../../../../shared/new-workspace/github-work-item-identity'
import {
  type SmartGitHubSubmitIntent,
  lookupSmartGitHubSubmitItem
} from '@/lib/work-items/github/smart-github-submit'
import {
  lookupGitHubWorkItemForSource,
  lookupGitHubWorkItemByOwnerRepoForSource
} from '@/lib/work-items/github/github-work-item-source-lookup'

type SelectedRepoLookupArgs = {
  repoPath: string
  repoId: string
  sourceContext?: TaskSourceContext | null
  intent: SmartGitHubSubmitIntent
}

/** Looks up in origin/upstream first, then accepts an issue link from another repo on the project's GitHub host. */
export async function lookupSelectedRepoSmartGitHubItem(
  args: SelectedRepoLookupArgs
): Promise<{ item: GitHubWorkItem | null; crossRepository: boolean }> {
  const item = await lookupSmartGitHubSubmitItem({
    ...args,
    workItem: lookupGitHubWorkItemForSource,
    workItemByOwnerRepo: lookupGitHubWorkItemByOwnerRepoForSource
  })
  if (item) {
    return { item, crossRepository: false }
  }
  const crossRepositoryIssue = await lookupCrossRepositoryIssue(args)
  return { item: crossRepositoryIssue, crossRepository: crossRepositoryIssue !== null }
}

async function lookupCrossRepositoryIssue({
  repoPath,
  repoId,
  sourceContext,
  intent
}: SelectedRepoLookupArgs): Promise<GitHubWorkItem | null> {
  if (intent.kind !== 'link' || intent.type !== 'issue') {
    return null
  }
  // Why: preview reads are limited by main to repositories on a GitHub host the project already uses.
  const item = await lookupGitHubWorkItemByOwnerRepoForSource({
    repoPath,
    repoId,
    sourceContext,
    owner: intent.owner,
    repo: intent.repo,
    ...(intent.host ? { host: intent.host } : {}),
    number: intent.number,
    type: 'issue',
    preview: true
  }).catch(() => null)
  // Why: a PR from another repo cannot be checked out here, so only issues get the URL-only link.
  return item && resolveGitHubWorkItemIdentity(item).type === 'issue' ? { ...item, repoId } : null
}
