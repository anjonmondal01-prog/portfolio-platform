export function richTextToPlainText(value: unknown): string {
  if (!value || typeof value !== 'object') return typeof value === 'string' ? value : ''
  const node = value as { text?: string; children?: unknown[]; root?: unknown }
  if (typeof node.text === 'string') return node.text
  const children = node.children ?? (node.root && typeof node.root === 'object' ? (node.root as { children?: unknown[] }).children : undefined)
  return children?.map(richTextToPlainText).filter(Boolean).join('\n\n') ?? ''
}
