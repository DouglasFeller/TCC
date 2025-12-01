
export const normalizeText = (text: string): string => {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, ''); // Remove diacríticos/acentos
};

export const matchesFilter = (text: string, filter: string): boolean => {
  return normalizeText(text).includes(normalizeText(filter));
};
