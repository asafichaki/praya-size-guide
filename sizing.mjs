/** Melissa Europe adult size chart, checked 2026-09-09. Not a model fit guarantee. */
export const SIZE_SOURCE = "https://eu.shopmelissa.com/en-mt/pages/size-guide";
export const SIZE_CHECKED = "2026-09-09";
export const CHART = [
    { footCm: 22, eu: "35–36", br: "33–34" },
    { footCm: 23, eu: "37", br: "35" },
    { footCm: 24, eu: "38", br: "36" },
    { footCm: 24.5, eu: "39", br: "37" },
    { footCm: 25.5, eu: "40", br: "38" },
    { footCm: 26.5, eu: "41–42", br: "39–40" },
    { footCm: 27, eu: "43", br: "41" },
    { footCm: 28, eu: "44", br: "42" },
    { footCm: 29, eu: "45–46", br: "43–44" },
];
export const MIN_CM = CHART[0].footCm;
export const MAX_CM = CHART[CHART.length - 1].footCm;
export function parseFootLength(raw) {
    const value = raw.trim().replace(",", ".");
    if (!/^\d{1,3}(?:\.\d{1,2})?$/.test(value))
        return null;
    const cm = Number(value);
    return Number.isFinite(cm) ? cm : null;
}
export function recommend(footCm) {
    if (!Number.isFinite(footCm) || footCm < MIN_CM || footCm > MAX_CM)
        return null;
    const exact = CHART.find(row => Math.abs(row.footCm - footCm) < 0.000001);
    if (exact)
        return { ...exact, between: false, note: 'זו השורה התואמת בטבלת Melissa למבוגרות ולמבוגרים. היא אינה מדידת מדרס או הבטחת התאמה: יש לבדוק גם את הנחיות הדגם, הרוחב והאחיזה.' };
    const upperIndex = CHART.findIndex(row => row.footCm > footCm);
    const lower = CHART[upperIndex - 1];
    const upper = CHART[upperIndex];
    return { footCm, eu: `${lower.eu} / ${upper.eu}`, br: `${lower.br} / ${upper.br}`, between: true, alternativeEu: lower.eu,
        note: `המדידה נמצאת בין שתי שורות: ${lower.footCm} ו-${upper.footCm} ס"מ. הטבלה אינה מכריעה ביניהן. בדקי את הנחיות הדגם או פני למוכר עם המדידה; אין כאן המלצה אוטומטית לעלות או לרדת מידה.` };
}
