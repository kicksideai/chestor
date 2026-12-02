// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = path => readFileSync(new URL('../src/' + path, import.meta.url), 'utf8')

test('credential checks return the provider transport error', () => {
  const check = read('drivers/account_check.lua')
  assert.match(check, /local response, err = http\.get\(/)
  assert.match(check, /if err then return nil, errors\.wrap\(err,/)
})
