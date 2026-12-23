// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { plainSnippet, renderMarkdown } from './markdown'

describe('renderMarkdown', () => {
  it('renders headings, emphasis, inline code, fenced blocks, quotes, and lists', () => {
    const md = [
      '## Summary',
      '',
      'Verified `a0da208abd` with **zero** *regressions*.',
      '',
      '> Key rule',
      '',
      '- First item',
      '- Second item',
      '',
      '```',
      'PASS 82/82',
      '```',
    ].join('\n')

    const html = renderMarkdown(md)
    expect(html).toContain('<h4>Summary</h4>')
    expect(html).toContain('<code>a0da208abd</code>')
    expect(html).toContain('<strong>zero</strong>')
    expect(html).toContain('<em>regressions</em>')
    expect(html).toContain('<blockquote>Key rule</blockquote>')
    expect(html).toContain('<ul><li>First item</li><li>Second item</li></ul>')
    expect(html).toContain('<pre><code>PASS 82/82</code></pre>')
  })

  it('escapes raw HTML and blocks javascript: URLs strictly', () => {
    const html = renderMarkdown('<script>alert(1)</script> [click](javascript:alert(1)) [ok](https://example.com)')
    expect(html).not.toContain('<script>')
    expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;')
    expect(html).not.toContain('javascript:')
    expect(html).toContain('href="https://example.com"')
  })

  it('renders bold text wrapping inline code cleanly', () => {
    const html = renderMarkdown('**Phase B.3.2 landed (`1,091 / 1,161` passing)**')
    expect(html).toBe('<p><strong>Phase B.3.2 landed (<code>1,091 / 1,161</code> passing)</strong></p>')
  })

  it('produces clean truncated plain snippets', () => {
    expect(plainSnippet('### **Hello** `world`\n```code```', 50)).toBe('Hello world')
    expect(plainSnippet('a'.repeat(40), 10)).toBe('aaaaaaaaa…')
  })
})
