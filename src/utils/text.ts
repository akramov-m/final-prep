/** Removes the lightweight markdown used in content (**bold**, *italic*) for plain-text contexts. */
export function plainText(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1$2')
}
