// Mindful Eating 디자인 토큰 — 자동 생성 파일입니다. 직접 고치지 말고 tokens/tokens.json 을 고친 뒤 npm run build 하세요.
import 'package:flutter/animation.dart';
import 'package:flutter/painting.dart';

class MEColors {
  MEColors._();
  static const Color dietVeganInk = Color(0xFF1E6B3A);
  static const Color dietVeganTint = Color(0xFFE4F3E8);
  static const Color allergenDairyInk = Color(0xFF8A4B00);
  static const Color allergenDairyTint = Color(0xFFFDF0D8);
  static const Color allergenGlutenInk = Color(0xFF6E4317);
  static const Color allergenGlutenTint = Color(0xFFF5EBDD);
  static const Color allergenNutInk = Color(0xFF9A3A0E);
  static const Color allergenNutTint = Color(0xFFFDE8DB);
  static const Color allergenShellInk = Color(0xFFA3213A);
  static const Color allergenShellTint = Color(0xFFFDE5EA);
  static const Color allergenEggInk = Color(0xFF6B5200);
  static const Color allergenEggTint = Color(0xFFFFF4C7);
  static const Color allergenSoyInk = Color(0xFF7D2A5C);
  static const Color allergenSoyTint = Color(0xFFF8E5F0);
  static const Color statusOkInk = Color(0xFF1D3A9E);
  static const Color statusOkTint = Color(0xFFE8EEFF);
  static const Color statusWarnInk = Color(0xFF7A4F00);
  static const Color statusWarnTint = Color(0xFFFFF1CC);
  static const Color statusNoInk = Color(0xFFA1221B);
  static const Color statusNoTint = Color(0xFFFDE7E6);
  static const Color brandActionInk = Color(0xFF2449C4);
  static const Color brandActionTint = Color(0xFFF1F4FF);
  static const Color neutralInk = Color(0xFF16201B);
  static const Color neutralSub = Color(0xFF56635C);
  static const Color neutralLine = Color(0xFFD6DDD9);
  static const Color neutralSurface = Color(0xFFF3F6F4);
  static const Color neutralWhite = Color(0xFFFFFFFF);
  static const Color mascotLeaf = Color(0xFF5AA65C);
  static const Color mascotLine = Color(0xFF3D7F42);
  static const Color mascotBody = Color(0xFFD7ECC1);
  static const Color mascotBlush = Color(0xFFF4A3A0);
}

class MEDims {
  MEDims._();
  static const double radiusChip = 8;
  static const double radiusTile = 14;
  static const double radiusButton = 14;
  static const double radiusBubble = 16;
  static const double radiusCard = 18;
  static const double radiusSheet = 24;
  static const double radiusPill = 999;
  static const double spaceXs = 4;
  static const double spaceSm = 8;
  static const double spaceMd = 12;
  static const double spaceLg = 16;
  static const double spaceXl = 24;
  static const double sizeTouch = 44;
  static const double sizeButton = 48;
  static const double sizeChip = 30;
  static const double sizeIcon = 20;
  static const double sizeIconSm = 16;
  static const double fontCaption = 12;
  static const double fontLabel = 13;
  static const double fontBody = 14;
  static const double fontButton = 15;
  static const double fontTitle = 18;
  static const double fontDisplay = 24;
}

class MEMotion {
  MEMotion._();
  static const Duration fast = Duration(milliseconds: 120);
  static const Duration base = Duration(milliseconds: 200);
  static const Duration slow = Duration(milliseconds: 320);
  static const Cubic ease = Cubic(0.2, 0.8, 0.2, 1);
}

class MEFont {
  MEFont._();
  static const String family = 'Pretendard';
}
