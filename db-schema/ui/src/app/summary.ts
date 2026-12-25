// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
const counted = (count: number, noun: string) => `${count} ${noun}${count === 1 ? '' : 's'}`

export function schemaSummary(tables: number, columns: number, relations: number): string {
  return [counted(tables, 'table'), counted(columns, 'column'), counted(relations, 'relation')].join(' · ')
}
