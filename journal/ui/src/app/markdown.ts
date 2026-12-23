// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

/**
 * Lightweight, strictly sanitized Markdown renderer for journal prose.
 * Escapes all raw HTML first so user/agent content can never inject scripts,
 * event handlers, or unsafe URLs.
 */

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function safeHref(raw: string): string | null {
  const trimmed = raw.trim()
  if (/^https?:\/\/[^\s<>"]+$/i.test(trimmed)) return escapeHtml(trimmed)
  return null
}

function renderInline(text: string): string {
  // Extract inline code spans into opaque placeholders first so formatting
  // inside backticks is untouched while bold/italic wrapping code still works.
  const codeSpans: string[] = []
  const withPlaceholders = text.replace(/`([^`]+)`/g, (_m, inner: string) => {
    const idx = codeSpans.push(`<code>${escapeHtml(inner)}</code>`) - 1
    return `\u0000CODE${idx}\u0000`
  })
  let out = escapeHtml(withPlaceholders)
  // Safe markdown links: [label](https://...)
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label: string, url: string) => {
    const href = safeHref(url)
    if (!href) return label
    return `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`
  })
  out = out.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
  out = out.replace(/\*([^*\n]+)\*/g, '<em>$1</em>')
  return out.replace(/\u0000CODE(\d+)\u0000/g, (_m, index: string) => codeSpans[Number(index)] || '')
}

export function renderMarkdown(source: string | undefined): string {
  const text = (source || '').replace(/\r\n?/g, '\n').trim()
  if (!text) return ''

  const lines = text.split('\n')
  const blocks: string[] = []
  let inCode = false
  let codeLines: string[] = []
  let listTag: 'ul' | 'ol' | null = null
  let listItems: string[] = []
  let paragraphLines: string[] = []

  const flushParagraph = () => {
    if (!paragraphLines.length) return
    blocks.push(`<p>${paragraphLines.map(renderInline).join('<br>')}</p>`)
    paragraphLines = []
  }

  const flushList = () => {
    if (!listTag || !listItems.length) return
    blocks.push(`<${listTag}>${listItems.map(item => `<li>${renderInline(item)}</li>`).join('')}</${listTag}>`)
    listTag = null
    listItems = []
  }

  for (const rawLine of lines) {
    const trimmed = rawLine.trim()

    if (trimmed.startsWith('```')) {
      flushParagraph()
      flushList()
      if (!inCode) {
        inCode = true
        codeLines = []
      } else {
        blocks.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`)
        inCode = false
        codeLines = []
      }
      continue
    }

    if (inCode) {
      codeLines.push(rawLine)
      continue
    }

    if (!trimmed) {
      flushParagraph()
      flushList()
      continue
    }

    const heading = trimmed.match(/^(#{1,4})\s+(.+)$/)
    if (heading) {
      flushParagraph()
      flushList()
      const level = Math.min(heading[1].length + 2, 6)
      blocks.push(`<h${level}>${renderInline(heading[2])}</h${level}>`)
      continue
    }

    if (trimmed.startsWith('> ')) {
      flushParagraph()
      flushList()
      blocks.push(`<blockquote>${renderInline(trimmed.slice(2))}</blockquote>`)
      continue
    }

    const ulMatch = trimmed.match(/^[-*]\s+(.+)$/)
    if (ulMatch) {
      flushParagraph()
      if (listTag !== 'ul') {
        flushList()
        listTag = 'ul'
      }
      listItems.push(ulMatch[1])
      continue
    }

    const olMatch = trimmed.match(/^\d+\.\s+(.+)$/)
    if (olMatch) {
      flushParagraph()
      if (listTag !== 'ol') {
        flushList()
        listTag = 'ol'
      }
      listItems.push(olMatch[1])
      continue
    }

    flushList()
    paragraphLines.push(trimmed)
  }

  flushParagraph()
  flushList()
  if (inCode && codeLines.length) {
    blocks.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`)
  }

  return blocks.join('')
}

/** First clean plain-text line for concise previews and excerpts. */
export function plainSnippet(source: string | undefined, maxLen = 180): string {
  const cleaned = (source || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (!cleaned) return ''
  return cleaned.length > maxLen ? `${cleaned.slice(0, maxLen - 1).trimEnd()}…` : cleaned
}
