import Head from 'next/head';
import { HomePage } from '@/components/pages/home';
import { Layout } from '@/components/layout';
import { ReactElement } from 'react';

export default function Home() {
  return (
    <>
      <Head>
        <title>خانه</title>
      </Head>
      <HomePage />
    </>
  );
}

Home.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};
