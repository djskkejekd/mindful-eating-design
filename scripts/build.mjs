// Mindful Eating 디자인 토큰 빌드 스크립트 (외부 패키지 없음, Node 18+)
// tokens/tokens.json 을 읽어 플랫폼별 파일을 dist/ 에 만듭니다.
//   node scripts/build.mjs        또는        npm run build
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = JSON.parse(readFileSync(join(root, 'tokens', 'tokens.json'), 'utf8'));
const HEADER = 'Mindful Eating 디자인 토큰 — 자동 생성 파일입니다. 직접 고치지 말고 tokens/tokens.json 을 고친 뒤 npm run build 하세요.';

// ---------- 1. 토큰 펼치기 ----------
const tokens = [];
(function walk(node, path) {
  if (node && typeof node === 'object' && '$value' in node) {
    // color.*, dimension.* 는 앞 그룹 이름을 빼고 부릅니다 (예: color.diet.vegan.ink → diet.vegan.ink)
    const name = ['color', 'dimension'].includes(path[0]) ? path.slice(1) : path;
    tokens.push({ group: path[0], name, type: node.$type, value: node.$value, desc: node.$description });
    return;
  }
  for (const [k, v] of Object.entries(node)) if (!k.startsWith('$')) walk(v, [...path, k]);
})(src, []);

const byType = t => tokens.filter(x => x.type === t);
const kebab = n => n.join('-').replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
const camel = n => n.map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w)).join('');
const pascal = n => { const c = camel(n); return c[0].toUpperCase() + c.slice(1); };
const snake = n => kebab(n).replace(/-/g, '_');
const num = v => parseFloat(v);
const argb = hex => '0xFF' + hex.slice(1).toUpperCase();
const fontList = arr => arr.map(f => (/\s/.test(f) ? `"${f}"` : f)).join(', ');

function out(rel, text) {
  const p = join(root, 'dist', rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, text.replace(/\n?$/, '\n'), 'utf8');
  console.log('  ✓ dist/' + rel);
}

// ---------- 2. Web: CSS 변수 ----------
const cssVal = t =>
  t.type === 'cubicBezier' ? `cubic-bezier(${t.value.join(', ')})` :
  t.type === 'fontFamily' ? fontList(t.value) : t.value;
out('web/tokens.css', `/* ${HEADER} */
:root {
${tokens.map(t => `  --me-${kebab(t.name)}: ${cssVal(t)};${t.desc ? ` /* ${t.desc} */` : ''}`).join('\n')}
}`);

// ---------- 3. JS / TS (React, React Native, Next.js 등) ----------
const plain = t =>
  t.type === 'dimension' ? num(t.value) :
  t.type === 'duration' ? num(t.value) : t.value;
const nest = list => {
  const o = {};
  for (const t of list) {
    let c = o;
    t.name.slice(0, -1).forEach(k => (c = c[k] ??= {}));
    c[t.name.at(-1)] = plain(t);
  }
  return o;
};
const colors = nest(byType('color'));
const dims = nest(byType('dimension'));
const motion = nest(tokens.filter(t => t.group === 'motion').map(t => ({ ...t, name: t.name.slice(1) })));
const font = { family: byType('fontFamily')[0].value };
const js = (asConst) => `// ${HEADER}
// 숫자 값의 단위: 크기는 px(=dp/pt), 시간은 ms
export const colors = ${JSON.stringify(colors, null, 2)}${asConst};

export const dims = ${JSON.stringify(dims, null, 2)}${asConst};

export const motion = ${JSON.stringify(motion, null, 2)}${asConst};

export const font = ${JSON.stringify(font, null, 2)}${asConst};

export const tokens = { colors, dims, motion, font }${asConst};
export default tokens;`;
out('js/tokens.ts', js(' as const'));
out('js/tokens.js', js(''));

// ---------- 4. Flutter (Dart) ----------
out('flutter/me_tokens.dart', `// ${HEADER}
import 'package:flutter/animation.dart';
import 'package:flutter/painting.dart';

class MEColors {
  MEColors._();
${byType('color').map(t => `  static const Color ${camel(t.name)} = Color(${argb(t.value)});`).join('\n')}
}

class MEDims {
  MEDims._();
${byType('dimension').map(t => `  static const double ${camel(t.name)} = ${num(t.value)};`).join('\n')}
}

class MEMotion {
  MEMotion._();
${byType('duration').map(t => `  static const Duration ${t.name.at(-1)} = Duration(milliseconds: ${num(t.value)});`).join('\n')}
${byType('cubicBezier').map(t => `  static const Cubic ${t.name.at(-1)} = Cubic(${t.value.join(', ')});`).join('\n')}
}

class MEFont {
  MEFont._();
  static const String family = '${font.family[0]}';
}`);

// ---------- 5. Android: Jetpack Compose (Kotlin) + XML 리소스 ----------
out('android/METokens.kt', `// ${HEADER}
package com.mindfuleating.design

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

object MEColors {
${byType('color').map(t => `    val ${pascal(t.name)} = Color(${argb(t.value)})`).join('\n')}
}

object MEDims {
${byType('dimension').map(t => `    val ${pascal(t.name)} = ${num(t.value)}.${t.name[0] === 'font' ? 'sp' : 'dp'}`).join('\n')}
}

object MEMotion {
${byType('duration').map(t => `    const val ${pascal(t.name.slice(-1))} = ${num(t.value)}`).join('\n')}
${byType('cubicBezier').map(t => `    val ${pascal(t.name.slice(-1))} = CubicBezierEasing(${t.value.map(v => v + 'f').join(', ')})`).join('\n')}
}`);
out('android/res/values/me_colors.xml', `<?xml version="1.0" encoding="utf-8"?>
<!-- ${HEADER} -->
<resources>
${byType('color').map(t => `    <color name="me_${snake(t.name)}">#FF${t.value.slice(1).toUpperCase()}</color>`).join('\n')}
</resources>`);
out('android/res/values/me_dimens.xml', `<?xml version="1.0" encoding="utf-8"?>
<!-- ${HEADER} -->
<resources>
${byType('dimension').map(t => `    <dimen name="me_${snake(t.name)}">${num(t.value)}${t.name[0] === 'font' ? 'sp' : 'dp'}</dimen>`).join('\n')}
</resources>`);

// ---------- 6. iOS: Swift ----------
const rgb = hex => [1, 3, 5].map(i => (parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(3));
out('ios/METokens.swift', `// ${HEADER}
import SwiftUI

public enum MEColors {
${byType('color').map(t => { const [r, g, b] = rgb(t.value); return `    public static let ${camel(t.name)} = Color(red: ${r}, green: ${g}, blue: ${b})`; }).join('\n')}
}

public enum MEDims {
${byType('dimension').map(t => `    public static let ${camel(t.name)}: CGFloat = ${num(t.value)}`).join('\n')}
}

public enum MEMotion {
${byType('duration').map(t => `    public static let ${t.name.at(-1)}: Double = ${num(t.value) / 1000}`).join('\n')}
}`);

console.log(`\n${tokens.length}개 토큰으로 dist/ 를 만들었습니다.`);
