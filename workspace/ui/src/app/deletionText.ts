// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The count is unknown until the folder has been inspected.
export function folderDeletionText(entries: number | null): string {
  if (entries === 0) return 'Deletes this folder. It is empty.'
  const content = entries === null ? 'everything in it' : entries === 1 ? '1 entry' : `${entries} entries`
  return `Deletes this folder and ${content}. Uploaded files stay in Files.`
}
