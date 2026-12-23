// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

import { semanticKind } from './format'
import type { SemanticKind } from './format'
import type { GraphEdge, GraphNode } from './types'

export const NODE_WIDTH = 232
export const NODE_HEIGHT = 108
const COL_GAP = 132
const ROW_GAP = 64
const PAD_X = 44
const PAD_Y = 48

export type EdgeTone = 'blocks' | 'decides' | 'supports' | 'supersedes' | 'part_of'

export interface PositionedCard {
  node: GraphNode
  role: SemanticKind
  x: number
  y: number
  linkCount: number
}

export interface RoutedEdge {
  id: string
  from: string
  to: string
  tone: EdgeTone
  label: string
  path: string
  labelX: number
  labelY: number
  pillWidth: number
}

export interface GraphScene {
  cards: PositionedCard[]
  edges: RoutedEdge[]
  width: number
  height: number
}

export function edgeTone(kind: string | undefined): EdgeTone {
  const value = String(kind || '').toLowerCase()
  if (/unblock|support|verif|evidenc|enable|enforc|prov/.test(value)) return 'supports'
  if (/block|threat|invalid|conflict|contradict/.test(value)) return 'blocks'
  if (/decid|govern|rule|shape|author/.test(value)) return 'decides'
  if (/supersed|replac|succeed/.test(value)) return 'supersedes'
  return 'part_of'
}

export function edgeLabel(edge: GraphEdge): string {
  const raw = (edge.label || edge.kind || 'related').replace(/^.*:/, '').replace(/[._-]+/g, ' ').trim()
  return raw || 'related'
}

/**
 * Assigns each node to one of 3 readable semantic columns so decisions/rules
 * flow cleanly into tasks/work and connect to milestones, findings & blockers.
 */
function columnOf(role: SemanticKind): 0 | 1 | 2 {
  if (role === 'decision' || role === 'rule') return 0
  if (role === 'task') return 1
  return 2
}

/**
 * Deterministic, overlap-free layered card layout for bounded graph windows.
 * Keeps up to `maxNodes` most-connected/recent nodes so large maps remain crisp.
 */
export function buildGraphScene(
  rawNodes: GraphNode[],
  rawEdges: GraphEdge[],
  maxNodes = 24,
): GraphScene {
  // Filter out presence/agent marker nodes so the map stays focused on knowledge & work.
  const knowledgeNodes = rawNodes.filter(node => !/^agent:/i.test(node.id) && node.kind.toLowerCase() !== 'agent')

  const degree = new Map<string, number>()
  for (const edge of rawEdges) {
    degree.set(edge.from, (degree.get(edge.from) || 0) + 1)
    degree.set(edge.to, (degree.get(edge.to) || 0) + 1)
  }

  const kept = [...knowledgeNodes]
    .sort((a, b) => (degree.get(b.id) || 0) - (degree.get(a.id) || 0) || (b.updated_at || 0) - (a.updated_at || 0))
    .slice(0, maxNodes)

  const keptIds = new Set(kept.map(n => n.id))
  const visibleEdges = rawEdges.filter(e => e.from !== e.to && keptIds.has(e.from) && keptIds.has(e.to))

  const visibleDegree = new Map<string, number>()
  for (const edge of visibleEdges) {
    visibleDegree.set(edge.from, (visibleDegree.get(edge.from) || 0) + 1)
    visibleDegree.set(edge.to, (visibleDegree.get(edge.to) || 0) + 1)
  }

  const columns: [GraphNode[], GraphNode[], GraphNode[]] = [[], [], []]
  for (const node of kept) {
    columns[columnOf(semanticKind(node.kind))].push(node)
  }

  // Rebalance if one column is empty while another is tall, keeping clean visual symmetry.
  const activeCols = columns.filter(col => col.length > 0)
  const cards: PositionedCard[] = []
  const byId = new Map<string, PositionedCard>()

  activeCols.forEach((col, colIndex) => {
    col.sort((a, b) => (visibleDegree.get(b.id) || 0) - (visibleDegree.get(a.id) || 0) || a.label.localeCompare(b.label))
    col.forEach((node, rowIndex) => {
      const card: PositionedCard = {
        node,
        role: semanticKind(node.kind),
        x: PAD_X + colIndex * (NODE_WIDTH + COL_GAP),
        y: PAD_Y + rowIndex * (NODE_HEIGHT + ROW_GAP),
        linkCount: visibleDegree.get(node.id) || 0,
      }
      cards.push(card)
      byId.set(node.id, card)
    })
  })

  const maxRows = Math.max(1, ...activeCols.map(c => c.length))
  let maxRight = PAD_X + Math.max(1, activeCols.length) * NODE_WIDTH + Math.max(0, activeCols.length - 1) * COL_GAP
  let maxBottom = PAD_Y + maxRows * NODE_HEIGHT + Math.max(0, maxRows - 1) * ROW_GAP

  const edges: RoutedEdge[] = []
  for (const edge of visibleEdges) {
    const a = byId.get(edge.from)
    const b = byId.get(edge.to)
    if (!a || !b) continue

    const sameCol = Math.abs(a.x - b.x) < 40
    let x1: number, y1: number, x2: number, y2: number, path: string, labelX: number, labelY: number
    let curveRight = 0

    if (sameCol) {
      const adjacent = Math.abs(a.y - b.y) <= NODE_HEIGHT + ROW_GAP + 10
      if (adjacent) {
        x1 = a.x + NODE_WIDTH / 2
        y1 = a.y < b.y ? a.y + NODE_HEIGHT + 2 : a.y - 2
        x2 = b.x + NODE_WIDTH / 2
        y2 = a.y < b.y ? b.y - 4 : b.y + NODE_HEIGHT + 4
        path = `M ${x1} ${y1} L ${x2} ${y2}`
        labelX = x1
        labelY = (y1 + y2) / 2
      } else {
        // Long same-column jump curves neatly outside the right edge of the column.
        x1 = a.x + NODE_WIDTH + 2
        y1 = a.y + NODE_HEIGHT / 2
        x2 = b.x + NODE_WIDTH + 4
        y2 = b.y + NODE_HEIGHT / 2
        const cx = x1 + 54
        path = `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`
        labelX = cx - 8
        labelY = (y1 + y2) / 2
        curveRight = cx + 8
      }
    } else if (a.x < b.x) {
      x1 = a.x + NODE_WIDTH + 2
      y1 = a.y + NODE_HEIGHT / 2
      x2 = b.x - 4
      y2 = b.y + NODE_HEIGHT / 2
      const dx = Math.max(54, (x2 - x1) * 0.48)
      path = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`
      labelX = (x1 + x2) / 2
      labelY = (y1 + y2) / 2
    } else {
      x1 = a.x - 2
      y1 = a.y + NODE_HEIGHT / 2
      x2 = b.x + NODE_WIDTH + 4
      y2 = b.y + NODE_HEIGHT / 2
      const dx = Math.max(54, (x1 - x2) * 0.48)
      path = `M ${x1} ${y1} C ${x1 - dx} ${y1}, ${x2 + dx} ${y2}, ${x2} ${y2}`
      labelX = (x1 + x2) / 2
      labelY = (y1 + y2) / 2
    }

    const label = edgeLabel(edge)
    const pillWidth = Math.max(66, label.length * 6.8 + 18)
    maxRight = Math.max(maxRight, labelX + pillWidth / 2 + 12, curveRight)
    maxBottom = Math.max(maxBottom, labelY + 18)
    edges.push({
      id: edge.id,
      from: edge.from,
      to: edge.to,
      tone: edgeTone(edge.kind),
      label,
      path,
      labelX,
      labelY,
      pillWidth,
    })
  }

  const width = Math.max(640, Math.ceil(maxRight + PAD_X))
  const height = Math.max(420, Math.ceil(maxBottom + PAD_Y))

  return { cards, edges, width, height }
}

/** Returns the selected node + all 1-hop neighbor ids and incident edge ids. */
export function neighborhoodOf(selectedId: string, edges: RoutedEdge[]): { nodes: Set<string>; edges: Set<string> } {
  const nodes = new Set<string>()
  const edgeIds = new Set<string>()
  if (!selectedId) return { nodes, edges: edgeIds }
  nodes.add(selectedId)
  for (const edge of edges) {
    if (edge.from === selectedId || edge.to === selectedId) {
      nodes.add(edge.from)
      nodes.add(edge.to)
      edgeIds.add(edge.id)
    }
  }
  return { nodes, edges: edgeIds }
}
