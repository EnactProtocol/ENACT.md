// Syntax highlighter for YAML/Markdown code
export function highlightYaml(code: string): string {
  return code
    .split('\n')
    .map(line => {
      if (line.trim() === '---') {
        return `<span class="hl-delimiter">---</span>`;
      }
      if (line.trim().startsWith('#')) {
        return `<span class="hl-comment">${line}</span>`;
      }
      if (line.startsWith('# ')) {
        return `<span class="hl-heading">${line}</span>`;
      }
      const keyMatch = line.match(/^(\s*)([a-zA-Z_][a-zA-Z0-9_-]*)(:)(.*)$/);
      if (keyMatch) {
        const [, indent, key, colon, rest] = keyMatch;
        const stringMatch = rest.match(/^(\s*)"([^"]*)"(.*)$/);
        if (stringMatch) {
          const [, space, str, after] = stringMatch;
          return `${indent}<span class="hl-key">${key}</span><span class="hl-colon">${colon}</span>${space}<span class="hl-string">"${str}"</span>${after}`;
        }
        const arrayMatch = rest.match(/^(\s*)\[([^\]]*)\](.*)$/);
        if (arrayMatch) {
          const [, space, items, after] = arrayMatch;
          const highlightedItems = items.replace(/"([^"]*)"/g, '<span class="hl-string">"$1"</span>');
          return `${indent}<span class="hl-key">${key}</span><span class="hl-colon">${colon}</span>${space}[${highlightedItems}]${after}`;
        }
        const valueMatch = rest.match(/^(\s*)(object|string|integer|boolean|array|true|false|null)(.*)$/);
        if (valueMatch) {
          const [, space, val, after] = valueMatch;
          return `${indent}<span class="hl-key">${key}</span><span class="hl-colon">${colon}</span>${space}<span class="hl-keyword">${val}</span>${after}`;
        }
        return `${indent}<span class="hl-key">${key}</span><span class="hl-colon">${colon}</span>${rest}`;
      }
      const arrayItemMatch = line.match(/^(\s*-\s*)"([^"]*)"(.*)$/);
      if (arrayItemMatch) {
        const [, prefix, str, after] = arrayItemMatch;
        return `${prefix}<span class="hl-string">"${str}"</span>${after}`;
      }
      return line;
    })
    .join('\n');
}

export function highlightTerminal(code: string): string {
  return code
    .split('\n')
    .map(line => {
      if (line.startsWith('# ')) {
        return `<span class="hl-comment">${line}</span>`;
      }
      if (line.startsWith('$ ')) {
        return `<span class="hl-prompt">$</span> <span class="hl-command">${line.slice(2)}</span>`;
      }
      if (line.includes('✓')) {
        return `<span class="hl-success">${line}</span>`;
      }
      if (line.startsWith('{') || line.startsWith('Hello,') || line.startsWith('Generated')) {
        return `<span class="hl-output-highlight">${line}</span>`;
      }
      return `<span class="hl-output">${line}</span>`;
    })
    .join('\n');
}
