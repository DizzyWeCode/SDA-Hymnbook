export type HymnSection =
  | { type: 'stanza'; number: number; lines: string[] }
  | { type: 'chorus'; label: string; lines: string[] };

/**
 * Parses a hymn's markdown string into structured sections.
 *
 * Handles two formats found across the hymnals:
 *
 * Format A (English/Swahili/Chichewa) — plain paragraph stanzas:
 *   Line1
 *   Line2
 *
 *   **CHORUS:**
 *   ChorusLine1
 *
 * Format B (Kinyarwanda/Gikuyu/Dholuo etc.) — numbered stanza markers:
 *   **1**
 *   Line1
 *   Line2
 *
 *   **Gusubiramo:**
 *   ChorusLine1
 */
export function parseHymnMarkdown(markdown: string): HymnSection[] {
  const blocks = markdown.split(/\n\n+/);
  const sections: HymnSection[] = [];
  let autoNumber = 0;

  for (const block of blocks) {
    const lines = block
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    if (lines.length === 0) continue;

    const first = lines[0];

    // Skip heading blocks (### N Title)
    if (first.startsWith('###')) continue;

    // Format B: explicit stanza number marker **1**, **2.**, **1.** etc.
    const stanzaNumMatch = first.match(/^\*\*(\d+)\.?\*\*$/);
    if (stanzaNumMatch) {
      const num = parseInt(stanzaNumMatch[1], 10);
      autoNumber = num;
      sections.push({ type: 'stanza', number: num, lines: lines.slice(1) });
      continue;
    }

    // Chorus / refrain label: **CHORUS:**, **Gusubiramo:**, **KIBWAGIZO:** etc.
    // Matches any bold text (**...**) that is on its own as the first line.
    const chorusMatch = first.match(/^\*\*(.+?)\*\*\s*$/);
    if (chorusMatch) {
      const label = chorusMatch[1].replace(/:$/, '').trim();
      sections.push({ type: 'chorus', label, lines: lines.slice(1) });
      continue;
    }

    // Format A: plain stanza — auto-number sequentially
    autoNumber++;
    sections.push({ type: 'stanza', number: autoNumber, lines });
  }

  return sections;
}
