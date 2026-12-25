// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { schemaSummary } from './summary'

it('counts tables, columns and relations in words', () => {
  expect(schemaSummary(1, 2, 0)).toBe('1 table · 2 columns · 0 relations')
  expect(schemaSummary(2, 1, 1)).toBe('2 tables · 1 column · 1 relation')
})
