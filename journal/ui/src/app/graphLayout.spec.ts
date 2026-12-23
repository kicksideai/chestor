// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { buildGraphScene, edgeTone, neighborhoodOf, NODE_HEIGHT, NODE_WIDTH } from './graphLayout'
import type { GraphEdge, GraphNode } from './types'

const nodes: GraphNode[] = [
  { id: 'd1', label: 'AOT edge demand ruling', kind: 'decision', updated_at: 200 },
  { id: 't1', label: 'PRF9 remove allocations', kind: 'task', status: 'in_progress', updated_at: 300 },
  { id: 'b1', label: 'Missing lowering timer', kind: 'blocker', updated_at: 250 },
  { id: 'agent:astra', label: 'Astra', kind: 'agent', updated_at: 400 },
]

const edges: GraphEdge[] = [
  { id: 'e1', from: 'd1', to: 't1', kind: 'decides' },
  { id: 'e2', from: 'b1', to: 't1', kind: 'blocks' },
]

describe('buildGraphScene', () => {
  it('excludes agent presence nodes and lays out semantic columns without overlapping cards', () => {
    const scene = buildGraphScene(nodes, edges)
    expect(scene.cards.map(c => c.node.id).sort()).toEqual(['b1', 'd1', 't1'])
    expect(scene.edges).toHaveLength(2)

    // Verify zero pairwise bounding-box overlap
    for (let i = 0; i < scene.cards.length; i++) {
      for (let j = i + 1; j < scene.cards.length; j++) {
        const a = scene.cards[i]
        const b = scene.cards[j]
        const overlapX = a.x < b.x + NODE_WIDTH && a.x + NODE_WIDTH > b.x
        const overlapY = a.y < b.y + NODE_HEIGHT && a.y + NODE_HEIGHT > b.y
        expect(overlapX && overlapY).toBe(false)
      }
    }
  })

  it('computes 1-hop neighborhood for focused inspection', () => {
    const scene = buildGraphScene(nodes, edges)
    const hop = neighborhoodOf('d1', scene.edges)
    expect([...hop.nodes].sort()).toEqual(['d1', 't1'])
    expect([...hop.edges]).toEqual(['e1'])
  })

  it('classifies unblocks as supports rather than blocks', () => {
    expect(edgeTone('unblocks')).toBe('supports')
    expect(edgeTone('blocks')).toBe('blocks')
    expect(edgeTone('decides')).toBe('decides')
    expect(edgeTone('supersedes')).toBe('supersedes')
  })
})
