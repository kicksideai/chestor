// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Rules of this repository. The rules that every repository keeps are in kicksideai/.github, actions/repo-rules.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path/posix'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'
import { checkRepoModuleReadmes, validateModuleReadme } from './module-readmes.mjs'

const url = path => new URL(`../${path}`, import.meta.url)
const load = path => parse(readFileSync(url(path), 'utf8'), { version: '1.1', maxAliasCount: -1 })
const indexes = directory => readdirSync(url(directory), { recursive: true })
  .filter(name => name.endsWith('_index.yaml') && !name.includes('node_modules'))
  .map(name => `${directory}/${name.replaceAll('\\', '/')}`).sort()

const modules = Object.values(JSON.parse(readFileSync(url('.github/modules.json'), 'utf8')).modules).map(({ path }) => {
  const documents = indexes(`${path}/src`).map(file => ({ file, ...load(file) }))
  const entries = documents.flatMap(({ file, namespace, entries = [] }) =>
    entries.map(entry => ({ ...entry, file, id: `${namespace}:${entry.name}`, meta: entry.meta ?? {} })))
  const root = documents.find(({ entries = [] }) => entries.some(entry => entry.kind === 'ns.definition')).namespace
  return { path, manifest: load(`${path}/wippy.yaml`), documents, entries, root }
})
const views = module => module.entries.filter(entry => entry.kind === 'registry.entry' && entry.meta.type === 'view.component')

test('namespaces and embeds stay under the root namespace of the module', () => {
  const outside = []
  for (const { path, manifest, documents, root } of modules) {
    for (const { file, namespace } of documents) {
      if (namespace !== root && !namespace.startsWith(`${root}.`)) outside.push(`${file}: namespace ${namespace}`)
    }
    for (const embed of manifest.embed ?? []) {
      if (!embed.startsWith(`${root}:`)) outside.push(`${path}/wippy.yaml: embed ${embed}`)
    }
  }
  assert.deepEqual(outside, [])
})

test('published modules do not take the test support', () => {
  const taken = modules.flatMap(({ entries }) => entries
    .filter(entry => (entry.kind === 'ns.dependency' && entry.component === 'chestor/test-support')
      || Object.values(entry.imports ?? {}).some(target => String(target).startsWith('chestor.test_support:')))
    .map(entry => `${entry.file}: ${entry.id}`))
  assert.deepEqual(taken, [])
})

test('a navigation item has a title', () => {
  const untitled = modules.flatMap(({ entries }) => entries
    .filter(entry => entry.kind === 'registry.entry' && entry.meta.type === 'ui.nav_item' && !String(entry.meta.title ?? '').trim())
    .map(entry => `${entry.file}: ${entry.id}`))
  assert.deepEqual(untitled, [])
})

test('a view component can be loaded by its tag', () => {
  const problems = []
  const tags = new Map()
  for (const entry of modules.flatMap(views)) {
    const report = message => problems.push(`${entry.file}: ${entry.id}: ${message}`)
    const { tag_name: tag, announced, base_path: base, entry_point: point } = entry.meta
    if (!tag?.includes('-')) report('no hyphenated tag_name')
    else if (tags.has(tag)) report(`tag ${tag} is taken by ${tags.get(tag)}`)
    else tags.set(tag, entry.id)
    if (announced !== true) report('announced is not true')
    if (!base) report('no base_path')
    if (!point) report('no entry_point')
  }
  assert.ok(tags.size > 0)
  assert.deepEqual(problems, [])
})

test('the file of a view component is served', () => {
  const problems = []
  for (const module of modules) {
    const byId = new Map(module.entries.map(entry => [entry.id, entry]))
    const mounts = new Map(module.entries
      .filter(entry => ['http.static', 'http.mount'].includes(entry.kind) && byId.get(entry.fs)?.directory)
      .map(entry => [entry.path.replace(/^\/|\/$/g, ''), join(module.path, byId.get(entry.fs).directory)]))
    for (const entry of views(module)) {
      const directory = mounts.get(String(entry.meta.base_path ?? '').replace(/^\/|\/$/g, ''))
      if (!directory) problems.push(`${entry.file}: ${entry.id}: no static mount for ${entry.meta.base_path}`)
      else {
        const asset = url(join(directory, String(entry.meta.entry_point ?? '')))
        if (!existsSync(asset) || !statSync(asset).isFile()) problems.push(`${entry.file}: ${entry.id}: no file ${entry.meta.entry_point} in ${directory}`)
      }
    }
  }
  assert.deepEqual(problems, [])
})

test('a reference to a view component of the module names one that exists', () => {
  const missing = []
  for (const module of modules) {
    const components = new Set(views(module).map(entry => entry.id))
    const tags = new Set(views(module).map(entry => entry.meta.tag_name))
    for (const entry of module.entries) {
      const walk = value => {
        if (!value || typeof value !== 'object') return
        for (const [key, child] of Object.entries(value)) {
          if (key === 'view' && typeof child === 'string') {
            const local = child.includes(':') ? child.startsWith(`${module.root}:`) && !components.has(child)
              : child.includes('-') && !tags.has(child)
            if (local) missing.push(`${entry.file}: ${entry.id}: ${child}`)
          }
          walk(child)
        }
      }
      walk(entry.meta)
    }
  }
  assert.deepEqual(missing, [])
})

test('a harness that takes the test support takes it from this repository', () => {
  const problems = []
  let harnesses = 0
  for (const { path } of modules) {
    const harness = `${path}/test`
    if (!existsSync(url(`${harness}/.wippy.yaml`))) continue
    const uses = indexes(harness).some(file => (load(file).entries ?? []).some(entry => entry.component === 'chestor/test-support'))
    if (!uses) continue
    harnesses += 1
    const target = load(`${harness}/.wippy.yaml`).workspace?.replacements?.['chestor/test-support']
    if (!target) problems.push(`${harness}: no replacement of chestor/test-support`)
    else {
      const support = join(harness, target)
      const complete = existsSync(url(`${support}/wippy.yaml`)) && existsSync(url(`${support}/src/scope_resolver.lua`))
      const manifest = complete && load(`${support}/wippy.yaml`)
      if (manifest?.organization !== 'chestor' || manifest.module !== 'test-support') problems.push(`${harness}: ${target} is not the source of chestor/test-support`)
    }
  }
  assert.ok(harnesses > 0)
  assert.deepEqual(problems, [])
})

test('module README guard rejects missing, traversing, empty, or dev-stub Hub READMEs', () => {
  assert.ok(validateModuleReadme({ modulePath: 'demo', definitionFile: 'demo/src/_index.yaml', readmeDecl: undefined, readmeFile: 'demo/src/README.md', readmeContent: '# Demo\n' + 'x'.repeat(100) }).length > 0)
  assert.ok(validateModuleReadme({ modulePath: 'demo', definitionFile: 'demo/src/_index.yaml', readmeDecl: 'file://../README.md', readmeFile: 'demo/src/README.md', readmeContent: '# Demo\n' + 'x'.repeat(100) }).length > 0)
  assert.ok(validateModuleReadme({ modulePath: 'demo', definitionFile: 'demo/src/_index.yaml', readmeDecl: 'file://README.md', readmeFile: 'demo/src/README.md', readmeContent: null }).length > 0)
  assert.ok(validateModuleReadme({ modulePath: 'demo', definitionFile: 'demo/src/_index.yaml', readmeDecl: 'file://README.md', readmeFile: 'demo/src/README.md', readmeContent: '# Demo source\n\nSee the package README for installation and usage across hosts.' }).length > 0)
  assert.deepEqual(validateModuleReadme({ modulePath: 'demo', definitionFile: 'demo/src/_index.yaml', readmeDecl: 'file://README.md', readmeFile: 'demo/src/README.md', readmeContent: '# chestor/demo\n\nUser-facing overview of what this module provides and how to install it.' }), [])
})

test('every published module declares and ships a non-empty user-facing Hub README', () => {
  const root = fileURLToPath(new URL('..', import.meta.url))
  const findings = checkRepoModuleReadmes(root, { parseYaml: text => parse(text, { version: '1.1', maxAliasCount: -1 }) })
  assert.deepEqual(findings, [])
})

test('published modules exclude static source maps from bundles', () => {
  const missing = []
  for (const { path, manifest } of modules) {
    if (!existsSync(url(`${path}/static`))) continue
    const excludes = manifest.exclude ?? []
    if (!excludes.includes('static/**/*.map')) missing.push(`${path}/wippy.yaml: missing static/**/*.map exclude`)
  }
  assert.deepEqual(missing, [])
})

test('contract bindings do not declare deprecated meta.ports', () => {
  const deprecated = modules.flatMap(({ entries }) => entries
    .filter(entry => entry.kind === 'contract.binding' && entry.meta.ports !== undefined)
    .map(entry => `${entry.file}: ${entry.id}`))
  assert.deepEqual(deprecated, [])
})

test('resource requirements declare meta.value_kind', () => {
  const missing = modules.flatMap(({ entries }) => entries
    .filter(entry => entry.kind === 'ns.requirement' && entry.default === undefined && !entry.meta.value_kind)
    .map(entry => `${entry.file}: ${entry.id}`))
  assert.deepEqual(missing, [])
})
