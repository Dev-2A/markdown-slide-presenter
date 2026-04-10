/**
 * 마크다운 텍스트를 --- 구분자로 슬라이드 배열로 분리
 * - 발표자 노트(??? 이하)는 별도 분리
 * - 빈 슬라이드는 제거
 */
export function parseSlides(markdown) {
  if (!markdown || !markdown.trim()) return [];

  return markdown
    .split(/\n---\n/)
    .map((raw) => {
      const noteSeparator = raw.indexOf("\n???\n");
      if (noteSeparator !== -1) {
        return {
          content: raw.slice(0, noteSeparator).trim(),
          note: raw.slice(noteSeparator + 5).trim(),
        };
      }
      return {
        content: raw.trim(),
        note: "",
      };
    })
    .filter((slide) => slide.content.length > 0);
}

/**
 * 슬라이드 content에서 첫 번째 헤딩을 추출 (썸네일용)
 */
export function getSlideTitle(content) {
  const match = content.match(/^#{1,3}\s+(.+)$/m);
  return match
    ? match[1]
    : content.slice(0, 30) + (content.length > 30 ? "..." : "");
}
