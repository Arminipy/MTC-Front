import { vazir } from '@/styles/fonts';
import { ReactNode } from 'react';

export function FontProvider({ children }: { children: ReactNode }) {
  return <div className={`${vazir.variable} font-sans`}>{children}</div>;
}
