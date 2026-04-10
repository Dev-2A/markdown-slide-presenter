/**
 * 마크다운을 URL-safe Base64로 인코딩
 */
export function encodeMarkdown(markdown) {
  try {
    const encoded = btoa(unescape(encodeURIComponent(markdown)));
    return encoded;
  } catch {
    return "";
  }
}

/**
 * URL-safe Base64에서 마크다운으로 디코딩
 */
export function decodeMarkdown(encoded) {
  try {
    const decoded = decodeURIComponent(escape(atob(encoded)));
    return decoded;
  } catch {
    return "";
  }
}

/**
 * 현재 마크다운 + 슬라이드 번호를 URL에 반영
 */
export function updateURL(markdown, slideIndex) {
  const params = new URLSearchParams();
  params.set("md", encodeMarkdown(markdown));
  if (slideIndex > 0) {
    params.set("slide", String(slideIndex + 1));
  }
  const newURL = `${window.location.pathname}?${params.toString()}`;
  window.history.replaceState(null, "", newURL);
}

/**
 * URL에서 마크다운 + 슬라이드 번호 읽기
 */
export function loadFromURL() {
  const params = new URLSearchParams(window.location.search);
  const md = params.get("md");
  const slide = params.get("slide");

  return {
    markdown: md ? decodeMarkdown(md) : null,
    slideIndex: slide ? Math.max(0, parseInt(slide, 10) - 1) : 0,
  };
}

/**
 * 공유 URL 생성 (전체 URL 반환)
 */
export function generateShareURL(markdown, slideIndex) {
  const params = new URLSearchParams();
  params.set("md", encodeMarkdown(markdown));
  if (slideIndex > 0) {
    params.set("slide", String(slideIndex + 1));
  }
  return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
}
