import { useEffect, useState } from 'react';

/**
 * useIsDesktop
 * -----------------------------------------------------------------------
 * ใช้สลับ layout ระหว่าง react-resizable-panels (จอใหญ่ ≥1024px)
 * กับ layout stack เลื่อนได้ปกติ (จอเล็กกว่านั้น) เพราะการลากปรับขนาด
 * แบบซ้าย-ขวาไม่เหมาะกับจอแคบ/มือถือ
 */
export function useIsDesktop(breakpoint = 1024): boolean {
  const query = `(min-width: ${breakpoint}px)`;
  const [isDesktop, setIsDesktop] = useState<boolean>(
    typeof window !== 'undefined' ? window.matchMedia(query).matches : true,
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mql.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [query]);

  return isDesktop;
}
