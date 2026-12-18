// reference/index.html 에서 아이콘과 브로리(마스코트) SVG를 꺼내 assets/ 에 파일로 저장합니다.
//   node scripts/export-assets.mjs        또는        npm run assets
// 레퍼런스 페이지의 아이콘·캐릭터를 고친 뒤 다시 실행하면 assets/ 가 갱신됩니다.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'reference', 'index.html'), 'utf8');
const save = (rel, text) => {
  const p = join(root, 'assets', rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, text + '\n', 'utf8');
};

// 1) 아이콘: <symbol id="i-이름" viewBox="0 0 24 24">...</symbol>
const icons = [...html.matchAll(/<symbol id="i-([\w-]+)" viewBox="0 0 24 24">([\s\S]*?)<\/symbol>/g)];
for (const [, name, body] of icons) {
  save(`icons/${name}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${body.trim()}</svg>`);
}

// 2) 브로리: 페이지 스크립트의 FACE / ARM / bro() 정의를 그대로 실행해 표정별 SVG 생성
const block = html.match(/const FACE=[\s\S]*?<\/svg>`;/);
if (!block) throw new Error('reference/index.html 에서 브로리 정의(const FACE ... bro)를 찾지 못했습니다.');
const bro = new Function(`${block[0]}\nreturn bro;`)();
const moods = { hi: '기본·인사', think: '생각 중', happy: '좋은 소식', warn: '확인 필요', sorry: '모르겠어요·오류' };
for (const [mood, label] of Object.entries(moods)) {
  const svg = bro(mood, 256)
    .replace('<svg class="bro" ', '<svg xmlns="http://www.w3.org/2000/svg" ')
    .replace(' aria-hidden="true"', ` role="img" aria-label="브로리 ${label}"`);
  save(`mascot/brori-${mood}.svg`, svg);
}

console.log(`아이콘 ${icons.length}개, 브로리 ${Object.keys(moods).length}종을 assets/ 에 저장했습니다.`);
