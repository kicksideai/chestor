// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { RoadmapApi } from './api'

const get = vi.fn()
const post = vi.fn()

vi.mock('@wippy-fe/proxy', () => ({
  api: {
    get: (url: string) => get(url),
    post: (url: string, body: unknown) => post(url, body),
  },
}))

beforeEach(() => {
  get.mockReset()
  post.mockReset()
})

describe('RoadmapApi path encoding', () => {
  it('percent-encodes roadmapId across state, apply, undo, and redo endpoints', async () => {
    const encodedBase = '/api/v1/workspace/roadmaps/a%2Fb%3Fc%23d'
    const roadmap = { entry_id: 'a/b?c#d' }
    get.mockResolvedValue({ data: { success: true, roadmap } })
    post.mockResolvedValue({ data: { success: true, roadmap } })

    const client = new RoadmapApi('a/b?c#d')
    await client.state()
    await client.apply([])
    await client.undo()
    await client.redo()

    expect(get).toHaveBeenCalledWith(encodedBase)
    expect(post).toHaveBeenNthCalledWith(1, `${encodedBase}/apply`, { commands: [] })
    expect(post).toHaveBeenNthCalledWith(2, `${encodedBase}/undo`, {})
    expect(post).toHaveBeenNthCalledWith(3, `${encodedBase}/redo`, {})
  })
})
