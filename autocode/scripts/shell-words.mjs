// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// POSIX shell quoting for the launcher checks: words are split and quoted without any expansion.

export function split(command) {
  const words = []
  let word = null
  let quote = null
  for (let index = 0; index < command.length; index++) {
    const char = command[index]
    if (quote) {
      if (char === quote) quote = null
      else if (quote === '"' && char === '\\' && '"\\'.includes(command[index + 1])) word += command[++index]
      else word += char
    } else if (' \t\r\n'.includes(char)) {
      if (word !== null) words.push(word)
      word = null
    } else {
      word ??= ''
      if (char === "'" || char === '"') quote = char
      else if (char === '\\') {
        if (index + 1 === command.length) throw new Error('No escaped character')
        word += command[++index]
      } else word += char
    }
  }
  if (quote) throw new Error('No closing quotation')
  if (word !== null) words.push(word)
  return words
}

export const join = (words) => words
  .map((word) => /^[\w@%+=:,./-]+$/.test(word) ? word : `'${word.replaceAll("'", `'"'"'`)}'`)
  .join(' ')
