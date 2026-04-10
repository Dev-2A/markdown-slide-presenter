export function parseSlides(markdown) {
  if (!markdown || !markdown.trim()) return [];

  return markdown
    .split(/\n---\n/)
    .map((slide) => slide.trim())
    .filter((slide) => slide.length > 0);
}
