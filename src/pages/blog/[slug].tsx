import SinglePost from "@/components/pages/blog/singlePost"
import Head from "next/head"
import { useRouter } from "next/router"
import { posts } from "@/lib/data"

export default function Home(){
  return(
    <>
    <Head>
      <title>فول بلاگ</title>
    </Head>
    <SinglePost/>
    </>
  )
}
