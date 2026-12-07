const HEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

export function cssColor(value?: string | null) {
  return value && HEX.test(value) ? value : undefined;
}
