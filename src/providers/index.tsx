import { ReactNode } from 'react';
import { FontProvider } from './font.provider';
import { ThemeProvider } from './theme.provider';

export default function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <FontProvider>{children}</FontProvider>
    </ThemeProvider>
  );
}
