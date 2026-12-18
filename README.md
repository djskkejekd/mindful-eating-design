# Mindful Eating 디자인 패키지

Mindful Eating 앱의 **디자인 토큰(색·크기·모션)**, **아이콘**, **AI 도우미 ‘브로리’ SVG**, **웹 컴포넌트 CSS**, 그리고 **디자인 레퍼런스 페이지**를 한 폴더에 모았습니다.
개발 중인 앱 저장소(GitHub)에 그대로 넣어 쓰도록 만들었습니다. 외부 패키지 설치는 필요 없습니다.

```
mindful-eating-design/
├─ reference/index.html        ← 디자인 레퍼런스 (브라우저로 열기: 화면 10종, 색 규칙, 브로리 가이드)
├─ tokens/tokens.json          ← ★ 모든 값의 원본. 색·크기를 바꿀 땐 여기만 고칩니다
├─ dist/                       ← tokens.json에서 자동 생성된 플랫폼별 파일
│  ├─ web/tokens.css               웹: CSS 변수 (--me-…)
│  ├─ js/tokens.ts, tokens.js      React · React Native · Next.js
│  ├─ flutter/me_tokens.dart       Flutter
│  ├─ android/METokens.kt          Android Jetpack Compose
│  ├─ android/res/values/*.xml     Android XML 리소스 (colors, dimens)
│  └─ ios/METokens.swift           iOS SwiftUI
├─ web/components.css          ← 웹용 칩·배지·카드·버튼·말풍선 스타일
├─ web/example.html            ← 위 컴포넌트 사용 예시
├─ assets/icons/*.svg          ← 아이콘 26개 (24×24, 색은 currentColor)
├─ assets/mascot/brori-*.svg   ← 브로리 표정 5종 (hi, think, happy, warn, sorry)
└─ scripts/                    ← 다시 만들기 스크립트 (Node 18 이상)
```

---

## 1. 개발자 저장소에 합치는 방법

### 방법 A — 폴더째 복사 (가장 쉬움, 추천)
1. 이 폴더(`mindful-eating-design`)를 앱 저장소 안에 복사합니다. 예: `앱저장소/design/`
2. **Visual Studio Code**: 앱 저장소를 연 뒤, 탐색기에 폴더를 끌어다 놓으면 됩니다.
   **GitHub Desktop**: 복사 후 앱을 열면 새 파일이 “Changes”에 보입니다 → 요약 입력 → **Commit** → **Push origin**.
   **명령어**:
   ```bash
   git checkout -b design/tokens-v2
   git add design
   git commit -m "디자인 토큰 v2와 브로리 에셋 추가"
   git push -u origin design/tokens-v2
   ```
3. GitHub에서 **Pull Request**를 열어 개발자에게 리뷰를 요청합니다.

### 방법 B — 별도 저장소로 두고 서브모듈로 연결
디자인을 계속 따로 고칠 계획이면, 이 폴더를 독립 GitHub 저장소로 올리고(이미 `git` 커밋이 되어 있음) 앱 저장소에서 연결합니다.
```bash
# 이 폴더에서 (GitHub에서 빈 저장소를 먼저 만든 뒤)
git remote add origin https://github.com/<계정>/mindful-eating-design.git
git push -u origin main

# 앱 저장소에서
git submodule add https://github.com/<계정>/mindful-eating-design.git design
```

---

## 2. 플랫폼별 적용

### 웹 (React, Next.js, 일반 HTML)
```html
<link rel="stylesheet" href="design/dist/web/tokens.css">
<link rel="stylesheet" href="design/web/components.css">

<span class="me-chip me-chip--vegan">비건</span>
<span class="me-chip me-chip--nut me-chip--exclude"><span class="me-chip__icon">(견과류 아이콘)</span>견과류 없음</span>
<span class="me-badge me-badge--ok">조건 3/3 일치</span>
```
CSS에서는 `var(--me-allergen-nut-ink)`처럼 씁니다.

### React Native / TypeScript
```ts
import { colors, dims, motion } from './design/dist/js/tokens';

<View style={{ backgroundColor: colors.allergen.nut.tint, borderRadius: dims.radius.chip }}>
  <Text style={{ color: colors.allergen.nut.ink, fontSize: dims.font.label }}>견과류 없음</Text>
</View>
```

### Flutter
`dist/flutter/me_tokens.dart`를 `lib/design/`에 복사합니다.
```dart
import 'design/me_tokens.dart';

Container(
  decoration: BoxDecoration(color: MEColors.allergenNutTint, borderRadius: BorderRadius.circular(MEDims.radiusChip)),
  child: Text('견과류 없음', style: TextStyle(color: MEColors.allergenNutInk, fontSize: MEDims.fontLabel)),
);
```

### Android (Jetpack Compose / XML)
- Compose: `dist/android/METokens.kt`를 프로젝트에 넣고 패키지명(`com.mindfuleating.design`)을 앱에 맞게 바꿉니다. → `MEColors.AllergenNutInk`
- XML: `dist/android/res/values/` 안의 두 파일을 `app/src/main/res/values/`에 복사합니다. → `@color/me_allergen_nut_ink`

### iOS (SwiftUI)
`dist/ios/METokens.swift`를 Xcode 프로젝트에 추가합니다. → `MEColors.allergenNutInk`

### 아이콘·브로리
- `assets/icons/*.svg`: 선 아이콘. **색은 `currentColor`**라서 인라인 SVG나 아이콘 컴포넌트로 넣으면 글자색을 따라갑니다. (`<img>`로 넣으면 검정으로 고정됩니다.)
  - Android: Android Studio → *New → Vector Asset → Local file*로 SVG를 가져옵니다.
  - Flutter: `flutter_svg` 패키지로 불러옵니다.
  - React Native: `react-native-svg` 또는 `react-native-svg-transformer`를 씁니다.
- `assets/mascot/brori-*.svg`: 크기 자유 조절. 표정은 상황에 맞춰 씁니다 (레퍼런스 페이지 “AI 도우미 브로리” 참고).

---

## 3. 값을 바꿀 때 (디자이너용)

1. `tokens/tokens.json`에서 값을 고칩니다. 예: `"$value": "#9a3a0e"` → 다른 색
2. 터미널에서 이 폴더로 이동해 실행합니다.
   ```bash
   npm run build      # dist/ 의 모든 플랫폼 파일을 다시 만듭니다
   npm run assets     # reference/index.html 의 아이콘·브로리를 assets/ 로 다시 꺼냅니다
   npm run all        # 둘 다
   ```
   Node.js가 없으면 개발자에게 `tokens.json`만 넘기고 실행을 부탁하면 됩니다.
3. `dist/` 안의 파일은 **직접 고치지 마세요**. 다음 빌드 때 덮어씌워집니다.

> 색을 바꿀 때는 글자색(ink)과 배경(tint)의 대비가 **4.5:1 이상**(WCAG AA)인지 확인하세요. 레퍼런스 페이지의 “토큰·대비표”가 대비를 자동 계산해 보여 줍니다.

---

## 4. 꼭 지켜야 할 디자인 규칙 (요약)
- 색만으로 의미를 전달하지 않습니다. 항상 **아이콘 + 라벨**과 함께 씁니다.
- **초록은 식단(비건·채식)에만** 씁니다. ‘일치’ 판정은 파랑입니다.
- 판정은 **일치(원) / 주의(삼각형) / 불일치(팔각형)**로 모양도 다릅니다.
- 제외 조건은 아이콘 위 **사선 + “○○ 없음”**으로 표시합니다.
- 불확실하면 ‘일치’가 아니라 **‘주의’**로 표시하고 이유를 적습니다.
- 브로리의 초록은 일러스트 전용입니다. 칩·배지에는 쓰지 않습니다.
- 터치 영역은 최소 **44×44**입니다.

자세한 근거와 화면 예시는 `reference/index.html`에 있습니다.

---
버전 2.0.0 · 2026-12-18 · 목업의 상품명·가격·쇼핑몰은 모두 가상의 예시입니다.
