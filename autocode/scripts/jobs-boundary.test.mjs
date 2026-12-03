// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')

test('run retention purges slots through the public Jobs library', () => {
  assert.equal([...read('src/runner/prune.lua').matchAll(/\bjobs\.purge_slot\(/g)].length, 2)
  assert.doesNotMatch(read('src/runner/_index.yaml'), /kickside\.core\.jobs\.persist:slot_purge/)
})

test('committed work nudges the pool through public Jobs runtime access', () => {
  assert.match(read('src/service/deferred.lua'), /\bjobs\.nudge_workers\(\)/)
  assert.match(read('src/service/_index.yaml'), /jobs: kickside\.core\.jobs:jobs/)
  assert.doesNotMatch(read('src/service/_index.yaml'), /kickside\.core\.jobs\.persist:/)
  for (const scope of ['management', 'workers']) {
    const policy = read(`src/security/${scope}/_index.yaml`)
    assert.match(policy, /- kickside\.core\.jobs:nudge_workers/)
    assert.match(policy, /- kickside\.core\.jobs\.persist:pool_nudge/)
  }
})

test('the deletion harness observes completion through the public Jobs library', () => {
  const worker = read('test/src/_index.yaml').split('\n  - name: deletion_test_worker\n')[1].split('\n  - name: ')[0]
  assert.match(worker, /jobs: kickside\.core\.jobs:jobs/)
  assert.doesNotMatch(worker, /kickside\.core\.jobs\.(persist|service):/)
  assert.match(read('test/src/deletion_test_worker.lua'), /\bjobs\.list_owner_jobs\(/)
})
