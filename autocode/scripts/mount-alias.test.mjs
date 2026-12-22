// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Run the shared production mount guard with adversarial mountinfo rows.
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { split } from './shell-words.mjs'

const host = () => readFileSync(new URL('../src/infrastructure/host.lua', import.meta.url), 'utf8')

function checkGuards(mountinfo, path, rejected) {
  const command = JSON.parse(host().match(/local command = (".*")/)[1])
  const outer = split(command)[2]
  const wrapper = split(outer).at(-2)
  const source = split(wrapper.slice(wrapper.indexOf('TERM\n') + 'TERM\n'.length))[2]
  const guard = source.match(/awk '([\s\S]*?)' \/proc\/self\/mountinfo/)[1]
  const result = spawnSync('awk', [guard], {
    input: mountinfo, env: { ...process.env, AUTOCODE_CHECK_PATH: path }, encoding: 'utf8',
  })
  assert.ifError(result.error)
  assert.equal(result.status !== 0, rejected, result.stderr)
  assert.ok(host().includes('no_mounts'))
}

test('a root bind alias ancestor', () => {
  checkGuards('1 0 8:1 / / rw - ext4 /dev/root rw\n2 1 8:1 / /allowed/alias rw - ext4 /dev/root rw\n',
    '/allowed/alias/workspace', true)
})

test('an escaped mountpoint ancestor', () => {
  for (const [escaped, decoded] of [['\\011', '\t'], ['\\040', ' '], ['\\134', '\\'], ['\\012', '\n']]) {
    checkGuards(`1 0 8:1 / / rw - ext4 /dev/root rw\n2 1 8:1 /outside /allowed/team${escaped}name rw - ext4 /dev/root rw\n`,
      `/allowed/team${decoded}name/workspace`, true)
  }
})

test('an ordinary root and a distinct filesystem', () => {
  const mounts = '1 0 8:1 / / rw - ext4 /dev/root rw\n2 1 8:2 / /allowed rw - ext4 /dev/data rw\n'
  checkGuards(mounts, '/allowed', false)
  checkGuards(mounts, '/allowed/workspace', false)
  checkGuards(mounts, '/other/workspace', false)
})
