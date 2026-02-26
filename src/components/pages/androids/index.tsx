import { Footer } from "@/components/common/footer"
import Header from "@/components/common/header"
import { ProductCard } from "@/components/common/productCard"
import { ProductTitle } from "@/components/common/productTitle"
import { Usps } from "@/components/ui/usps"

export function Androids(){
  return <div>
    <Header/>
    <ProductTitle txt="Samsung"/>
    <ProductCard/>
    <ProductTitle txt="Xiaomi"/>
    <ProductCard/>
    <Usps/>
    <Footer/>
  </div>
}
