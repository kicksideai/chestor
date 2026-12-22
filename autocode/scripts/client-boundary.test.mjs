// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Run the production shell launcher against a harmless Docker executable.
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { chmodSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join as path } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { join } from './shell-words.mjs'

const SOURCE = fileURLToPath(new URL('../src/infrastructure', import.meta.url))
const SCRATCH = fileURLToPath(new URL('../test/.wippy/client-checks', import.meta.url))
mkdirSync(SCRATCH, { recursive: true })

const script = () => readFileSync(path(SOURCE, 'docker.lua'), 'utf8').match(/local CLIENT = [\s\S]*?\[=\[([\s\S]*?)\]=\]/)[1]

// Node reads options such as --env-file itself, so the stand-in hands Docker's arguments over behind `--`.
const DOCKER = `#!/bin/sh
exec '${process.execPath}' -- "$0.cjs" "$@"
`
const RECORD = `
const args = process.argv.slice(2)
const payload = args.includes('/dev/fd/3') ? require('node:fs').readFileSync('/dev/fd/3', 'utf8') : ''
console.log(JSON.stringify({ args, env: process.env, payload }))
`

function scratch(use) {
  const folder = mkdtempSync(path(SCRATCH, 'case-'))
  try {
    return use(folder)
  } finally {
    rmSync(folder, { recursive: true, force: true })
  }
}

function launch(args, payload = '', { environment = {}, cwd } = {}) {
  return scratch((folder) => {
    const binary = path(folder, 'bin')
    mkdirSync(binary)
    const docker = path(binary, 'docker')
    writeFileSync(docker, DOCKER)
    chmodSync(docker, 0o700)
    writeFileSync(`${docker}.cjs`, RECORD)
    const env = {
      PATH: `${binary}:/usr/bin:/bin`, HOME: folder, DOCKER_CONFIG: `${folder}/.docker`,
      DOCKER_CONTEXT: 'existing-context', DOCKER_HOST: 'unix:///executor.sock',
      AUTOCODE_DOCKER_CLIENT: 'module code', AUTOCODE_DOCKER_ARGS: join(args),
      AUTOCODE_DOCKER_CONTEXT: '',
      AUTOCODE_DOCKER_PAYLOAD_COUNT: payload ? '1' : '0',
      ...(payload ? { AUTOCODE_DOCKER_PAYLOAD_0: payload } : {}),
      ...environment,
    }
    const result = spawnSync('/bin/sh', ['-ec', script()], { env, cwd, encoding: 'utf8' })
    assert.ifError(result.error)
    return { result, env }
  })
}

function succeeded(...call) {
  const { result, env } = launch(...call)
  assert.equal(result.status, 0, result.stderr)
  return { observed: JSON.parse(result.stdout), env }
}

const leaks = (env) => Object.keys(env).some((key) => key.startsWith('AUTOCODE_'))

test('host context, auth, plugins and environment survive', () => {
  const { observed, env } = succeeded(['create', 'image'])
  for (const name of ['PATH', 'HOME', 'DOCKER_HOST', 'DOCKER_CONFIG', 'DOCKER_CONTEXT']) {
    assert.equal(observed.env[name], env[name], name)
  }
  assert.ok(!leaks(observed.env))
})

test('Docker endpoint forms are passed unchanged', () => {
  for (const endpoint of ['unix://', 'unix:///executor.sock', ' unix:///executor.sock ', 'tcp://daemon.example:2376']) {
    const { observed } = succeeded(['image', 'inspect', 'image'], '', { environment: { DOCKER_HOST: endpoint, DOCKER_CONTEXT: '' } })
    assert.equal(observed.env.DOCKER_HOST, endpoint)
  }
})

test('a bound named context is an explicit CLI override', () => {
  const { observed, env } = succeeded(['image', 'inspect', 'image'], '', { environment: { AUTOCODE_DOCKER_CONTEXT: 'host-selected' } })
  assert.deepEqual(observed.args, ['--context', 'host-selected', 'image', 'inspect', 'image'])
  assert.equal(observed.env.DOCKER_CONTEXT, env.DOCKER_CONTEXT)
})

test('container values use an inherited pipe without disk', () => {
  const values = {
    TOKEN: 'secret', HOME: '/container/home', PATH: '/container/bin',
    DOCKER_HOST: 'unix:///container.sock', DOCKER_CONTEXT: 'container-context',
    DOCKER_CONFIG: '/container/config', DOCKER_CERT_PATH: '/container/certs', DOCKER_TLS_VERIFY: '1',
  }
  const octal = (value) => [...Buffer.from(value)].map((byte) => '\\0' + byte.toString(8).padStart(3, '0')).join('')
  let payload = `AUTOCODE_TRANSFER_NAMES=${Object.keys(values).join(' ')}\n`
  Object.values(values).forEach((value, index) => {
    payload += `AUTOCODE_PAYLOAD_${index}_COUNT=1\nAUTOCODE_PAYLOAD_${index}_0=${octal(value)}\n`
  })
  const { observed, env } = succeeded(['create', 'image'], payload)
  assert.equal(observed.payload, payload)
  for (const name of Object.keys(values)) assert.equal(observed.env[name], env[name], name)
  assert.ok(!observed.args.join(' ').includes('secret'))
  assert.ok(!leaks(observed.env))
  assert.equal(observed.args[2], '/dev/fd/3')
})

test('shared scratch build and maintenance need no private state or writable home', () => {
  scratch((folder) => {
    const home = path(folder, 'home')
    mkdirSync(home, { mode: 0o500 })
    const payload = 'AUTOCODE_TRANSFER_NAMES=TOKEN\nAUTOCODE_PAYLOAD_0_COUNT=1\nAUTOCODE_PAYLOAD_0_0=secret\n'
    try {
      for (const args of [['create', 'image'], ['run', 'image'], ['build', '-'], ['image', 'inspect', 'image'], ['cp', 'box:/file', '-'], ['rm', 'box']]) {
        succeeded(args, ['run', 'create'].includes(args[0]) ? payload : '', { environment: { HOME: home } })
        assert.deepEqual(readdirSync(home), [], args.join(' '))
      }
    } finally {
      chmodSync(home, 0o700)
    }
  })
})

test('host file authority is delegated to the administrator', () => {
  // Docker consumes client file paths before inspect; their origin is not retained.
  for (const option of ['--env-file', '--label-file']) {
    const { observed } = succeeded(['create', option, '/operator-managed/file', 'image'])
    assert.deepEqual(observed.args, ['create', option, '/operator-managed/file', 'image'])
  }
})

test('relative host file options keep the executor working directory', () => {
  scratch((folder) => {
    writeFileSync(path(folder, 'labels'), 'team=legacy\n')
    for (const file of ['labels', './labels']) {
      for (const option of ['--env-file', '--label-file']) succeeded(['create', option, file, 'image'], '', { cwd: folder })
    }
  })
})

test('flag-looking label values are passed to Docker', () => {
  for (const value of ['--env-file=/definitely-absent/autocode.env', '--label-file=/definitely-absent/labels']) {
    const { observed } = succeeded(['create', '--label', value, 'image'])
    assert.deepEqual(observed.args, ['create', '--label', value, 'image'])
  }
})

test('label data is not interpreted as a host bind', () => {
  succeeded(['create', '--label', 'type=bind,source=/,target=/data', 'image'])
})

test('container restoration requires only the existing POSIX shell', () => {
  const env = { AUTOCODE_SCRIPT: "printf '%s' payload-survived", AUTOCODE_INPUT: '', PATH: '/no-utilities' }
  const source = readFileSync(path(SOURCE, '../runner/run_io.lua'), 'utf8')
  const bootstrap = source.match(/bootstrap\[#bootstrap \+ 1\] = '(.*?)'\n/)[1]
  const result = spawnSync('/bin/sh', ['-c', bootstrap], { env, encoding: 'utf8' })
  assert.ifError(result.error)
  assert.equal(result.status, 0, result.stderr)
  assert.equal(result.stdout, 'payload-survived')
})
