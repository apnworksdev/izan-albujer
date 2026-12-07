import type {PortableTextBlock, PortableTextSpan} from '@portabletext/types';

export type PageLabel = string | PortableTextBlock[] | null | undefined;

export function labelText(value: PageLabel) {
  if (!value) return '';
  if (typeof value === 'string') return value.trim();
  return value
    .flatMap((block) => (Array.isArray(block.children) ? block.children : []))
    .map((child) => {
      const span = child as PortableTextSpan;
      return span._type === 'span' && typeof span.text === 'string' ? span.text : '';
    })
    .join('')
    .trim();
}
