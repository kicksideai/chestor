// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

test('Codex lock contention returns a retryable conflict after one registration', () => {
  const auth = readFileSync(new URL('../src/drivers/codex_auth.lua', import.meta.url), 'utf8')
  const lock = auth.slice(auth.indexOf('function M.lock'))
  assert.equal([...lock.matchAll(/process\.registry\.register\(/g)].length, 1)
  assert.doesNotMatch(lock, /time\.sleep|\bwhile\b/)
  assert.match(lock, /errors\.ALREADY_EXISTS[\s\S]*kind = errors\.CONFLICT[\s\S]*retryable = true/)
})
