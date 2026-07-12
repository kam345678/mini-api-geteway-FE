import {
  KeyRound,
  CreditCard,
  UserRound,
  ShieldAlert,
  Package,
  Box,
  Globe,
  LucideIcon,
} from 'lucide-react';

export interface TagMeta {
  label: string;
  color: string; // hex, ตรงกับ tailwind.config.js
  icon: LucideIcon;
}

export const TAG_META: Record<string, TagMeta> = {
  AUTH: { label: 'Auth', color: '#7C9CFF', icon: KeyRound },
  PAYMENT: { label: 'Payment', color: '#FFC163', icon: CreditCard },
  USER: { label: 'User', color: '#7DD3E8', icon: UserRound },
  ADMIN: { label: 'Admin', color: '#FF8FA3', icon: ShieldAlert },
  ORDER: { label: 'Order', color: '#C792EA', icon: Package },
  PRODUCT: { label: 'Product', color: '#8CE68F', icon: Box },
  GENERAL: { label: 'General', color: '#9AA5C2', icon: Globe },
};

export function getTagMeta(tag: string): TagMeta {
  return TAG_META[tag] || TAG_META.GENERAL;
}
