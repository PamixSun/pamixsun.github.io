import getReadingTime from 'reading-time';

export function calculateReadingTime(content: string): string {
  const stats = getReadingTime(content);
  return stats.text;
}
