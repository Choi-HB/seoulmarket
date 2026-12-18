# 서울 전통시장 탐방 블로그 SEO·GEO 업데이트 안내

업데이트 날짜: 2026-12-19

## 이번 업데이트의 핵심

- **롱테일 검색 의도에 맞춘 메인 페이지 최적화**: `index.html`의 `<title>`, `<meta name="description">`, `keywords`, Open Graph / Twitter 카드, JSON-LD를 `온누리상품권·지하철 출구·주차·웨이팅·대표 먹거리` 검색 의도에 맞게 재정리했습니다.
  - 새 제목: `서울 전통시장 17곳 총정리 | 온누리상품권·지하철 출구·주차·대표 먹거리 가이드`
- **메인 페이지 구조화 데이터 보강**: 기존 `WebSite`, `Organization`, `ItemList`(17개 시장)에 더해 `FAQPage`(5문항), `BreadcrumbList`를 추가해 JSON-LD가 `WebSite · Organization · ItemList · FAQPage · BreadcrumbList`로 구성됩니다. FAQ는 메인 페이지 하단에 실제로 보이는 FAQ 섹션과 내용이 일치합니다.
- **메인 페이지 내부 링크·콘텐츠 보강**:
  - 신규 총정리 가이드 2편으로 연결되는 ‘서울 전통시장 온누리상품권·지하철 출구·주차 총정리’ 섹션 추가
  - ‘서울 전통시장 방문 자주 묻는 질문 (FAQ)’ 섹션 추가
  - 기존 ‘서울 전통시장 100% 즐기기 가이드’ 팁 카드 3곳에 신규 가이드 링크 추가
  - 온누리상품권 할인율 표기를 최신 기준(지류 5%, 디지털 기본 7%·행사 기간 최대 10%, 정책에 따라 변동)에 맞게 수정(`index.html` 팁 카드, `guides/yeongdong.html` FAQ)
- **기존 가이드 21편 일괄 점검·보강**:
  - 21편 모두 `<link rel="canonical">`, 고유 `<title>`, 고유 `<meta name="description">`, Open Graph / Twitter 태그, `Article` + `BreadcrumbList` JSON-LD가 유효함을 확인
  - 21편 `Article` JSON-LD에 `dateModified: 2026-12-19`, `inLanguage: ko`, `isPartOf`(WebSite), `keywords`, `articleSection` 추가
  - 17개 시장 가이드에 `TouristAttraction` JSON-LD 신규 추가(시장명, 영문명, 주소, 개장 시간, 이미지, URL 등) — 각 페이지의 ‘한눈에 보는 방문 핵심 정보’ 표 내용을 근거로 작성
  - 21편 모두 ‘함께 둘러보기 좋은 서울 전통시장’ 영역에 신규 총정리 가이드 2편으로 가는 내부 링크 카드 추가
  - 21편 모두 `<meta name="keywords">` 추가
- **고수요 롱테일 SEO/GEO 가이드 2편 신규 생성** (기존 가이드와 동일한 헤더·푸터·`style.css`·AdSense 태그 사용):
  - `guides/onnuri-gift-card.html` — 서울 전통시장 온누리상품권 사용법·모바일/카드형 할인·사용 가능 시장 총정리
    - 지류형 vs 디지털온누리(카드형·모바일) 비교, 2026년 12월 기준 할인율·구매 한도 표, 디지털온누리 앱 사용법, 지류형 구매·사용법, 가맹점 확인 3가지 방법, 서울 17개 시장 사용 팁 표, 소득공제·환불·유의사항, FAQ 5문항
    - 할인율·한도는 정부 예산·정책에 따라 변동될 수 있다는 안내 문구를 본문에 명시
  - `guides/parking-subway-guide.html` — 서울 주요 전통시장 지하철 출구·공영주차장·추천 방문 시간대 총정리
    - 지하철 출구에서 바로 이어지는 시장 요약, 17개 시장 지하철 출구·주차 팁·추천 시간대 비교표(상세 가이드 링크 포함), 주차가 편한 시장 vs 지하철이 빠른 시장, 웨이팅을 피하는 시간대, 방문 전 체크리스트, FAQ 5문항
  - 두 페이지 모두 `Article`, `BreadcrumbList`, `FAQPage` JSON-LD 포함
- **GEO 대응**:
  - `llms.txt` 신규 생성: 사이트 소개, 주제별 총정리 가이드 2편, 서울 17대 전통시장 가이드 17편(지하철 출구·대표 먹거리 요약 포함), 상인 이야기 4편, 온누리상품권·지하철·주차 핵심 정보, FAQ, 주요 페이지 URL, 크롤링 안내를 구조화된 Markdown으로 정리
  - `robots.txt` 확장: `*`, `Googlebot`, `Yeti`, `GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `Claude-SearchBot` 허용 및 `Sitemap: https://seoulmarket-es1.pages.dev/sitemap.xml` 유지
- **사이트맵 갱신**: `sitemap.xml`의 모든 URL `lastmod`를 `2026-12-19`로 갱신하고 신규 가이드 2편을 추가해 총 31개 URL로 정리(중복 없음, 모든 URL이 실제 HTML 파일과 1:1 대응).

## 생성/수정 파일 목록

### 신규 생성 (4개)

| 파일 | 설명 |
| --- | --- |
| `llms.txt` | GEO용 사이트 요약·가이드 URL 목록 |
| `guides/onnuri-gift-card.html` | 온누리상품권 사용법·할인·사용 가능 시장 총정리 |
| `guides/parking-subway-guide.html` | 지하철 출구·공영주차장·추천 방문 시간대 총정리 |
| `SEO-GEO-README.md` | 이 문서 |

### 수정 (24개)

| 파일 | 주요 변경 |
| --- | --- |
| `index.html` | title/description/keywords/OG/Twitter 갱신, JSON-LD에 FAQPage·BreadcrumbList 추가, 총정리 섹션·FAQ 섹션·신규 가이드 링크 추가 |
| `robots.txt` | 검색 엔진·AI 크롤러 허용 규칙 추가 |
| `sitemap.xml` | lastmod 2026-12-19 갱신, 신규 가이드 2편 추가(총 31개 URL) |
| `guides/*.html` (21편) | Article JSON-LD 보강(dateModified·inLanguage·isPartOf·keywords), 17개 시장 가이드에 TouristAttraction 추가, meta keywords 추가, 신규 가이드 내부 링크 카드 추가 |

### 변경하지 않은 파일 (보존 확인)

- `ads.txt` (Google AdSense 게시자 승인 파일)
- `google8ba2b2b468406673.html`, `google488ff891c0ae2975.html` (Google Site Verification)
- `naver63a37a12cb6d0b173a958a286907256e.html` (Naver Site Verification)
- 기존 AdSense 스크립트(`ca-pub-8987431890843095`, `pagead2.googlesyndication.com/.../adsbygoogle.js`) — 24개 페이지 모두 그대로 유지
- `style.css`, `main.js`, `play.js`, `memory.js` 및 `about.html`, `contact.html`, `memory.html`, `play.html`, `privacy.html`, `stories.html`, `terms.html` 등 기존 페이지

## 검증 결과 (Python/lxml, 2026-12-19 실행)

- **JSON-LD 파싱**: 사이트 전체 HTML 31개 파일의 JSON-LD 블록 31개가 모두 오류 없이 파싱됨(총 `Article` 23, `BreadcrumbList` 31, `FAQPage` 20, `TouristAttraction` 17, `WebSite`·`Organization`·`ItemList` 각 1)
  - `index.html`: `WebSite`, `Organization`, `ItemList`, `FAQPage`, `BreadcrumbList`
  - 시장 가이드 17편: `Article`, `BreadcrumbList`, `FAQPage`, `TouristAttraction`
  - 상인 이야기 4편: `Article`, `BreadcrumbList`
  - 신규 가이드 2편: `Article`, `BreadcrumbList`, `FAQPage`
- **내부 링크·리소스**: 31개 HTML 파일의 내부 `href`/`src` 884건 검사 결과 깨진 링크 0건
- **사이트맵**: 31개 URL, 중복 0건, 31개 모두 실제 HTML 파일과 일치, 모든 `lastmod`가 `2026-12-19`, `guides/` 23편 전부 포함
- **`llms.txt`**: 수록 URL 34개(중복 제외) 모두 실제 파일에 대응, 23개 가이드 전부 포함
- **검증/광고 파일**: `ads.txt`, Google 인증 HTML 2개, Naver 인증 HTML 1개 내용 정상, 24개 페이지 모두 AdSense 메타·스크립트 태그 유지
- **SEO 태그**: 24개 페이지 `<title>`·`description`·`canonical` 모두 고유·정상(중복 0건), Open Graph 5종·Twitter 4종 이상 누락 0건, lxml HTML 파싱 오류 0건·중복 id 0건·h1 1개씩 확인

## 빌드 및 배포 방법

이 프로젝트는 `package.json`의 `"build": "echo 'No build required'"`와 같이 **빌드가 필요 없는 순수 정적 사이트**이며 Cloudflare Pages에 디렉터리를 그대로 배포합니다.

```bash
# 정적 파일이므로 빌드 산출물 없음 (package.json 스크립트 확인용)
npm run build   # => No build required
```

- Cloudflare Pages에 직접 배포할 경우: 저장소 루트(또는 이 디렉터리)를 그대로 업로드하거나 GitHub 저장소 `Choi-HB/seoulmarket`에 변경 사항을 커밋·푸시하면 Cloudflare Pages 자동 배포가 트리거됩니다. 빌드 명령은 `echo 'No build required'`, 출력 디렉터리는 프로젝트 루트입니다.
- 패키지: `work/seoulmarket-seo-geo.zip` (최상위 폴더 `seoulmarket-main/`, `node_modules`·`.git`·`firebase-debug.log` 제외)

## 배포 후 확인 체크리스트

1. `https://seoulmarket-es1.pages.dev/robots.txt`에 `Sitemap:` 줄과 AI 크롤러 허용 규칙이 표시되는지 확인
2. `https://seoulmarket-es1.pages.dev/sitemap.xml`에 31개 URL과 `lastmod` 2026-12-19가 표시되는지 확인
3. `https://seoulmarket-es1.pages.dev/llms.txt`가 200 응답으로 열리는지 확인
4. `https://seoulmarket-es1.pages.dev/guides/onnuri-gift-card.html`, `/guides/parking-subway-guide.html`이 정상 표시되고 메인 페이지에서 링크되는지 확인
5. Google Search Console·네이버 서치어드바이저에 `sitemap.xml` 제출 및 신규 페이지 2편 색인 요청
6. Google Rich Results Test 등으로 메인 페이지 `FAQPage`·`BreadcrumbList`, 가이드 페이지 `Article`·`TouristAttraction`·`FAQPage` 인식 확인
7. AdSense 승인 상태와 광고 게재가 유지되는지 확인

> 참고: `guides/onnuri-gift-card.html`의 할인율·구매 한도 수치는 정부 예산과 정책에 따라 수시로 변동되므로, 본문에도 구매 직전 디지털온누리 앱·소상공인시장진흥공단 공지에서 최신 조건을 확인하라는 안내를 포함했습니다.
