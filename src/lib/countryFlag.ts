/**
 * แปลง ISO 3166-1 alpha-2 country code (เช่น "US", "RU", "TH") เป็น emoji ธงชาติ
 * ใช้หลักการยูนิโค้ด Regional Indicator Symbol (A-Z -> U+1F1E6..U+1F1FF)
 * ไม่ต้องโหลดรูปจากภายนอก แต่บาง OS/ฟอนต์เก่าอาจ render เป็นตัวอักษร 2 ตัวแทนธง
 */
export function countryCodeToFlag(countryCode?: string): string {
  if (!countryCode || countryCode.length !== 2) return '🏳️';

  const code = countryCode.toUpperCase();
  const A = 0x1f1e6;
  const codePoints = [...code].map((char) => A + (char.charCodeAt(0) - 65));

  if (codePoints.some((cp) => cp < A || cp > A + 25)) return '🏳️';

  return String.fromCodePoint(...codePoints);
}
