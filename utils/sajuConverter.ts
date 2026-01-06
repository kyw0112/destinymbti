
export const HEAVENLY_STEMS = [
    "갑", "을", "병", "정", "무", "기", "경", "신", "임", "계"
];

export const EARTHLY_BRANCHES = [
    "자", "축", "인", "묘", "진", "사", "오", "미", "신", "유", "술", "해"
];

export const SIXTY_GANJI = Array.from({ length: 60 }, (_, i) => {
    const stem = HEAVENLY_STEMS[i % 10];
    const branch = EARTHLY_BRANCHES[i % 12];
    return `${stem}${branch}`;
});

/**
 * Calculates the Day Pillar (Ilju) for a given date.
 * Reference: 1900-01-01 was Geng-Zi (庚子) - Index 36.
 * @param dateStr YYYY-MM-DD
 * @returns { index: number, name: string }
 */
export function getIlju(dateStr: string): { index: number; name: string } {
    const refDate = new Date("1900-01-01T00:00:00Z"); // Use UTC to avoid timezone issues
    // Parse input as UTC
    const [year, month, day] = dateStr.split("-").map(Number);
    const targetDate = new Date(Date.UTC(year, month - 1, day));

    // Calculate difference in days
    const diffTime = targetDate.getTime() - refDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    // 1900-01-01 is Index 36 (Geng-Zi)
    // (36 + diffDays) % 60
    // JavaScript % operator can return negative for negative operands, but we expect positive dates mostly.
    // For robustness:
    let idx = (36 + diffDays) % 60;
    if (idx < 0) idx += 60;

    return {
        index: idx,
        name: SIXTY_GANJI[idx],
    };
}
