# 🎬 Markdown Slide Presenter

마크다운 텍스트를 `---` 구분자로 나누면 슬라이드 덱으로 변환하는 브라우저 기반 프레젠테이션 도구.

reveal.js 같은 기존 도구 대비 **설치 없이 브라우저에서 바로 사용** 가능합니다.

> **"개발자 도구 시각화" 시리즈**
> Format Converter → JSON Explorer → Regex Playground → Cron Builder → Dev Calculator → API Mock Generator → **Markdown Slide Presenter**

## ✨ 주요 기능

- **실시간 미리보기** — 왼쪽 에디터에서 마크다운 작성, 오른쪽에서 즉시 렌더링
- **코드 블록 구문 하이라이팅** — highlight.js 기반, 다양한 언어 지원
- **GFM 확장 마크다운** — 테이블, 체크리스트, 취소선, `<kbd>` 태그 등
- **키보드 네비게이션** — ← → 방향키, Home/End, 스페이스바
- **슬라이드 썸네일** — 전체 슬라이드 목록, 클릭으로 점프
- **전체화면 프레젠테이션** — Fullscreen API, 확대 렌더링, 클릭 네비게이션
- **발표자 모드** — 현재/다음 슬라이드 + 타이머 + 발표자 노트
- **발표자 노트** — `???` 구분자로 슬라이드별 노트 작성
- **테마 시스템** — 에디터 (다크/라이트) + 슬라이드 5종 테마
- **URL 공유** — 쿼리 파라미터로 마크다운 + 슬라이드 위치 공유
- **반응형** — 모바일 에디터/미리보기 전환, 터치 스와이프
- **한국어 UI**

## 🛠️ 기술 스택

- React 19 + Vite
- Tailwind CSS v4
- react-markdown + remark-gfm
- rehype-highlight + rehype-raw
- highlight.js (GitHub Dark 테마)

## 🚀 시작하기

```bash
git clone https://github.com/Dev-2A/markdown-slide-presenter.git
cd markdown-slide-presenter
npm install
npm run dev
```

## 📖 사용법

### 마크다운 작성

```markdown
# 첫 번째 슬라이드

내용을 작성합니다.

---

## 두 번째 슬라이드

- 항목 1
- 항목 2

???

이것은 발표자 노트입니다.
발표자 모드에서만 보입니다.

---

# 마지막 슬라이드
```

### 키보드 단축키

| 단축키 | 동작 |
| --- | --- |
| `←` `→` | 이전 / 다음 슬라이드 |
| `Home` / `End` | 첫 / 마지막 슬라이드 |
| `Space` | 다음 슬라이드 |
| `Esc` | 전체화면 / 발표자 모드 종료 |

### 구분자

| 구분자 | 용도 |
| --- | --- |
| `---` | 슬라이드 구분 |
| `???` | 발표자 노트 시작 |

## 📸 스크린샷

> 에디터 + 미리보기 2분할 레이아웃, 슬라이드 썸네일, 전체화면 프레젠테이션, 발표자 모드

## 🎨 슬라이드 테마

| 테마 | 설명 |
| --- | --- |
| 🌌 미드나이트 | 기본 다크 테마 (파란-보라 그라데이션) |
| 🌊 오션 | 시안-블루 계열 |
| 🌲 포레스트 | 에메랄드-그린 계열 |
| 📄 미니멀 | 라이트 테마 (흰 배경) |
| 🌅 선셋 | 오렌지-핑크 계열 |

## 📄 라이선스

MIT License

## 🧑‍💻 만든 사람

**Dev-2A** — *Made with 🥤 and 💙*
