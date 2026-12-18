// Mindful Eating 디자인 토큰 — 자동 생성 파일입니다. 직접 고치지 말고 tokens/tokens.json 을 고친 뒤 npm run build 하세요.
import SwiftUI

public enum MEColors {
    public static let dietVeganInk = Color(red: 0.118, green: 0.420, blue: 0.227)
    public static let dietVeganTint = Color(red: 0.894, green: 0.953, blue: 0.910)
    public static let allergenDairyInk = Color(red: 0.541, green: 0.294, blue: 0.000)
    public static let allergenDairyTint = Color(red: 0.992, green: 0.941, blue: 0.847)
    public static let allergenGlutenInk = Color(red: 0.431, green: 0.263, blue: 0.090)
    public static let allergenGlutenTint = Color(red: 0.961, green: 0.922, blue: 0.867)
    public static let allergenNutInk = Color(red: 0.604, green: 0.227, blue: 0.055)
    public static let allergenNutTint = Color(red: 0.992, green: 0.910, blue: 0.859)
    public static let allergenShellInk = Color(red: 0.639, green: 0.129, blue: 0.227)
    public static let allergenShellTint = Color(red: 0.992, green: 0.898, blue: 0.918)
    public static let allergenEggInk = Color(red: 0.420, green: 0.322, blue: 0.000)
    public static let allergenEggTint = Color(red: 1.000, green: 0.957, blue: 0.780)
    public static let allergenSoyInk = Color(red: 0.490, green: 0.165, blue: 0.361)
    public static let allergenSoyTint = Color(red: 0.973, green: 0.898, blue: 0.941)
    public static let statusOkInk = Color(red: 0.114, green: 0.227, blue: 0.620)
    public static let statusOkTint = Color(red: 0.910, green: 0.933, blue: 1.000)
    public static let statusWarnInk = Color(red: 0.478, green: 0.310, blue: 0.000)
    public static let statusWarnTint = Color(red: 1.000, green: 0.945, blue: 0.800)
    public static let statusNoInk = Color(red: 0.631, green: 0.133, blue: 0.106)
    public static let statusNoTint = Color(red: 0.992, green: 0.906, blue: 0.902)
    public static let brandActionInk = Color(red: 0.141, green: 0.286, blue: 0.769)
    public static let brandActionTint = Color(red: 0.945, green: 0.957, blue: 1.000)
    public static let neutralInk = Color(red: 0.086, green: 0.125, blue: 0.106)
    public static let neutralSub = Color(red: 0.337, green: 0.388, blue: 0.361)
    public static let neutralLine = Color(red: 0.839, green: 0.867, blue: 0.851)
    public static let neutralSurface = Color(red: 0.953, green: 0.965, blue: 0.957)
    public static let neutralWhite = Color(red: 1.000, green: 1.000, blue: 1.000)
    public static let mascotLeaf = Color(red: 0.353, green: 0.651, blue: 0.361)
    public static let mascotLine = Color(red: 0.239, green: 0.498, blue: 0.259)
    public static let mascotBody = Color(red: 0.843, green: 0.925, blue: 0.757)
    public static let mascotBlush = Color(red: 0.957, green: 0.639, blue: 0.627)
}

public enum MEDims {
    public static let radiusChip: CGFloat = 8
    public static let radiusTile: CGFloat = 14
    public static let radiusButton: CGFloat = 14
    public static let radiusBubble: CGFloat = 16
    public static let radiusCard: CGFloat = 18
    public static let radiusSheet: CGFloat = 24
    public static let radiusPill: CGFloat = 999
    public static let spaceXs: CGFloat = 4
    public static let spaceSm: CGFloat = 8
    public static let spaceMd: CGFloat = 12
    public static let spaceLg: CGFloat = 16
    public static let spaceXl: CGFloat = 24
    public static let sizeTouch: CGFloat = 44
    public static let sizeButton: CGFloat = 48
    public static let sizeChip: CGFloat = 30
    public static let sizeIcon: CGFloat = 20
    public static let sizeIconSm: CGFloat = 16
    public static let fontCaption: CGFloat = 12
    public static let fontLabel: CGFloat = 13
    public static let fontBody: CGFloat = 14
    public static let fontButton: CGFloat = 15
    public static let fontTitle: CGFloat = 18
    public static let fontDisplay: CGFloat = 24
}

public enum MEMotion {
    public static let fast: Double = 0.12
    public static let base: Double = 0.2
    public static let slow: Double = 0.32
}
