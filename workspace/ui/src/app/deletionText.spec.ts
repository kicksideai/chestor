// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { folderDeletionText } from './deletionText'

it('says what a folder deletion removes', () => {
  expect(folderDeletionText(null)).toBe('Deletes this folder and everything in it. Uploaded files stay in Files.')
  expect(folderDeletionText(0)).toBe('Deletes this folder. It is empty.')
  expect(folderDeletionText(1)).toBe('Deletes this folder and 1 entry. Uploaded files stay in Files.')
  expect(folderDeletionText(3)).toBe('Deletes this folder and 3 entries. Uploaded files stay in Files.')
})
