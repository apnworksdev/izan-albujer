import type {PortableTextBlock, PortableTextSpan} from '@portabletext/types';

const YEAR_TOKEN = '[currentYear]';

function isSpan(child: {_type?: string; text?: unknown}): child is PortableTextSpan {
  return child._type === 'span' && typeof child.text === 'string';
}

export function resolveCurrentYear<T extends PortableTextBlock>(
  blocks: T[] | null | undefined,
): T[] | null | undefined {
  if (!blocks) return blocks;

  const year = String(new Date().getFullYear());

  return blocks.map((block) => {
    if (block._type !== 'block' || !Array.isArray(block.children)) return block;

    const children: typeof block.children = [];

    for (const child of block.children) {
      if (!isSpan(child) || !child.text.includes(YEAR_TOKEN)) {
        children.push(child);
        continue;
      }

      const parts = child.text.split(YEAR_TOKEN);
      parts.forEach((part, index) => {
        if (part) {
          children.push({
            ...child,
            _key: `${child._key}-${index}`,
            text: part,
          });
        }

        if (index < parts.length - 1) {
          children.push({
            _type: 'span',
            _key: `${child._key}-year-${index}`,
            text: year,
            marks: [...(child.marks ?? []), 'currentYear'],
          });
        }
      });
    }

    return {...block, children};
  });
}
