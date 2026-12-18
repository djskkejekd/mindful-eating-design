// Mindful Eating 디자인 토큰 — 자동 생성 파일입니다. 직접 고치지 말고 tokens/tokens.json 을 고친 뒤 npm run build 하세요.
package com.mindfuleating.design

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

object MEColors {
    val DietVeganInk = Color(0xFF1E6B3A)
    val DietVeganTint = Color(0xFFE4F3E8)
    val AllergenDairyInk = Color(0xFF8A4B00)
    val AllergenDairyTint = Color(0xFFFDF0D8)
    val AllergenGlutenInk = Color(0xFF6E4317)
    val AllergenGlutenTint = Color(0xFFF5EBDD)
    val AllergenNutInk = Color(0xFF9A3A0E)
    val AllergenNutTint = Color(0xFFFDE8DB)
    val AllergenShellInk = Color(0xFFA3213A)
    val AllergenShellTint = Color(0xFFFDE5EA)
    val AllergenEggInk = Color(0xFF6B5200)
    val AllergenEggTint = Color(0xFFFFF4C7)
    val AllergenSoyInk = Color(0xFF7D2A5C)
    val AllergenSoyTint = Color(0xFFF8E5F0)
    val StatusOkInk = Color(0xFF1D3A9E)
    val StatusOkTint = Color(0xFFE8EEFF)
    val StatusWarnInk = Color(0xFF7A4F00)
    val StatusWarnTint = Color(0xFFFFF1CC)
    val StatusNoInk = Color(0xFFA1221B)
    val StatusNoTint = Color(0xFFFDE7E6)
    val BrandActionInk = Color(0xFF2449C4)
    val BrandActionTint = Color(0xFFF1F4FF)
    val NeutralInk = Color(0xFF16201B)
    val NeutralSub = Color(0xFF56635C)
    val NeutralLine = Color(0xFFD6DDD9)
    val NeutralSurface = Color(0xFFF3F6F4)
    val NeutralWhite = Color(0xFFFFFFFF)
    val MascotLeaf = Color(0xFF5AA65C)
    val MascotLine = Color(0xFF3D7F42)
    val MascotBody = Color(0xFFD7ECC1)
    val MascotBlush = Color(0xFFF4A3A0)
}

object MEDims {
    val RadiusChip = 8.dp
    val RadiusTile = 14.dp
    val RadiusButton = 14.dp
    val RadiusBubble = 16.dp
    val RadiusCard = 18.dp
    val RadiusSheet = 24.dp
    val RadiusPill = 999.dp
    val SpaceXs = 4.dp
    val SpaceSm = 8.dp
    val SpaceMd = 12.dp
    val SpaceLg = 16.dp
    val SpaceXl = 24.dp
    val SizeTouch = 44.dp
    val SizeButton = 48.dp
    val SizeChip = 30.dp
    val SizeIcon = 20.dp
    val SizeIconSm = 16.dp
    val FontCaption = 12.sp
    val FontLabel = 13.sp
    val FontBody = 14.sp
    val FontButton = 15.sp
    val FontTitle = 18.sp
    val FontDisplay = 24.sp
}

object MEMotion {
    const val Fast = 120
    const val Base = 200
    const val Slow = 320
    val Ease = CubicBezierEasing(0.2f, 0.8f, 0.2f, 1f)
}
