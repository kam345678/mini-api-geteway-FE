export type Tag =
  | 'AUTH'
  | 'PAYMENT'
  | 'USER'
  | 'ADMIN'
  | 'ORDER'
  | 'PRODUCT'
  | 'GENERAL';

export interface LogEntry {
  _id: string;
  method: string;
  path: string;
  tag: Tag | string;
  statusCode: number;
  isBlocked: boolean;
  isSimulated?: boolean;
  attackType: string[];
  matchedSnippets: string[];
  maskedBody?: Record<string, unknown>;
  ip: string;
  timestamp: string;
  severity?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  reasons: reasonDetail[];
}

export interface reasonDetail {
  pattern: string;
  description: string;
  matchedSnippet: string;
}

export interface AttackTimeline {
  _id: string;
  count: number;
}

export interface TagCount {
  tag: string;
  count: number;
}

export interface StatusCount {
  isBlocked: boolean;
  count: number;
}

export interface LogStats {
  total: number;

  blockedTotal: number;

  allowedTotal: number;

  byTag: TagCount[];

  byStatus: StatusCount[];

  byAttackType: AttackTypeCount[];
}

export interface AttackTypeCount {

  attackType: string;

  count: number;

}

export interface GeoAttack {
  ip: string;
  country: string;
  countryCode: string;
  city: string;
  latitude: number;
  longitude: number;
  isp: string;
  asn: number;
  attackTypes: string[];
  totalAttacks: number;
  lastAttack: string;
}

export interface CountryStat {
  country: string;
  countryCode: string;
  totalAttacks: number;
}