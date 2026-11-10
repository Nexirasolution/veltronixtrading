// Helpers for showing admin-typed text (with spaces, line breaks and simple HTML tags) on the site.

const ALLOWED = new Set(['b', 'strong', 'i', 'em', 'u', 's', 'br', 'span', 'mark', 'small', 'sub', 'sup', 'a']);

// Keeps a safe set of inline tags (b, i, u, br, span, mark, a ...) and removes everything else
// (scripts, iframes, event handlers like onclick, javascript: links).
export function sanitizeInline(html = '') {
  return String(html || '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|iframe|object|embed)[\s\S]*?<\/\1\s*>/gi, '')
    .replace(/<\/?([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/g, (m, tag, attrs) => {
      tag = tag.toLowerCase();
      if (!ALLOWED.has(tag)) return '';
      if (m.startsWith('</')) return tag === 'br' ? '' : `</${tag}>`;
      if (tag === 'br') return '<br>';
      const keep = [];
      const re = /([a-zA-Z-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
      let a;
      while ((a = re.exec(attrs))) {
        const name = a[1].toLowerCase();
        const val = a[2] ?? a[3] ?? '';
        if (name === 'class' && /^[\w\s-]*$/.test(val)) keep.push(`class="${val}"`);
        else if (name === 'style' && !/expression|url\(|javascript|@import/i.test(val)) keep.push(`style="${val.replace(/"/g, '&quot;')}"`);
        else if (tag === 'a' && name === 'href' && /^(https?:|mailto:|tel:|\/|#)/i.test(val.trim())) keep.push(`href="${val.trim()}"`);
      }
      if (tag === 'a') keep.push('target="_blank" rel="noopener noreferrer"');
      return `<${tag}${keep.length ? ' ' + keep.join(' ') : ''}>`;
    });
}

// Wraps each word of the text (not the tags) in the animated word spans,
// keeping every space and line break exactly as typed.
export function animateWords(html = '') {
  let i = 0;
  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      if (part.startsWith('<') && part.endsWith('>')) return part;
      return part
        .split(/(\s+)/)
        .map((tok) => (!tok || /^\s+$/.test(tok) ? tok : `<span class="w" aria-hidden="true"><span style="--i:${i++}">${tok}</span></span>`))
        .join('');
    })
    .join('');
}

// Plain text version (no tags) for aria-label.
export function stripTags(html = '') {
  return String(html || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}