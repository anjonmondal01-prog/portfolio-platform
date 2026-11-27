import { describe, expect, it } from 'vitest'
import { richTextToPlainText } from './plain-text'

describe('richTextToPlainText', () => {
  it('extracts text from nested Lexical nodes', () => {
    expect(richTextToPlainText({ root: { children: [{ children: [{ text: 'A note' }] }, { children: [{ text: 'with detail' }] }] } })).toBe('A note\n\nwith detail')
  })
})
