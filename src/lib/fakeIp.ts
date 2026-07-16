import { SimCountry } from './simCountries';

function randomOctet(): number {
  return Math.floor(Math.random() * 255);
}

/** สุ่ม IP โดยใช้ prefix ของประเทศนั้น ๆ ต่อด้วย octet สุ่ม (แค่ให้ดูสมจริง ไม่ได้อ้างอิงการจัดสรรจริง) */
export function generateFakeIp(country: SimCountry): string {
  const prefix = country.ipPrefixes[Math.floor(Math.random() * country.ipPrefixes.length)];
  const dotsInPrefix = prefix.split('.').filter(Boolean).length;
  const remainingOctets = 4 - dotsInPrefix;
  const rest = Array.from({ length: remainingOctets }, () => randomOctet()).join('.');
  return `${prefix}${rest}`;
}

/**
 * IpPool: จัดการ IP ต่อประเทศ
 * - mode "unique": สุ่มใหม่ทุกครั้ง (กันซ้ำแบบเบาๆ ด้วย used-set)
 * - mode "repeat": สุ่มไว้ล่วงหน้าเป็น pool เล็กๆ (5 ตัว) แล้วสุ่มเลือกจาก pool ซ้ำได้
 */
export class IpPool {
  private usedIps = new Set<string>();
  private repeatPool: string[] = [];

  next(country: SimCountry, mode: 'unique' | 'repeat'): string {
    if (mode === 'repeat') {
      if (this.repeatPool.length === 0) {
        this.repeatPool = Array.from({ length: 5 }, () => generateFakeIp(country));
      }
      return this.repeatPool[Math.floor(Math.random() * this.repeatPool.length)];
    }

    // unique mode
    let ip = generateFakeIp(country);
    let attempts = 0;
    while (this.usedIps.has(ip) && attempts < 5) {
      ip = generateFakeIp(country);
      attempts++;
    }
    this.usedIps.add(ip);
    return ip;
  }

  resetPool() {
    this.repeatPool = [];
  }
}
