import { countryCodeToFlag } from './countryFlag';

export interface SimCountry {
  code: string; // ISO 3166-1 alpha-2
  name: string;
  ipPrefixes: string[]; // octet แรกๆ ที่พอเป็นไปได้ (แค่ทำให้ IP ดูสมจริง ไม่ได้อ้างอิงการจัดสรรจริง)
}

export const SIM_COUNTRIES: SimCountry[] = [
  { code: 'GB', name: 'United Kingdom', ipPrefixes: ['51.15.', '77.98.', '86.137.'] },
  { code: 'RU', name: 'Russia', ipPrefixes: ['95.221.', '178.179.', '185.', '213.'] },
  { code: 'UA', name: 'Ukraine', ipPrefixes: ['31.28.', '77.111.', '93.183.'] },
  { code: 'CN', name: 'China', ipPrefixes: ['1.0.', '14.16.', '36.56.', '61.128.'] },
  { code: 'IR' ,name: 'iran',ipPrefixes:['']},
  { code: 'BR', name: 'Brazil', ipPrefixes: ['177.70.', '187.0.', '200.160.'] },
  { code: 'IN', name: 'India', ipPrefixes: ['14.192.', '49.36.', '117.240.'] },
  { code: 'DE', name: 'Germany', ipPrefixes: ['46.4.', '78.46.', '217.160.'] },
  { code: 'VN', name: 'Vietnam', ipPrefixes: ['14.169.', '113.160.', '123.22.'] },
  { code: 'ID', name: 'Indonesia', ipPrefixes: ['36.72.', '103.14.', '180.250.'] },
  { code: 'MY', name: 'Malaysia', ipPrefixes: ['27.124.', '36.71.', '103.5.'] },
  { code: 'MM', name: 'Myanmar', ipPrefixes: ['14.192.', '27.72.', '36.83.'] },
  { code: 'KH', name: 'Cambodia', ipPrefixes: ['14.160.', '27.68.', '36.70.'] },
  { code: 'LA', name: 'Laos', ipPrefixes: ['14.192.', '27.72.', '36.80.'] },
  { code: 'KR', name: 'South Korea', ipPrefixes: ['14.32.', '121.128.', '175.223.'] },
  { code: 'TH', name: 'Thailand', ipPrefixes: ['1.46.', '27.55.', '171.96.'] },
  { code: 'JP', name: 'Japan', ipPrefixes: ['27.96.', '49.212.', '133.18.'] },
  { code: 'SG', name: 'Singapore', ipPrefixes: ['27.124.', '36.80.', '103.8.'] },
  { code: 'PH', name: 'Philippines', ipPrefixes: ['27.72.', '36.81.', '103.12.'] },
  { code: 'MX', name: 'Mexico', ipPrefixes: ['187.141.', '201.144.', '200.38.'] },
  { code: 'PK', name: 'Pakistan', ipPrefixes: ['14.192.', '27.111.', '36.67.'] },
  { code: 'NG', name: 'Nigeria', ipPrefixes: ['41.190.', '105.112.'] },
  { code: 'FR', name: 'France', ipPrefixes: ['5.39.', '37.187.', '80.12.'] },
  { code: 'ZA', name: 'South Africa', ipPrefixes: ['41.13.', '105.0.'] },
  { code: 'VE', name: 'Venezuela', ipPrefixes: ['190.196.', '200.43.'] },
  { code: 'IT', name: 'Italy', ipPrefixes: ['5.90.', '31.24.', '79.3.'] },
  { code: 'ES', name: 'Spain', ipPrefixes: ['5.57.', '31.3.', '80.25.'] },
  { code: 'CA', name: 'Canada', ipPrefixes: ['24.114.', '50.17.', '142.165.'] },
  { code: 'AU', name: 'Australia', ipPrefixes: ['1.130.', '101.176.', '203.59.'] },
  { code: 'AR', name: 'Argentina', ipPrefixes: ['181.52.', '190.196.', '200.43.'] },
  { code: 'CO', name: 'Colombia', ipPrefixes: ['186.125.', '190.196.', '200.43.'] },
  { code: 'CL', name: 'Chile', ipPrefixes: ['190.196.', '200.43.'] },
  { code: 'PE', name: 'Peru', ipPrefixes: ['190.196.', '200.43.'] },
  { code: 'EC', name: 'Ecuador', ipPrefixes: ['190.196.', '200.43.'] },
  { code: 'BO', name: 'Bolivia', ipPrefixes: ['190.196.', '200.43.'] },
  { code: 'TR', name: 'Turkey', ipPrefixes: ['5.44.', '31.13.', '79.111.'] },
  { code: 'EG', name: 'Egypt', ipPrefixes: ['41.223.', '105.235.'] },
];

export function getCountryOption(code: string): SimCountry | undefined {
  return SIM_COUNTRIES.find((c) => c.code === code);
}

export function countryLabel(country: SimCountry): string {
  return `${countryCodeToFlag(country.code)} ${country.name}`;
}
