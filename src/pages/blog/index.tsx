import { Blog } from "@/components/pages/blog";
import Head from "next/head";

export default function Home(){
  return(
    <>
      <Head>
        <title>بلاگ</title>
      </Head>
      <Blog/>
    </>
  )
}
