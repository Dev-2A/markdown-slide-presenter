const sampleMarkdown = `# 🎬 Markdown Slide Presenter

마크다운으로 프레젠테이션을 만들어보세요!

\`---\` 구분자로 슬라이드를 나눕니다.

???

이 도구는 reveal.js 같은 기존 프레젠테이션 프레임워크와 달리 설치 없이 브라우저에서 바로 사용할 수 있습니다.
발표자 모드에서 이 노트를 확인할 수 있습니다.

---

## ✨ 주요 기능

- 실시간 마크다운 미리보기
- 코드 블록 **구문 하이라이팅**
- 이미지 · 테이블 지원
- 키보드 네비게이션 (<kbd>←</kbd> <kbd>→</kbd>)
- 🎙️ 발표자 모드
- ▶️ 전체화면 프레젠테이션

???

주요 기능을 하나씩 설명합니다. 특히 발표자 모드와 전체화면은 실제 발표 시 유용합니다.

---

## 💻 코드 블록 예시

인라인 코드: \`console.log('Hello!')\`

\`\`\`javascript
function greet(name) {
  return \`안녕하세요, \${name}님!\`;
}

console.log(greet('개발자'));
\`\`\`

\`\`\`python
def fibonacci(n):
    a, b = 0, 1
    for _ in range(n):
        yield a
        a, b = b, a + b

print(list(fibonacci(10)))
\`\`\`

---

## 📊 테이블 예시

| 기능 | 상태 | 비고 |
|------|:----:|------|
| 마크다운 파싱 | ✅ | react-markdown |
| 코드 하이라이팅 | ✅ | highlight.js |
| 발표자 모드 | ✅ | 새 창 |
| 전체화면 | ✅ | Fullscreen API |
| URL 공유 | ✅ | 쿼리 파라미터 |

---

## 📝 다양한 마크다운 문법

> 💡 인용문은 이렇게 표시됩니다.
> 여러 줄도 가능합니다.

**굵게**, *기울임*, ~~취소선~~

- [x] 완료된 항목
- [x] 마크다운 파싱
- [ ] 발표자 모드 구현 중

???

마크다운의 다양한 문법을 지원합니다. GFM(GitHub Flavored Markdown) 확장 문법도 사용 가능합니다.

---

## 🔢 순서 목록 & 키보드 단축키

1. 왼쪽 에디터에 마크다운을 작성하세요
2. \`---\`로 슬라이드를 구분하세요
3. 오른쪽에서 실시간 미리보기를 확인하세요
4. **프레젠테이션** 버튼으로 전체화면 발표!

| 단축키 | 동작 |
|--------|------|
| <kbd>←</kbd> <kbd>→</kbd> | 이전 / 다음 슬라이드 |
| <kbd>Home</kbd> / <kbd>End</kbd> | 첫 / 마지막 슬라이드 |
| <kbd>Esc</kbd> | 전체화면 종료 |

---

# 감사합니다! 🙏

**Markdown Slide Presenter**와 함께
멋진 발표를 만들어보세요.

*Made with 🥤 and ❤️*

???

질의응답 시간을 갖겠습니다. 감사합니다!
`;

export default sampleMarkdown;
