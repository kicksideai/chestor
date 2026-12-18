// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { isGone, JournalGoneError, statusOf } from './gone'

it('a 404 or 403 answer means the journal is gone for the reader', () => {
  expect(isGone({ response: { status: 404 } })).toBe(true)
  expect(isGone({ response: { status: 403 } })).toBe(true)
  expect(isGone({ status: 404 })).toBe(true)
  expect(isGone(new JournalGoneError())).toBe(true)
})

it('other failures are not a gone journal', () => {
  expect(isGone({ response: { status: 500 } })).toBe(false)
  expect(isGone(new Error('Network down'))).toBe(false)
  expect(statusOf(undefined)).toBeUndefined()
})
