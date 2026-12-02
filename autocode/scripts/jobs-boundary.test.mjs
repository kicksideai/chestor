// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')

test('run retention purges slots through the public Jobs library', () => {
  assert.equal([...read('src/runner/prune.lua').matchAll(/\bjobs\.purge_slot\(/g)].length, 2)
  assert.doesNotMatch(read('src/runner/_index.yaml'), /kickside\.core\.jobs\.persist:slot_purge/)
})
