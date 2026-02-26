import '@/styles/theme.css';
import '@/styles/tailwind.css';
import '@/styles/globals.css';
import type { ReactElement, ReactNode } from 'react';
import type { NextPage } from 'next';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import AppProviders from '@/providers';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode;
};

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

export default function App({ Component, pageProps }: AppPropsWithLayout) {
  const getLayout = Component.getLayout ?? (page => page);

  return (
    <AppProviders>
      <Head>
        <meta name='viewport' content='width=device-width, initial-scale=1' />
      </Head>
      {getLayout(<Component {...pageProps} />)}
    </AppProviders>
  );
}
