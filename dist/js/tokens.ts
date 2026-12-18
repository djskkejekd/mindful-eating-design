// Mindful Eating 디자인 토큰 — 자동 생성 파일입니다. 직접 고치지 말고 tokens/tokens.json 을 고친 뒤 npm run build 하세요.
// 숫자 값의 단위: 크기는 px(=dp/pt), 시간은 ms
export const colors = {
  "diet": {
    "vegan": {
      "ink": "#1e6b3a",
      "tint": "#e4f3e8"
    }
  },
  "allergen": {
    "dairy": {
      "ink": "#8a4b00",
      "tint": "#fdf0d8"
    },
    "gluten": {
      "ink": "#6e4317",
      "tint": "#f5ebdd"
    },
    "nut": {
      "ink": "#9a3a0e",
      "tint": "#fde8db"
    },
    "shell": {
      "ink": "#a3213a",
      "tint": "#fde5ea"
    },
    "egg": {
      "ink": "#6b5200",
      "tint": "#fff4c7"
    },
    "soy": {
      "ink": "#7d2a5c",
      "tint": "#f8e5f0"
    }
  },
  "status": {
    "ok": {
      "ink": "#1d3a9e",
      "tint": "#e8eeff"
    },
    "warn": {
      "ink": "#7a4f00",
      "tint": "#fff1cc"
    },
    "no": {
      "ink": "#a1221b",
      "tint": "#fde7e6"
    }
  },
  "brand": {
    "action": {
      "ink": "#2449c4",
      "tint": "#f1f4ff"
    }
  },
  "neutral": {
    "ink": "#16201b",
    "sub": "#56635c",
    "line": "#d6ddd9",
    "surface": "#f3f6f4",
    "white": "#ffffff"
  },
  "mascot": {
    "leaf": "#5aa65c",
    "line": "#3d7f42",
    "body": "#d7ecc1",
    "blush": "#f4a3a0"
  }
} as const;

export const dims = {
  "radius": {
    "chip": 8,
    "tile": 14,
    "button": 14,
    "bubble": 16,
    "card": 18,
    "sheet": 24,
    "pill": 999
  },
  "space": {
    "xs": 4,
    "sm": 8,
    "md": 12,
    "lg": 16,
    "xl": 24
  },
  "size": {
    "touch": 44,
    "button": 48,
    "chip": 30,
    "icon": 20,
    "iconSm": 16
  },
  "font": {
    "caption": 12,
    "label": 13,
    "body": 14,
    "button": 15,
    "title": 18,
    "display": 24
  }
} as const;

export const motion = {
  "fast": 120,
  "base": 200,
  "slow": 320,
  "ease": [
    0.2,
    0.8,
    0.2,
    1
  ]
} as const;

export const font = {
  "family": [
    "Pretendard",
    "Malgun Gothic",
    "system-ui",
    "sans-serif"
  ]
} as const;

export const tokens = { colors, dims, motion, font } as const;
export default tokens;
