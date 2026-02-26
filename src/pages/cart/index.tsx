import  Head  from "next/head";
import { Cart } from "@/components/pages/cart";


export default function Home(){
  return(
    <>
    <Head>
      <title>
        سبد خرید
      </title>
    </Head>
    <Cart/>
    </>
  )
}
