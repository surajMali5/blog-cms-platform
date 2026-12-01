export default function calculateReadingTime(html = '', wpm = 200) {
  const text = html.replace(/<[^>]*>/g, ' ').trim();
  const words = text ? text.split(/\s+/).length : 0;
  return Math.max(1, Math.ceil(words / wpm));
}
