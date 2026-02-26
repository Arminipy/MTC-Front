import Head from 'next/head';
import { LoginPage } from '@/components/pages/login';

export default function Home() {
  return (
    <>
      <Head>
        <title>ورود</title>
      </Head>
      <LoginPage />
    </>
  );
}
