// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
const require = createRequire(new URL('../ui/package.json', import.meta.url))
const { parse } = require('yaml')

export function manifestProblems(source) {
  const entries = parse(source)?.entries ?? []
  return entries.filter(entry => entry.kind === 'ns.dependency')
    .filter(entry => typeof entry.version !== 'string' || !(entry.version === '*' || /^>=\s*\d+(?:\.\d+){0,2}(?:-[0-9A-Za-z.-]+)?$/.test(entry.version)))
    .map(entry => `${entry.name}: ns.dependency must declare a compatibility range, never an exact version`)
}
export function viewProblems(source, tag) {
  const entries = parse(source)?.entries ?? []
  return entries.filter(entry => entry.kind === 'view.component' || entry.meta?.type === 'view.component')
    .filter(entry => entry.meta?.announced !== true || typeof entry.meta?.auto_register !== 'boolean'
      || (entry.meta?.tag_name === tag && entry.meta?.auto_register !== true)
      || typeof entry.meta?.tag_name !== 'string' || !(entry.meta.tag_name === tag || entry.meta.tag_name.startsWith(tag + '-')))
    .map(entry => `${entry.name}: view.component must declare its announcement, registration and module tag`)
}
export function trackedFiles(root, run = execFileSync) {
  const options = { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, LC_ALL: 'C' } }
  try { run('git', ['rev-parse', '--git-dir'], options) }
  catch (error) {
    if (error.status === 128 && /^fatal: not a git repository\b/.test(String(error.stderr))) return []
    throw error
  }
  return run('git', ['ls-files', '--', '.'], options).trim().split('\n').filter(Boolean)
}

export function releasedMigrationProblems(root) {
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim()
  const latest = git('tag', '--list', '--sort=-version:refname', 'autocode-v*')
    .split('\n').find(tag => /^autocode-v\d+\.\d+\.\d+$/.test(tag))
  if (!latest) return []

  const changed = (tag, path) => git('diff', '--relative', '--no-renames', '--name-only', '--diff-filter=DMT', tag, '--', path)
  const releasedChanges = new Map(changed(latest, 'src/migrations/*.lua').split('\n').filter(Boolean)
    .map(path => [path, latest]))

  // Migration 01 uses its 0.1.26 definition while 0.1.27 is the release baseline.
  if (latest === 'autocode-v0.1.27') {
    const initial = 'src/migrations/01_create_tables.lua'
    const baseline = 'autocode-v0.1.26'
    releasedChanges.delete(initial)
    if (changed(baseline, initial)) releasedChanges.set(initial, baseline)
  }

  return [...releasedChanges].map(([path, tag]) =>
    `${path} differs from ${tag}. Add a forward migration instead of changing a released migration.`)
}
