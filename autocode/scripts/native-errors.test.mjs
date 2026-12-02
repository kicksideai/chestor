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

test('Codex device request encoders return errors without raising', () => {
  const device = read('drivers/codex_device.lua')
  assert.doesNotMatch(device, /assert\(json\.encode\(/)
  assert.equal([...device.matchAll(/if encode_err then return nil, (?:nil, )?encode_err end/g)].length, 3)
})

test('gateway trait lookup distinguishes missing traits from operational errors', () => {
  const gateway = read('service/gateway_surface.lua')
  assert.match(gateway, /errors\.is\(trait_err, errors\.NOT_FOUND\)/)
  assert.match(gateway, /return nil, errors\.wrap\(trait_err, message\)/)
  assert.doesNotMatch(gateway, /tostring\(trait_err\)/)
})

test('the limits endpoint sends settings refusal data through native HTTP error mapping', () => {
  const limits = read('api/management.lua')
  assert.match(limits, /web\.fail_with\(ctx\.res, failure :: error\)/)
  assert.match(limits, /web\.fail_with\(ctx\.res, errors\.new\(failure\)\)/)
  assert.doesNotMatch(limits, /tostring\(result\.error/)
})

test('transaction rollback records its failure on the original transaction error', () => {
  const database = read('persist/database.lua')
  assert.match(database, /error_envelope\.wrap\(cause,[\s\S]*rollback_error = error_envelope\.encode\(rollback_err\)/)
  assert.doesNotMatch(database, /tostring\(cause\)/)
})
