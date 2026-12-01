const QUERY_FIELDS = new Map([
  ['tag', 'tag'],
  ['tags', 'tag'],
  ['author', 'author'],
  ['authors', 'author'],
]);
const FIELD = /^([a-z][\w-]*):(.*)$/i;
const EXPLICIT_FILTER = /^([a-z][\w-]*)[=:](.+)$/i;
const SORT_FIELD = /^([a-z][\w-]*)(?::(asc|desc))?$/i;
const RESERVED_FIELDS = new Set(['all', 'any', 'none', 'not']);

function pagefindFilter(values) {
  return values.size === 1 ? values.values().next().value : { any: [...values] };
}

/** Parses query commands and records their character ranges for the input decoration. */
export function parseHawkQuery(query, categoryField, allowCustomFields) {
  const words = Array.from(query.matchAll(/(?:[^\s"]+|"[^"]*(?:"|$))+/g));
  const filters = new Map();
  const insensitiveCategories = new Set();
  const terms = [];
  const badges = [];
  let sort;

  for (let index = 0; index < words.length; index++) {
    const word = words[index];
    const command = FIELD.exec(word[0]);
    if (!command) {
      terms.push(word[0]);
      continue;
    }

    const name = command[1].toLowerCase();
    const next = command[2] ? word : words[index + 1];
    let value = command[2] || next?.[0] || '';
    let field;
    let kind = 'filter';
    const explicit = name === 'filter' || name === 'case';
    if (name === 'sort') {
      const order = SORT_FIELD.exec(value);
      if (order) {
        sort = value.toLowerCase() === 'relevance'
          ? null
          : { [order[1]]: order[2]?.toLowerCase() || 'desc' };
        kind = 'sort';
      }
    } else if (explicit) {
      const match = EXPLICIT_FILTER.exec(value);
      if (match) [, field, value] = match;
    } else {
      field = QUERY_FIELDS.get(name);
      if (name === 'category' || name === 'categories') field = categoryField;
      if (!field && (allowCustomFields || command[1] === categoryField)) field = command[1];
      if (!command[2] && FIELD.test(value)) value = '';
    }

    if (kind !== 'sort') {
      if (field === 'tag') kind = 'tag';
      if (field === 'author') kind = 'author';
      if (/^"[^"]*"$/.test(value)) value = value.slice(1, -1);
      else if (value.includes('"') || value.startsWith('//')) value = '';
      if (!field || !value.trim() || RESERVED_FIELDS.has(field)) {
        const end = word.index + word[0].length;
        if (!command[2] && end < query.length && (field || explicit || name === 'sort')) {
          badges.push({ start: word.index, end, kind: name === 'sort' ? 'sort' : kind, pending: true });
        }
        terms.push(word[0]);
        continue;
      }
      filters.set(field, (filters.get(field) || new Set()).add(value));
      if (field === categoryField && name !== 'case') insensitiveCategories.add(value);
    }

    if (next !== word) index++;
    const end = next.index + next[0].length;
    badges.push({ start: word.index, end, kind });
  }

  return {
    filters: Object.fromEntries(Array.from(filters, ([field, values]) => [field, pagefindFilter(values)])),
    remainingQuery: terms.join(' '),
    sort,
    badges,
    insensitiveCategories,
  };
}

/** Maps typed categories back to the exact labels Pagefind indexed. */
export function resolveCategoryFilter(filter, insensitiveCategories, indexedCategories) {
  const categories = new Set();
  for (const value of typeof filter === 'string' ? [filter] : filter.any) {
    const folded = value.toLowerCase();
    const matches = insensitiveCategories.has(value)
      ? indexedCategories.filter((category) => category.toLowerCase() === folded)
      : [];
    for (const category of matches.length ? matches : [value]) categories.add(category);
  }
  return pagefindFilter(categories);
}
